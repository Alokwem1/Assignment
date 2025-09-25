function insertOrReplace(arr) {
    const index = arr.indexOf("Goodness");

    if (index === -1) {
        arr.push("Goodness");
        console.log(`"Goodness" added: ${arr}`);
    } else {
        // If "Goodness" exists, replace it with "Goodness Updated"
        arr[index] = "Goodness Updated";
        console.log(`"Goodness" replaced: ${arr}`);
    }
}


insertOrReplace(["Precious", "KC", "Goodness", "Nelson"]);
insertOrReplace(["Precious", "KC", "Nelson"]); 