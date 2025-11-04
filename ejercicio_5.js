class Animal {
    constructor(nombre, edad){
        this.nombre = nombre;
        this.edad = edad;
    }
    emitirSonido(){
        return "No hay animal"
    }
}

class Perro extends Animal{
    constructor(nombre, edad){
        super(nombre, edad)
    }
    emitirSonido(){
        return `${this.nombre} hace guau!`
    }
}

class Gato extends Animal{
    constructor(nombre, edad){
        super(nombre, edad);
    }
    emitirSonido(){
        return `${this.nombre} hace miau!`
    }
}

const perro1 = new Perro("Scooby", 5)
const gato1 = new Gato("Artemis", 5)

console.log(perro1.emitirSonido());
console.log(gato1.emitirSonido());