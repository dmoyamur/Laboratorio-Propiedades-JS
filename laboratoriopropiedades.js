console.log ( "\n Ejercicio 1: Libro (Objeto Básico + if)")
function Libro(titulo, autor){
    this.titulo = titulo;
    this.autor = autor;
    this.prestado = false

    this.prestar = function() { 
    if (!this.prestado) { 
        this.prestado = true; 
        console.log(`"${this.titulo}" ha sido prestado.`); 
    }   
    else { 
        console.log(`Error: "${this.titulo}" ya está prestado.`); 
    } 
};
}
let libro1 = new Libro("El código Davinci","Dan Brown");
let libro2 = new Libro("El señor de los anillos","JRR Tolkien");

libro1.prestar();
libro1.prestar();

console.log ( "\n Ejercicio 2: Lista de compras (Array +for)")
function Listacompras(){
    this.productos=[];
    this.agregar = function(producto){
        this.productos.push(producto);
    }
    this.mostrar = function(){
        console.log("Lista de Compras: ");
        for (let i =0; i<this.productos.length;i++){
            console.log((i+1)+". "+this.productos[i]);
        };
    };
};

let lista = new Listacompras();

lista.agregar("Arroz");
lista.agregar("Aceite");
lista.agregar("Yuca");

lista.mostrar();

console.log("\n Ejercicio 3. Reproductor de música")
function Reproductor(){
    this.estado ="Detenido";

    this.play = function() {
        if(this.estado === "Detenido" || this.estado === "Pausado"){
            this.estado = "Reproduciendo";
            console.log ("Reproduciendo Música");
        } else if (this.estado = "Reproduciendo"){
            console.log ("Ya se está reproduciendo música");
        };
    };

    this.pausar = function(){
        if(this.estado === "Reproduciendo"){
            this.estado = "Pausado"
            console.log("Música Pausada")
        }
        else {
            console.log("No hay música reproduciéndose")
        }
    }

    this.detener = function(){
        this.estado === "Detenido";
        console.log("Música Detenida");
    };
}

let miReproductor = new Reproductor();

miReproductor.play();
miReproductor.play();
miReproductor.pausar();
miReproductor.detener();

console.log("\n Ejercicio 4. Carrito de compras con Descuentos")
function Carrito(){
    this.productosCarrito = [];
    this.total = 0;
    
    this.agregarProd = function(nombreProd, precio){
        this.productosCarrito.push({nombreProd:nombreProd, precio:precio});
        this.total += precio;
        console.log("Producto agregado: "+nombreProd+" : "+precio);
    };
    this.calcularDescuento = function(){
        let descuento = 0;
        if (this.total>100){
            this.descuento = this.total*0.1
            console.log ("Esta compra tiene un 10% de descuento: "+this.descuento)
        }
        else if (this.total>50){
            this.descuento = this.total*0.05
            console.log ("Esta compra tiene un 5% de descuento: "+this.descuento)
        }
        else{
            console.log("Esta compra no aplica descuento, el valor a pagar es de: "+this.total);
        }

        let totalapagar = this.total - this.descuento;
        console.log ("El valor total a pagar es de: "+totalapagar);
    };
};

let miCarrito = new Carrito();

miCarrito.agregarProd("Dulce", 50);
miCarrito.agregarProd("Menta", 10);
miCarrito.agregarProd("Pirulito", 50);
miCarrito.agregarProd("Chocorramo", 100);

miCarrito.calcularDescuento();