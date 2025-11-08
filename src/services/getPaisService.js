import { paises } from "../../public/data/info.js";

export function getPais(id){
    console.log("-----------------------------");
    console.log("Llamada a la funcion GET PAIS" );
    console.log("-----------------------------");

    const promesa = new Promise((resolve, reject)=>{
        //VAMOS A SIMULAR LA LATENCIA DE UNA PETICCION AÑADIENDO DELAY CON SETIMEOUT
        setTimeout(()=>{
            const pais = paises.find(p => p.id === id)?.Nombre;

            if(pais){
                resolve(pais);
            }else{
                reject('Pais con id:' +id+' no existe');
            }
        },800);
    });
    return promesa;
}