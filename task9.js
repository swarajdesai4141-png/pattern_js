function printHourglass(n) {
  // Upper inverted pyramid (rows 0 to n - 1)
  for (let i = 0; i < n; i++) {
    let spaces = " ".repeat(i);
    let stars = "*".repeat(2 * (n - i) - 1);
    console.log(spaces + stars);
  }

  // Lower upright pyramid (rows 1 to n - 1)
  for (let i = 1; i < n; i++) {
    let spaces = " ".repeat(n - i - 1);
    let stars = "*".repeat(2 * i + 1);
    console.log(spaces + stars);
  }
}

// Example usage:
printHourglass(4);
