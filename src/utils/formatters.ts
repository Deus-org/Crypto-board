export const formatCurrency = (value: number) => {
  if (value === 0) return '$0.00';
  if (value < 0.01 && value > 0) {
    let formatted = value.toFixed(8);
    formatted = formatted.replace(/\.?0+$/, '');
    return `$${formatted}`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const formatPercentage = (value: number | null | undefined) => {
  if (value == null) return '0.00%';
  const formatted = value.toFixed(2);
  return `${value > 0 ? '+' : ''}${formatted}%`;
};

export const formatCompactNumber = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short',
  }).format(value);
};
