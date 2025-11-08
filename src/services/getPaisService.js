import { empleados } from "../../public/data/info.js";

export function getEmpleado(id){
    console.log("-----------------------------");
    console.log("Llamada a la funcion GET EMPLEADO" );
    console.log("-----------------------------");

    const promesa = new Promise((resolve, reject)=>{
        //VAMOS A SIMULAR LA LATENCIA DE UNA PETICCION AÑADIENDO DELAY CON SETIMEOUT
        setTimeout(()=>{
            const empleado = empleados.find(emp => emp.id === id)?.nombre;

            if(empleado){
                resolve(empleado);
            }else{
                reject('Empleado con id' +id+' no existe');
            }
        },800);
    });
    return promesa;
}