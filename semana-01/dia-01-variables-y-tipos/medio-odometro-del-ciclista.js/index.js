
//Convertir kilómetros a millas (1 km = 0.621371 mi) redondeando a 2 decimales.
const readline = require("readline").createInterface({ input: process.stdin, output: process.stdout });

readline.question("Entrada Km = ", respuesta => {
    const kilometros = Number(respuesta);
    const factor = 0.621371;
    let millas = Math.round(kilometros * factor * 100) / 100
    console.log(`${millas}`)

    //Convertir los minutos totales a horas y minutos con división entera y residuo.
    readline.question("minutos = ", respuesta => {
        const Minutos = Number(respuesta);
        let conversion = Math.floor(Minutos / 60);
        let conversionmodular = (Minutos % 60);
        console.log(`horas:${conversion}|division entera${conversionmodular}`)

        //Calcular la velocidad promedio en km/h con 1 decimal.
        let promedio_km = Math.round ((kilometros / (Minutos /60 ))*10) /10
        console.log (promedio_km.toFixed(1));

//Imprimir el resumen en un solo template literal.
        console.log (`Recorrido: ${kilometros} Km (${millas} mi) | Duración: ${conversion}h ${conversionmodular} min | Velocidad: ${promedio_km} km/h.  `)
        readline.close();
    });

});


