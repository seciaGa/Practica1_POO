class Vehiculo{
    public marca: string;
    public modelo: string;
    public año: any;
    constructor(marca: string, modelo: string, año: any){
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }

    mostrarInformacion(): void{
        console.log("Marca: " + this.marca);
        console.log("Modelo: " + this.modelo);
        console.log("Año: " + this.año);
    }

}
const miVehiculo = new Vehiculo("Toyota", "Corolla", 2020);
miVehiculo.mostrarInformacion();