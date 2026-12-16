// Constantes: Declara una constante por denominación con separador numérico (100_000).

const readline = require("readline").createInterface({
     input: process.stdin,
      output: process.stdout });

readline.question("Entrada = ", respuesta => {
const BILLETE_100MIL = 100_000;
const BILLETE_50MIL = 50_000;
const BILLETE_20MIL = 20_000;
const BILLETE_10MIL = 10_000;
const BILLETE_5MIL = 5_000;
const BILLETE_2MIL = 2_000;
const BILLETE_1MIL = 1_000;

const monto = Number (respuesta);
let restante = monto ; 
let totalPiezas = 0;


const b100 = Math.floor(restante/100_000);
restante %= BILLETE_100MIL;
totalPiezas += b100; 

const b50 = Math.floor(restante/50_000);
restante %= BILLETE_50MIL;
totalPiezas += b50; 

const b20 = Math.floor(restante/20_000);
restante %= BILLETE_20MIL;
totalPiezas += b20; 

const b10 = Math.floor(restante/10_000);
restante %= BILLETE_10MIL;
totalPiezas += b10; 

const b5 = Math.floor(restante/5_000);
restante %= BILLETE_5MIL;
totalPiezas += b5; 

const b2 = Math.floor(restante/2_000);
restante %= BILLETE_2MIL;
totalPiezas += b2; 

const b1 = Math.floor(restante/1_000);
restante %= BILLETE_1MIL;
totalPiezas += b1; 

console.log(`Entrada: ${respuesta} → 100.000 x ${b100}, 50.000 x ${b50}, 20.000 x ${b20}, 10.000 x ${b10}, 5.000 x ${b5}, 2.000 x ${b2}, 1.000 x ${b1} | Total piezas: ${totalPiezas}.`);

   readline.close();
    });