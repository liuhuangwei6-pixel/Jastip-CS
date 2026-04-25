const OWNER_NUMBER = "6281514442484";
let cart = [];

// 1. Inisialisasi Data saat halaman dibuka
window.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});

// 2. Fungsi Navigasi Halaman
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + pageId).classList.add('active');
    
    // Update link aktif di navbar
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.getElementById('link-' + pageId).classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 3. Render Produk ke Grid
function renderProducts() {
    const gridEl = document.getElementById('products-grid');
    if (!gridEl) return;

    // Pastikan BRANDS diambil dari data.js
    gridEl.innerHTML = BRANDS.map(brand => `
        <div class="brand-group">
            <h2 class="brand-group-title">${brand.emoji} ${brand.name}</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px;">
                ${brand.products.map(p => `
                    <div class="product-card" onclick="openProductModal('${p.id}', '${brand.id}')">
                        <div class="product-card-img"><span>${p.emoji}</span></div>
                        <div class="product-card-body">
                            <div class="product-card-name">${p.name}</div>
                            <div class="product-card-price">${p.priceDisplay}</div>
                            <button class="product-card-btn">Tambah +</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// 4. Modal Detail Produk
function openProductModal(productId, brandId) {
    const brand = BRANDS.find(b => b.id === brandId);
    const product = brand.products.find(p => p.id === productId);

    const content = `
        <div style="text-align: center; padding: 20px;">
            <div style="font-size: 5rem; margin-bottom: 20px;">${product.emoji}</div>
            <h2 style="font-family: 'Playfair Display'; margin-bottom: 5px;">${product.name}</h2>
            <p style="color: #888; margin-bottom: 15px;">Kategori: ${brand.name}</p>
            <p style="line-height: 1.6; color: #555;">${product.description}</p>
            <div style="font-size: 1.5rem; font-weight: bold; color: #e67e22; margin: 20px 0;">
                ${product.priceDisplay}
            </div>
            <button onclick="addToCart('${product.id}', '${brand.id}')" style="width: 100%; padding: 15px; background: #4a3728; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold;">
                🛒 Masukkan Keranjang
            </button>
        </div>
    `;
    
    document.getElementById('modal-content').innerHTML = content;
    document.getElementById('modal-overlay').classList.add('open');
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('open');
}

// 5. Logika Keranjang
function addToCart(productId, brandId) {
    const brand = BRANDS.find(b => b.id === brandId);
    const product = brand.products.find(p => p.id === productId);
    
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            brand: brand.name,
            quantity: 1
        });
    }

    updateCartUI();
    closeModal();
    alert(`${product.name} telah ditambahkan!`);
}

function updateCartUI() {
    const countEl = document.getElementById('cart-count');
    const listEl = document.getElementById('cart-items-list');
    const totalEl = document.getElementById('cart-total-price');

    countEl.innerText = cart.reduce((total, item) => total + item.quantity, 0);

    if (cart.length === 0) {
        listEl.innerHTML = '<p style="text-align:center; color:#999;">Keranjang kosong.</p>';
        totalEl.innerText = 'Rp 0';
        return;
    }

    let totalHarga = 0;
    listEl.innerHTML = cart.map((item, index) => {
        const subtotal = item.price * item.quantity;
        totalHarga += subtotal;
        return `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
                <div>
                    <div style="font-weight: bold;">${item.name}</div>
                    <small style="color: #666;">${item.quantity} x Rp ${item.price.toLocaleString()}</small>
                </div>
                <button onclick="removeFromCart(${index})" style="background: #ff7675; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer; font-size: 0.8rem;">Hapus</button>
            </div>
        `;
    }).join('');

    totalEl.innerText = `Rp ${totalHarga.toLocaleString()}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function openCart() {
    document.getElementById('cart-overlay').classList.add('open');
}

function closeCart() {
    document.getElementById('cart-overlay').classList.remove('open');
}

// 6. Pengiriman ke WhatsApp
function sendOrderToWA() {
    if (cart.length === 0) return alert("Keranjang belanja masih kosong!");

    const method = document.getElementById('payment-method').value;
    let pesan = "*PESANAN JASTIP CS*\n----------------------------\n";
    let grandTotal = 0;

    cart.forEach((item, index) => {
        const sub = item.price * item.quantity;
        grandTotal += sub;
        pesan += `${index + 1}. *${item.name}*\n   ${item.quantity} x Rp ${item.price.toLocaleString()} = Rp ${sub.toLocaleString()}\n\n`;
    });

    pesan += "----------------------------\n";
    pesan += `*Total Bayar:* Rp ${grandTotal.toLocaleString()}\n`;
    pesan += `*Metode Bayar:* ${method}\n\n`;
    pesan += "Mohon konfirmasi pesanannya ya Kak!";

    const urlWA = `https://api.whatsapp.com/send?phone=${OWNER_NUMBER}&text=${encodeURIComponent(pesan)}`;
    window.open(urlWA, '_blank');
}