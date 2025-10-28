(function(){
  const mEl = document.getElementById('m');
  const btn = document.getElementById('calc6');
  const out = document.getElementById('result');

  function show(html){ out.innerHTML = html; }

  function makeTable(){
    const n = parseInt(mEl.value, 10);
    if (Number.isNaN(n) || n <= 0) return show('<p style="color:#ffb4b4">Enter a positive integer.</p>');
    if (n > 50) return show('<p class="warn">Max allowed is 50 to avoid huge tables. Enter a smaller number.</p>');

    let html = '<div style="overflow:auto"><table>';
    html += '<tr><th>x</th>';
    for (let header = 1; header <= n; header++) html += `<th>${header}</th>`;
    html += '</tr>';

    for (let i = 1; i <= n; i++) {
      html += `<tr><th>${i}</th>`;
      for (let j = 1; j <= n; j++) html += `<td>${i * j}</td>`;
      html += '</tr>';
    }

    html += '</table></div>';
    show(html);
  }

  btn.addEventListener('click', makeTable);
  mEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') makeTable(); });
})();