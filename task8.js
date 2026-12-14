function printHollowSquare(n) {
  for (let i = 0; i < n; i++) {
    let row = "";

    for (let j = 0; j < n; j++) {
      // Print '*' on the first/last row or first/last column
      if (i === 0 || i === n - 1 || j === 0 || j === n - 1) {
        row += "* ";
      } else {
        row += "  ";
      }
    }

    console.log(row.trimEnd());
  }
}

// Example usage:
printHollowSquare(5);
