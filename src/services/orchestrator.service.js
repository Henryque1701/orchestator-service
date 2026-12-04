const crypto = require("crypto");

async function postJson(url, body) {
    let response;

    try {
        response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body),
            signal: AbortSignal.timeout(15000)
        });
    } catch (err) {
        if (err.name === "TimeoutError" || err.name === "AbortError") {
            const error = new Error(`Timeout al llamar a ${url}`);
            error.status = 504;
            throw error;
        }
        const error = new Error(`Error de conexión con ${url}: ${err.message}`);
        error.status = 502;
        throw error;
    }

    if (!response.ok) {
        const error = new Error(`Respuesta inválida (${response.status}) desde ${url}`);
        error.status = 502;
        throw error;
    }

    return await response.json();
}

async function runExecution() {
    const correlationId = crypto.randomUUID();

    // Fase 1: Obtener muestra y features desde acquisition-service
    const sample = await postJson(process.env.ACQUISITION_URL, {});

    // Fase 2: Solicitar predicción a prediction-service
    const predictionResult = await postJson(process.env.PREDICTION_URL, {
        features: sample.features,
        meta: {
            dataId: sample.dataId,
            featureCount: sample.featureCount,
            source: "orchestrator",
            correlationId: correlationId
        }
    });

    return {
        dataId: sample.dataId,
        predictionId: predictionResult.predictionId,
        prediction: predictionResult.prediction,
        timestamp: predictionResult.timestamp
    };
}

module.exports = {
    runExecution
};
