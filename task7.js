function printPascalsTriangle(n) {
  for (let i = 0; i < n; i++) {
    let row = "";

    // Add leading spaces for pyramid alignment
    for (let s = 0; s < n - i - 1; s++) {
      row += " ";
    }

    // Calculate and append binomial coefficients
    let number = 1;
    for (let j = 0; j <= i; j++) {
      row += number + " ";
      number = (number * (i - j)) / (j + 1);
    }

    console.log(row.trimEnd());
  }
}

// Example usage:
printPascalsTriangle(5);
