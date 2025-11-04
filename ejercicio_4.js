class Figura{
    constructor(color){
        this.color = color;
    }
    area(){
        return 0
    }

}

class Rectangulo extends Figura{
    constructor(color, base, altura){
        super(color);
        this.base = base;
        this.altura = altura;
    }
    area(){
        return this.altura * this.base;
    }
}

class Circulo extends Figura{
    constructor(color, radio){
        super(color);
        this.radio = radio;
    }
    area(){
        return this.radio**2*3.1416;
    }
}

const rectangulo1 = new Rectangulo("azul", 2, 3)
const circulo1 = new Circulo("azul", 2)

console.log("El área del rectangulo es: ",rectangulo1.area());
console.log("El área del cículo es: ",circulo1.area());