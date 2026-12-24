# OBJETIVO

Crear un programa en JavaScript que reciba un monto de dinero y calcule cuántos billetes de cada denominación se necesitan para completar ese valor, utilizando las denominaciones de $100.000, $50.000, $20.000, $10.000, $5.000, $2.000 y $1.000.

## CONDICIONES 

- Entrada: un monto entero mayor o igual a cero y múltiplo de 1.000.
- Salidas: cantidad de billetes de cada una de las siete denominaciones y total de piezas utilizadas.
- Restricciones: no utilizar ciclos, arreglos ni condicionales. Realizar una línea de cálculo por denominación e imprimir también aquellas que tengan cero unidades.

## Traza en papel: Haz la traza de 187000 como en Algoritmia (tabla de variables por paso).

Cantidad a calcular : 187.000

los billetes que existen en colombia; 100.000 , 50.000 ,20.000 ,10.000 ,
5.000 ,2.000 y 1.000

en este caso como logro para que me devuelva o multiples opciones para 
que se complete ese valor

| Paso | Denominación | Cantidad inicial | Billetes calculados | Restante |
|---|---:|---:|---:|---:|
| Inicio | - | 187000 | - | 187000 |
| 1 | 100000 | 187000 | 1 | 87000 |
| 2 | 50000 | 87000 | 1 | 37000 |
| 3 | 20000 | 37000 | 1 | 17000 |
| 4 | 10000 | 17000 | 1 | 7000 |
| 5 | 5000 | 7000 | 1 | 2000 |
| 6 | 2000 | 2000 | 1 | 0 |

##  ejemplos sugeridos pasados con exito

### RESULTADOS ESPERADOS

- Ejemplo: Entrada 187000 → 100.000 x1, 50.000 x1, 20.000 x1, 10.000 x1, 5.000 x1, 2.000 x1, 1.000 x0 · Total piezas: 6.

- Ejemplo: Entrada 9000 → 5.000 x1, 2.000 x2, 1.000 x0 (las demás en 0) · Total piezas: 3.

- Ejemplo: Caso borde: entrada 0 → todas las denominaciones en 0 · Total piezas: 0.

- Ejemplo: Caso borde: entrada 1000 → 1.000 x1 · Total piezas: 1.

### casos propios 

- Ejemplo: Caso borde: entrada 2 → todas las denominaciones en 0 · Total piezas: 0.

- Ejemplo: Caso borde: entrada 50 → todas las denominaciones en 0 · Total piezas: 0.
### RESULTADOS ARROJADOS 

- Entrada = 187000
Entrada: 187000 → 100.000 x 1, 50.000 x 1, 20.000 x 1, 10.000 x 1, 5.000 x 1, 2.000 x 1, 1.000 x 0 | Total piezas: 6.


- Entrada = 9000
Entrada: 9000 → 100.000 x 0, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x 1, 2.000 x 2, 1.000 x 0 | Total piezas: 3.


- Entrada = 0
Entrada: 0 → 100.000 x 0, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x 0, 2.000 x 0, 1.000 x 0 | Total piezas: 0.


- Entrada = 1000
Entrada: 1000 → 100.000 x 0, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x 0, 2.000 x 0, 1.000 x 1 | Total piezas: 1.

-Entrada = 2
Entrada: 2 → 100.000 x 0, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x
0, 2.000 x 0, 1.000 x 0 | Total piezas: 0.

Entrada = 50
Entrada: 50 → 100.000 x 0, 50.000 x 0, 20.000 x 0, 10.000 x 0, 5.000 x
 0, 2.000 x 0, 1.000 x 0 | Total piezas: 0.

## APLICACIÓN DE DESARROLLO DE EJERCICIO


1. Declaro las constantes con los valores de cada denominación.
2. Recibe el monto y lo conviertes a número con Number(respuesta).
3. Guarda el monto en restante.
4. Utiliza Math.floor() para calcular cuántos billetes caben.
5. Utiliza % para obtener el dinero que queda pendiente.
6. Acumula las cantidades con totalPiezas +=.
7. Imprime las cantidades y el total de piezas.


# TABLA DE PRUEBAS

| Tipo de prueba | Entrada | Resultado esperado | Resultado obtenido | Estado |
|---|---:|---|---|---|
| Ejemplo 1 | 187.000 | 100.000 × 1, 50.000 × 1, 20.000 × 1, 10.000 × 1, 5.000 × 1, 2.000 × 1, 1.000 × 0. **Total: 6** | Coincide con el esperado | Correcto |
| Ejemplo 2 | 9.000 | 100.000 × 0, 50.000 × 0, 20.000 × 0, 10.000 × 0, 5.000 × 1, 2.000 × 2, 1.000 × 0. **Total: 3** | Coincide con el esperado | Correcto |
| Caso borde | 0 | Todas las denominaciones en 0. **Total: 0** | Coincide con el esperado | Correcto |
| Caso borde | 1.000 | 1.000 × 1 y las demás denominaciones en 0. **Total: 1** | Coincide con el esperado | Correcto |
| Caso propio 1 | 200.000 | 100.000 × 2 y las demás denominaciones en 0. **Total: 2** | Coincide con el esperado | Correcto |
| Caso propio 2 | 5.000.000 | 100.000 × 50 y las demás denominaciones en 0. **Total: 50** | Coincide con el esperado | Correcto |

# Complejidad temporal y espacial

- Complejidad temporal: O(1). Se realizan siete cálculos, uno por denominación. La cantidad de operaciones no aumenta dependiendo del monto ingresado.
- Complejidad espacial: O(1). Se utilizan variables y constantes para almacenar los resultados. No se crean arreglos ni estructuras que crezcan según la entrada.

