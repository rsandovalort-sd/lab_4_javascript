class Producto {
    constructor(nombre, precio, marca){
        this.nombre = nombre;
        this.precio = precio;
        this.marca  = marca;
    }
    descripcion(){
        return `Descripción del producto:
        Nombre: ${this.nombre}
        Precio: ${this.precio} 
        Marca: ${this.marca}`
    }
}

class Telefono extends Producto{
    constructor(nombre, precio, marca, almacenamiento, ram){
        super(nombre, precio, marca);
        this.almacenamiento = almacenamiento;
        this.ram = ram;
    }
    descripcion(){
        return super.descripcion() +`
        Almacenamiento: ${this.almacenamiento} 
        Ram: ${this.ram}`
    }
}

class Laptop extends Producto{
    constructor(nombre, precio, marca, procesador, pulgadas){
        super(nombre, precio, marca);
        this.procesador = procesador;
        this.pulgadas = pulgadas;
    }
    descripcion(){
        return super.descripcion() +`
        Procesador: ${this.procesador} 
        Pulgadas: ${this.pulgadas}`
    }
}

const telefono1 = new Telefono("Redmi note 16", 800000, "Xiaomi", "256 Gb", "8 Gb");
const laptop1 = new Laptop("Asus Vivobook 17", 2500000, "Asus", "Intel I-Core 9 14700HS", "15 plg");

console.log(telefono1.descripcion());
console.log(laptop1.descripcion());
