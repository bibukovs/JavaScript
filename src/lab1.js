/* Лабораторна робота: функції та масиви
   У цьому файлі немає виводу в консоль.
   Кожна функція повинна повертати результат через return,
   якщо в умові конкретного завдання не зазначено інше.
*/

/* Завдання 0. Пошук елемента в масиві.

   Дано масив чисел. Перевірте, чи містить масив число, що відповідає
   дню вашого народження.

   Функція containsBirthDay повинна приймати:
   - numbers — масив чисел;
   - birthDay — число, що відповідає дню вашого народження.

   Функція повинна повернути true, якщо birthDay присутній у масиві,
   і false — якщо такого числа немає.

   У файлі run.js функція викликається тричі для трьох масивів,
   які разом містять усі можливі дні місяця від 1 до 31.
*/
function containsBirthDay(numbers, birthDay) {
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] === birthDay) {
            return true;
        }
    }
    return false;
}


/* Приклад реалізації аналога методу map().
   Ця функція вже реалізована і наведена як приклад для завдання з filter().
*/
function myMap(array, callback) {
    const result = [];

    for (let i = 0; i < array.length; i++) {
        result.push(callback(array[i], i, array));
    }

    return result;
}


/* Завдання 1. Реалізація аналога методу indexOf().

   Реалізуйте власну функцію, яка працює аналогічно до методу indexOf().

   Функція myIndexOf повинна приймати:
   - array — масив;
   - value — значення для пошуку.

   Функція повинна повернути індекс першого знайденого елемента.
   Якщо значення відсутнє в масиві — повернути -1.

   Не використовуйте вбудований метод Array.prototype.indexOf().
*/
function myIndexOf(array, value) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === value) {
            return i;
        }
    }
    return -1;
}


/* Завдання 2. Реалізація аналога методу filter().

   Реалізуйте власний аналог методу масивів filter(), використовуючи
   наведений вище myMap() як приклад структури функції.

   Функція myFilter повинна приймати:
   - array — початковий масив;
   - predicate — функцію-предикат.

   predicate(element, index, array) повертає true або false.
   До результуючого масиву потрібно додати лише ті елементи,
   для яких predicate повернув true.

   Не використовуйте вбудований метод Array.prototype.filter().
*/
function myFilter(array, predicate) {
    const result = [];

    for (let i = 0; i < array.length; i++) {
        if (predicate(array[i], i, array)) {
            result.push(array[i]);
        }
    }

    return result;
}


/* Завдання 3. Аналіз роботи методів shift() та pop().

   Код нижче вже реалізовано. Подивіться на результат його виконання
   у консолі та поясніть:

   1. Яке значення буде збережено у змінній first.
   2. Яке значення буде збережено у змінній last.
   3. Який вигляд матиме масив numbers після виконання всіх операцій.
   4. Як методи shift() та pop() впливають на початковий масив.

   Змінювати реалізацію функції не потрібно.
*/
function getShiftAndPopResult() {
    const numbers = [10, 20, 30, 40, 50];

    const first = numbers.shift();
    const last = numbers.pop();

    return {
        first: first,
        last: last,
        numbers: numbers
    };
}


/* Завдання 4. Пошук елементів, що не є спільними для двох масивів.

   Дано два масиви. Потрібно знайти елементи, які присутні лише
   в одному з двох масивів, тобто не входять до їхньої спільної частини.

   Функція getNonCommonElements повинна приймати два масиви
   та повертати новий масив із такими елементами.

   Наприклад:
   first  = [1, 2, 3, 4]
   second = [3, 4, 5, 6]

   Результат: [1, 2, 5, 6]
*/
function getNonCommonElements(first, second) {
    const onlyInFirst = myFilter(first, function (element) {
        return myIndexOf(second, element) === -1;
    });

    const onlyInSecond = myFilter(second, function (element) {
        return myIndexOf(first, element) === -1;
    });

    return onlyInFirst.concat(onlyInSecond);
}