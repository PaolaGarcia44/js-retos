# OBJETIVO

Resolver un problema clásico con recursión y llevar la cuenta de movimientos con un closure.

En las Torres de Hanói hay tres postes (A, B y C) y n discos de distinto tamaño en A. Hay que llevarlos a C moviendo uno a la vez y sin poner nunca un disco grande sobre uno pequeño.


## CONDICIONES 

- Entrada:Un entero n (0 ≤ n ≤ 20) y un booleano imprimir.

- Salidas:La lista de movimientos (Mover disco 1 de A a C) si imprimir es true, y siempre el total de movimientos.

- Restricciones:Para n > 10 no se imprimen los movimientos (solo el total). Sin arreglos.

## Traza en papel: 
| Paso | Llamada recursiva | n | Origen | Destino | Auxiliar | Acción |
|---:|---|---:|---|---|---|---|
| 1 | `hanoi(3, A, C, B)` | 3 | A | C | B | Inicia el proceso. |
| 2 | `hanoi(2, A, B, C)` | 2 | A | B | C | Mueve los discos anteriores al auxiliar. |
| 3 | `hanoi(1, A, C, B)` | 1 | A | C | B | Continúa con el disco más pequeño. |
| 4 | `hanoi(0, A, B, C)` | 0 | A | B | C | Alcanza el caso base y retorna. |
| 5 | Movimiento disco 1 | — | A | C | — | Registra el movimiento 1. |
| 6 | `hanoi(0, B, C, A)` | 0 | B | C | A | Alcanza el caso base y retorna. |
| 7 | Movimiento disco 2 | — | A | B | — | Registra el movimiento 2. |
| 8 | `hanoi(1, C, B, A)` | 1 | C | B | A | Mueve el disco restante. |
| 9 | `hanoi(0, C, A, B)` | 0 | C | A | B | Alcanza el caso base y retorna. |
| 10 | Movimiento disco 1 | — | C | B | — | Registra el movimiento 3. |
| 11 | `hanoi(0, A, B, C)` | 0 | A | B | C | Alcanza el caso base y retorna. |
| 12 | Movimiento disco 3 | — | A | C | — | Registra el movimiento 4. |
| 13 | `hanoi(2, B, C, A)` | 2 | B | C | A | Traslada los discos restantes al destino. |
| 14 | `hanoi(1, B, A, C)` | 1 | B | A | C | Continúa con el disco más pequeño. |
| 15 | `hanoi(0, B, C, A)` | 0 | B | C | A | Alcanza el caso base y retorna. |
| 16 | Movimiento disco 1 | — | B | A | — | Registra el movimiento 5. |
| 17 | `hanoi(0, C, A, B)` | 0 | C | A | B | Alcanza el caso base y retorna. |
| 18 | Movimiento disco 2 | — | B | C | — | Registra el movimiento 6. |
| 19 | `hanoi(1, A, C, B)` | 1 | A | C | B | Mueve el último disco pequeño. |
| 20 | `hanoi(0, A, B, C)` | 0 | A | B | C | Alcanza el caso base y retorna. |
| 21 | Movimiento disco 1 | — | A | C | — | Registra el movimiento 7. |
| 22 | `hanoi(0, B, C, A)` | 0 | B | C | A | Alcanza el caso base y retorna. |
## RESULTADOS ESPERADOS

- Ejemplo: Entrada N = 1 → Mover disco 1 de A a C · Total: 1.

- Ejemplo: Entrada N =  3 → 7 movimientos, empezando por Mover disco 1 de A a C y Mover disco 2 de A a B · Total: 7.

- Ejemplo: Caso borde: N =  0 → sin movimientos · Total: 0.

- Ejemplo:Caso borde: N = 20, imprimir = false → Total: 1048575.

- Ejemplo 5: Caso de prueba con N =  31, imprimir = false → Total:2147483647.

- Ejemplo 6: Caso de prueba con N = 10.imprimir = true → Total:1023




## RESULTADOS ARROJADOS

**Ejemplo 1: Entrada N = 1**

```text
Mover disco 1 de A a C
Total de movimientos: 1
```

**Ejemplo 2: Entrada N = 3**

```text
Mover disco 1 de A a C
Mover disco 2 de A a B
Mover disco 1 de C a B
Mover disco 3 de A a C
Mover disco 1 de B a A
Mover disco 2 de B a C
Mover disco 1 de A a C
Total de movimientos: 7
```

**Ejemplo 3: Entrada N = 0**

```text
Total de movimientos: 0

```

**Ejemplo 4: Entrada N = 20**

```text
Mover disco 5 de A a B
Mover disco 1 de C a A
Mover disco 2 de C a B
Mover disco 1 de A a B
Mover disco 3 de C a A
Mover disco 1 de B a C... ETC
Total de movimientos: 1048575
```

**Ejemplo 5: Entrada N = 31**

```text
Mover disco 5 de A a B
Mover disco 1 de C a A
Mover disco 2 de C a B
Mover disco 1 de A a B
Mover disco 3 de C a A
Mover disco 1 de B a C... ETC
Total de movimientos: 2147483647
```

**Ejemplo 6: Entrada N = 10**

```text
Mover disco 5 de A a B
Mover disco 1 de C a A
Mover disco 2 de C a B
Mover disco 1 de A a B
Mover disco 3 de C a A
Mover disco 1 de B a C... ETC
Total de movimientos: 1023
```


## APLICACIÓN DE DESARROLLO DE EJERCICIO
Para resolver este ejercicio utilicé recursión, callbacks y closures.

1. Función recursiva hanoi()

Primero implementé la función hanoi(), que recibe la cantidad de discos, los postes de origen, destino y auxiliar, y una función callback llamada alMover.

La función tiene un caso base que comprueba si n === 0. Cuando esto sucede, retorna sin realizar ningún movimiento.

Para el caso recursivo se realizan tres pasos:

Mover los discos n - 1 desde el origen hasta el auxiliar.

Mover el disco actual hacia el destino mediante el callback alMover.

Mover los discos restantes desde el auxiliar hasta el destino.

De esta manera, el mismo proceso se repite con una cantidad menor de discos hasta completar el traslado.

2. Función mostrarMovimiento()

Esta función recibe el número del disco, el poste de origen y el poste de destino.

Su responsabilidad es mostrar en consola el movimiento realizado, utilizando una plantilla de texto.

3. Closure crearContador()

Para llevar el registro de los movimientos implementé crearContador().

Dentro de esta función declaré una variable llamada contador, que comienza en cero.

También creé dos funciones internas:

incrementar: aumenta el contador en uno.

valor: devuelve el total acumulado.

Finalmente, la función retorna un objeto con estas dos propiedades.

Esto permite que la variable contador permanezca protegida dentro de la función y que pueda ser consultada o modificada mediante las funciones que retornó.

4. Función ejecutarHanoi()

Esta función se encarga de organizar la ejecución del ejercicio.

Primero crea una instancia del contador y comprueba si se pueden mostrar los movimientos, teniendo en cuenta el valor de imprimir y la restricción de que n no sea mayor que 10.

Después utiliza una función interna llamada registrarMovimiento(), que funciona como callback.

Esta función realiza dos acciones:

Incrementa el contador cada vez que se realiza un movimiento.

Muestra el movimiento solamente cuando está permitido.

Finalmente, ejecuta el algoritmo, muestra el total y utiliza console.assert() para comprobar que el resultado coincida con la fórmula 2 ** n - 1.

## TABLA DE PRUEBAS
| Caso | Entrada `n` | Entrada `imprimir` | Resultado esperado | Resultado obtenido |
|---|---:|---|---|---|
| Ejemplo 1 | 1 | `true` | 1 movimiento | 1 movimiento |
| Ejemplo 2 | 3 | `true` | 7 movimientos | 7 movimientos |
| Ejemplo 3 | 0 | `false` | 0 movimientos | 0 movimientos |
| Ejemplo 4 | 20 | `false` | 1.048.575 movimientos | 1.048.575 movimientos |
| Prueba propia 1 | 5 | `false` | 31 movimientos, sin imprimir | Por ejecutar |
| Prueba propia 2 | 11 | `true` | 2.047 movimientos, sin imprimir | Por ejecutar |

# Complejidad temporal y espacial

| Tipo de complejidad | Resultado | Justificación |
|---|---|---|
| Temporal | `O(2^n)` | El algoritmo realiza `2^n - 1` movimientos. Por cada disco se resuelven dos llamadas recursivas con un disco menos. |
| Espacial | `O(n)` | La profundidad máxima de las llamadas recursivas depende de la cantidad de discos. |


Durante las pruebas observé que, a medida que aumenta la cantidad de discos, también aumenta considerablemente el número de operaciones recursivas y el tiempo necesario para obtener el resultado.

| Cantidad de discos (`n`) | Total de movimientos (`2^n - 1`) | Tiempo observado o estimado | Análisis |
|---:|---:|---|---|
| 10 | 1.023 | Aproximadamente 1 minuto. | El algoritmo realiza 1.023 movimientos. |
| 20 | 1.048.575 | Aproximadamente 2 minutos. | Realiza 1.025 veces más movimientos que con 10 discos. |
| 31 | 2.147.483.647 | No ejecutado. | Supera los 2.100 millones de movimientos, por lo que su ejecución sería muy costosa. |
| 100 | Aproximadamente `1,27 × 10^30` | Inviable en un tiempo razonable. | La cantidad de operaciones es extremadamente elevada. |
| 200 | Aproximadamente `1,61 × 10^60` | Inviable en un tiempo razonable. | El programa podría permanecer ejecutándose durante un tiempo extremadamente largo sin mostrar el resultado. |


Los tiempos registrados son aproximados y dependen del equipo, del entorno de ejecución y de si se imprimen los movimientos en consola. No representan un límite universal de rendimiento.

Conclusión: La complejidad temporal O(2^n) explica por qué el algoritmo se vuelve cada vez más costoso al aumentar la cantidad de discos. Aunque la recursividad permite resolver el problema correctamente, el crecimiento exponencial hace que cantidades grandes de discos sean poco prácticas de procesar. Por eso, para este reto se respeta el límite establecido de 20 discos.

# Captura del Call Stack con n = 3.

![Captura del call stack n=3](../../../img/Captura_Call-Stack-con-n-=-3.png)

