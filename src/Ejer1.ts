class Empleado {
    private name: string;
    private salarioBase: number;
    private horasTrabajadas: number;

    constructor(name: string, salarioBase: number, horasTrabajadas: number) {
        this.name = name;
        this.salarioBase = salarioBase;
        this.horasTrabajadas = horasTrabajadas;
    }

    calcularSalarioTotal(): number {
        const tarifaFija = 20; 
        return this.salarioBase + (this.horasTrabajadas * tarifaFija);
    }       
}
const empleado1 = new Empleado("Mari", 1000, 40);
console.log("El salario total es de:", empleado1.calcularSalarioTotal());
