class Vehiculo {
    constructor(marca, modelo, año){
    this.marca = marca;
    this.modelo = modelo;
    this.año = año;
    
    }
    obtenerDetalles(){
        console.log(`Los datos del vehiculo son los singuientes: "
        Marca: ${this.marca} 
        Modelo: ${this.modelo}
        Año: ${this.año}`);
    }
}

class Coche extends Vehiculo {
    constructor(marca, modelo, año, numeroPuertas){
        super(marca, modelo, año);
        this.numeroPuertas = numeroPuertas;
    };
    obtenerDetalles(){
        super.obtenerDetalles();
        console.log("No. puertas: ",this.numeroPuertas)
    };
}

class Moto extends Vehiculo {
    constructor(marca, modelo, año, cilindraje){
        super(marca, modelo, año);
        this.cilindraje = cilindraje;
    }
    obtenerDetalles(){
        super.obtenerDetalles();
        console.log(`Cilindraje: ${this.cilindraje}`)
    };
}

const auto1 = new Coche ("Chevrolet", 2018, "EVJ504", 4)
const moto1 = new Moto ("Honda", 2022, "HIV739", 200)

auto1.obtenerDetalles();
moto1.obtenerDetalles();