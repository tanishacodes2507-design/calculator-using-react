export function computeResult(numStr1, numStr2, op) {
  const num1 = parseFloat(numStr1);
  const num2 = parseFloat(numStr2);

  if (isNaN(num1) || isNaN(num2)) {
    return '0';
  }

  let result = 0;

  if (op === '+') {
    result = num1 + num2;
  } else if (op === '-') {
    result = num1 - num2;
  } else if (op === '×') {
    result = num1 * num2;
  } else if (op === '÷') {
    if (num2 === 0) {
      return 'Cannot divide by 0';
    }
    result = num1 / num2;
  }

  return String(Number(result.toFixed(10)));
}
