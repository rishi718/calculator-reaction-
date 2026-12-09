// Pure helper: takes two number strings and an operator, returns a string.
// No React, no eval().
export function computeResult(numStr1, numStr2, op) {
  const a = Number(numStr1);
  const b = Number(numStr2);
  let result = 0;

  if (op === "+") {
    result = a + b;
  }

  if (op === "-") {
    result = a - b;
  }

  if (op === "×") {
    result = a * b;
  }

  if (op === "÷") {
    if (b === 0) {
      return "Cannot divide by 0";
    }
    result = a / b;
  }

  // Rounding fixes floating point errors like 0.1 + 0.2 = 0.30000000000000004
  return String(parseFloat(result.toFixed(10)));
}
