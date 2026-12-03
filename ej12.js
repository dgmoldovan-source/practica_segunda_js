/*Crea una función llamada findArrayIndex que reciba como parametros un array de textos y un texto
 y devuelve la posición del array cuando el valor del array sea igual al valor del texto que enviaste como parametro.

Haz varios ejemplos y compruebalos.

Sugerencia de función:*/


//Ej array:
const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];


function findArrayIndex(array, text) {
    let pos = -1;
    for (let i=0; i<array.length;i++){
        if (text === array[i]){ 
            pos = i;
            break;
        }
    }
    return pos;
}

console.log(findArrayIndex(mainCharacters, "Luke"));
console.log(findArrayIndex(mainCharacters, "Obi-Wan"));
console.log(findArrayIndex(mainCharacters, "R2D2"));