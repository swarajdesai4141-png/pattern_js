function printDiamond(n) {
  // Upper half (including middle row)
  for (let i = 1; i <= n; i++) {
    const spaces = " ".repeat(n - i);
    const stars = Array(i).fill("*").join(" ");
    console.log(spaces + stars);
  }

  // Lower half
  for (let i = n - 1; i >= 1; i--) {
    const spaces = " ".repeat(n - i);
    const stars = Array(i).fill("*").join(" ");
    console.log(spaces + stars);
  }
}

printDiamond(5);