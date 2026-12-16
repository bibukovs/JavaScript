
function calculateProductTotalPrice(price, quantity) {
    return price * quantity;
}

function convertMsToTimeSpan(totalMs) {
    let hours, minutes, seconds, milliseconds;

    hours = Math.floor(totalMs / 3600000);
    minutes = Math.floor((totalMs % 3600000) / 60000);
    seconds = Math.floor((totalMs % 60000) / 1000);
    milliseconds = totalMs % 1000;

    return {
        hours: hours,
        minutes: minutes,
        seconds: seconds,
        milliseconds: milliseconds
    };
}

function getNumberSignStr(number) {
    if (number >= 0) {
        return "+";
    }
    return "-";
}
function getGradeResult(score) {
    if (score < 0 || score > 100) {
        return "#ERR";
    }
    if (score >= 90) {
        return "excellent";
    }
    if (score >= 75) {
        return "good";
    }
    if (score >= 60) {
        return "satisfactory";
    }
    return "unsatisfactory";
}

function calculateFactorial(n) {
    if (n < 0) {
        return -1;
    }

    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function calculateCartTotal(cartItems) {
    let total = 0;
    const itemCount = cartItems.length;

    for (let i = 0; i < itemCount; i++) {
        const price = cartItems[i].price;
        const quantity = cartItems[i].quantity;
        total += price * quantity;
    }

    return total;
}
function getBeastNumberSum1() {
    const beastNumber = 666;
    let total = 0;

    for (let i = 1; i <= beastNumber; i++) {
        total += i;
    }

    return total;
}
function getBeastNumberSum2() {
    const beastNumber = 666;
    let total = 0;
    let i = 1;

    while (i <= beastNumber) {
        total += i;
        i++;
    }

    return total;
}
function getBeastNumberSum3() {
    const beastNumber = 666;
    let total = 0;
    let i = 1;

    do {
        total += i;
        i++;
    } while (i <= beastNumber);

    return total;
}

function getBeastNumberSum2_AnotherApproach() {
    const beastNumber = 666;
    let total = 0;
    let i = 1;

    while (true) {
        if (i > beastNumber) {
            break;
        }
        total += i;
        i++;
    }

    return total;
}

function getDivisibleNumbers(limit, divisor) {
    const result = [];
    let i = 1;

    while (true) {
        if (i > limit) {
            break;
        }

        if (i % divisor === 0) {
            result.push(i);
        }

        i++;
    }

    return result;
}

function getSameDigitNumbers(limit) {
    const results = [];

    for (let currentNumber = 10; currentNumber <= limit; currentNumber++) {
        const str = String(currentNumber);
        let allSame = true;

        for (let j = 1; j < str.length; j++) {
            if (str[j] !== str[0]) {
                allSame = false;
                break;
            }
        }

        if (allSame) {
            results.push(currentNumber);
        }
    }

    return results;
}