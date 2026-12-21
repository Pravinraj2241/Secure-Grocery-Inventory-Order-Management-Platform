Auth.requireLogin();
renderSidebar('dashboard');

async function loadDashboard() {
  try {
    const summary = await api('/dashboard/summary');
    const lowStock = await api('/products/low-stock');

    document.getElementById('statsRow').innerHTML = `
      <div class="stat-card">
        <div class="stamp-corner"></div>
        <div class="label">Total products</div>
        <div class="stat-value">${summary.totalProducts}</div>
      </div>
      <div class="stat-card ${summary.lowStockProducts > 0 ? 'warn' : ''}">
        <div class="stamp-corner"></div>
        <div class="label">Low stock items</div>
        <div class="stat-value">${summary.lowStockProducts}</div>
      </div>
      <div class="stat-card">
        <div class="stamp-corner"></div>
        <div class="label">Customers</div>
        <div class="stat-value">${summary.totalCustomers}</div>
      </div>
      <div class="stat-card">
        <div class="stamp-corner"></div>
        <div class="label">Total orders</div>
        <div class="stat-value">${summary.totalOrders}</div>
      </div>
      <div class="stat-card">
        <div class="stamp-corner"></div>
        <div class="label">Pending orders</div>
        <div class="stat-value">${summary.pendingOrders}</div>
      </div>
      <div class="stat-card">
        <div class="stamp-corner"></div>
        <div class="label">Revenue (completed)</div>
        <div class="stat-value">${formatMoney(summary.totalRevenue)}</div>
      </div>
    `;

    const tbody = document.getElementById('lowStockBody');
    if (lowStock.length === 0) {
      document.getElementById('lowStockEmpty').style.display = 'block';
      tbody.innerHTML = '';
    } else {
      document.getElementById('lowStockEmpty').style.display = 'none';
      tbody.innerHTML = lowStock.map(p => `
        <tr>
          <td>${p.name}</td>
          <td>${p.categoryName}</td>
          <td class="num qty">${p.quantity} ${p.unit}</td>
          <td class="num qty">${p.reorderLevel}</td>
        </tr>
      `).join('');
    }
  } catch (err) {
    showToast(err.message, true);
  }
}

loadDashboard();
