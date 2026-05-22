
// =====================
// ЗАВДАННЯ 1
// Уникальные элементы массива
// =====================

function unique(arr) {
    return [...new Set(arr)];
}

console.log("Завдання 1:");
console.log(unique([1, 2, 2, 3, 4, 4, 5]));


// =====================
// ЗАВДАННЯ 2
// Фильтр анаграм
// =====================

function aclean(arr) {
    let map = new Map();

    for (let word of arr) {
        let sorted = word.toLowerCase().split("").sort().join("");
        map.set(sorted, word);
    }

    return Array.from(map.values());
}

console.log("\nЗавдання 2:");
console.log(aclean(["roma", "mora", "test", "sett", "cat"]));


// =====================
// ЗАВДАННЯ 3
// Подсчет входжений (Map)
// =====================

function countOccurrences(arr) {
    let map = new Map();

    for (let num of arr) {
        map.set(num, (map.get(num) || 0) + 1);
    }

    return map;
}

console.log("\nЗавдання 3:");
console.log(countOccurrences([1, 2, 2, 3, 3, 3, 4]));


// =====================
// ЗАВДАННЯ 4
// Проверка уникальности
// =====================

function isUnique(arr) {
    return new Set(arr).size === arr.length;
}

console.log("\nЗавдання 4:");
console.log(isUnique([1, 2, 3, 4]));     // true
console.log(isUnique([1, 2, 2, 3]));     // false