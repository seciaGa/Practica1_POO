"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Empleado {
    constructor(name, salarioBase, horasTrabajadas) {
        this.name = name;
        this.salarioBase = salarioBase;
        this.horasTrabajadas = horasTrabajadas;
    }
    calcularSalarioTotal() {
        const tarifaFija = 20;
        return this.salarioBase + (this.horasTrabajadas * tarifaFija);
    }
}
const empleado1 = new Empleado("Mari", 1000, 40);
console.log("El salario total es de:", empleado1.calcularSalarioTotal());
//# sourceMappingURL=Ejer1.js.map