class Libro{
    public titulo: string;
    public autor: string;
    public numeroPaginas: number;
    constructor(titulo: string, autor: string, numeroPaginas: number){
        this.titulo = titulo;
        this.autor = autor;
        this.numeroPaginas = numeroPaginas;
    }

    mostrarInformacion(): void{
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
    