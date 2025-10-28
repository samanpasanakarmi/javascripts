(function(){
  const aEl = document.getElementById('a'),
        bEl = document.getElementById('b'),
        cEl = document.getElementById('c'),
        btn = document.getElementById('check3'),
        out = document.getElementById('result');

  function show(html){ out.innerHTML = html; }

  function classify(){
    const a = parseFloat(aEl.value);
    const b = parseFloat(bEl.value);
    const c = parseFloat(cEl.value);
    if ([a,b,c].some(v => Number.isNaN(v) || v <= 0)) return show('<p style="color:#ffb4b4">Enter positive numbers for all sides.</p>');

    // Use !, && operators as required to check triangle inequality
    if (!(a + b > c && a + c > b && b + c > a)) {
      return show('<p>The lengths do not form a valid triangle.</p>');
    }

    if (a === b && b === c) {
      show('<p>The triangle is <strong>equilateral</strong>.</p>');
    } else if (a === b || a === c || b === c) {
      show('<p>The triangle is <strong>isosceles</strong>.</p>');
    } else {
      show('<p>The triangle is <strong>scalene</strong>.</p>');
    }
  }

  btn.addEventListener('click', classify);
  [aEl,bEl,cEl].forEach(el => el.addEventListener('keydown', (e)=>{ if (e.key==='Enter') classify(); }));
})();