# OBJETIVO

Una app de reservas necesita saber cuántos días tiene un mes para dibujar su calendario. La regla de años bisiestos tiene excepciones: es bisiesto si es divisible entre 4, excepto los divisibles entre 100, salvo que también sean divisibles entre 400.

## CONDICIONES 

- Entrada: Dos valores leídos como texto (con prompt o constantes de prueba): mes y anio, convertidos con Number().

- Salidas:  El número de días del mes, o el mensaje Entrada inválida: <motivo>

- Restricciones: Usar ===. No usar arreglos ni objetos (se ven en la semana 2).

## Traza en papel: 
Para desarrollar este ejercicio se tuvo en cuenta la cantidad de días de cada mes y la validación de los años bisiestos.

Primero se solicita el año y se convierte el dato ingresado a tipo numérico. Después se verifica que sea un número válido y que esté dentro del rango permitido (1900 a 2026).

Luego se determina si el año es bisiesto mediante las siguientes reglas:

Si el año es divisible entre 4, puede ser bisiesto.

Si también es divisible entre 100, no es bisiesto.

Sin embargo, si es divisible entre 400, sí es bisiesto.

Después se solicita el número del mes y se utiliza una estructura switch para determinar la cantidad de días:

Los meses de 31 días devuelven 31.

Los meses de 30 días devuelven 30.

Febrero devuelve 28 o 29 días, dependiendo de si el año es bisiesto.

Si alguno de los datos ingresados no cumple las validaciones, se muestra el mensaje correspondiente.

## RESULTADOS ESPERADOS

- Ejemplo: Entrada mes = 2, año = 2024 → 29 (bisiesto).
- Ejemplo: Entrada mes = 2, año = 1900 → 28 (divisible entre 100 pero no entre 400).
- Ejemplo: Entrada mes = 2, año = 2000 → 29.
- Ejemplo: Entrada mes = 11, año = 2026 → 30.
- Ejemplo: Caso borde: mes = 13, año = 2026 → Entrada inválida: el mes debe estar entre 1 y 12.
- Ejemplo: Caso borde: mes = "abc" → Entrada inválida: el mes debe ser un número.

## RESULTADOS ARROJADOS 

| N.º | Año ingresado | Mes ingresado | Resultado arrojado |
|---:|---:|---:|---|
| 1 | 2024 | 2 | El mes tiene 29 días |
| 2 | 2024 | 2 | El mes tiene 29 días (año bisiesto) |
| 3 | 1900 | 2 | El mes tiene 28 días (año no bisiesto) |
| 4 | 2000 | 2 | El mes tiene 29 días (año bisiesto) |
| 5 | 2026 | 11 | El mes tiene 30 días |
| 6 | 2026 | 13 | Entrada inválida: mes fuera del rango |
| 7 | 2026 | abc | Entrada inválida: el mes no es un número |



## APLICACIÓN DE DESARROLLO DE EJERCICIO
Se trabajó con JavaScript y se aplicaron los siguientes conceptos:

Number(): convierte los datos ingresados a números.

Number.isNaN(): permite verificar si un valor no es un número válido.

if / else: permite realizar las validaciones de los datos.

switch: permite evaluar el número del mes y agrupar los meses según su cantidad de días.

Operadores lógicos (&& y ||): permiten combinar condiciones.

Operador módulo (%): permite comprobar si un año es divisible entre otro número.

Operador ternario (? :): permite determinar si febrero tiene 28 o 29 días.

readline: permite recibir datos ingresados por el usuario desde la terminal de Node.js.

## TABLA DE PRUEBAS

| Caso | Año | Mes | Condición evaluada | Resultado esperado | Resultado obtenido | Estado |
|---:|---:|---:|---|---|---|---|
| 1 | 2024 | 2 | Año bisiesto divisible entre 4 y no entre 100 | 29 días | 29 días | Correcto |
| 2 | 2024 | 2 | Año bisiesto | 29 días | 29 días | Correcto |
| 3 | 1900 | 2 | Divisible entre 100, pero no entre 400 | 28 días | 28 días | Correcto |
| 4 | 2000 | 2 | Divisible entre 400 | 29 días | 29 días | Correcto |
| 5 | 2026 | 11 | Mes con 30 días | 30 días | 30 días | Correcto |
| 6 | 2026 | 13 | Mes fuera del rango de 1 a 12 | Entrada inválida | Entrada inválida: mes fuera del rango | Correcto |
| 7 | 2026 | abc | Mes con caracteres no numéricos | Entrada inválida | Entrada inválida: el mes no es un número | Correcto |

# Complejidad temporal y espacial
El programa tiene una complejidad temporal constante porque realiza una cantidad fija de operaciones, independientemente del año o del mes ingresado.

Las validaciones, la comprobación del año bisiesto y la evaluación del mes mediante switch no necesitan recorrer ciclos ni estructuras de datos.

Complejidad espacial: O(1)

La complejidad espacial también es constante porque el programa utiliza una cantidad fija de variables para almacenar el año, el mes, la condición de año bisiesto y los días correspondientes.

No se utilizan arreglos ni estructuras de datos que aumenten su tamaño dependiendo de las entradas.

