export const detectPalindromo = (string) => {
  // Eliminar los espacios en blanco y convertir todo a minúsculas
  const cleanString = string.toLowerCase().replace(/\s/g, "");

  // Obtener la longitud de la cadena limpia
  const length = cleanString.length;

  // Comparar caracteres desde los extremos hacia el centro
  for (let i = 0; i < length / 2; i++) {
    if (cleanString[i] !== cleanString[length - 1 - i]) {
      return false;
    }
  }

  return true;
};

export const divide = (dividend, divisor) => {
  // Handling special case: if the divisor is 0
  if (divisor === 0) {
    return "Cannot divide by zero";
  }

  // Handling special case: if the dividend is 0
  if (dividend === 0) {
    return 0;
  }

  // Determine if the result will be positive or negative
  const sign = (dividend < 0) ^ (divisor < 0) ? -1 : 1;

  // Convert numbers to positive for easier calculation
  let a = Math.abs(dividend);
  const b = Math.abs(divisor);

  // Initialize the result and variables for binary search
  let result = 0;
  let remainder;

  // Binary search to find the quotient
  for (let i = 31; i >= 0; i--) {
    if (a >>> i >= b) {
      a -= b << i;
      result += 1 << i;
    }
  }

  // Apply the sign to the result
  result = sign > 0 ? result : -result;

  // Return the result
  return result;
};
