for (let i = 1; i <= 100; i++) {
    if (i % 15 === 0) {
      cl("FizzBuzz");
    } else if (i % 3 === 0) {
      cl("Fizz");
    } else if (i % 5 === 0) {
      cl("Buzz");
    } else {
      cl(i);
  }
}
