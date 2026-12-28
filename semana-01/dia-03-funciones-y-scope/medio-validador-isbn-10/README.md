# OBJETIVO

Crear un programa en JavaScript que valide si un ISBN-10 es correcto, utilizando funciones pequeñas para comprobar sus caracteres y calcular el dígito de control.

Descomponer un algoritmo de validación en funciones pequeñas, puras y reutilizables.


## CONDICIONES 

- Entrada: Un string isbn sin guiones.

- Salidas:   true si el ISBN es válido o false si no lo es.

- Restricciones:Cada función debe tener una sola responsabilidad y no usar variables globales. Sin arreglos ni métodos de string avanzados (solo length, índice [i] y toUpperCase).

## Traza en papel: 

Ejemplo: ISBN 0306406152

Para validar el ISBN, se multiplica cada carácter por su peso correspondiente, comenzando en 10 y terminando en 1.

| Posición | Carácter | Valor | Peso | Multiplicación |
|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 10 | 0 |
| 1 | 3 | 3 | 9 | 27 |
| 2 | 0 | 0 | 8 | 0 |
| 3 | 6 | 6 | 7 | 42 |
| 4 | 4 | 4 | 6 | 24 |
| 5 | 0 | 0 | 5 | 0 |
| 6 | 6 | 6 | 4 | 24 |
| 7 | 1 | 1 | 3 | 3 |
| 8 | 5 | 5 | 2 | 10 |
| 9 | 2 | 2 | 1 | 2 |
| | | | **Total** | **132** |

Comprobación: 132 % 11 = 0.

El resultado es true, porque la suma es divisible entre 11.


## RESULTADOS ESPERADOS

- Ejemplo: Entrada"0306406152" → true.

- Ejemplo: Entrada  "123456789X" → true (suma 220, divisible entre 11).

- Ejemplo: Entrada  "0306406153" → false.

- Caso propio: Entrada `"1234567890"` → `false` (el ISBN no cumple la condición de divisibilidad entre 11).

- Caso propio: Entrada `"ABCDEFGHIJ"` → `false` (contiene caracteres que no son dígitos ni una X válida al final).


## RESULTADOS ARROJADOS

Se ejecutaron las pruebas utilizando `console.assert()`.

Esta instrucción muestra un mensaje de error únicamente cuando una condición no se cumple. Cuando las pruebas son correctas, no muestra ningún mensaje en la consola.

Como todas las pruebas finalizaron correctamente, no se generaron errores y se mostró el mensaje final:

```text
Todas las pruebas finalizaron correctamente.
```

## APLICACIÓN DE DESARROLLO DE EJERCICIO

Para resolver el ejercicio dividí el algoritmo en tres funciones:

- esDigito(caracter): comprueba si el carácter está entre "0" y "9". Utilicé una función flecha y los operadores >= y <=.

- valorCaracter(caracter, posicion): convierte el carácter a mayúscula, retorna su valor numérico si es un dígito y reconoce la "X" como 10 únicamente en la posición 9. Si no cumple, retorna null.

- esIsbn10Valido(isbn): comprueba que el ISBN tenga 10 caracteres, recorre cada posición con un ciclo for y acumula la suma utilizando suma += valor * (10 - i).

Finalmente, comprueba si el residuo de dividir la suma entre 11 es igual a cero.

## TABLA DE PRUEBAS


### PRUEBAS DE FUNCIONES AUXILIARES

| Función | Entrada | Resultado esperado |
|---|---|---|
| `esDigito` | `"5"` | `true` |
| `esDigito` | `"A"` | `false` |
| `valorCaracter` | `"5", 2` | `5` |
| `valorCaracter` | `"X", 9` | `10` |
| `valorCaracter` | `"X", 4` | `null` |
| `valorCaracter` | `"A", 9` | `null` |

### CASOS PROPIOS

| Función | Entrada | Resultado esperado |
|---|---|---|
| `valorCaracter` | `"0", 0` | `0` |
| `valorCaracter` | `"9", 9` | `9` |

## PRUEBAS DE VALIDACIÓN COMPLETA

| Tipo de prueba | Entrada | Resultado esperado |
|---|---|---|
| Ejemplo 1 | `"0306406152"` | `true` |
| Ejemplo 2 | `"123456789X"` | `true` |
| Ejemplo 3 | `"0306406153"` | `false` |
| Caso borde: longitud | `"12345"` | `false` |
| Caso borde: X al inicio | `"X123456789"` | `false` |
| Caso propio: ISBN incorrecto | `"1234567890"` | `false` |
| Caso propio: caracteres inválidos | `"ABCDEFGHIJ"` | `false` |


# Complejidad temporal y espacial

### Complejidad espacial: O(N)

Complejidad temporal: O(n). Se recorre el ISBN una sola vez para evaluar sus caracteres. Como la entrada siempre tiene 10 posiciones, también puede considerarse O(1) para este ejercicio.

Complejidad espacial: O(1). Se utilizan variables para guardar la posición, el valor del carácter y la suma. No se crean arreglos ni estructuras adicionales.



