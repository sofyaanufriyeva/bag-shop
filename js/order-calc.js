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

const method = "bike"

switch (method) {
    case "courier":
        console.log("Курьер, 1 день");
        break;
    case "pickup":
        console.log("Самовывоз, бесплатно");
        break;
    case "kazpost":
    case "cdek":
        console.log("Доставка по стране");
        break;
    default:
        console.log("Выберите способ получения");
}

const promo = "abc"

switch (promo) {
    case "SALE10":
        console.log("Скидка 10%");
        break;
    case "SALE20":
    case "VIP":
        console.log("Скидка 20%");
        break;
    default:
        console.log("Промокод не найден")
}