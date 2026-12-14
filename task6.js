function printNumberPyramid(n) {
  for (let i = 1; i <= n; i++) {
    const spaces = " ".repeat(n - i);
    const numbers = Array(i).fill(i).join(" ");
    console.log(spaces + numbers);
  }
}

printNumberPyramid(4);