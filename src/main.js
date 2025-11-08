import { empleados, salarios } from "../public/data/info.js";
import { getEmpleado } from "./services/getEmpleadoService.js";
import { getSalario } from "./services/getSalarioService.js";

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

//Ejercicio 1
/*
async function findEmpleado(id){
    console.log("-----------------------------");
    console.log("Llamada a la funcion FIND EMPLEADO" );
    console.log("-----------------------------");

    try{
        const empleado = await getEmpleado(id);
        console.log(empleado,'empleado');
        salida.textContent = 'El empleado buscado es: '+empleado;
    }catch(error){
        console.log(error,'ERROR');
        salida.textContent=error;
    }
}*/

//Ejercicio 2
/*
function findEmpleado(id){
    console.log("-----------------------------");
    console.log("Llamada a la funcion FIND EMPLEADO" );
    console.log("-----------------------------");
    getEmpleado(id)
        .then((empleado)=>{
            console.log("PROMISE RESOLVE, PASO POR EL THEN");
            console.log(empleado,'empleado');
            salida.textContent = 'El empleado buscado es: '+empleado;
        })
        .catch((error)=>{
            console.log("PROMISE REJECT, PASO POR EL CATCH");
            console.log(error,'ERROR');
            salida.textContent=error;
        })
}*/

function findEmpleado(id){
    console.log("-----------------------------");
    console.log("Llamada a la funcion FIND EMPLEADO" );
    console.log("-----------------------------");

    Promise.all([getEmpleado(id), getSalario(id)])
    .then(([empleado,salario])=>{
        console.log("PROMISE RESOLVE, PASO POR EL THEN");
        console.log(empleado,'empleado');
        console.log(salario,'salario');
        const p = document.createElement("p");
        p.textContent = "El empleado buscado es: "+empleado+" y su salario es: "+salario;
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
        findEmpleado(id);
    }catch(error){
        salida.textContent=error.message;
    }
});