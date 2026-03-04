"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehiculo {
    constructor(marca, modelo, año) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }
    mostrarInformacion() {
        console.log("Marca: " + this.marca);
        console.log("Modelo: " + this.modelo);
        console.log("Año: " + this.año);
    }
}
const miVehiculo = new Vehiculo("Toyota", "Corolla", 2020);
miVehiculo.mostrarInformacion();
//# sourceMappingURL=Ejer3.js.map