"use strict";

function integerCents(value) {
  const amount = Number(value);
  return Number.isSafeInteger(amount) ? amount : 0;
}
function money(cents) {
  return (cents / 100).toFixed(2);
}
function buildAffiliateFinance(ledger, withdrawals, coverage) {
  const seenLedger = new Set();
  let commissionCents = 0, reversalCents = 0, invalidLedger = 0;
  for (const entry of Array.isArray(ledger) ? ledger : []) {
    if (!entry || !["commission", "commission_reversal"].includes(entry.type) ||
        (entry.id && seenLedger.has(String(entry.id)))) continue;
    if (entry.id) seenLedger.add(String(entry.id));
    const amount = Number(entry.amountCents);
    if (!Number.isSafeInteger(amount)) { invalidLedger += 1; continue; }
    if (entry.type === "commission") commissionCents += Math.max(0, amount);
    if (entry.type === "commission_reversal") reversalCents += Math.abs(amount);
  }

  const statuses = {
    pending: { count: 0, amountCents: 0 },
    approved: { count: 0, amountCents: 0 },
    paid: { count: 0, amountCents: 0, feeCents: 0, netCents: 0 },
    rejected: { count: 0, amountCents: 0 }
  };
  const seenWithdrawals = new Set();
  for (const item of Array.isArray(withdrawals) ? withdrawals : []) {
    if (!item || (item.id && seenWithdrawals.has(String(item.id)))) continue;
    if (item.id) seenWithdrawals.add(String(item.id));
    const status = statuses[item.status];
    if (!status) continue;
    const amount = Number(item.amountCents);
    if (!Number.isSafeInteger(amount)) continue;
    status.count += 1;
    status.amountCents += Math.max(0, amount);
    if (item.status === "paid") {
      const fee = Number(item.feeCents), net = Number(item.netCents);
      if (Number.isSafeInteger(fee)) status.feeCents += Math.max(0, fee);
      if (Number.isSafeInteger(net)) status.netCents += Math.max(0, net);
    }
  }
  const limits = coverage || {};
  return {
    currency: "MZN",
    commissions: {
      gross: money(commissionCents),
      reversed: money(reversalCents),
      net: money(commissionCents - reversalCents),
      records: seenLedger.size,
      invalidRecords: invalidLedger,
      complete: limits.commissionsComplete !== false && limits.reversalsComplete !== false
    },
    withdrawals: Object.fromEntries(Object.entries(statuses).map(([status, data]) => [status, {
      count: data.count,
      amount: money(data.amountCents),
      ...(status === "paid" ? { fee: money(data.feeCents), net: money(data.netCents) } : {})
    }])),
    coverage: {
      commissionsComplete: limits.commissionsComplete !== false,
      reversalsComplete: limits.reversalsComplete !== false,
      withdrawalsComplete: limits.withdrawalsComplete !== false
    }
  };
}

module.exports = { buildAffiliateFinance, money };
