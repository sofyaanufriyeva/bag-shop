const quantityText = "3";
const priceText = "18990";
const promo = "SALE10";
const method = "courier";
const userName = "Соня";

const quantity = Number(quantityText)
const price = Number(priceText)

let total
let salePrice 
let sale
let deliveryPrice

if (!quantity || quantity < 0) {
    console.log("Укажите количество")
} else {
    total = price * quantity
    switch (promo) {
        case "SALE10":
            sale = total * 10 / 100;
            salePrice = price * quantity - sale;
            break;
        case "SALE20":
        case "VIP":
            sale = total * 20 / 100;
            salePrice = price * quantity - sale;
            break;
        default:
            sale = 0;
            salePrice = price * quantity;
            break;
    }

    

    if(salePrice >= 50000) {
        deliveryPrice = 0
    } else if (!method) {
        console.log("Выберите способ получения")
    } else if (method !== "pickup" && method !== "courier" && method !== "kazpost" && method !== "cdek") {
        console.log("Вы ввели некорректный способ доставки")
    } else if(method === "pickup") {
        deliveryPrice = 0
    } else if (method === "courier") {
        deliveryPrice = 2000
    } else if (method === "kazpost") {
        deliveryPrice = 3000
    } else if (method === "cdek") {
        deliveryPrice = 5000
    } else {
        deliveryPrice = 0
    }

    const totalPrice = salePrice + deliveryPrice

    const message = userName ? "Здравствуйте, " + userName : "Введите имя"

    console.log(message + ". Сумма вашего заказа составляет " + total + ". Скидка составляет " + sale  + ". Сумма после скидки " + salePrice + ". Сумма доставки составляет " + deliveryPrice + ". Итого к оплате будет: " + totalPrice)
}



