/*Crea una función llamada swap que reciba un array y dos parametros que sean 
indices del array. La función deberá intercambiar la posición de los valores de 
los indices que hayamos enviado como parametro. Retorna el array resultante.

Sugerencia de array:*/


const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(array, index1, index2){
    elem1 = array[index1];
    elem2 = array[index2];

    if (array[index1] && array[index2]){ //para que no intercambie si no existen los índice
        array.splice(index1,1,elem2);
        array.splice(index2,1,elem1);
    }else{
        console.log("Algún índice no cuadra.")
    }

    return array;
}

console.log(swap(fantasticFour, 0,2));
console.log(swap(fantasticFour, 1,4));