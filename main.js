


//var это старый способ объявления переменных. Можно обновлять и изменять, но сейчас его редко используют, т.к работает с ошибками.
var city = 'Osh';

//let современный способ объявления переменных. Значение можно изменять, но нельзя объявить переменную с тем же именем повторно.
let age = 17;

//const современный способ объявления переменных. Значение нельзя переназначить после создания. В основном используется постоянно
const username = 'Iroda';

console.log(city);
console.log(age);
console.log(username);


//str хранит строку (text)
let str = 'Hello world';
str = "Hello JavaScript";
console.log(str);


//num число 
let num = 229;
console.log(num);

//bool может быть: true (да) false (нет)
let bool = true;
console.log(bool);

//null означает “значение специально пустое”
let Null = null;
console.log(Null);

//und это автоматически означает undefined (можно без undefined)
let und = undefined;
console.log(und);


//object → структура с данными
let obj = {
    name: 'Iroda',
    age: 17,
    family: {
        dad: true,
        mama: true,
        brothers: 2,
        sisters: 1
    }
}
console.log(obj.family);


// унарный плюс перед строкой
let a = +"123";

// унарный плюс + пустая строка
let b = +'';

// число для проверки
let score = 22;

// тернарный оператор
let result = score > 18 ? "Взрослый" : "Нет";

// вывод в консоль
console.log(a);
console.log(b);
console.log(result);