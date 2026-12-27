const priceText = "24990";
const quantityText = "2";
const deliveryCost = 3000;
const freeDeliveryFrom = 50000;

console.log(typeof priceText)
console.log(typeof quantityText)

const priceNumber = Number(priceText)
const quantityNumber = Number(quantityText)

console.log(typeof priceNumber)
console.log(typeof quantityNumber)

const totalPrice = priceNumber * quantityNumber
const isFreeDelivery = totalPrice >= freeDeliveryFrom
const canOrder = quantityNumber > 0 && totalPrice <= 100000

console.log('Количество равно 2: ' + (quantityNumber === 2))
console.log('Общая сумма: ' + totalPrice + ', бесплатная ли доставка: ' + isFreeDelivery + ', можно ли заказать: ' + canOrder)