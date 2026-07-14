var conexion = new Mongo("mongodb+srv://notemind26_db_user:16282225@cluster01.6z2oyiw.mongodb.net/");
var db = conexion.getDB("vetSena");

print("================================");
print("CONEXION EXITOSA");
print("================================");

print("CONSULTA 1 - LOGIN");

var usuario = db.clientes.findOne({
    correo: "carlos@email.com"
});

if(usuario){
    print("Acceso permitido");
}else{
    print("Usuario no encontrado");
}

print("CONSULTA 2 - CLIENTE POR ID");

db.clientes.find({
    _id: "cli001"
}).forEach(printjson);

print("CONSULTA 3 - TODOS LOS CLIENTES");

db.clientes.find().forEach(printjson);


print("CONSULTA 4 - MENOS DE 10 MASCOTAS");

db.clientes.find({
    "mascotas.9": { $exists: false }
}).forEach(printjson);

print("CONSULTA 5 - FILTRO POR CORREO");

db.clientes.find({
    correo: /email\.com/
}).forEach(printjson);

print("CONSULTA 6 - ACTUALIZAR PERFIL");

db.clientes.updateOne(
    { _id: "cli001" },
    {
        $set: {
            telefono: "3110002233"
        }
    }
);

print("Perfil actualizado");


print("CONSULTA 7 - NUEVA ANIDACION");

db.clientes.updateOne(
    { _id: "cli001" },
    {
        $push: {
            mascotas: {
                mascota_id: "mas003",
                nombre: "Luna",
                especie: "Perro"
            }
        }
    }
);

print("Mascota agregada");

print("CONSULTA 8 - MASCOTAS DE CARLOS");

db.clientes.find(
    { _id: "cli001" },
    { mascotas: 1 }
).forEach(printjson);

print("CONSULTA 9 - PERROS");

db.clientes.find({
    "mascotas.especie": "Perro"
}).forEach(printjson);


print("CONSULTA 10 - ELIMINAR MASCOTA");

db.clientes.updateOne(
    { _id: "cli001" },
    {
        $pull: {
            mascotas: {
                mascota_id: "mas003"
            }
        }
    }
);

print("Mascota eliminada");