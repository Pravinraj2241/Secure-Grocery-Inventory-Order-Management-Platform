/* =========================================================
   common.js — shared helpers used across every page:
   API calls (with JWT attached), auth/session handling,
   toast notifications, and sidebar active-link highlighting.
   ========================================================= */

const API_BASE = '/api';

const Auth = {
  getToken() { return localStorage.getItem('gms_token'); },
  getUsername() { return localStorage.getItem('gms_username'); },
  getRole() { return localStorage.getItem('gms_role'); },
  isLoggedIn() { return !!this.getToken(); },
  isAdmin() { return this.getRole() === 'ADMIN'; },
  save(token, username, role) {
    localStorage.setItem('gms_token', token);
    localStorage.setItem('gms_username', username);
    localStorage.setItem('gms_role', role);
  },
  clear() {
    localStorage.removeItem('gms_token');
    localStorage.removeItem('gms_username');
    localStorage.removeItem('gms_role');
  },
  requireLogin() {
    if (!this.isLoggedIn()) {
      window.location.href = '/login.html';
    }
  },
  logout() {
    this.clear();
    window.location.href = '/login.html';
  }
};

/**
 * Wrapper around fetch() that automatically attaches the JWT,
 * parses JSON, and throws a readable error message on failure.
 */
async function api(path, { method = 'GET', body = null, raw = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = Auth.getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null
  });

  if (res.status === 401) {
    Auth.clear();
    window.location.href = '/login.html';
    throw new Error('Session expired. Please log in again.');
  }

  if (raw) {
    const text = await res.text();
    if (!res.ok) throw new Error(text || 'Request failed');
    return text;
  }

  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : null;

  if (!res.ok) {
    const message = data?.message || (data?.errors && Object.values(data.errors)[0]) || 'Request failed';
    throw new Error(message);
  }

  return data;
}

function showToast(message, isError = false) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = isError ? 'show error' : 'show';
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { toast.className = ''; }, 3200);
}

function formatMoney(value) {
  const num = Number(value ?? 0);
  return '\u20B9' + num.toFixed(2);
}

function formatDate(iso) {
  if (!iso) return '-';
  const d = new Date(iso);
  return d.toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

/** Builds the sidebar nav + user box on every authenticated page. */
function renderSidebar(activePage) {
  const el = document.getElementById('sidebar');
  if (!el) return;

  const links = [
    { key: 'dashboard', href: '/dashboard.html', label: 'Dashboard' },
    { key: 'products', href: '/products.html', label: 'Products' },
    { key: 'customers', href: '/customers.html', label: 'Customers' },
    { key: 'orders', href: '/orders.html', label: 'Orders & Billing' },
  ];

  const navHtml = links.map(l =>
    `<a href="${l.href}" class="${l.key === activePage ? 'active' : ''}"><span class="dot"></span>${l.label}</a>`
  ).join('');

  el.innerHTML = `
    <div class="brand"><span class="stamp">GM</span> GroceryMS</div>
    <div class="tagline">Inventory &amp; Billing System</div>
    <nav>${navHtml}</nav>
    <div class="user-box">
      <div class="who">${Auth.getUsername() || 'User'}</div>
      <span class="role-badge">${Auth.getRole() || ''}</span>
      <button class="logout-btn" onclick="Auth.logout()">Log out</button>
    </div>
  `;
}
