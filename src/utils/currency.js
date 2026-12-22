const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatINR(amount) {
  return inrFormatter.format(amount);
}

export function calculateCartTotals(items, appliedCoupon) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const discountRate = appliedCoupon ? appliedCoupon.percent : 0;
  const discountAmount = (subtotal * discountRate) / 100;
  const discountedFactor = subtotal > 0 ? (subtotal - discountAmount) / subtotal : 1;

  const gstBySlab = {};
  let totalGst = 0;

  for (const item of items) {
    const lineSubtotal = item.price * item.quantity;
    const taxableLineValue = lineSubtotal * discountedFactor;
    const lineGst = (taxableLineValue * item.gstRate) / 100;
    totalGst += lineGst;

    const slabKey = item.gstRate;
    if (!gstBySlab[slabKey]) {
      gstBySlab[slabKey] = { rate: slabKey, taxableAmount: 0, taxAmount: 0 };
    }
    gstBySlab[slabKey].taxableAmount += taxableLineValue;
    gstBySlab[slabKey].taxAmount += lineGst;
  }

  const slabBreakdown = Object.values(gstBySlab).sort((a, b) => a.rate - b.rate);
  const taxableTotal = Math.max(0, subtotal - discountAmount);
  const grandTotal = taxableTotal + totalGst;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    itemCount,
    subtotal,
    discountRate,
    discountAmount,
    taxableTotal,
    totalGst,
    cgst: totalGst / 2,
    sgst: totalGst / 2,
    slabBreakdown,
    grandTotal,
  };
}
