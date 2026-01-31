import readline from "readline/promises";

const r1 = readline.createInterface({ 
    input: process.stdin,
    output: process.stdout
})

let szam = parseInt(await r1.question("Add meg a szamot: "))
let szo = await r1.question("Add meg a szot: ")
r1.close();

let adatok = [];
for (let i = 0; i < szam; i++) {
    adatok.push(szo.toUpperCase())
}
console.log(adatok.join(" "))