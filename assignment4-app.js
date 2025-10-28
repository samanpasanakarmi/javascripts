(function(){
  const scoreEl = document.getElementById('score');
  const btn = document.getElementById('calc4');
  const out = document.getElementById('result');

  function show(html){ out.innerHTML = html; }

  function gradeFromScore(){
    const s = parseFloat(scoreEl.value);
    if (Number.isNaN(s) || s < 0 || s > 100) return show('<p style="color:#ffb4b4">Enter a number between 0 and 100.</p>');
    let grade;
    if (s <= 39) grade = 0;
    else if (s <= 51) grade = 1;
    else if (s <= 63) grade = 2;
    else if (s <= 75) grade = 3;
    else if (s <= 87) grade = 4;
    else grade = 5;
    show(`<p>Your score: <strong>${s}</strong> — Grade: <strong>${grade}</strong></p>`);
  }

  btn.addEventListener('click', gradeFromScore);
  scoreEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') gradeFromScore(); });
})();