export const mod = (value: number, divisor: number) =>
  ((value % divisor) + divisor) % divisor;
