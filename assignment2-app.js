(function(){
  const x1 = document.getElementById('x1');
  const y1 = document.getElementById('y1');
  const x2 = document.getElementById('x2');
  const y2 = document.getElementById('y2');
  const btn = document.getElementById('calc2');
  const out = document.getElementById('result');

  function show(html){ out.innerHTML = html; }

  function calc(){
    const a = parseFloat(x1.value);
    const b = parseFloat(y1.value);
    const c = parseFloat(x2.value);
    const d = parseFloat(y2.value);
    if ([a,b,c,d].some(v => Number.isNaN(v))) return show('<p style="color:#ffb4b4">Please fill all coordinates with numbers.</p>');
    const dx = c - a;
    const dy = d - b;
    const dist = Math.hypot(dx, dy);
    show(`<p><strong>Point 1:</strong> (${a}, ${b})</p>
          <p><strong>Point 2:</strong> (${c}, ${d})</p>
          <p><strong>Distance:</strong> ${dist.toFixed(4)}</p>`);
  }

  btn.addEventListener('click', calc);
  [x1,y1,x2,y2].forEach(el => el.addEventListener('keydown', (e) => { if (e.key === 'Enter') calc(); }));
})();