(function(){
  const nEl = document.getElementById('n');
  const btn = document.getElementById('calc5');
  const out = document.getElementById('result');

  function show(html){ out.innerHTML = html; }

  function calcSum(){
    const n = parseInt(nEl.value, 10);
    if (Number.isNaN(n) || n <= 0) return show('<p style="color:#ffb4b4">Enter a positive integer.</p>');
    // Use formula for speed and accuracy
    const sum = (n * (n + 1)) / 2;
    show(`<p>Sum of natural numbers 1..${n} = <strong>${sum}</strong></p>`);
  }

  btn.addEventListener('click', calcSum);
  nEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') calcSum(); });
})();