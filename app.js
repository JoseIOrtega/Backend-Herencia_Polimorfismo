const express=require('express');
const Estudiante = require('./estudiante');
const Profesor = require('./profesor');
const Bicicleta = require('./bicicleta');
const Lancha = require('./lancha');
const Avion = require('./avion');
const app=express();
const puerto=3000;
const estudiante1=new Estudiante(1,'pepe',32,'programación');
const profesor1=new Profesor(1,'pepe',32,'Tecnología');
const bicicleta1=new Bicicleta('Gt','Azul',"cross");
const lancha1=new Lancha('Acuatic','Azul con blanco',"Mediana");
const avion1=new Avion('Pacific','Banco con rojo',"Popayán - Bogotá");
app.get('/estudiante',(req,res)=>{
    res.send(estudiante1.mostrarInformacion());
});
app.get('/profesor',(req,res)=>{
    res.send(profesor1.mostrarInformacion());
});
app.get('/vehiculo/bicicleta',(req,res)=>{
    res.send(bicicleta1.arrancar());
});
app.get('/vehiculo/lancha',(req,res)=>{
    res.send(lancha1.arrancar());
});
app.get('/vehiculo/avion',(req,res)=>{
    res.send(avion1.arrancar());
});
app.listen(puerto,()=>{
    console.log(`Servidor corriendo en http://localhost:${puerto}`);
});