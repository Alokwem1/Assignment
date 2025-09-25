function countOccurrences(arr, item) {
    // function (element) {
    // return element === item;
    //}
    const count = arr.filter(element => element === item).length;
    console.log(`${item} occurs ${count} time(s) in the array.`);
}

countOccurrences(["red", "blue", "red", "green", "red"], "red"); 
countOccurrences(["red", "blue", "red", "green", "red"], "blue"); 