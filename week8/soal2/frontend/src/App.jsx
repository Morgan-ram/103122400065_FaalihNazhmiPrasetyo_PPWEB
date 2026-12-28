import React, { useEffect, useMemo, useState } from "react";
import { ShoppingBasket, Search, Plus, Minus, Trash2, RotateCw, PackageCheck, ArrowUpRight, Leaf } from "lucide-react";

const API_URL = "http://localhost:4001/products";
const money = value => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);

function ProductList({ products, quantities, onChange }) {
  return (
    <div className="product-grid">
      {products.map(product => {
        const quantity = quantities[product.id] || 0;
        const stockLimit = quantity >= product.stock;
        return <article className="product-card" key={product.id}>
          <div className={`product-art art-${product.id % 4}`} aria-hidden="true"><span>{product.name.split(" ").slice(0, 2).map(word => word[0]).join("")}</span><i /></div>
          <div className="product-copy">
            <span className="product-category">{product.category}</span>
            <h3>{product.name}</h3>
            <strong className="product-price">{money(product.price)}</strong>
            <span className="stock-note">{product.stock - quantity} dari {product.stock} tersedia</span>
            <div className="product-actions">
              <button type="button" className="add-button" disabled={stockLimit} onClick={() => onChange(product, quantity + 1)}>
                <Plus size={15} /> {quantity ? "Tambah" : "Masukkan"}
              </button>
              {quantity > 0 && <span className="in-cart">{quantity} di keranjang</span>}
            </div>
          </div>
        </article>;
      })}
    </div>
  );
}

function Cart({ products, quantities, onChange }) {
  const entries = products.filter(product => (quantities[product.id] || 0) > 0);
  const total = entries.reduce((sum, product) => sum + product.price * quantities[product.id], 0);
  return <aside className="cart-panel">
    <div className="cart-title"><div><span className="cart-kicker">RINGKASAN BELANJA</span><h2>Keranjang<span>.</span></h2></div><span className="cart-bag"><ShoppingBasket size={19} /></span></div>
    <div className="cart-rule" />
    {entries.length === 0 ? <div className="cart-empty"><div className="cart-empty-icon"><ShoppingBasket size={24} /></div><strong>Keranjang masih kosong</strong><p>Barang yang kamu pilih akan muncul di sini.</p></div> :
      <div className="cart-items">{entries.map(product => {
        const quantity = quantities[product.id];
        return <div className="cart-item" key={product.id}>
          <div className="cart-item-main"><strong>{product.name}</strong><span>{money(product.price)} / item</span><b>{money(product.price * quantity)}</b></div>
          <div className="quantity-control">
            <button type="button" onClick={() => onChange(product, quantity - 1)} aria-label={`Kurangi ${product.name}`}><Minus size={13} /></button>
            <span aria-live="polite">{quantity}</span>
            <button type="button" disabled={quantity >= product.stock} onClick={() => onChange(product, quantity + 1)} aria-label={`Tambah ${product.name}`}><Plus size={13} /></button>
          </div>
        </div>;
      })}</div>}
    <div className="cart-total"><div><span>Total belanja</span><strong>{money(total)}</strong></div><small>Harga sudah termasuk perhitungan jumlah barang.</small></div>
    <div className="cart-note"><PackageCheck size={16} /><span>Jumlah barang dibatasi sesuai stok koperasi.</span></div>
  </aside>;
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [category, setCategory] = useState("Semua");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [simulateError, setSimulateError] = useState(false);

  async function loadProducts(forceError = simulateError) {
    setStatus("loading");
    setError("");
    try {
      const response = await fetch(`${API_URL}${forceError ? "?fail=1" : ""}`);
      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.message || "Katalog gagal dimuat.");
      }
      setProducts(await response.json());
      setStatus("success");
    } catch (err) {
      setError(err.message || "Tidak dapat terhubung ke server.");
      setStatus("error");
    }
  }

  useEffect(() => { loadProducts(false); }, []);

  const categories = useMemo(() => ["Semua", ...new Set(products.map(product => product.category))], [products]);
  const visibleProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "Semua" || product.category === category)
  );
  const totalItems = Object.values(quantities).reduce((sum, count) => sum + count, 0);

  function updateQuantity(product, nextQuantity) {
    const safeQuantity = Math.max(0, Math.min(product.stock, nextQuantity));
    setQuantities(current => {
      const next = { ...current };
      if (safeQuantity === 0) delete next[product.id];
      else next[product.id] = safeQuantity;
      return next;
    });
  }

  return <main className="shop-shell">
    <header className="shop-header">
      <a className="shop-brand" href="#"><span className="brand-icon"><Leaf size={19} /></span><span>koperasi<span>kita</span></span></a>
      <div className="header-center">BELANJA DEKAT, DAMPAK HEBAT</div>
      <div className="header-cart"><ShoppingBasket size={17} /><span>{totalItems} item</span></div>
    </header>

    <section className="shop-hero">
      <div className="hero-text"><span className="hero-label">TOKO KEBUTUHAN HARIAN</span><h1>Yang kamu perlu,<br /><em>ada di sini.</em></h1><p>Pilih kebutuhanmu. Belanja sederhana, dukung koperasi bersama.</p><div className="hero-decoration"><span>LOCAL GOODS</span><span>•</span><span>FAIR PRICE</span><span>•</span><span>GOOD CHOICE</span></div></div>
      <div className="hero-illustration" aria-hidden="true"><div className="paper-circle" /><div className="bag-shape"><div className="bag-handle" /><div className="bag-leaf"><Leaf size={47} /></div><span>GOOD<br />THINGS</span></div><div className="hero-sticker">PILIH<br />LOKAL</div></div>
    </section>

    <div className="shop-layout">
      <section className="catalog">
        <div className="catalog-heading"><div><span className="section-kicker">PILIHAN HARI INI</span><h2>Isi keranjangmu</h2></div><span className="catalog-count">{visibleProducts.length} barang</span></div>
        <div className="catalog-tools">
          <label className="shop-search"><Search size={16} /><span className="sr-only">Cari barang</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari barang..." /></label>
          <div className="category-tabs" aria-label="Filter kategori">
            {categories.map(item => <button type="button" key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
        </div>
        <div className="api-demo"><span>Pengujian koneksi katalog</span><button type="button" className={simulateError ? "demo-on" : ""} onClick={() => { const next = !simulateError; setSimulateError(next); loadProducts(next); }}>{simulateError ? "Gangguan aktif" : "Simulasikan gangguan"}</button></div>
        {status === "loading" && <div className="shop-state"><div className="shop-loader" /><strong>Mengambil katalog koperasi...</strong><span>Barang akan segera ditampilkan.</span></div>}
        {status === "error" && <div className="shop-state error-state"><span className="error-mark">!</span><strong>Katalog belum tersedia</strong><span>{error}</span><button type="button" onClick={() => { setSimulateError(false); loadProducts(false); }}><RotateCw size={15} /> Coba Lagi</button></div>}
        {status === "success" && (visibleProducts.length ? <ProductList products={visibleProducts} quantities={quantities} onChange={updateQuantity} /> : <div className="shop-state"><strong>Barang tidak ditemukan</strong><span>Coba kata pencarian atau kategori lain.</span></div>)}
      </section>
      <Cart products={products} quantities={quantities} onChange={updateQuantity} />
    </div>
    <footer className="shop-footer"><span>KOPERASI KITA <b>© 2026</b></span><span>TERIMA KASIH TELAH MEMILIH BELANJA BERSAMA.</span><ArrowUpRight size={15} /></footer>
  </main>;
}
