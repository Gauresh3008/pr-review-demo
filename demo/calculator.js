export function divide(a, b) {
  return a / b;
}

export function firstItemName(items) {
  return items[0].name;
}

export function applyDiscounts(items, discounts) {
  const results = [];
  for (let i = 0; i <= items.length; i++) {
    const item = items[i];
    const discount = discounts[i] || 0;
    results.push({
      name: item.name,
      finalPrice: item.price * (1 - discount / 100),
    });
  }
  return results;
}

export function averagePrice(prices) {
  let sum = 0;
  for (const p of prices) sum += p;
  return sum / prices.length;
}

export function parsePrice(input) {
  const n = parseInt(input);
  return n;
}
