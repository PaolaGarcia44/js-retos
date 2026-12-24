# OBJETIVO

Resolver un problema con ciclos anidados, optimizarlo y medir su costo como en el análisis Big O de Algoritmia 2.

Dos números primos son gemelos si su diferencia es 2, como (11, 13). Un laboratorio de matemáticas quiere listar todas las parejas de primos gemelos hasta un límite N y saber cuántas operaciones hizo el programa.


## CONDICIONES 

- Entrada:  Un número entero N (constante o leído con prompt)

- Salidas:  Las parejas en formato (3, 5) (5, 7) ..., la cantidad de parejas y el número de operaciones.

- Restricciones: Sin funciones ni arreglos (se ven después): todo con ciclos y variables. Límite: N ≤ 100.000.

## Traza en papel: 
Para entender cómo trabaja el programa, se tomó como ejemplo `N = 20`.

| Primer número (p) | Segundo número (p + 2) | Resultado de la comprobación | ¿Se guarda? |
|:---:|:---:|---|:---:|
| 3 | 5 | Ambos son primos | Sí |
| 5 | 7 | Ambos son primos | Sí |
| 7 | 9 | El 9 tiene divisores | No |
| 9 | 11 | El 9 no es primo | No |
| 11 | 13 | Ambos son primos | Sí |
| 13 | 15 | El 15 tiene divisores | No |
| 15 | 17 | El 15 no es primo | No |
| 17 | 19 | Ambos son primos | Sí |

Al terminar el recorrido, se encontraron 4 parejas de números primos gemelos.


## RESULTADOS ESPERADOS

- Ejemplo: Entrada N = 20 → (3, 5) (5, 7) (11, 13) (17, 19) · Parejas: 4.

- Ejemplo: Entrada N = 6 → (3, 5) · Parejas: 1 (7 ya supera N).

- Ejemplo: Caso borde: N = 4 → Sin parejas · Parejas: 0.

- Ejemplo:Caso borde: N = 1 → Entrada inválida: N debe ser un entero mayor o igual a 2.

- Ejemplo 5: Caso de prueba con N = 1.000.000 → Se encontraron 8.169 parejas de números primos gemelos y se realizaron 74.089.598 operaciones.

- Ejemplo 6: Caso de prueba con N = 10.000 → Se realizaron 131.323 operaciones.




## RESULTADOS ARROJADOS

**Ejemplo 1: Entrada N = 20**

```text
Parejas encontradas:
(3, 5)
(5, 7)
(11, 13)
(17, 19)

Parejas: 4
Operaciones realizadas: 24
```

**Ejemplo 2: Entrada N = 6**

```text
Parejas encontradas:
(3, 5)

Parejas: 1
Operaciones realizadas: 1
```

**Ejemplo 3: Entrada N = 4**

```text
Sin parejas
Parejas: 0
Operaciones realizadas: 0
```

**Ejemplo 4: Entrada N = 1**

```text
Entrada inválida: N debe ser un entero mayor o igual a 2
```

**Ejemplo 5: Entrada N = 100**

```text
Parejas encontradas: 8
Operaciones realizadas: 260
```

**Ejemplo 6: Entrada N = 1.000**

```text
Parejas encontradas: 35
Operaciones realizadas: 5.903
```

**Ejemplo 7: Entrada N = 10.000**

```text
Parejas encontradas: 205
Operaciones realizadas: 131.323
```

**Ejemplo 8: Entrada N = 1.000.000**

```text
Parejas encontradas: 8.169
Operaciones realizadas: 74.089.598
```

## APLICACIÓN DE DESARROLLO DE EJERCICIO
Para realizar este ejercicio, primero se recibe el valor de N y se valida que sea un número entero mayor o igual a 2.

Después, se utiliza un for externo para recorrer los números y buscar parejas que se diferencien por 2. Con continue se saltan los números pares, ya que no necesitamos comprobarlos.

Para saber si un número es primo, se utiliza otro for que prueba posibles divisores desde 2, mientras d * d <= n. Si encuentra una división exacta, se marca que tiene divisor y se utiliza break para detener la búsqueda.

Este mismo proceso se realiza con el segundo número de la pareja (p + 2). Si ambos son primos, se guardan en una cadena de texto utilizando += y se aumenta el contador de parejas.

Finalmente, se muestran las parejas encontradas, la cantidad total y las operaciones realizadas.

## TABLA DE PRUEBAS
 realizaron diferentes pruebas para comprobar que el programa encuentre las parejas correctamente y también controle los casos donde no hay resultados o la entrada no es válida.

| Valor de N | Parejas encontradas | Operaciones realizadas | Resultado |
|:---:|:---:|---:|---|
| 1 | Entrada inválida | — | Correcto |
| 4 | 0 | 0 | Correcto |
| 6 | 1 | 1 | Correcto |
| 20 | 4 | 24 | Correcto |
| 100 | 8 | 260 | Correcto |
| 1.000 | — | 5.903 | Ejecutado |
| 10.000 | — | 131.323 | Ejecutado |
| 1.000.000 | 8.169 | 74.089.598 | Ejecutado |

### Aumento de operaciones

| Valor de N | Operaciones realizadas | Aumento respecto a N = 100 |
|:---:|---:|---:|
| 100 | 260 | 1x |
| 1.000 | 5.903 | 22,7x |
| 10.000 | 131.323 | 505,1x |
| 1.000.000 | 74.089.598 | 284.960x |

Al realizar las pruebas, se puede observar que, entre más grande sea el valor de `N`, más trabajo tiene que hacer el programa.

Por ejemplo, con un millón de números se realizaron más de 74 millones de operaciones para encontrar las parejas.

Esto me permitió entender que los ciclos pueden realizar muchas comprobaciones dentro de un mismo recorrido y que aumentar el rango de búsqueda también aumenta el trabajo del programa.


# Complejidad temporal y espacial

### Complejidad temporal: O(N√N)

El programa utiliza un `for` externo que recorre los posibles números y, dentro de este, realiza comprobaciones para saber si cada número es primo.

Para comprobar si un número es primo, se prueban divisores hasta su raíz cuadrada. Por eso, entre más grande sea `N`, más comprobaciones puede necesitar el programa.

El uso de `break` ayuda a detener la búsqueda cuando encuentra un divisor y evita hacer pruebas innecesarias.

### Complejidad espacial: O(N)

Se utilizan variables como `p`, `p2`, `n`, `d` y los indicadores para controlar las comprobaciones.

También se utiliza la variable `resultado` para guardar todas las parejas encontradas. Por eso, el espacio utilizado puede aumentar según la cantidad de resultados que se almacenen.

Las demás variables ocupan un espacio constante.

# Captura del breakpoint con el panel watch
![Captura de depuración de primos gemelos](../../../img/captura-depuracion-primos-gemelos.png)

# TABLA N | Operaciones.

Se realizaron tres pruebas cambiando el valor de N para observar cuántas operaciones necesita el programa para encontrar las parejas de números primos gemelos.

| Valor de N | Operaciones realizadas | Aumento de operaciones respecto a N=100 |
|:----------:|-----------------------:|----------------------------------------:|
| 100        | 260                    | 1x                                      |
| 1.000      | 5.903                  | 22,7x                                   |
| 10.000     | 131.323                | 505,1x                                  |

Al realizar las pruebas, se puede observar que, a medida que aumenta el valor de N, también aumenta la cantidad de operaciones que debe realizar el programa para encontrar las parejas y comprobar si los números son primos.

Por ejemplo, con N = 100 solo se realizaron 260 operaciones. Al aumentar el límite a 1.000, las operaciones subieron a 5.903. Finalmente, con N = 10.000, el programa necesitó 131.323 operaciones.

Esto demuestra que, entre más números tenga que revisar el programa, más trabajo debe realizar para encontrar los resultados. El aumento de las operaciones es bastante grande y se hace más notorio cuando ampliamos el valor de N.

También entendí que los ciclos for pueden generar muchas operaciones, porque dentro de un recorrido se realizan otras comprobaciones. Por eso, entre mayor sea el rango de búsqueda, mayor será el trabajo del programa.