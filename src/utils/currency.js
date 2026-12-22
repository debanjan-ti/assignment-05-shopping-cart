const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function toPaise(amount) {
  return Math.round((Number(amount) || 0) * 100);
}

function fromPaise(paise) {
  return paise / 100;
}

export function formatINR(amount) {
  return inrFormatter.format(amount);
}

// Compute every line, discount, GST slab, CGST/SGST split, and grand total in
// integer paise so displayed figures always reconcile to the exact ₹0.01.
export function calculateCartTotals(items, appliedCoupon) {
  const subtotalPaise = items.reduce(
    (sum, item) => sum + toPaise(item.price) * item.quantity,
    0
  );

  const discountRate = appliedCoupon ? appliedCoupon.percent : 0;
  const discountPaise = Math.round((subtotalPaise * discountRate) / 100);
  const taxableTotalPaise = Math.max(0, subtotalPaise - discountPaise);

  const slabMap = {};
  for (const item of items) {
    const linePaise = toPaise(item.price) * item.quantity;
    const rate = item.gstRate;
    if (!slabMap[rate]) {
      slabMap[rate] = { rate, linePaise: 0 };
    }
    slabMap[rate].linePaise += linePaise;
  }

  let totalGstPaise = 0;
  const slabBreakdown = Object.values(slabMap)
    .sort((a, b) => a.rate - b.rate)
    .map((slab) => {
      const taxablePaise =
        subtotalPaise > 0
          ? Math.round((slab.linePaise * taxableTotalPaise) / subtotalPaise)
          : 0;
      const taxPaise = Math.round((taxablePaise * slab.rate) / 100);
      totalGstPaise += taxPaise;
      return {
        rate: slab.rate,
        taxableAmount: fromPaise(taxablePaise),
        taxAmount: fromPaise(taxPaise),
      };
    });

  const cgstPaise = Math.floor(totalGstPaise / 2);
  const sgstPaise = totalGstPaise - cgstPaise;
  const grandTotalPaise = taxableTotalPaise + totalGstPaise;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    itemCount,
    subtotal: fromPaise(subtotalPaise),
    discountRate,
    discountAmount: fromPaise(discountPaise),
    taxableTotal: fromPaise(taxableTotalPaise),
    totalGst: fromPaise(totalGstPaise),
    cgst: fromPaise(cgstPaise),
    sgst: fromPaise(sgstPaise),
    slabBreakdown,
    grandTotal: fromPaise(grandTotalPaise),
  };
}
