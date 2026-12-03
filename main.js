let num1 = Number(prompt("Введите первое число:"));
let num2 = Number(prompt("Введите второе число:"));
let operation = prompt("Введите операцию (+, -, *, /):");
let result;

if (operation == "+") {
    result = num1 + num2;
} else if (operation == "-") {
    result = num1 - num2;
} else if (operation == "*") {
    result = num1 * num2;
} else if (operation == "/") {
    result = num1 / num2;
} else {
    result = "Неверная операция";
}

console.log("1. Калькулятор:", result);

let number = Number(prompt("Введите число:"));

if (number % 2 == 0) {
    console.log("2. Число чётное");
} else {
    console.log("2. Число нечётное");
}

let login = prompt("Введите логин:");
let password = prompt("Введите пароль:");

if (login == "admin" && password == "1234") {
    console.log("3. Добро пожаловать!");
} else {
    console.log("3. Ошибка");
}

let age = Number(prompt("Введите возраст:"));

if (age < 7 || age > 65) {
    console.log("4. Билет бесплатный");
} else {
    console.log("4. Стоимость билета: 300 рублей");
}

let color = prompt("Введите цвет светофора:");

if (color == "красный") {
    console.log("5. Стой");
} else if (color == "жёлтый") {
    console.log("5. Жди");
} else if (color == "зелёный") {
    console.log("5. Иди");
} else {
    console.log("5. Нет такого цвета");
}

let secretNumber = Math.floor(Math.random() * 5) + 1;
let guess = Number(prompt("Угадай число от 1 до 5:"));

if (guess == secretNumber) {
    console.log("6. Ты угадал!");
} else if (guess > secretNumber) {
    console.log("6. Меньше!");
} else {
    console.log("6. Больше!");
}