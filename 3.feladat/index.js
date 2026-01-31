import { read, readlink } from "fs";
import { beolvasas } from "./alkalmazott.js";
import readline from "readline/promises";
import { stdin, stdout } from "process";

const adatok = beolvasas()

const r1 = readline.createInterface({
    input: stdin,
    output: stdout
})

function hanyAlkalmazott(){
    return adatok.length
}

function atlagJovedelem(){
    let sum = 0
    adatok.forEach(element => {
        sum += parseInt((element.income).slice(1))
    });
    return sum/adatok.length
}

async function dolgozoKereses(){
    const nev = await r1.question("add meg a dolgozo nevet: ")
    r1.close()
    let found = false
    adatok.forEach(element => {
        if(element.name == nev){
            found = true
            let eletkor = 2026 - parseInt(element.birthyear)
            let szekhely = element.location
            let haviJovedelem = parseInt(element.income.slice(1)) * 400 / 12
            console.log("Szekhely: " + szekhely)
            console.log("Eletkor: " + eletkor)
            console.log("Havi jovedelem: " + haviJovedelem)
        }
    });
    if(!found){
        console.log("Nincs ilyen nevű dolgozó!")
    }
}

console.log("A cegnel: " + hanyAlkalmazott() + " dolgozik.")
console.log("Az atalg jovedelem: " + atlagJovedelem())
dolgozoKereses()
