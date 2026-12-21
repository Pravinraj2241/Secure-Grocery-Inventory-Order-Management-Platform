Auth.requireLogin();
renderSidebar('products');

let categories = [];
let products = [];

// Only admins can add/edit/delete products (matches backend security rules).
if (!Auth.isAdmin()) {
  document.getElementById('addProductBtn').style.display = 'none';
}

async function loadCategories() {
  categories = await api('/categories');
  const select = document.getElementById('productCategory');
  select.innerHTML = categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
}

async function loadProducts(searchTerm = '') {
  const query = searchTerm ? `?search=${encodeURIComponent(searchTerm)}` : '';
  products = await api(`/products${query}`);
  renderProducts();
}

function renderProducts() {
  const tbody = document.getElementById('productsBody');
  const emptyEl = document.getElementById('productsEmpty');

  if (products.length === 0) {
    tbody.innerHTML = '';
    emptyEl.style.display = 'block';
    return;
  }
  emptyEl.style.display = 'none';

  const canEdit = Auth.isAdmin();

  tbody.innerHTML = products.map(p => `
    <tr>
      <td>${p.name}</td>
      <td>${p.categoryName}</td>
      <td class="num price">${formatMoney(p.price)}</td>
      <td class="num qty">${p.quantity} ${p.unit}</td>
      <td>
        <span class="badge ${p.lowStock ? 'stock-low' : 'stock-ok'}">
          ${p.lowStock ? 'Low stock' : 'In stock'}
        </span>
      </td>
      <td class="actions-cell">
        ${canEdit ? `
          <button class="btn btn-outline btn-sm" onclick="editProduct(${p.id})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.id})">Delete</button>
        ` : ''}
      </td>
    </tr>
  `).join('');
}

function onSearch() {
  const term = document.getElementById('searchInput').value;
  loadProducts(term).catch(err => showToast(err.message, true));
}

function openProductModal(product = null) {
  document.getElementById('productModalTitle').textContent = product ? 'Edit product' : 'Add product';
  document.getElementById('productId').value = product ? product.id : '';
  document.getElementById('productName').value = product ? product.name : '';
  document.getElementById('productCategory').value = product ? product.categoryId : (categories[0]?.id ?? '');
  document.getElementById('productUnit').value = product ? product.unit : '';
  document.getElementById('productPrice').value = product ? product.price : '';
  document.getElementById('productQuantity').value = product ? product.quantity : '';
  document.getElementById('productReorder').value = product ? product.reorderLevel : '';
  document.getElementById('productModalBackdrop').classList.add('open');
}

function closeProductModal() {
  document.getElementById('productModalBackdrop').classList.remove('open');
}

function editProduct(id) {
  const product = products.find(p => p.id === id);
  if (product) openProductModal(product);
}

async function deleteProduct(id) {
  if (!confirm('Delete this product? This cannot be undone.')) return;
  try {
    await api(`/products/${id}`, { method: 'DELETE' });
    showToast('Product deleted.');
    await loadProducts(document.getElementById('searchInput').value);
  } catch (err) {
    showToast(err.message, true);
  }
}

document.getElementById('productForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = document.getElementById('productId').value;
  const payload = {
    name: document.getElementById('productName').value.trim(),
    categoryId: Number(document.getElementById('productCategory').value),
    unit: document.getElementById('productUnit').value.trim(),
    price: Number(document.getElementById('productPrice').value),
    quantity: Number(document.getElementById('productQuantity').value),
    reorderLevel: Number(document.getElementById('productReorder').value),
  };

  try {
    if (id) {
      await api(`/products/${id}`, { method: 'PUT', body: payload });
      showToast('Product updated.');
    } else {
      await api('/products', { method: 'POST', body: payload });
      showToast('Product added.');
    }
    closeProductModal();
    await loadProducts(document.getElementById('searchInput').value);
  } catch (err) {
    showToast(err.message, true);
  }
});

(async function init() {
  try {
    await loadCategories();
    await loadProducts();
  } catch (err) {
    showToast(err.message, true);
  }
})();
