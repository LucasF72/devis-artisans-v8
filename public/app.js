
document.getElementById('go').onclick = async () => {
  const q = document.getElementById('q').value.trim();
  const out = document.getElementById('out');
  if(!q){ out.textContent = 'Entrez un mot-clé.'; return; }
  out.textContent = 'Recherche...';
  try{
    const res = await fetch(`/api/search-lm?q=${encodeURIComponent(q)}`);
    const txt = await res.text();
    out.textContent = `HTTP ${res.status}\n` + txt;
  }catch(e){
    out.textContent = 'Erreur: ' + e.message;
  }
};
