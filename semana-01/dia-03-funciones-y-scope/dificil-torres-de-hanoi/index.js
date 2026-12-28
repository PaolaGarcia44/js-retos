 // Configuración
    const n = 3;
    const imprimir = true;
    ejecutarHanoi(n, imprimir);

function hanoi(n, origen, destino, auxiliar, alMover) {

    // 1. Caso base
    if (n === 0) {
        return;
    }
    // 2. Mover n - 1 discos al auxiliar
    hanoi(n - 1, origen, auxiliar, destino, alMover);
    // 3. Mover el disco actual al destino
    alMover(n, origen, destino);

    // 4. Mover n - 1 discos del auxiliar al destino
    hanoi(n - 1, auxiliar, destino, origen, alMover);
}

function mostrarMovimiento(disco, origen, destino) {
    console.log(`Mover disco ${disco} de ${origen} a ${destino}`);
}

function crearContador() {
    let contador = 0;

    function incrementarContador() {
        contador++;
    }

    function valor() {
        return contador;
    }

    return {
        incrementar: incrementarContador,
        valor
    };
}

function ejecutarHanoi(n, imprimir) {
    // Crear contador privado
    const contador = crearContador();

    // Controlar la impresión
    const mostrar = imprimir && n <= 10;

    function registrarMovimiento(disco, origen, destino) {
        // Siempre registra el movimiento
        contador.incrementar();

        // Solo imprime cuando está permitido
        if (mostrar) {
            mostrarMovimiento(disco, origen, destino);
        }
    }

    // Ejecutar el algoritmo
    hanoi(n, "A", "C", "B", registrarMovimiento);

    // Mostrar total
    console.log("Total de movimientos:", contador.valor());

    // Verificar resultado
    console.assert(
        contador.valor() === 2 ** n - 1,
        "Error: el total de movimientos no coincide"
    );
}

