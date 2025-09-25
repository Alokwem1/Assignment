function removeDuplicates(arr) {
    const uniqueArray = [...new Set(arr)];
    console.log(`Array without duplicates: ${uniqueArray}`);
}

removeDuplicates([1, 2, 3, 2, 4, 1, 5]); 
