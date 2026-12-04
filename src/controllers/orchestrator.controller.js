const orchestratorService = require("../services/orchestrator.service");

// Comprobar el estado del microservicio
function health(req, res) {
    res.status(200).json({
        status: "ok",
        service: "orchestrator-service"
    });
}

// Ejecutar el flujo completo de adquisición y predicción
async function execute(req, res) {
    try {
        const result = await orchestratorService.runExecution();
        res.status(200).json(result);
    } catch (error) {
        console.error(error);

        res.status(error.status || 500).json({
            error: error.status
                ? error.message
                : "Error inesperado en el orquestador"
        });
    }
}

module.exports = {
    health,
    execute
};
