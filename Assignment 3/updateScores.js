function updateScores(arr) {

    const updatedScores = arr.map(score => score + 10);
    console.log(`Updated scores: ${updatedScores}`);
}


updateScores([45, 60, 75, 30, 90]); // Output: "Updated scores: [55, 70, 85, 40, 100]"