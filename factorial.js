const factorial = (num) => {
  let total = 1;

  for (let i = 1; i <= num; i++) {
    total = total * i;
  }
  return total;
};

if (require.main === module) {
  const result = factorial(3);

  console.log(result);
}
module.exports = factorial;
