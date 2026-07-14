const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://notemind26_db_user:16282225@cluster01.6z2oyiw.mongodb.net/";

const client = new MongoClient(uri);

async function conectar() {
    try {
        await client.connect();

        console.log("✅ Conexión exitosa");

        const db = client.db("vetSena");

        const clientes = await db
            .collection("clientes")
            .find()
            .toArray();

            console.log(JSON.stringify(clientes, null, 2));

    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
}

conectar();