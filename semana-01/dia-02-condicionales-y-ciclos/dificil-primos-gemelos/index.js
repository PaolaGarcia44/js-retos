
// declaración de variables
const N = 1000000;
let operaciones = 0;
let resultado = "";
let cantidadParejas = 0;

if (!Number.isInteger(N) || N < 2) {
    console.log("Entrada inválida: N debe ser un entero mayor o igual a 2");
    process.exit(1);
}

for (let p = 3; p + 2 <= N; p++) {

    if (p % 2 === 0) {
        continue;
    }

    let n = p;
    let tieneDivisor = false;

    for (let d = 2; d * d <= n; d++) {
        operaciones++;

        if (n % d === 0) {
            tieneDivisor = true;
            break;
        }
    }

    if (!tieneDivisor) {
        let p2 = p + 2;
        let tieneDivisor2 = false;
        n = p2;

        for (let d = 2; d * d <= n; d++) {
            operaciones++;

            if (n % d === 0) {
                tieneDivisor2 = true;
                break;
            }

        }
        if (!tieneDivisor2) {
            cantidadParejas++;
            resultado += `(${p}, ${p2})\n`;
        }
    }
}
// Mostrar resultados
console.log ( ` ENTRADA :${N}` );
console.log("Parejas encontradas:");
console.log(resultado);
console.log("Operaciones:", operaciones);