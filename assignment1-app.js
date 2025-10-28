(function(){
  const cInput = document.getElementById('celsius');
  const btn = document.getElementById('convert1');
  const out = document.getElementById('result');

  function show(msg){ out.innerHTML = msg; }

  function convert(){
    const c = parseFloat(cInput.value);
    if (Number.isNaN(c)) return show('<p style="color:#ffb4b4">Please enter a valid number.</p>');
    const f = (c * 9/5) + 32;
    const k = c + 273.15;
    show(`<p><strong>Input (Celsius):</strong> ${c}°C</p>
          <p><strong>Fahrenheit:</strong> ${f.toFixed(2)}°F</p>
          <p><strong>Kelvin:</strong> ${k.toFixed(2)} K</p>`);
  }

  btn.addEventListener('click', convert);
  cInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') convert(); });
})();