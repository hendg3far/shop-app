export function getFinalPrice(price, discountPercentage = 0) {
  return (price * (1 - discountPercentage / 100)).toFixed(2);
}
