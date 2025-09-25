function sumArray(arr) {
    
    const sum = arr.reduce((total, current) => total + current, 0);
    console.log(`The sum of the array elements is: ${sum}`);
}

sumArray([10, 20, 30, 40, 50]); // Output: "The sum of the array elements is: 150"