let header = document.querySelector("header")
let logo = document.querySelector(".logo")
let banner = document.querySelector(".banner")
let carrito = document.getElementById("carrito")
let linkRecomendados = document.querySelector(".link-bebidas")

let platos = document.createElement('DIV')
    platos.classList.add('platos')

let imagenesPlatos = document.querySelectorAll(".foto-plato")

let recomendados = document.querySelector(".lista-recomendados");

let navp = document.querySelectorAll(".nav-p")
let carta = document.getElementById('carta')
let vertical ;

let platosTotalObject = null;
let platosObject = null;
let numeroPlatos = null;
let numeroSlides = 0;
let navPlatos = 0;
let categoriaActual = 1;

let links = document.querySelectorAll(".link-bebidas");
for(const link of links){
    link.addEventListener('click', (e)=>{
        e.preventDefault();
    })
}

async function consultarAPI(){
    const respuesta = await fetch('/api/productos');
    if(!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
    return respuesta.json();
}

async function main() {
    const pantallaCarga = document.getElementById('pantalla-carga');

    try {
        platosTotalObject = await consultarAPI();
    } catch (error) {
        console.error(error);
        mostrarErrorCarta();
    }

    setTimeout(() => {
        pantallaCarga.style.display = 'none';
    }, 600);

    if(!platosTotalObject) return;

    iniciarApp();
    window.addEventListener('scroll',scrollVentana);
}

function mostrarErrorCarta(){
    const mensaje = document.createElement('P');
        mensaje.classList.add('error-carta');
        mensaje.textContent = 'No pudimos cargar la carta. Inténtalo de nuevo en unos minutos.';
    carta.appendChild(mensaje);
}

main();

//* UTILIDADES
function formatearPrecio(valor){
    return Number(valor).toFixed(2);
}

// Devuelve solo los extras elegidos, por ejemplo: "Ají x1, Chifles x2"
function listarExtras(extras){
    return Object.entries(extras || {})
        .filter(([, cantidad]) => Number(cantidad) > 0)
        .map(([nombre, cantidad]) => `${nombre.trim()} x${cantidad}`)
        .join(', ');
}

//* IMAGENES
const IMAGEN_POR_DEFECTO = 'build/img/piscis-logo2.png';

const FOTOS_PLATOS = [
    'Almejas Acebichadas (1_2 doc.)', 'Causa Acebichada', 'Causa Mar y Tierra',
    'Cebiche Clásico', 'Cebiche Guerrero', 'Cebiche Hawaiano', 'Cebiche Mixto',
    'Cebiche de Conchas Negras', 'Cebiche de Mariscos', 'Cebiche de Pescado',
    'Cebiche sin Ají', 'Chicharron Mixto', 'Chicharrón de pescado', 'Chicharrón de pollo',
    'Conchitas a la Parmesana', 'Conchitas al natural (1_2 doc.)', 'El Cebiche de Javier',
    'Festival de Causas', 'Leche de Pantera', 'Leche de Tigre Crocante',
    'Leche de Tigre Power', 'Pulpo al Olivo', 'Tiradito Clásico', 'Tiradito a Dos Ajíes'
];

const fotosLocales = {
    'pisco sour': 'build/img/fotos-bebidas/piscoSour.png',
    'manzanilla': 'build/img/fotos-bebidas/manzanilla.png',
    'maracuya': 'build/img/fotos-bebidas/maracuya.png',
    'pilsen 350ml': 'build/img/fotos-bebidas/pilsen.png'
};
for(const foto of FOTOS_PLATOS){
    fotosLocales[normalizarNombre(foto)] = `build/img/svgs-platos/${encodeURIComponent(foto)}.svg`;
}

// Quita tildes, mayusculas y simbolos para comparar nombres
function normalizarNombre(nombre){
    return nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

// Prioridad: foto del proyecto, luego Google Drive y por ultimo el logo
function obtenerImagen(nombre, link){
    const fotoLocal = fotosLocales[normalizarNombre(nombre)];
    if(fotoLocal) return fotoLocal;

    const drive = `${link}`.match(/\/file\/d\/(.*?)\/view/);
    if(drive) return `https://drive.google.com/thumbnail?id=${drive[1]}&sz=w600`;

    return IMAGEN_POR_DEFECTO;
}

function crearImagen(nombre, link){
    const img = document.createElement('IMG');
        img.loading = 'lazy';
        img.alt = nombre;
        img.addEventListener('error', ()=>{ img.src = IMAGEN_POR_DEFECTO; }, { once: true });
        img.src = obtenerImagen(nombre, link);
    return img;
}

let cuadroCarrito = document.getElementById('contenido-carrito');
let infoPedido = document.getElementById('info-pedido');
let botonCerrar = document.getElementById('boton-cerrar');
let fondoOscuro = document.getElementById('fondo-oscuro');

let arregloDePlatosStorageRecuperado = sessionStorage.getItem('Platos');
    arregloDePlatosStorageRecuperado = JSON.parse(arregloDePlatosStorageRecuperado); //convertir a arreglo


let arregloDePlatosStorage = (arregloDePlatosStorageRecuperado != null) ? arregloDePlatosStorageRecuperado : [] ;

function activarDesactivarCarrito(){ 
    if(cuadroCarrito.classList.contains('inactivo')){
        cuadroCarrito.classList.remove('inactivo');
    }else{
        cuadroCarrito.classList.add('inactivo');
    }
    fondoOscuro.classList.toggle('inactivo');
    cantidadEnCarrito()
}

botonCerrar.addEventListener('click',()=>{
    
    if(!header.classList.contains('header-scroll')){
        botonCerrar.classList.add('boton-cerrar--Pos1');
        if( botonCerrar.classList.contains('boton-cerrar--Pos2') ){
            botonCerrar.classList.remove('boton-cerrar--Pos2');
        }
    }else{
        botonCerrar.classList.add('boton-cerrar--Pos2');
        if(botonCerrar.classList.contains('boton-cerrar--Pos1')){
            botonCerrar.classList.remove('boton-cerrar--Pos1');
        }
    }
    cuadroCarrito.classList.toggle('inactivo');
    fondoOscuro.classList.toggle('inactivo');
    cantidadEnCarrito()
});

document.querySelector('.boton--cerrarCarrito').addEventListener('click',()=>{
    cuadroCarrito.classList.toggle('inactivo');
    fondoOscuro.classList.toggle('inactivo');
    cantidadEnCarrito()
})

function botonCarrito(){
    carrito.addEventListener('click',()=>{
        contenidoCarrito();
        botones_borrar();
        activarDesactivarCarrito();

    });
}

function contenidoCarrito(){
    vaciarCarrito();
    let precioTotal = 0;
    let i = 0; //contador para asignar id a cada plato

    arregloDePlatosStorageRecuperado = sessionStorage.getItem('Platos') ;
    if(arregloDePlatosStorageRecuperado != null) {
        arregloDePlatosStorageRecuperado = JSON.parse(arregloDePlatosStorageRecuperado);
        arregloDePlatosStorageRecuperado.forEach((platoRecuperado)=>{
            agregarPlatoAlCarrito(platoRecuperado, i);
            precioTotal+= Number(platoRecuperado.precio)*platoRecuperado.cantidad;
            i++;
        });
    }
    
    let total=document.createElement('P')
        total.classList.add('precioTotal');
        total.innerHTML = formatearPrecio(precioTotal);
    infoPedido.appendChild(total);

    let mensajeVacio = document.createElement('DIV')
        mensajeVacio.id = "carritoVacio"
        mensajeVacio.classList.add('alerta')
        mensajeVacio.classList.add('alerta--roja')
        mensajeVacio.classList.add('alerta--abajo')
        mensajeVacio.classList.add('inactivo')
    let p = document.createElement('P');
        p.textContent = "Carrito Vacio!";
    mensajeVacio.appendChild(p)
    infoPedido.appendChild(mensajeVacio)                    

}

function vaciarCarrito(){
    while(infoPedido.children[1]){
        infoPedido.removeChild(infoPedido.children[1]);
    }
}

function agregarPlatoAlCarrito(objeto, id){
    let platoCarrito = document.createElement('DIV');
    platoCarrito.classList.add("plato-carrito");
    platoCarrito.id = `${objeto.id}`;
    let nombre = document.createElement('P');
        nombre.classList.add('nombrePlatoEnCarrito');
    let cantidad = document.createElement('P');
        cantidad.classList.add('cantidadPlato')
        cantidad.textContent = objeto.cantidad;

    const extras = listarExtras(objeto.extra);
    nombre.innerHTML = extras ? `${objeto.nombre} <br>(${extras})` : objeto.nombre;

    let precio = document.createElement('P');
        precio.innerHTML = formatearPrecio(objeto.precio * objeto.cantidad);

    let botonEliminarPlato = document.createElement('I');
        botonEliminarPlato.classList.add('botonEliminarPlato');
        botonEliminarPlato.innerHTML = "<span class='material-symbols-outlined'>delete</span>"; 

    platoCarrito.appendChild(nombre);
    platoCarrito.appendChild(cantidad)
    platoCarrito.appendChild(precio);
    platoCarrito.appendChild(botonEliminarPlato);

    infoPedido.appendChild(platoCarrito);   
}


function botonesAddPlato(){
    
    let botonesAdd = document.querySelectorAll(".boton--agregar--plato");
    
    let botonesAddRecomendados = document.querySelectorAll(".boton__agregar--recomendado");
    for(const boton of botonesAddRecomendados){
        boton.addEventListener('click',()=>{
            let info = boton.closest('.descripcion-recomendado')
            let nombre = info.querySelector('.nombre--recomendado').textContent;
            let precio = info.querySelector('.precio--recomendado').textContent;
            let id = Number(info.id);

            let seEncuentraEnStorage = comprobarExistencia(id);
            if(!seEncuentraEnStorage){
                let recomendadoDeOrden = {
                    nombre: nombre,
                    precio: precio,
                    id: id,
                    cantidad: 1,
                    modificado : false
                }
                arregloDePlatosStorage.push(recomendadoDeOrden);
            }
            
            sessionStorage.setItem('Platos',JSON.stringify(arregloDePlatosStorage))    
            mensajePlatoAgregado();
            cantidadEnCarrito()
        })
    }

    for (const botonAdd of botonesAdd) {
        botonAdd.addEventListener('click',()=>{
            let infoPlato = botonAdd.closest('.detalles-plato'); //padre del boton donde estaran el nombre y precio
            let nombrePlato = infoPlato.querySelector('.titulo-plato').textContent;
            let precioPlato = infoPlato.querySelector('.precio--plato').textContent;
            let idDePlato = botonAdd.closest('.plato').dataset.idplato;
                idDePlato = Number(idDePlato);
            
            let seEncuentraEnStorage;
                seEncuentraEnStorage = comprobarExistencia(idDePlato);

            if(!seEncuentraEnStorage){
                var platoDeOrden = {
                    nombre: nombrePlato,
                    precio: precioPlato,
                    id: idDePlato,
                    cantidad: 1,
                    modificado: false
                }
                arregloDePlatosStorage.push(platoDeOrden);
            }

            sessionStorage.setItem('Platos',JSON.stringify(arregloDePlatosStorage));    
            mensajePlatoAgregado();
            cantidadEnCarrito()
        })   
    }
}

function comprobarExistencia(idABuscar){
    for(const plato of arregloDePlatosStorage){
        if( plato.id == idABuscar && plato.modificado == false){
            plato.cantidad += 1;
            return true;
        }
    }
    return false;
}

function cambiarBebidasPlatos(){

    linkRecomendados.addEventListener('click',()=>{
        let textoActual = linkRecomendados.children[0].textContent;
        linkRecomendados.children[0].textContent = alternarTexto(textoActual);

        alternarTituloMain();
        alternarTituloRecomendados();

        let navBebidas = document.getElementById('nav-bebidas');
        let navPlatos = document.getElementById('nav-platos');

        if(navBebidas.classList.contains('inactivo')){ 
            //se activara nav de bebidas
            borrarSub();
            let p = document.getElementById('6');
                p.classList.add('nav-active');
            filtrarPlatos(6, platos, 1)
            navBebidas.classList.remove('inactivo');
            navPlatos.classList.add('inactivo');

            // se activaran los recomendados de Platos:
            mostrarRecomendados('platos');
        }else{
            //se activara nav de platos
            borrarSub();
            let p = document.getElementById('1');
                p.classList.add('nav-active');
            filtrarPlatos(1, platos, 1);
            navBebidas.classList.add('inactivo');
            navPlatos.classList.remove('inactivo')

            // se activaran los recomendados de Bebidas:
            mostrarRecomendados('bebidas');
        }
        window.scrollTo({
            top: 350,
            behavior: 'smooth'
        });
    });
}

function alternarTexto(texto){
    if(texto == 'PLATOS'){
        return 'BEBIDAS';
    }else{
        return 'PLATOS'
    }
}
function alternarTituloMain(){
    let tituloPlato = document.getElementById('titulo_platos');
    if(tituloPlato.textContent == 'Platos a la carta'){
        tituloPlato.textContent = 'Bebidas Disponibles'
    }else{
        tituloPlato.textContent = 'Platos a la carta';
    }
}
function alternarTituloRecomendados(){
    let tituloRecomendados = document.getElementById('titulo-recomendados')
    if(tituloRecomendados.textContent == 'Bebidas Recomendadas'){
        tituloRecomendados.textContent = 'Platos Recomendados';
    }else{
        tituloRecomendados.textContent = 'Bebidas Recomendadas'
    }
}


function botones_borrar(){
    let botonesBorrar = document.querySelectorAll(".botonEliminarPlato")
    botonesBorrar.forEach((botonBorrar)=>{
        botonBorrar.addEventListener('click', ()=>{
            
            const platoABorrar = botonBorrar.parentNode;
            const indice = arregloDePlatosStorage.findIndex(plato => String(plato.id) === platoABorrar.id);
            if(indice === -1) return;

            let timeDelay = 0;
            if(arregloDePlatosStorage[indice].cantidad == 1){
                arregloDePlatosStorage.splice(indice,1);
                platoABorrar.classList.add('animacionBorrar');
                timeDelay = 1100;
            }else{
                arregloDePlatosStorage[indice].cantidad--;
            }
            cantidadEnCarrito();

            sessionStorage.setItem('Platos',JSON.stringify(arregloDePlatosStorage))
            setTimeout(() => {
                contenidoCarrito();
                botones_borrar();
            }, timeDelay);
            
        });
    })
}

function iniciarApp(){
    console.log("Iniciando APP");
    
    let listaDePlatos = generarTotalDePlatos(platosTotalObject);
    let listaDeRecomendados = generarRecomendados('bebidas');
    let sizeWindow = window.innerHeight/1.1;

    // se selecciona a todos los elementos con clase ".foto-plato"
    imagenesPlatos = document.querySelectorAll(".foto-plato");

    // hacemos que listaDePlatos pueda ser iterable, con children, se usara en las funciones de scroll
    platos = listaDePlatos.children;
    // recomendados = recomendados.children;
    recomendados = listaDeRecomendados.children;
     
    //!NUEVA FUNCION DE FILTRADO
    filtrarPlatos(1, platos, 1);
    scrollAnimation(platos,sizeWindow);
    scrollAnimation(recomendados,sizeWindow);
    popEffect(imagenesPlatos, sizeWindow);
    accionCategoriaPlatos();
    botonesAddPlato();
    botonAddPlatoMod();
    botonesModPlato();
    botonCarrito();
    cambiarBebidasPlatos();
    cantidadEnCarrito();
}

function setearInactivo(platos){
    for(let i=0; i<platos.length;i++){
        if(!platos[i].classList.contains('inactivo')){
            platos[i].classList.add('inactivo');
        } 
    }
}

function filtrarPlatos( categoria, platos , slideActual, modSlides){
    
    let arregloPlatosMismaCat = [];
    slideActual = 4 * (slideActual - 1); 

    let contadorCategoria = 0;
    for(let i=0; i< platos.length; i++){
        if(Number(platos[i].dataset.categoria) == categoria) {
            contadorCategoria++;
            arregloPlatosMismaCat.push(platos[i]);
        }     
    } 
    
    setearInactivo(platos);
    
    for(let i=slideActual; i< slideActual+4; i++){   
        if(i == contadorCategoria) break; // despues de esto ya no existen mas platos
        if(arregloPlatosMismaCat[i].classList.contains('inactivo')){
            arregloPlatosMismaCat[i].classList.remove('inactivo');
        }
    }
    if(modSlides != false){
        borrarSlides();
        let numeroSlides = contadorCategoria/4;
        numeroSlides = Math.ceil(numeroSlides);
        navPlatos = slidesPlatos(numeroSlides);
        carta.appendChild(navPlatos);
        accionBotonesNavPlatos();
    }

}

function borrarSlides(){
    let navAborrar = document.querySelector(".nav--platos");
    if(navAborrar){
        navAborrar.remove();
    }
}

function mostrarRecomendados(seccion){
    for(const recomendado of document.querySelectorAll('.recomendado')){
        recomendado.classList.toggle('inactivo', recomendado.dataset.seccion != seccion);
    }
}

function generarRecomendados( seccion ){
    let cat = ['1','3','2','4','6','7','8','9'];
    for(const categoria of cat){
        let recomendado = crearRecomendado( categoria, platosTotalObject );
        if(recomendado) recomendados.appendChild(recomendado);
    }
    mostrarRecomendados(seccion);

    return recomendados;
}

function crearRecomendado( categoria, arregloObjetos){
    let recomendadoACrear;

    for(const objeto of arregloObjetos ){
        if(objeto.CATEGORIA == categoria){
            recomendadoACrear = objeto;
            break;
        }
    }

    if(!recomendadoACrear) return null; // categoria sin productos

    let tipo;
    if(recomendadoACrear.CATEGORIA == '6') tipo = 'BAR';
    if(recomendadoACrear.CATEGORIA == '7') tipo = 'INFUSIONES';
    if(recomendadoACrear.CATEGORIA == '8') tipo = 'REFRESCANTES';
    if(recomendadoACrear.CATEGORIA == '9') tipo = 'CERVEZAS';

    if(recomendadoACrear.CATEGORIA == '1') tipo = 'ENTRADAS';
    if(recomendadoACrear.CATEGORIA == '3') tipo = 'PERÚ';
    if(recomendadoACrear.CATEGORIA == '2') tipo = 'KIDS';
    if(recomendadoACrear.CATEGORIA == '4') tipo = 'AUTOR';

    
    let recomendado = document.createElement('DIV');
        recomendado.classList.add('recomendado');
        recomendado.dataset.seccion = Number(categoria) >= 6 ? 'bebidas' : 'platos';

    let titulo = document.createElement('H3');
        titulo.classList.add("titulo-recomendado");
        titulo.textContent = `${tipo}`;

    let cuadro = document.createElement('DIV'); 
        cuadro.classList.add('cuadro-recomendado');

    let img = crearImagen(recomendadoACrear.NOMBRE, recomendadoACrear.LINKIMAGEN);

    let descripcion = document.createElement('DIV');
        descripcion.classList.add('descripcion-recomendado');   
        descripcion.id = recomendadoACrear.ID;
    
    let h3 = document.createElement('H3')
        h3.classList.add('nombre--recomendado');
        h3.textContent = `${recomendadoACrear.NOMBRE}`;
    
    let p = document.createElement('P');
        p.classList.add('precio');
        p.classList.add('precio--recomendado');
        p.textContent= formatearPrecio(recomendadoACrear.PRECIO);   
    
    let button = document.createElement('BUTTON');
        button.classList.add('boton');
        button.classList.add('boton--agregar');
        button.classList.add('boton__agregar--recomendado');
        button.textContent= 'Agregar';

    descripcion.appendChild(h3);
    descripcion.appendChild(p);
    descripcion.appendChild(button);

    cuadro.appendChild(img);
    cuadro.appendChild(descripcion);

    recomendado.appendChild(titulo);
    recomendado.appendChild(cuadro);

    return recomendado;
}

//* CUADRO MODIFICAR
let cuadroModificarPlato = document.querySelector(".cuadroModPlato");

let idPlatoMod = 1;
for(const plato of arregloDePlatosStorage){
    if(plato.modificado) idPlatoMod = Math.max(idPlatoMod, Number(plato.id.replace('MOD','')) + 1);
}

function botonAddPlatoMod(){
    let botonAddModificado = document.querySelector(".boton--agregar--platoMod");
    botonAddModificado.addEventListener('click',()=>{
        let infoPlatoModificado =  botonAddModificado.closest(".cuadroModPlato");
        
        let nombrePlato = infoPlatoModificado.querySelector(".cuadroModPlato_nombre").textContent;
        let precioPlato = infoPlatoModificado.querySelector(".precioMod").textContent; 
        let extrasPlato = infoPlatoModificado.querySelectorAll(".nombre-extra");
        let cantidadesExtra = infoPlatoModificado.querySelectorAll(".cantidad");
        let idPlato = infoPlatoModificado.id;
            idPlato = Number(idPlato)
        let extras = {}

        for(let i = 0; i<extrasPlato.length; i++){
            extras[extrasPlato[i].firstChild.textContent] = cantidadesExtra[i].textContent;
        }
        
        let tokenPlatoMod = `MOD${idPlatoMod}`

        var platoDeOrden = {
            nombre: nombrePlato,
            precio: precioPlato,
            extra: extras,
            id : tokenPlatoMod,
            cantidad: 1,
            modificado : true
        }
        arregloDePlatosStorage.push(platoDeOrden);
            
        sessionStorage.setItem('Platos',JSON.stringify(arregloDePlatosStorage));


        cerrarAbrirCuadroDeModificar();
        cantidadesACero()
        mensajePlatoAgregado();
        cantidadEnCarrito()
        idPlatoMod++;
    })
}

function botonesModPlato(){
    let botonMod = document.querySelectorAll(".boton--personalizar");
    botonMod.forEach((boton)=>{
        boton.addEventListener('click',()=>{
            cerrarAbrirCuadroDeModificar();
            
            detallesPlato = boton.closest(".detalles-plato");
            id = boton.closest(".plato").dataset.idplato;
            id = Number(id)
            nombre = detallesPlato.children[0].textContent;
            descripcion = detallesPlato.children[1].textContent;
            precio = detallesPlato.querySelector(".precio--plato").textContent;
            urlImagen = boton.closest(".plato").firstChild.firstChild.src;
            llenarCuadroModificarPlato(nombre,descripcion,precio,urlImagen, id);
        });
    });

    accionCancelarModificar();
}

function llenarCuadroModificarPlato(nombre,descripcion,precio,urlImagen, id){
    let cuadro = document.querySelector(".cuadroModPlato");
        cuadro.id = id;
    let imagen = document.querySelector(".img_cuadro")
        imagen.src = urlImagen
    let nombrePlato = document.querySelector(".cuadroModPlato_nombre")
        nombrePlato.textContent = nombre
    let descripcionPlato = document.querySelector(".cuadroModPlato_descripcion")
        descripcionPlato.textContent = descripcion
    let precioCuadro = document.querySelector(".cuadroModPlato_precio").firstChild
        precioCuadro.textContent = precio
    let precioModificado = document.querySelector(".precioMod");
        precioModificado.textContent = precio
}

let botonCancelarModificar = document.querySelector(".boton--cancelar")
function accionCancelarModificar(){
    botonCancelarModificar.addEventListener('click',()=>{
        cerrarAbrirCuadroDeModificar()
        cantidadesACero();
    })
}

function cantidadesACero(){
    let cantidades = document.querySelectorAll(".cantidad");
        cantidades.forEach((cantidad)=>{
            cantidad.textContent = 0;
        })
}

function cerrarAbrirCuadroDeModificar(){
    cuadroModificarPlato.classList.toggle("modPlato-inactivo");
    botonCerrar.classList.toggle("inactivo");
    fondoOscuro.classList.toggle("fondo-oscuro--modPlato");
    fondoOscuro.classList.toggle("inactivo");
}

function funcionalidadCantidad(){
    let botonMas = document.querySelectorAll(".mas");
    let botonMenos = document.querySelectorAll(".menos");
    botonMas.forEach((boton)=>{
        boton.addEventListener('click',()=>{
            let precioDelExtra = boton.closest(".extra").querySelector('SPAN')
                precioDelExtra = parseFloat(precioDelExtra.textContent)

            cantidad = parseInt(boton.parentElement.children[1].textContent)
            if(cantidad<10){
                cantidad++;
                actualizarPrecioNuevo( precioDelExtra);
            }
            boton.parentElement.children[1].textContent = cantidad;
        });
    })
    botonMenos.forEach((boton)=>{
        boton.addEventListener('click',()=>{
            let precioDelExtra = boton.closest(".extra").querySelector('SPAN')
                precioDelExtra = -1 * parseFloat(precioDelExtra.textContent)

            cantidad = parseInt(boton.parentElement.children[1].textContent)
            if(cantidad > 0) {
                cantidad--
                actualizarPrecioNuevo( precioDelExtra);
            };
            boton.parentElement.children[1].textContent = cantidad;
        });
    })

}
funcionalidadCantidad();

function actualizarPrecioNuevo( precioDelExtra ){
    let elementoPrecioModificado = document.querySelector(".precioMod");
    let precioModificado= parseFloat(elementoPrecioModificado.textContent)

    elementoPrecioModificado.textContent = formatearPrecio(precioModificado + precioDelExtra);
}

//FUNCIONES 

let cantidadCarritoSimbolo = document.querySelector('.carrito__cantidadSimbolo')

function cantidadEnCarrito(){
    let cantidad = 0;
    for(const plato of arregloDePlatosStorage){
        cantidad += Number(plato.cantidad);
    }

    if(cantidad == 0){
        cantidadCarritoSimbolo.classList.add('inactivo');
    }else{
        if(cantidadCarritoSimbolo.classList.contains('inactivo')){
            cantidadCarritoSimbolo.classList.remove('inactivo');
        }
        cantidadCarritoSimbolo.textContent = cantidad;
    }
}

//?EFECTO DE SUBRAYADO Y ACCION DE CADA BOTON CATEGORIA DE CARTA
function accionCategoriaPlatos(){
    for(const p of navp ){
        p.addEventListener('click',()=>{
            borrarSub();
            p.classList.add('nav-active');
            let tipo = Number(p.id);
 
            //!NUEVA FUNCION FILTRAR PLATOS
            filtrarPlatos(tipo, platos,1);

            let sizeWindow = window.innerHeight/1.1 ;
            scrollAnimation(platos, sizeWindow);

            imagenesPlatos = document.querySelectorAll(".foto-plato");
            popEffect(imagenesPlatos, sizeWindow);
        })
    }
}

function popEffect(imagenesPlatos,sizeWindow){
        
    for (const elemento of imagenesPlatos) {
        let posElemento = elemento.getBoundingClientRect().top;
        if(posElemento < sizeWindow){
                elemento.classList.add('animacionPop');
        }
    }
}

function scrollAnimation(elementos, sizeWindow){
    for(let i=0; i<elementos.length;i++){
        let posElemento = elementos[i].getBoundingClientRect().top;
        if(posElemento < sizeWindow){
            elementos[i].classList.add('animacionAparecer');
        }
    }
}

function scrollBanner(e){ // scroll de banner
    if(e <93){
        header.classList.add("header-scroll");
        logo.classList.add("logo-scroll");
    }else{
        if(header.classList.contains("header-scroll")){
            header.classList.remove("header-scroll");
        }
        logo.classList.remove("logo-scroll");
    }
}

function scrollVentana(){
    //Efecto del scroll (grande-pequeño)
    vertical=  banner.getBoundingClientRect() ;
    scrollBanner(vertical.top); // de banner

    let sizeWindow = window.innerHeight/1.2;
    imagenesPlatos = document.querySelectorAll(".foto-plato");
   
    scrollAnimation(platos,sizeWindow);
    scrollAnimation(recomendados,sizeWindow);
    popEffect(imagenesPlatos, sizeWindow) ;
}

function borrarSub(){
    for(const p of navp ){
        if(p.classList.contains('nav-active')){
            p.classList.remove('nav-active');
        }
    }
}
//}

//?GENERACION TOTAL DE PLATOS
function generarTotalDePlatos(platosObject){
    let platos = document.createElement('DIV');
        platos.classList.add('platos');
    
        for(let i=0; i< Object.keys(platosObject).length; i++){
            const nombre = platosObject[i]["NOMBRE"];
            const precio = platosObject[i]["PRECIO"];
            const descripcion = platosObject[i]["DESCRIPCION"];
            const foto = platosObject[i]["LINKIMAGEN"];
            const categoria = platosObject[i]["CATEGORIA"];
            const idPlato = platosObject[i]["ID"];
            
        
            platoNuevo = crearPlato(nombre,precio,descripcion,foto,categoria, idPlato);
            platos.appendChild(platoNuevo);
        }
    carta.appendChild(platos);
    return platos;
}

function slidesPlatos(numeroSlides){
    let navPlatos = document.createElement('NAV');
        navPlatos.classList.add('nav--platos');

    for(let i=1; i<=numeroSlides; i++){
        let slide = document.createElement('BUTTON');
            slide.classList.add('boton-nav--platos');
            slide.innerHTML = `${i}`;

        navPlatos.appendChild(slide);
    }
    return navPlatos;
}

//! CODIGO PARA GENERAR HMTL Y SUS CLASES CSS
function crearPlato(nombre, precio, descripcion, photo, categoria, idPlato){
    const platoCreado = document.createElement('DIV');
    platoCreado.classList.add("plato");
    platoCreado.classList.add("inactivo");
    platoCreado.dataset.categoria = categoria;
    platoCreado.dataset.idplato = idPlato;

    //-----IMAGEN DE PLATO
    const fotoPlato = document.createElement('DIV');
    fotoPlato.classList.add('foto-plato');
    
    const imgPlato = crearImagen(nombre, photo);
    fotoPlato.appendChild(imgPlato);
    //-----FIN IMAGEN DE PLATO
    
    //*-----DETALLES PLATO
    const detallesPlato = document.createElement('DIV');
    detallesPlato.classList.add('detalles-plato');
    
        const tituloPlato = document.createElement('H3');
        tituloPlato.classList.add('titulo-plato');
        tituloPlato.innerHTML= `${nombre}`;
    
        const descripcionPlato = document.createElement('P');
        descripcionPlato.classList.add('descripcion');
        descripcionPlato.innerHTML= `${descripcion}`;
    
        //-----DIV SEPARAR A BORDES
    
        const divSeparar = document.createElement('DIV');
        divSeparar.classList.add('separar-a-bordes');
    
            // -----------------------------------DIV TO ORDER
            const divToOrder = document.createElement('DIV');
            divToOrder.classList.add('to-order');
    
            const boton_agregar = document.createElement('BUTTON');
            boton_agregar.classList.add('boton');
            boton_agregar.classList.add('boton--agregar');
            boton_agregar.classList.add('boton--agregar--plato');
            boton_agregar.innerHTML = `Agregar`;
    
            const boton_personalizar = document.createElement('BUTTON');
            boton_personalizar.classList.add('boton');
            boton_personalizar.classList.add('boton--personalizar');
            boton_personalizar.innerHTML = `Extras`;
    
            divToOrder.appendChild(boton_agregar);
            const categoriaDeBebidas = [6,7,8,9];
            if( !categoriaDeBebidas.includes( Number(categoria) ) ){
                divToOrder.appendChild(boton_personalizar);
            }
            // -----------------------------------FIN TO ORDER
    
        const precioPlato = document.createElement('P');
        precioPlato.classList.add('precio');
        precioPlato.classList.add('precio--plato');
        precioPlato.innerHTML= formatearPrecio(precio);
    
        divSeparar.appendChild(divToOrder);
        divSeparar.appendChild(precioPlato);
        //-----FIN SEPARAR A BORDES
    
    detallesPlato.appendChild(tituloPlato);
    detallesPlato.appendChild(descripcionPlato);
    detallesPlato.appendChild(divSeparar);
    //*-----FIN DETALLES PLATO
    
    //Agregado todo a un Plato
    platoCreado.appendChild(fotoPlato);
    platoCreado.appendChild(detallesPlato);

    return platoCreado;
}

//? Se usa para vaciar los platos y slides.
function vaciarPlatos(elemento) {
    while(elemento.children[2]){
        elemento.removeChild(elemento.children[2]);
    }
}

//? EVENTOS A CADA BOTON DEL SLIDE
function accionBotonesNavPlatos(){
    for (const boton of navPlatos.children) {
        boton.addEventListener('click',()=>{
            let slideActual = Number(boton.innerHTML);
    
            let sizeWindow = window.innerHeight/1.1;
            imagenesPlatos = document.querySelectorAll(".foto-plato");
            let tipo;
            for(const p of navp ){
                if(p.classList.contains('nav-active')){
                    tipo = Number(p.id);
                }
            }
            filtrarPlatos(tipo,platos,slideActual, false);
            popEffect(imagenesPlatos, sizeWindow);

            window.scrollTo({
                top: 400,
                behavior: 'smooth'
            })
        })
    }
}

function mensajePlatoAgregado(){
    const mensajeAgregado=Swal.mixin({
        toast: true,
        width:400,
        position: "bottom",
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true,
    })
    
    mensajeAgregado.fire({
        icon: "success",
        title: "Plato Agregado a la Orden",
    });
}

function mensajeCarritoVacio(){
    let divMensaje = document.getElementById("carritoVacio");
        divMensaje.classList.toggle("inactivo");

    setTimeout(() => {
        divMensaje.classList.toggle("inactivo");
    }, 2000);

}

//*FUNCIONALIDAD WHATSAPP

async function FuncionalidadOrdenar(){
    let botonOrdenar = document.getElementById("boton__ordenar")
    let botonCerrarForm = document.querySelector(".cerrarForm");
        botonCerrarForm.addEventListener('click', ()=>{
            const formDatos = document.querySelector(".formulario__datos");
                  formDatos.classList.toggle("inactivo");
        });
    
    botonOrdenar.addEventListener('click',  ()=>{

        if( sessionStorage.getItem('Platos') == "[]" || sessionStorage.getItem('Platos') == null){
            mensajeCarritoVacio();
        }else{
            solicitarDatos();
        }
    })
}

FuncionalidadOrdenar();

function solicitarDatos(){
    const formDatos = document.querySelector(".formulario__datos");
          formDatos.classList.toggle("inactivo");
    
    let botonConfirmar = document.querySelector(".boton__confirmar")
    botonConfirmar.addEventListener('click',validarDatos)
    
}

function mostrarErrorFormulario(texto){
    const alertaRoja = document.getElementById("errorForm");
    alertaRoja.querySelector('p').textContent = texto;
    alertaRoja.classList.remove("inactivo");
    setTimeout(() => alertaRoja.classList.add("inactivo"), 2500);
}

function validarDatos(){
    const campos = ['nombre', 'telefono', 'distrito', 'direccion', 'metodoPago'];
    const info = campos.map(id => document.getElementById(id).value.trim());

    if(info.some(dato => !dato)){
        mostrarErrorFormulario('Completa todos los datos');
        return;
    }
    if(!/^\d{9}$/.test(info[1])){
        mostrarErrorFormulario('El teléfono debe tener 9 dígitos');
        return;
    }

    const alertaVerde = document.querySelector(".alerta--verde");
    const botonConfirmar = document.querySelector(".boton__confirmar");
    botonConfirmar.disabled = true; // evita enviar el pedido dos veces
    alertaVerde.classList.remove("inactivo");

    setTimeout(() => {
        enviarOrdenPorWhatsApp(info);
        alertaVerde.classList.add("inactivo");
        botonConfirmar.disabled = false;
        document.querySelector(".formulario__datos").classList.add("inactivo");
    }, 1500);
}

function enviarOrdenPorWhatsApp( info ) {
    // info de la orden del carrito
    const orden = obtenerOrden();

    // Construye el mensaje 
    const mensajeWhatsApp = construirMensajeWhatsApp(orden, info);

    const numeroWhatsApp = '51975384320';
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`;

    window.open(urlWhatsApp, '_blank');
    
}

// Esta función obtiene la información de la orden desde el sessionStorage
function obtenerOrden() {
    const ordenRecuperada = sessionStorage.getItem('Platos');
    return JSON.parse(ordenRecuperada) || [];
}

function convertirATipoOracion(oracion) {
    // Dividir la oración en palabras
  const palabras = oracion.split(' ');

  // Aplicar la lógica para cada palabra
  const palabrasConvertidas = palabras.map(palabra => {
    // Verificar si la palabra no está vacía
    if (palabra.length > 0) {
      // Convertir la palabra: primer carácter a mayúscula, el resto a minúscula
      return palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase();
    } else {
      return ''; // Mantener palabras vacías como están
    }
  });

  // Unir las palabras convertidas en una nueva oración
  const oracionConvertida = palabrasConvertidas.join(' ');

  return oracionConvertida;
}

// Esta función construye el mensaje de la orden para WhatsApp
function construirMensajeWhatsApp(orden, info) {
    let mensaje = '¡Hola! Quiero realizar la siguiente orden:\n';

    orden.forEach((plato, index) => {
        const subtotal = formatearPrecio(plato.precio * plato.cantidad);
        mensaje += `${index + 1}. ${convertirATipoOracion(plato.nombre)} (${plato.cantidad} ud.) - S/ ${subtotal}\n`;

        const extras = listarExtras(plato.extra);
        if (extras) mensaje += `   Extras: ${extras}\n`;
    });
    // Calcula el total de la orden
    const total = orden.reduce((acc, plato) => acc + parseFloat(plato.precio) * plato.cantidad, 0);

    mensaje += `\nTotal: S/ ${formatearPrecio(total)}\n`;
    mensaje += `\nDatos para el envío:`
    mensaje += `\n- Nombre: ${info[0]}`
    mensaje += `\n- Teléfono: ${info[1]}`
    mensaje += `\n- Distrito: ${info[2]}`
    mensaje += `\n- Dirección: ${info[3]}`
    mensaje += `\n- Método de pago: ${info[4]}`
    return mensaje;
}

function validarNumero(input) {
    input.value = input.value.replace(/\D/g, ''); // Eliminar caracteres no numéricos
  }



  