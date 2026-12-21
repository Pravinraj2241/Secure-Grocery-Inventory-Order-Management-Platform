Auth.requireLogin();
renderSidebar('orders');

let orders = [];
let customers = [];
let products = [];

async function loadOrders() {
  orders = await api('/orders');
  renderOrders();
}

function renderOrders() {
  const tbody = document.getElementById('ordersBody');
  const emptyEl = document.getElementById('ordersEmpty');

  if (orders.length === 0) {
    tbody.innerHTML = '';
    emptyEl.style.display = 'block';
    return;
  }
  emptyEl.style.display = 'none';

  tbody.innerHTML = orders.map(o => `
    <tr>
      <td class="mono">#${o.id}</td>
      <td>${o.customerName}</td>
      <td>${formatDate(o.orderDate)}</td>
      <td class="num price">${formatMoney(o.totalAmount)}</td>
      <td><span class="badge status-${o.status}">${o.status}</span></td>
      <td class="actions-cell">
        <button class="btn btn-outline btn-sm" onclick="viewInvoice(${o.id})">Invoice</button>
        ${o.status === 'PENDING' ? `
          <button class="btn btn-primary btn-sm" onclick="updateStatus(${o.id}, 'COMPLETED')">Complete</button>
          <button class="btn btn-danger btn-sm" onclick="updateStatus(${o.id}, 'CANCELLED')">Cancel</button>
        ` : ''}
      </td>
    </tr>
  `).join('');
}

async function updateStatus(id, status) {
  try {
    await api(`/orders/${id}/status`, { method: 'PUT', body: { status } });
    showToast(`Order #${id} marked as ${status.toLowerCase()}.`);
    await loadOrders();
  } catch (err) {
    showToast(err.message, true);
  }
}

async function viewInvoice(id) {
  document.getElementById('invoiceModalBackdrop').classList.add('open');
  document.getElementById('invoiceContent').textContent = 'Loading...';
  try {
    const text = await api(`/orders/${id}/invoice`, { raw: true });
    document.getElementById('invoiceContent').textContent = text;
  } catch (err) {
    document.getElementById('invoiceContent').textContent = 'Could not load invoice: ' + err.message;
  }
}

function closeInvoiceModal() {
  document.getElementById('invoiceModalBackdrop').classList.remove('open');
}

function printInvoice() {
  const content = document.getElementById('invoiceContent').textContent;
  const win = window.open('', '_blank');
  win.document.write(`<pre style="font-family:'IBM Plex Mono', monospace; font-size:13px;">${content}</pre>`);
  win.document.close();
  win.print();
}

/* ---------------- New order builder ---------------- */

function openOrderModal() {
  document.getElementById('orderCustomer').innerHTML =
    customers.map(c => `<option value="${c.id}">${c.name} (${c.phone})</option>`).join('');
  document.getElementById('orderItemsList').innerHTML = '';
  addOrderItemRow();
  updateEstimatedTotal();
  document.getElementById('orderModalBackdrop').classList.add('open');
}

function closeOrderModal() {
  document.getElementById('orderModalBackdrop').classList.remove('open');
}

function addOrderItemRow() {
  const list = document.getElementById('orderItemsList');
  const row = document.createElement('div');
  row.className = 'order-item-row';
  row.innerHTML = `
    <select class="item-product" onchange="updateEstimatedTotal()">
      ${products.map(p => `<option value="${p.id}" data-price="${p.price}">${p.name} (${p.quantity} ${p.unit} left)</option>`).join('')}
    </select>
    <input type="number" class="item-qty" min="1" value="1" oninput="updateEstimatedTotal()">
    <span class="mono item-subtotal" style="text-align:right;">₹0.00</span>
    <button type="button" class="btn btn-outline btn-sm" onclick="removeOrderItemRow(this)">&times;</button>
  `;
  list.appendChild(row);
  updateEstimatedTotal();
}

function removeOrderItemRow(btn) {
  const row = btn.closest('.order-item-row');
  const list = document.getElementById('orderItemsList');
  if (list.children.length > 1) {
    row.remove();
    updateEstimatedTotal();
  } else {
    showToast('An order needs at least one item.', true);
  }
}

function updateEstimatedTotal() {
  let total = 0;
  document.querySelectorAll('#orderItemsList .order-item-row').forEach(row => {
    const select = row.querySelector('.item-product');
    const qtyInput = row.querySelector('.item-qty');
    const price = Number(select.selectedOptions[0]?.dataset.price || 0);
    const qty = Number(qtyInput.value || 0);
    const subtotal = price * qty;
    row.querySelector('.item-subtotal').textContent = formatMoney(subtotal);
    total += subtotal;
  });
  document.getElementById('orderEstimatedTotal').textContent = formatMoney(total);
}

document.getElementById('orderForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const customerId = Number(document.getElementById('orderCustomer').value);
  const items = Array.from(document.querySelectorAll('#orderItemsList .order-item-row')).map(row => ({
    productId: Number(row.querySelector('.item-product').value),
    quantity: Number(row.querySelector('.item-qty').value)
  }));

  if (!customerId) {
    showToast('Please add a customer first, from the Customers page.', true);
    return;
  }

  try {
    const order = await api('/orders', { method: 'POST', body: { customerId, items } });
    showToast(`Order #${order.id} created.`);
    closeOrderModal();
    await Promise.all([loadOrders(), loadProducts()]);
  } catch (err) {
    showToast(err.message, true);
  }
});

/* ---------------- init ---------------- */

async function loadCustomers() { customers = await api('/customers'); }
async function loadProducts() { products = await api('/products'); }

(async function init() {
  try {
    await Promise.all([loadOrders(), loadCustomers(), loadProducts()]);
    if (customers.length === 0) {
      showToast('Tip: add a customer first so you can create orders.');
    }
  } catch (err) {
    showToast(err.message, true);
  }
})();
