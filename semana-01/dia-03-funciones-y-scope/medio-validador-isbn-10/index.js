// DISEÑO

const esDigito = (caracter) => {
return caracter >= '0' && caracter <= '9';
};

/* console.log(esDigito("5")); // true
console.log(esDigito("A")); // false
console.log(esDigito("9")); // true
console.log(esDigito("@")); // false */


function valorCaracter (caracter,posicion) {
    
   caracter = caracter.toUpperCase();
    if (esDigito(caracter)){
        return Number(caracter);
    } else if (caracter === "X" && posicion === 9){
        return 10;
    } else {
        return null;
    }

}

function esIsbn10Valido(isbn){
    if (isbn.length !== 10) {
        return false;
    }

    let suma = 0;
    for (let i = 0; i < 10; i++) {
        let valor = valorCaracter(isbn[i], i);
        if (valor === null) {
            return false;
        }
        suma += valor * (10 - i);
    }

    return suma % 11 === 0;
}


// PRUEBAS DE FUNCIONES AUXILIARES

console.assert(esDigito("5") === true, "Error: 5 debería ser un dígito");
console.assert(esDigito("A") === false, "Error: A no debería ser un dígito");
console.assert(valorCaracter("5", 2) === 5, "Error: debería retornar 5");
console.assert(valorCaracter("X", 9) === 10, "Error: X en posición 9 debería retornar 10");
console.assert(valorCaracter("X", 4) === null, "Error: X en posición 4 debería retornar null");
console.assert(valorCaracter("A", 9) === null, "Error: A debería retornar null");
//CASOS PROPIOS
console.assert(valorCaracter("0", 0) === 0, "Error: 0 en posición 0 debería retornar 0");
console.assert(valorCaracter("9", 9) === 9, "Error: 9 en posición 9 debería retornar 9");

// PRUEBAS DE VALIDACIÓN COMPLETA
console.assert(esIsbn10Valido("0306406152") === true,
    "Error: 0306406152 debería ser válido");
    
console.assert(esIsbn10Valido("123456789X") === true,
    "Error: 123456789X debería ser válido");

console.assert(esIsbn10Valido("0306406153") === false,
    "Error: 0306406153 debería ser inválido");

console.assert(esIsbn10Valido("12345") === false,
    "Error: una entrada de longitud distinta de 10 debería ser inválida");

console.assert(esIsbn10Valido("X123456789") === false,
    "Error: X al inicio debería ser inválida");

console.assert(esIsbn10Valido("1234567890") === false,
    "Error: 1234567890 debería ser inválido");

console.assert(esIsbn10Valido("ABCDEFGHIJ") === false,
    "Error: una entrada con caracteres no válidos debería ser inválida");


console.log("Todas las pruebas finalizaron correctamente.");
