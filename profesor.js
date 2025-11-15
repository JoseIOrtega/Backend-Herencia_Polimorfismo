const Persona=require('./persona');

class Profesor extends Persona{
    constructor(id,nombre,edad,area){
        super(id,nombre,edad);
        this.area=area;
    }
    mostrarInformacion(){
        return `La persona: ${this.nombre} tiene ${this.edad}, su area del conocimiento es: ${this.area}`;
    }
}

module.exports=Profesor;