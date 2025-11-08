import { regiones } from "../../public/data/info.js";

export function getRegion(id){
    console.log("-----------------------------");
    console.log("Llamada a la funcion GET REGION" );
    console.log("-----------------------------");

    const promesa = new Promise((resolve, reject)=>{
        //VAMOS A SIMULAR LA LATENCIA DE UNA PETICCION AÑADIENDO DELAY CON SETIMEOUT
        setTimeout(()=>{
            const region = regiones.find(r => r.id === id)?.Nombre;

            if(region){
                resolve(region);
            }else{
                reject('No hay region para el ' +id);
            }
        },800);
    });
    return promesa;
}