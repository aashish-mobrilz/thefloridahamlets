export function formatCurrency(amount) {
  const num = Number(amount || 0);
  const abs = Math.abs(num).toFixed(2);
  return num < 0 ? `-$${abs}` : `$${abs}`;
}

export function formatBalanceLabel(balance) {
  const num = Number(balance || 0);
  if (num < 0) {
    return {
      text: `$${Math.abs(num).toFixed(2)} Credit`,
      kind: 'credit',
    };
  }
  if (num === 0) {
    return {
      text: '$0.00 Due',
      kind: 'paid',
    };
  }
  return {
    text: `$${num.toFixed(2)} Due`,
    kind: 'due',
  };
}

export function formatShortDate(isoDate) {
  if (!isoDate) return '';
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function cleanDemoLabel(text) {
  return String(text || '').replace(/\s*\(Demo(?:\s+Co-Owner|\s+Inactive)?\)/gi, '').trim();
}

export function formatLotLabel(lotId) {
  const num = String(lotId || '').replace(/^lot-/i, '');
  return num ? `Lot ${num}` : String(lotId || '');
}
