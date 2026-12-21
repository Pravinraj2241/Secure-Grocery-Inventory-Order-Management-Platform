Auth.requireLogin();
renderSidebar('customers');

let customers = [];

async function loadCustomers(searchTerm = '') {
  const query = searchTerm ? `?search=${encodeURIComponent(searchTerm)}` : '';
  customers = await api(`/customers${query}`);
  renderCustomers();
}

function renderCustomers() {
  const tbody = document.getElementById('customersBody');
  const emptyEl = document.getElementById('customersEmpty');

  if (customers.length === 0) {
    tbody.innerHTML = '';
    emptyEl.style.display = 'block';
    return;
  }
  emptyEl.style.display = 'none';

  tbody.innerHTML = customers.map(c => `
    <tr>
      <td>${c.name}</td>
      <td class="mono">${c.phone}</td>
      <td>${c.email || '-'}</td>
      <td>${c.address || '-'}</td>
      <td class="actions-cell">
        <button class="btn btn-outline btn-sm" onclick="editCustomer(${c.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteCustomer(${c.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

function onSearch() {
  const term = document.getElementById('searchInput').value;
  loadCustomers(term).catch(err => showToast(err.message, true));
}

function openCustomerModal(customer = null) {
  document.getElementById('customerModalTitle').textContent = customer ? 'Edit customer' : 'Add customer';
  document.getElementById('customerId').value = customer ? customer.id : '';
  document.getElementById('customerName').value = customer ? customer.name : '';
  document.getElementById('customerPhone').value = customer ? customer.phone : '';
  document.getElementById('customerEmail').value = customer ? (customer.email || '') : '';
  document.getElementById('customerAddress').value = customer ? (customer.address || '') : '';
  document.getElementById('customerModalBackdrop').classList.add('open');
}

function closeCustomerModal() {
  document.getElementById('customerModalBackdrop').classList.remove('open');
}

function editCustomer(id) {
  const customer = customers.find(c => c.id === id);
  if (customer) openCustomerModal(customer);
}

async function deleteCustomer(id) {
  if (!confirm('Delete this customer? This cannot be undone.')) return;
  try {
    await api(`/customers/${id}`, { method: 'DELETE' });
    showToast('Customer deleted.');
    await loadCustomers(document.getElementById('searchInput').value);
  } catch (err) {
    showToast(err.message, true);
  }
}

document.getElementById('customerForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = document.getElementById('customerId').value;
  const payload = {
    name: document.getElementById('customerName').value.trim(),
    phone: document.getElementById('customerPhone').value.trim(),
    email: document.getElementById('customerEmail').value.trim() || null,
    address: document.getElementById('customerAddress').value.trim() || null,
  };

  try {
    if (id) {
      await api(`/customers/${id}`, { method: 'PUT', body: payload });
      showToast('Customer updated.');
    } else {
      await api('/customers', { method: 'POST', body: payload });
      showToast('Customer added.');
    }
    closeCustomerModal();
    await loadCustomers(document.getElementById('searchInput').value);
  } catch (err) {
    showToast(err.message, true);
  }
});

loadCustomers().catch(err => showToast(err.message, true));
