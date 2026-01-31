import readline from "readline/promises"

export async function bekeres(halmazNev){

    const r1 = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })

    let i = 0
    let halmaz = []

    while(true){
        let valasz = parseInt(await r1.question(`${halmazNev} halmaz ${i}. eleme: `))

        if(!valasz){
            r1.close()
            return halmaz
        }
        if(!halmaz.includes(valasz)){
            halmaz.push(valasz)
            i++
        }
        else{
            console.log(`HIBA! az ${valasz} mar benne van a ${halmazNev} halmazban!`)
            continue
        }
    }
}

export function kiirats(aHalmaz, bHalmaz){
    console.log(`Az A halmaz elemei: ${aHalmaz}`)
    console.log(`Az B halmaz elemei: ${bHalmaz}`)

    let metszet = []
    aHalmaz.forEach(elem => {
        if(bHalmaz.includes(elem)){
            metszet.push(elem)
        }
    });
    if(metszet){
        console.log("A metszteben levo elemek: " + metszet)
    }else{ console.log("a két halmaz metszete üres halmaz")}
}
