const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();

app.use(cors());
app.use(express.json());

const uri = "TU_CADENA_DE_CONEXION";

const client = new MongoClient(uri);

let db;

// Conexión a MongoDB
async function conectarDB() {
    try {
        await client.connect();
        db = client.db("vetSena");

        console.log("✅ MongoDB conectado");
    } catch (error) {
        console.error(error);
    }
}

conectarDB();


// ============================
// GET TODOS LOS CLIENTES
// ============================

app.get("/api/clientes", async (req, res) => {
    const clientes = await db
        .collection("clientes")
        .find()
        .toArray();

    res.json(clientes);
});


// ============================
// GET CLIENTE POR ID
// ============================

app.get("/api/clientes/:id", async (req, res) => {

    const cliente = await db
        .collection("clientes")
        .findOne({
            _id: req.params.id
        });

    res.json(cliente);
});


// ============================
// POST CLIENTE
// ============================

app.post("/api/clientes", async (req, res) => {

    const resultado = await db
        .collection("clientes")
        .insertOne(req.body);

    res.json(resultado);
});


// ============================
// PUT CLIENTE
// ============================

app.put("/api/clientes/:id", async (req, res) => {

    const resultado = await db
        .collection("clientes")
        .updateOne(
            { _id: req.params.id },
            {
                $set: req.body
            }
        );

    res.json(resultado);
});


// ============================
// DELETE CLIENTE
// ============================

app.delete("/api/clientes/:id", async (req, res) => {

    const resultado = await db
        .collection("clientes")
        .deleteOne({
            _id: req.params.id
        });

    res.json(resultado);
});


// PUERTO

app.listen(3000, () => {
    console.log("🚀 Servidor ejecutándose en puerto 3000");
});     