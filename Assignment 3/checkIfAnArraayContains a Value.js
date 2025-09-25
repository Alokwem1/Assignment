function checkValue(arr, value) {
    if (arr.includes(value)) {
        console.log(`${value} is in the array.`);
    } else {
        console.log(`${value} is not in the array.`);
    }
}

checkValue(["apple", "mango", "banana", "grape"], "banana"); // Output: banana is in the array.
checkValue(["apple", "mango", "banana", "grape"], "Orange"); // Output: Orange is not in the array.