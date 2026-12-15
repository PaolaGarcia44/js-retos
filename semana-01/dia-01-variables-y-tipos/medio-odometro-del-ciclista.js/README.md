
# Análisis: Escribe en el README la fórmula de cada cálculo, como lo harías en PSeInt.

Convertir kilómetros a millas (1 km = 0.621371 mi) redondeando a 2 decimales.


- primero inicializo las variables
- Después multiplico los kilómetros por el factor de conversión 0.621371 para obtener las millas. Finalmente, redondeo el resultado a 2 decimales.

Fórmula:
millas <- REDON(kilometros * 0.621371 * 100) / 100

Convertir los minutos totales a horas y minutos con división entera y residuo.

- haria lo mismo que lo anterior pero Divido los minutos totales entre 60 utilizando la división entera para obtener las horas completas. Después utilizo el residuo de la división para obtener los minutos restantes.

Fórmulas:

horas <- TRUNC(minutosTotales / 60)
minutosRestantes <- minutosTotales MOD 60

Calcular la velocidad promedio en km/h con 1 decimal.

- haría lo mismo que lo anterior pero Divido los kilómetros recorridos entre el tiempo total convertido a horas. Finalmente, redondeo el resultado a un decimal.

Fórmula:
velocidad <- REDON((kilometros / (minutosTotales / 60)) * 10) / 10

Imprimir el resumen en un solo template literal.

Utilizo la instrucción ESCRIBIR para mostrar todos los resultados de los cálculos anteriores en un solo mensaje.


## como estan mis ejercicios

1. Solicito al usuario los kilómetros recorridos.
2. Convierto la respuesta a número.
3. Multiplico los kilómetros por el factor de conversión para obtener las millas y redondeo a 2 decimales.
4. Solicito los minutos totales.
5. Divido los minutos entre 60 para obtener las horas completas y utilizo el residuo para obtener los minutos restantes.
6. Calculo la velocidad promedio dividiendo los kilómetros entre el tiempo en horas.
7. Redondeo la velocidad a 1 decimal.
8. Muestro todos los resultados en un solo template literal.

| Operación | Cálculo | Resultado |
|---|---|---:|
| Millas | 10 × 0.621371 | 6.21 |
| Horas | 135 / 60 (división entera) | 2 |
| Minutos restantes | 135 MOD 60 | 15 |
| Tiempo en horas | 135 / 60 | 2.25 |
| Velocidad | 10 / 2.25 | 4.4 km/h |


## pruebas de funcionalidad de codigo, en casos bordes y casos de pruebas

Ejemplo: Entrada km = 42.5, minutos = 125 → Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h.
Ejemplo: Entrada km = 10, minutos = 60 → Recorrido: 10 km (6.21 mi) | Duración: 1 h 0 min | Velocidad: 10 km/h.
Ejemplo: Caso borde: km = 0, minutos = 45 → Recorrido: 0 km (0 mi) | Duración: 0 h 45 min | Velocidad: 0 km/h.

los resultados fueron:


Entrada Km = 42.5
26.41
minutos = 125
horas:2|division entera5
20.4
Recorrido: 42.5 Km (26.41mi) | Duración: 2h 5 | Velocidad: 20.4 km/h. 


Entrada Km = 10
6.21
minutos = 60
horas:1|division entera0
10.0
Recorrido: 10 Km (6.21 mi) | Duración: 1h 0 min | Velocidad: 10 km/h.


Entrada Km = 0
0
minutos = 45
horas:0|division entera45
0.0
Recorrido: 0 Km (0 mi) | Duración: 0h 45 min | Velocidad: 0 km/h.  

a lo que se puede deducir que los resultados coinciden y acepta hacer casos bordes, apesar de que cada ejercicio contiene muchas lineas 
de codigo funciona y cumple con los requerimientos.

## Complejidad temporal y espacial (Big O)

Complejidad temporal: O(1)

¿Por qué?

Porque el programa realiza una cantidad fija de operaciones matemáticas. No importa si ingresas 10 kilómetros o 1.000 kilómetros, la cantidad de operaciones será prácticamente la misma.

Complejidad espacial: O(1)

¿Por qué?

Porque utilizas una cantidad fija de variables para almacenar los kilómetros, minutos, millas y velocidad. No estás creando listas, arreglos ni estructuras que crezcan dependiendo de los datos ingresados.

