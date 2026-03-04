"use strict";
//4. Crear una clase Libro con los atributos titulo, autor y numeroPaginas. Instanciar al menos dos objetos y mostrar la información de cada uno utilizando un método.
Object.defineProperty(exports, "__esModule", { value: true });
class Libro {
    constructor(titulo, autor, numeroPaginas) {
        this.titulo = titulo;
        this.autor = autor;
        this.numeroPaginas = numeroPaginas;
    }
    mostrarInformacion() {
        console.log("Título: " + this.titulo);
        console.log("Autor: " + this.autor);
        console.log("Número de páginas: " + this.numeroPaginas);
    }
}
const libro1 = new Libro("Cien años de soledad", "Gabriel García Márquez", 417);
const libro2 = new Libro("Don Quijote de la Mancha", "Miguel de Cervantes", 863);
libro1.mostrarInformacion();
console.log("-^^-----^^----^^----^^-------^^--");
libro2.mostrarInformacion();
//# sourceMappingURL=Ejer4.js.map