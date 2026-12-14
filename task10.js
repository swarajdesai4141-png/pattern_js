function printZigZag(n) {
  const cycleLength = 2 * (n - 1);
  const totalCols = 2 * cycleLength + 1; // Width for 2 zig-zag waves

  for (let i = 0; i < n; i++) {
    let row = "";

    for (let j = 0; j < totalCols; j++) {
      // Calculate distance from the peak of each wave
      if (Math.abs((j % cycleLength) - (n - 1)) === i) {
        row += "*";
      } else {
        row += " ";
      }
    }

    console.log(row.trimEnd());
  }
}

// Example usage:
printZigZag(5);
