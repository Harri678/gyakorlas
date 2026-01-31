import { bekeres, kiirats } from "./feladat2.js";

const aHalmaz = await bekeres("A")
const bHalmaz = await bekeres("B")

kiirats(aHalmaz, bHalmaz)