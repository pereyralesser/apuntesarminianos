
(function(){
  function updateClock(){
    const now = new Date();
    const h = String(now.getHours()).padStart(2,'0');
    const m = String(now.getMinutes()).padStart(2,'0');
    const el = document.getElementById('clock');
    if(el) el.textContent = `${h}:${m}`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  const input = document.getElementById('site-search');
  const box = document.getElementById('search-results');
  if(input && box && window.SITE_INDEX){
    input.addEventListener('input', function(){
      const q = this.value.trim().toLowerCase();
      if(!q){
        box.classList.remove('active');
        box.innerHTML = '';
        return;
      }
      const results = window.SITE_INDEX.filter(item =>
        item.title.toLowerCase().includes(q) || item.text.toLowerCase().includes(q)
      ).slice(0,8);

      if(!results.length){
        box.innerHTML = '<div class="search-item"><strong>Sin resultados</strong><span>Prueba con gracia, elección, Romanos 9, justificación, etc.</span></div>';
        box.classList.add('active');
        return;
      }

      box.innerHTML = results.map(item => `
        <a class="search-item" href="${item.slug}.html">
          <strong>[${item.menu}] ${item.icon} ${item.title}</strong>
          <span>${item.text.slice(0,140)}...</span>
        </a>
      `).join('');
      box.classList.add('active');
    });

    document.addEventListener('click', function(e){
      if(e.target !== input && !box.contains(e.target)){
        box.classList.remove('active');
      }
    });
  }
})();
