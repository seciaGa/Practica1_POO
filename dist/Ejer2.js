"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CuentaBancaria {
    constructor(titular, saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }
    depositar(monto) {
        this.saldo += monto;
        console.log(`Se ha depositado ${monto}. Saldo actual: ${this.saldo}`);
    }
    retirar(monto) {
        if (monto > this.saldo) {
            console.log("Fondos insuficientes para retirar.");
        }
        else {
            this.saldo -= monto;
            console.log(`Se ha retirado ${monto}. Saldo actual: ${this.saldo}`);
        }
    }
    mostrarSaldo() {
        console.log(`El saldo actual de ${this.titular} es: ${this.saldo}`);
    }
}
const cuenta1 = new CuentaBancaria("Carlos", 1000);
cuenta1.mostrarSaldo();
cuenta1.depositar(200);
cuenta1.retirar(20);
cuenta1.mostrarSaldo();
//# sourceMappingURL=Ejer2.js.map