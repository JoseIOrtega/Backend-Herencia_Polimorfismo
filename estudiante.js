const Persona=require('./persona');

class Estudiante extends Persona{
    constructor(id,nombre,edad,carrera){
        super(id,nombre,edad);
        this.carrera=carrera;
    }
    mostrarInformacion(){
        return `La persona: ${this.nombre} tiene ${this.edad}, estudia ${this.carrera}`;
    }
}

module.exports=Estudiante;