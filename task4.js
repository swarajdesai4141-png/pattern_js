function printPyramid(n) {
  for (let i = 1; i <= n; i++) {
    const spaces = " ".repeat(n - i);
    const stars = Array(i).fill("*").join(" ");
    console.log(spaces + stars);
  }
}

printPyramid(5);