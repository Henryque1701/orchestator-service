const express = require("express");
const orchestratorRoutes = require("./routes/orchestrator.routes");

const app = express();

// Permitir peticiones desde el frontend (CORS)
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }
    next();
});

// Middleware para interpretar peticiones JSON
app.use(express.json());

// Registrar rutas
app.use("/", orchestratorRoutes);

module.exports = app;
