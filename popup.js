const $ = (id) => document.getElementById(id);
const gbp = (n) => '£' + n.toFixed(2);
function calc(amount, rate, mode) {
  const r = rate / 100;
  const net = mode === 'add' ? amount : amount / (1 + r);
  const gross = mode === 'add' ? amount * (1 + r) : amount;
  return { net, vat: gross - net, gross };
}
function render() {
  const a = parseFloat($('amt').value);
  if (!(a >= 0)) { for (const k of ['net', 'vat', 'gross']) $(k).textContent = '-'; return; }
  const mode = document.querySelector('input[name=mode]:checked').value;
  const out = calc(a, Number($('rate').value), mode);
  $('net').textContent = gbp(out.net); $('vat').textContent = gbp(out.vat); $('gross').textContent = gbp(out.gross);
}
document.addEventListener('input', render);
document.addEventListener('change', render);
if (typeof module !== 'undefined') module.exports = { calc };
