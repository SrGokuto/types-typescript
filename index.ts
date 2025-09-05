import { CajaDeNumeros } from "./Caja";
import { CajaGenerica } from "./CajaGenerica";
import { Repository } from "./Repository";

function obtenerPrimerElementoTipoGenerico<T>(arreglo: T[]): T{
    return arreglo[0];
}
const arrayGenerico: string[] = ["Vaso", "Cuaderno", "Telefono", "Basura"];
const arrayGenerico2: number[] = [1, 2, 3, 4];
const arrayGenerico3 = ["Vaso", 1, "Telefono", true];
const arrayGenerico4: string[] = ["Vaso", "Cuaderno", "Telefono", "Basura"];

const caja = new CajaDeNumeros();
caja.agregar(1)
caja.agregar(1)
caja.agregar(1)
caja.agregar(1)
caja.agregar(1)
console.log(caja.contenido)

type User = {id: number, name: string}
type ID = string;
type Precio = number;
const productId: ID = "BS1";
const productPrice: Precio = 816507;

//Union de tipos

type Estados = "cargando" | "exitoso" | "fallido"
const estado: Estados = "cargando";
console.log(estado)
const userRepo = new Repository<User>();
console.log(obtenerPrimerElementoTipoGenerico(arrayGenerico))
console.log(obtenerPrimerElementoTipoGenerico(arrayGenerico2))
console.log(obtenerPrimerElementoTipoGenerico(arrayGenerico3))


//Gestor de notificaciones