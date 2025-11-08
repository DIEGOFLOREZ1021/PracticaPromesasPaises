import { salarios } from "../../public/data/info.js";

export function getEmpleado(id){
    console.log("-----------------------------");
    console.log("Llamada a la funcion GET EMPLEADO" );
    console.log("-----------------------------");

    const promesa = new Promise((resolve, reject)=>{
        //VAMOS A SIMULAR LA LATENCIA DE UNA PETICCION AÑADIENDO DELAY CON SETIMEOUT
        setTimeout(()=>{
            const salario = salario.find(sal => sal.id === id)?.salario;

            if(salario){
                resolve(salario);
            }else{
                reject('No hay salario para el id' +id);
            }
        },800);
    });
    return promesa;
}