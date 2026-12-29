// Works out what a location pays and gets. Used by the calculator and by the tests.
export function fit(P, people) {
  if (people < P.tooFew) return { kind: 'no', machines: 0, fee: 0 };
  if (people < P.free) return { kind: 'small', machines: 1, fee: P.smallFee };
  if (people < P.two) return { kind: 'free', machines: 1, fee: 0 };
  return { kind: 'pair', machines: 2, fee: 0 };
}
export function month(P, people, sales) {
  const f = fit(P, people), before = sales / (1 + P.tax);
  const fee = f.kind === 'small' && sales < P.waive ? f.fee : 0;
  const share = f.kind !== 'no' && sales >= P.shareFrom ? Math.round(before * P.share) : 0;
  return { ...f, fee, share, tax: Math.round((sales - before) * 100) / 100 };
}
