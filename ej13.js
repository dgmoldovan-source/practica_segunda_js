/*Usando la función anterior beneficiate de poder conocer el indice del array 
para crear una función llamada removeItem que pasandole un array y un texto 
como parametros (los mismos parametros que en el anterior ejercicio) llame a 
la función anteriormente creada findArrayIndex y obten el indice para 
posteriormente usar la función de javascript .splice() para eliminar el 
elemento del array.

Finalmente retorna el array.

De nuevo haz varios ejemplos para practicar y comprueba que funcionan 
correctamente.*/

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

function removeItem(array, text) {
    const itemPos = findArrayIndex(array, text);
    if(itemPos>=0){
        array.splice(itemPos,1); 
    }else{
        console.log("El texto no existe en el array.")
    }
    
    return array; 
}


console.log(removeItem(mainCharacters, "Luke"));
console.log(removeItem(mainCharacters, "Obi-Wan"));
console.log(removeItem(mainCharacters, "R2D2"));