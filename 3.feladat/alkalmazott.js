import fs from "node:fs"
import * as csv from "csv/sync";

export class Alkalmazott {
    constructor(name, income, birthYear, location) {
        this.name = name;
        this.income = income;
         this.birthYear = birthYear;
        this.location = location;
    }
}

export function beolvasas(){

    const tartalom = fs.readFileSync("employees.csv")

    const feldolgozott = csv.parse(tartalom, {
        delimiter: ";",
        columns: true
    })
    return feldolgozott
}