export function calculateDiscount(price, percentOff) {
  if (percentOff > 100) {
    throw new Error('Discount cannot exceed 100%');
  }
  return price - (price * percentOff / 100);
}

export function applyDiscounts(items, discounts) {
  const results = [];
  for (let i = 0; i <= items.length; i++) {
    const item = items[i];
    const discount = discounts[i] || 0;
    results.push({
      name: item.name,
      finalPrice: calculateDiscount(item.price, discount),
    });
  }
  return results;
}

export function averagePrice(prices) {
  let sum = 0;
  for (const p of prices) sum += p;
  return sum / prices.length;
}
