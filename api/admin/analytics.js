"use strict";
const epay = require("../../lib/epay");
const adminAuth = require("../../lib/admin");
const metrics = require("../../lib/admin-metrics");

function millis(value) {
  if (!value) return null;
  if (typeof value.toMillis === "function") return value.toMillis();
  if (value instanceof Date) return value.getTime();
  if (typeof value === "number") return value;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : null;
}
function makeBuckets(period) {
  const count = period.mode === "24h" ? 24 : Math.min(30, Math.max(1, Math.ceil(period.duration / 86400000)));
  const width = period.duration / count;
  return Array.from({length: count}, (_, i) => ({start: period.start + i * width, end: period.start + (i + 1) * width, value: 0}));
}
function series(docs, field, period, countMode) {
  const buckets = makeBuckets(period);
  for (const doc of docs) {
    const at = millis(doc[field]);
    if (at === null || at < period.start || at >= period.end) continue;
    const index = Math.min(buckets.length - 1, Math.floor((at - period.start) / period.duration * buckets.length));
    buckets[index].value += countMode ? 1 : 0;
  }
  return buckets.map(b => ({at: new Date(b.start).toISOString(), value: b.value}));
}
function countIn(docs, field, start, end) {
  return docs.filter(doc => { const at = millis(doc[field]); return at !== null && at >= start && at < end; }).length;
}
module.exports = async function adminAnalytics(req, res) {
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); return epay.json(res, 405, {error:"Método não permitido."}); }
  try {
    await adminAuth.authenticatedOwner(req);
    const period = metrics.parsePeriod(req.query || {});
    const previous = {start:period.start-period.duration,end:period.start,duration:period.duration,mode:period.mode};
    const db = epay.getDb();
    const [usersSnap, paymentsSnap, subscriptionsSnap] = await Promise.all([
      db.collection("users").where("createdAt",">=",new Date(previous.start)).where("createdAt","<",new Date(period.end)).get(),
      db.collection("payment_transactions").where("status","==","paid").where("paidAt",">=",new Date(previous.start)).where("paidAt","<",new Date(period.end)).get(),
      db.collection("subscriptions").where("startsAt",">=",new Date(previous.start)).where("startsAt","<",new Date(period.end)).get()
    ]);
    const users = usersSnap.docs.map(d=>d.data()).filter(Boolean);
    const payments = paymentsSnap.docs.map(d=>({id:d.id,...d.data()})).filter(Boolean);
    const subscriptions = subscriptionsSnap.docs.map(d=>d.data()).filter(Boolean);
    const currentUsers = countIn(users,"createdAt",period.start,period.end);
    const previousUsers = countIn(users,"createdAt",previous.start,previous.end);
    const currentSubs = countIn(subscriptions,"startsAt",period.start,period.end);
    const previousSubs = countIn(subscriptions,"startsAt",previous.start,previous.end);
    const currentPayments = payments.filter(p=>{const at=millis(p.paidAt);return at!==null&&at>=period.start&&at<period.end;});
    const previousPayments = payments.filter(p=>{const at=millis(p.paidAt);return at!==null&&at>=previous.start&&at<previous.end;});
    const currentRevenue = metrics.revenue(currentPayments);
    const previousRevenue = metrics.revenue(previousPayments);
    const countSeries = (docs, field) => series(docs,field,period,true);
    const paymentSeries = countSeries(payments,"paidAt");
    const revenueSeries = makeBuckets(period).map(b=>({at:new Date(b.start).toISOString(),value:0}));
    for (const p of payments) {
      const at=millis(p.paidAt), cents=metrics.amountToCents(p.amount);
      if(at===null||cents===null||at<period.start||at>=period.end)continue;
      const i=Math.min(revenueSeries.length-1,Math.floor((at-period.start)/period.duration*revenueSeries.length));
      revenueSeries[i].value+=cents/100;
    }
    const compare=(current,prior)=>({current,previous:prior,difference:current-prior,percentage:prior===0?null:Math.round((current-prior)/prior*10000)/100});
    const result={
      period:{from:new Date(period.start).toISOString(),to:new Date(period.end).toISOString(),timezone:"UTC"},
      users:{series:countSeries(users,"createdAt"),comparison:compare(currentUsers,previousUsers)},
      subscriptions:{series:countSeries(subscriptions,"startsAt"),comparison:compare(currentSubs,previousSubs),source:"subscriptions.startsAt; documento actual por utilizador, sem histórico completo de renovações"},
      payments:{series:paymentSeries,comparison:compare(currentPayments.length,previousPayments.length)},
      revenue:{series:revenueSeries,comparison:compare(currentRevenue.grossCents/100,previousRevenue.grossCents/100),epayFee:currentRevenue.transactionsWithFee===currentRevenue.transactions&&currentRevenue.transactions>0?currentRevenue.feeCents/100:null,epayNetAmount:currentRevenue.transactionsWithNet===currentRevenue.transactions&&currentRevenue.transactions>0?currentRevenue.netCents/100:null,financialsReconciled:currentRevenue.financialsReconciled}
    };
    if(currentUsers===0) delete result.users;
    return epay.json(res,200,result);
  } catch(error) {
    console.error("Falha nas séries administrativas:",error&&error.message);
    return epay.json(res,epay.safeError(error),{error:error&&[400,401,403,503].includes(error.status)?error.message:"Não foi possível consultar os gráficos administrativos."});
  }
};
