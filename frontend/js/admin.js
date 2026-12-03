let adminToken = localStorage.getItem('tecnm_admin_token');
let currentSection = 'dashboard';

document.addEventListener('DOMContentLoaded', () => {
  if (adminToken) {
    showDashboardView();
  } else {
    showLoginView();
  }
  setupAdminListeners();
});

function setupAdminListeners() {
  const loginForm = document.getElementById('adminLoginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value.trim();

      try {
        const res = await fetch('/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const json = await res.json();
        if (json.success) {
          adminToken = json.token;
          localStorage.setItem('tecnm_admin_token', adminToken);
          localStorage.setItem('tecnm_admin_user', JSON.stringify(json.admin));
          showDashboardView();
        } else {
          alert(json.message || 'Error al iniciar sesión');
        }
      } catch (err) {
        alert('Error en conexión: ' + err.message);
      }
    });
  }
}

function showLoginView() {
  document.getElementById('loginView').style.display = 'flex';
  document.getElementById('dashboardView').style.display = 'none';
}

function showDashboardView() {
  document.getElementById('loginView').style.display = 'none';
  document.getElementById('dashboardView').style.display = 'flex';
  const user = JSON.parse(localStorage.getItem('tecnm_admin_user') || '{}');
  document.getElementById('adminUserName').textContent = user.nombre || 'Administrador TecNM';
  loadDashboardData();
}

function logout() {
  localStorage.removeItem('tecnm_admin_token');
  localStorage.removeItem('tecnm_admin_user');
  adminToken = null;
  showLoginView();
}

async function loadDashboardData() {
  try {
    const res = await fetch('/api/admin/dashboard', {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    if (res.status === 401 || res.status === 403) {
      logout();
      return;
    }
    const json = await res.json();
    if (json.success) {
      const stats = json.data.stats;
      document.getElementById('statTotalOrders').textContent = stats.total_pedidos || 0;
      document.getElementById('statPaidOrders').textContent = stats.pedidos_pagados || 0;
      document.getElementById('statPendingOrders').textContent = stats.pedidos_pendientes || 0;
      document.getElementById('statTotalSales').textContent = `$${Number(stats.monto_total_ventas || 0).toFixed(2)} MXN`;
    }
    loadOrdersTable();
  } catch (err) {
    console.error('Error cargando métricas:', err);
  }
}

async function loadOrdersTable() {
  try {
    const res = await fetch('/api/admin/orders', {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const json = await res.json();
    if (json.success) {
      const tbody = document.getElementById('ordersTableBody');
      if (json.data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 30px; color: #94A3B8;">Aún no se han registrado compras.</td></tr>';
        return;
      }
      tbody.innerHTML = json.data.map(o => `
        <tr>
          <td><strong>${o.codigo_pedido}</strong></td>
          <td>${o.cliente_nombre} ${o.cliente_apellido}<br><small style="color: #64748B;">${o.cliente_email}</small></td>
          <td>${o.total_articulos} artículos</td>
          <td><strong>$${Number(o.total).toFixed(2)} MXN</strong></td>
          <td><span class="badge-status badge-${o.estado}">${o.estado}</span></td>
          <td>${new Date(o.created_at).toLocaleString()}</td>
          <td>
            <a href="/payment-status.html?order=${o.codigo_pedido}" target="_blank" class="btn-secondary" style="padding: 4px 10px; font-size: 0.75rem; text-decoration: none;">Ver Detalle</a>
          </td>
        </tr>
      `).join('');
    }
  } catch (err) {
    console.error('Error cargando órdenes:', err);
  }
}

async function loadProductsManagement() {
  try {
    const res = await fetch('/api/admin/products', {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const json = await res.json();
    if (json.success) {
      const tbody = document.getElementById('productsTableBody');
      tbody.innerHTML = json.data.map(p => `
        <tr>
          <td><img src="${p.imagen_url}" style="width: 40px; height: 40px; border-radius: 6px; object-fit: cover;"></td>
          <td><strong>${p.sku}</strong></td>
          <td>${p.nombre}</td>
          <td>${p.carrera_nombre}</td>
          <td><strong>$${Number(p.precio).toFixed(2)} MXN</strong></td>
          <td>
            <input type="number" min="0" value="${p.stock}" style="width: 70px; padding: 4px; border: 1px solid #CBD5E1; border-radius: 4px;" onchange="updateStock(${p.id}, this.value)">
          </td>
          <td>
            <span style="color: ${p.disponible ? '#16A34A' : '#DC2626'}; font-weight: bold;">
              ${p.disponible ? 'Disponible' : 'Agotado'}
            </span>
          </td>
        </tr>
      `).join('');
    }
  } catch (err) {
    console.error('Error cargando inventario:', err);
  }
}

async function updateStock(id, newStock) {
  try {
    const res = await fetch(`/api/admin/products/${id}/stock`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify({ stock: parseInt(newStock, 10) })
    });
    const json = await res.json();
    if (json.success) {
      alert('Stock de producto actualizado.');
    }
  } catch (err) {
    alert('Error al actualizar: ' + err.message);
  }
}

function switchAdminTab(tab) {
  document.querySelectorAll('.admin-nav li').forEach(li => li.classList.remove('active'));
  document.getElementById(`nav-${tab}`).classList.add('active');

  if (tab === 'dashboard' || tab === 'orders') {
    document.getElementById('sectionDashboard').style.display = 'block';
    document.getElementById('sectionProducts').style.display = 'none';
    loadDashboardData();
  } else if (tab === 'products') {
    document.getElementById('sectionDashboard').style.display = 'none';
    document.getElementById('sectionProducts').style.display = 'block';
    loadProductsManagement();
  }
}
