const bagNameAperol = "Aperol" // Выбрала const потому что названия сумок меняться не будут
const priceAperol = 29990 // Та же самая причина, цена не будет меняться
let countAperol = 1 // А от количество меняться может, поэтому let

const bagNameForest = "Forest"
const priceForest = 18990
let countForest = 1

const bagNamePearl = "Pearl"
const pricePearl = 24990
let countPearl = 0

countAperol = countAperol + 1
countPearl = countPearl + 1

const totalAperol = countAperol * priceAperol
const totalForest = countForest * priceForest
const totalPearl = countPearl * pricePearl

const totalAll = totalAperol + totalForest + totalPearl

console.log(bagNameAperol + ': ' + countAperol + ' шт., ' + totalAperol)
console.log(bagNameForest + ': ' + countForest + ' шт., ' + totalForest)
console.log(bagNamePearl + ': ' + countPearl + ' шт., ' + totalPearl)
console.log('Итого: ' + totalAll + ' тг.')
