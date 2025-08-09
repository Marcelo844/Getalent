// util: pega ?role=artista|contratante
function getRoleFromURL() {
  const params = new URLSearchParams(location.search);
  const r = (params.get('role') || '').toLowerCase();
  return r === 'contratante' ? 'contratante' : 'artista';
}

// aplica estilo do botão principal conforme a role
function applyCTAColor(btn, role) {
  btn.classList.remove('teal', 'brown');
  btn.classList.add(role === 'contratante' ? 'teal' : 'brown');
}

// ativa a aba e troca textos/cores
function activateRole(role, { page }) {
  // tabs
  const allTabs = document.querySelectorAll('.role-tab');
  allTabs.forEach(t => t.classList.toggle('active', t.dataset.role === role));

  // login: troca gradiente e botão
  if (page === 'login') {
    const left = document.querySelector('.auth-left');
    left.style.background = role === 'contratante'
      ? 'linear-gradient(180deg, rgba(250,250,250,1) 0%, rgba(20,184,166,.12) 100%)' // teal
      : 'linear-gradient(180deg, rgba(250,250,250,1) 0%, rgba(189,129,101,.18) 100%)'; // brown

    applyCTAColor(document.getElementById('login-submit'), role);
  }

  // cadastro: muda label "Nome ..."
  if (page === 'cadastro') {
    const labelNome = document.getElementById('label-nome');
    const inputNome = document.getElementById('input-nome');
    if (role === 'contratante') {
      labelNome.textContent = 'Nome do Local';
      inputNome.placeholder = 'Digite o nome';
    } else {
      labelNome.textContent = 'Nome do Artista/Banda';
      inputNome.placeholder = 'Digite o nome';
    }
    applyCTAColor(document.getElementById('cadastro-submit'), role);
  }

  // guarda escolha na URL (sem recarregar)
  const url = new URL(location.href);
  url.searchParams.set('role', role);
  history.replaceState({}, '', url);
}

// API pública para as páginas chamarem
function initAuthScreen({ page }) {
  const initialRole = getRoleFromURL();
  document.querySelectorAll('.role-tab').forEach(btn => {
    btn.addEventListener('click', () => activateRole(btn.dataset.role, { page }));
  });
  activateRole(initialRole, { page });

  // submits de exemplo
  const fakeSubmit = (msg) => alert(msg);
  if (page === 'login') {
    document.getElementById('login-submit').addEventListener('click', () => {
      const role = getRoleFromURL();
      fakeSubmit(`Logando como ${role}…`);
    });
  }
    if (page === 'cadastro') {
    document.getElementById('cadastro-submit').addEventListener('click', () => {
        const role = getRoleFromURL();
        // validação simples: você pode validar os campos antes, se quiser
        if (role === 'contratante') {
        // local cadastrado -> procurar artistas
        location.href = 'encontrar-artistas.html';
        } else {
        // artista cadastrado -> procurar locais
        location.href = 'encontrar-locais.html';
        }
    });
}
}
