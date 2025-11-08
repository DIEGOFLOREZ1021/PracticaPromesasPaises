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

btn.addEventListener("click",()=>{
    console.log("-----------------------------");
    console.log("Evento de click en el boton" );
    console.log("-----------------------------");

    try{
        const id = getIdFromButton();
        mostrarPais(id);
    }catch(error){
        salida.textContent=error.message;
    }
});