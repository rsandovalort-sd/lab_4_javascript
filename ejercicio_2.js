class Empleado {
    constructor(nombre, edad, salarioBase){
        this.nombre = nombre;
        this.edad = edad;
        this.salarioBase = salarioBase;
    }
    calcularSalario(){
        return "El salario es: ", this.salarioBase;

    }

}

class Gerente extends Empleado{
    constructor(nombre, edad, salarioBase, bonificacion){
        super(nombre, edad, salarioBase)
        this.bonificacion = bonificacion;
    }
    calcularSalario(){
        return super.calcularSalario() + this.bonificacion
    }
}

class Desarrollador extends Empleado{
    constructor(nombre, edad, salarioBase, lenguaje){
        super(nombre, edad, salarioBase)
        this.lenguaje = lenguaje; 
    }
}

const gerente1 = new Gerente ("Carlos", 50, 5000000, 2000000)
const desarrollador1 = new Desarrollador ("Carlos", 50, 5000000, "Python")


console.log(`Este gerente gana el salario base mas la bonificación: ${gerente1.calcularSalario()}`);
console.log(`Este desarrollador gana el salario base: ${desarrollador1.calcularSalario()}`);

