// Первой


let number = Number(prompt("Введите число:"));

while (number >= 1) {
    console.log(number);
    number--;
}

console.log("Поехали!");


// Второй

for (let i = 1; i <= 10; i++) {
    console.log("5 * " + i + " = " + (5 * i));
}

// Третий

let secret = 7;
let guess;

do {
    guess = prompt("Угадайте число:");

    if (guess === null) {
        break;
    }

    guess = Number(guess);

} while (guess !== secret);

if (guess === secret) {
    alert("Поздравляем! Вы угадали число!");
}

// Четвертой

let count = Number(prompt("Сколько заголовков вывести?"));

for (let i = 1; i <= count; i++) {
    if (i % 2 === 0) {
        document.write(<h1>Привет, мир!</h1>);
    } else {
        document.write(<h1>Пока, мир!</h1>);
    }
}

// Пятой

let sum = 0;

while (true) {
    let value = prompt("Введите число:");

    if (value === null || value === "") {
        break;
    }

    sum += Number(value);
}

alert("Общая сумма: " + sum);