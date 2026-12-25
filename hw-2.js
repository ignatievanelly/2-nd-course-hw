// Задание 1
let password = 'пароль';
let enterPassword = prompt('Введите пароль');

if (enterPassword === password) {
  alert('Пароль введен верно');
} else {
  alert('Пароль введен неправильно');
}

// Задание 2
let c = 9;
if (c >= 0 && c <= 10) {
console.log('Верно');
} else {
console.log('Неверно');
}

// Задание 3
let d = 33;
let e = 333;

if (d >= 100 || e>= 100) {
  console.log("Верно");
} else {
    console.log("Неверно");
}

// Задание 4 
let a = '2';
let b = '3';

alert(Number(a) + Number(b));

// Задание 5
let monthNumber = 12;

if (monthNumber > 12 || monthNumber < 1) {
  console.log('ввели что-то не то');
} else {
  switch (monthNumber) {
    case 12:
    case 1:
    case 2:
      console.log('зима');
      break;
    case 3:
    case 4:
    case 5:
      console.log('весна');
      break;
    case 6:
    case 7:
    case 8:
      console.log('лето');
      break;
    case 9:
    case 10:
    case 11:
      console.log('осень');
      break;
  }
}

// Задание 1 
let input = prompt('Пожалуйста, введите любое число');
let number = Number(input);

if (isNaN(number)) {
  alert('Введенное значение не является числом');
} else {
 
  if (number % 2 === 0) {
    alert('Число четное');
  } else {
    alert('Число нечетное');
  }
}

// Задание 2 
let clientOS = 0;

if (clientOS === 0) {
  console.log('Установите версию приложения для iOS по ссылке');
} else if (clientOS === 1) {
  console.log('Установите версию приложения для Android по ссылке');
} else {
  console.log('Неизвестно');
}

// Задание 3
let client = 0;             
let clientDeviceYear = 2015;  

if (client === 0) {
  if (clientDeviceYear < 2015) {
    console.log('Установите облегченную версию приложения для iOS по ссылке');
  } else {
    console.log('Установите версию приложения для iOS по ссылке');
  }
} else {
  if (clientDeviceYear < 2015) {
    console.log('Установите облегченную версию приложения для Android по ссылке');
  } else {
    console.log('Установите версию приложения для Android по ссылке');
  }
}
