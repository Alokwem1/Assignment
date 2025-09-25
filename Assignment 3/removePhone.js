function removePhones(arr) {
    const filteredArray = arr.filter(item => item !== "Phone");
    console.log(`Updated array: ${filteredArray}`);
}

removePhones(["Laptop", "Phone", "Tablet", "Headphones", "Phone"]); 