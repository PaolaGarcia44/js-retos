
// Permite recibir datos desde la terminal
const readline = require("node:readline");

// Configuración de entrada y salida
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Solicitar el año
rl.question("Ingrese el año: ", function (respuesta) {

    // Convertir a número
    const anio = Number(respuesta);

    // Validar el año
    if (Number.isNaN(anio)) {
        console.log("Entrada inválida: el año no es un número");

        rl.close();

    } else if (anio < 1900 || anio > 2026) {
        console.log("Entrada inválida: año fuera del rango");

        rl.close();

    } else {

        console.log("Año válido:", anio);

        // Comprobar si es bisiesto
        const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;

        // Solicitar el mes
        rl.question("Ingrese el número del mes: ", function (respuestaMes) {

            const mes = Number(respuestaMes);

            // Evaluar los meses
            switch (mes) {

                case 1:
                case 3:
                case 5:
                case 7:
                case 8:
                case 10:
                case 12:
                    console.log("El mes tiene 31 días");
                    break;

                case 4:
                case 6:
                case 9:
                case 11:
                    console.log("El mes tiene 30 días");
                    break;

                case 2:
                    const diasFebrero = esBisiesto ? 29 : 28;
                    console.log(`El mes tiene ${diasFebrero} días (${esBisiesto ? "año bisiesto" : "año no bisiesto"})`);
                    
                    break;

                default:
                    if (Number.isNaN(mes)) {
                        console.log("Entrada inválida: el mes no es un número");
                    } else if (!Number.isInteger(mes)) {
                        console.log("Entrada inválida: el mes debe ser entero");
                    } else if (mes < 1 || mes > 12) {
                        console.log(" Entrada inválida: el mes debe estar entre 1 y 12.");
                    }
                    break;
            }

            rl.close();
        });
    }
});
