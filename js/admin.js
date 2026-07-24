const Admin = (function() {
  let currentRole = '';
  const passwords = { gudang: 'gudang123', hr: 'hr2025' };
  const destinations = { gudang: 'index.html?mode=gudang', hr: 'index.html?mode=hr' };

  function openModal(role) {
    currentRole = role;
    const modal = document.getElementById('passwordModal');
    const icon = document.getElementById('modalIcon');
    const title = document.getElementById('gateModalTitle');

    if (role === 'gudang') {
      icon.className = 'w-14 h-14 rounded-2xl bg-primary/15 border border-primary/20 flex items-center justify-center mx-auto mb-5';
      icon.innerHTML = `<svg class="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`;
      title.textContent = 'Admin Gudang';
    } else {
      icon.className = 'w-14 h-14 rounded-2xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center mx-auto mb-5';
      icon.innerHTML = `<svg class="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>`;
      title.textContent = 'Personalia (HR)';
    }

    document.getElementById('passwordInput').value = '';
    document.getElementById('passwordError').classList.add('hidden');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => document.getElementById('passwordInput').focus(), 100);
  }

  function closeModal() {
    const modal = document.getElementById('passwordModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function verifyPassword() {
    const input = document.getElementById('passwordInput').value;
    const error = document.getElementById('passwordError');
    if (input === passwords[currentRole]) {
      sessionStorage.setItem('adminRole', currentRole);
      window.location.href = destinations[currentRole];
    } else {
      error.classList.remove('hidden');
      const inputEl = document.getElementById('passwordInput');
      inputEl.classList.add('shake');
      setTimeout(() => inputEl.classList.remove('shake'), 400);
      inputEl.value = '';
      inputEl.focus();
    }
  }

  function togglePasswordVisibility() {
    const input = document.getElementById('passwordInput');
    input.type = input.type === 'password' ? 'text' : 'password';
  }

  function updateClock() {
    const now = new Date();
    document.getElementById('liveClock').textContent = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  let initialized = false;
  function init() {
    if (initialized) return;
    initialized = true;
    updateClock();
    setInterval(updateClock, 1000);
  }

  return { openModal, closeModal, verifyPassword, togglePasswordVisibility, init };
})();
