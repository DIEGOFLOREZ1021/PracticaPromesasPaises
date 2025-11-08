import { getPais } from "./services/getPaisService.js";
import { getRegion } from "./services/getRegionService.js";

const btn = document.getElementById("userNumber");
const salida = document.getElementById("usuarios");

function getIdFromButton(){
    console.log("-----------------------------");
    console.log("Llamada a la funcionn GET ID FROM BUTTON" );
    console.log("-----------------------------");

    const input = prompt("Introduce un nuevo numero de usuarios:");
    const id = Number(input);
    if(Number.isNaN(id)){
        alert("No has introducido un numero valido");
        return;
    }
    return id;
}

async function mostrarais(id){
    console.log("-----------------------------");
    console.log("Llamada a la funcion MOSTRAR PAIS" );
    console.log("-----------------------------");

    try{
        const pais = await getPais(id);
        console.log(pais,'empleado');
        salida.textContent = 'El pais buscado es: '+pais;
    }catch(error){
        console.log(error,'ERROR');
        salida.textContent=error;
    }
}

function mostrarPais(id){
    console.log("-----------------------------");
    console.log("Llamada a la funcion MOSTRAR PAIS" );
    console.log("-----------------------------");
    getPais(id)
        .then((pais)=>{
            console.log("PROMISE RESOLVE, PASO POR EL THEN");
            console.log(pais,'empleado');
            salida.textContent = 'El pais buscado es: '+pais;
        })
        .catch((error)=>{
            console.log("PROMISE REJECT, PASO POR EL CATCH");
            console.log(error,'ERROR');
            salida.textContent=error;
        })
}

function mostrarPaisYRegion(id){
    console.log("-----------------------------");
    console.log("Llamada a la funcion MOSTRAR PAIS Y REGION" );
    console.log("-----------------------------");

    Promise.all([getPais(id), getRegion(id)])
    .then(([pais,region])=>{
        console.log("PROMISE RESOLVE, PASO POR EL THEN");
        console.log(pais,'pais');
        console.log(region,'region');
        const p = document.createElement("p");
        p.textContent = "El pais buscado es: "+pais+" y hace parte de la region: "+region;
        salida.replaceChildren(p);
    })
    .catch((error)=>{
        console.log("PROMISE REJECT, PASO POR EL CATCH");
        console.log(error,'ERROR');
        salida.textContent=error;
    })
}

btn.addEventListener("click",()=>{
    console.log("-----------------------------");
    console.log("Evento de click en el boton" );
    console.log("-----------------------------");

    try{
        const id = getIdFromButton();
        mostrarPaisYRegion(id);
    }catch(error){
        salida.textContent=error.message;
    }
});