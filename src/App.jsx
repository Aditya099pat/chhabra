import { useMemo, useState } from "react";
import "./App.css";

const starterProducts = [
  {
    id: 1,
    name: "Rose Embroidered Anarkali",
    category: "Kurtis",
    price: 1499,
    mrp: 1999,
    size: "32 x 40",
    color: "Rose Pink",
    fabric: "Soft cotton blend",
    stock: 3,
    image: "/products/rose-anarkali.jpeg",
    description:
      "A soft rose Anarkali with delicate embroidery, graceful flare, and feminine festive appeal."
  },
  {
    id: 2,
    name: "Ivory Gold Flared Kurti",
    category: "Kurtis",
    price: 1599,
    mrp: 2199,
    size: "32 x 40",
    color: "Ivory Gold",
    fabric: "Soft cotton blend",
    stock: 2,
    image: "/products/ivory-anarkali.jpeg",
    description:
      "An elegant ivory flared kurti with antique-gold embroidery for puja, festive visits, and refined daywear."
  },
  {
    id: 3,
    name: "Ruby Celebration Set",
    category: "Festive Sets",
    price: 2499,
    mrp: 3199,
    size: "M / L / XL",
    color: "Ruby Red",
    fabric: "Georgette blend",
    stock: 1,
    image: "/products/ruby-set.jpeg",
    description:
      "A statement ruby festive set designed for sangeet evenings, wedding guests, and special celebrations."
  },
  {
    id: 4,
    name: "Olive Mehendi Set",
    category: "Festive Sets",
    price: 2699,
    mrp: 3499,
    size: "M / L",
    color: "Olive Gold",
    fabric: "Georgette blend",
    stock: 1,
    image: "/products/olive-set.jpeg",
    description:
      "A sophisticated olive-gold set with a festive silhouette, perfect for mehendi and family functions."
  },
  {
    id: 5,
    name: "Blush Embroidered Anarkali",
    category: "Kurtis",
    price: 1499,
    mrp: 1999,
    size: "32 x 40",
    color: "Blush Pink",
    fabric: "Soft cotton blend",
    stock: 4,
    image: "/products/blush-anarkali.jpeg",
    description:
      "A blush pastel Anarkali with intricate embroidery and an airy festive look."
  },
  {
    id: 6,
    name: "Pastel Pink Lehenga",
    category: "Lehengas",
    price: 5999,
    mrp: 7499,
    size: "Semi-stitched",
    color: "Pastel Pink",
    fabric: "Embroidered net",
    stock: 1,
    image: "/products/pink-lehenga.jpeg",
    description:
      "A graceful pastel lehenga with subtle embroidery for engagement, reception, and soft luxury occasions."
  },
  {
    id: 7,
    name: "Ice Blue Designer Lehenga",
    category: "Lehengas",
    price: 6999,
    mrp: 8999,
    size: "Semi-stitched",
    color: "Ice Blue Ivory",
    fabric: "Embroidered net blend",
    stock: 1,
    image: "/products/ice-lehenga.jpeg",
    description:
      "A refined ice-blue lehenga with premium detailing and a polished celebration finish."
  },
  {
    id: 8,
    name: "Champagne Gold Lehenga",
    category: "Lehengas",
    price: 5299,
    mrp: 6999,
    size: "Semi-stitched",
    color: "Champagne Gold",
    fabric: "Satin blend",
    stock: 1,
    image: "/products/champagne-lehenga.jpeg",
    description:
      "A champagne-gold lehenga with a flowing satin fall for elegant evening functions."
  },
  {
    id: 9,
    name: "Heritage Gold Lehenga",
    category: "Lehengas",
    price: 6499,
    mrp: 8299,
    size: "Semi-stitched",
    color: "Antique Gold",
    fabric: "Silk blend",
    stock: 1,
    image: "/products/heritage-lehenga.jpeg",
    description:
      "A heritage-inspired gold lehenga with regal styling for traditional wedding rituals."
  },
  {
    id: 10,
    name: "Sage Palazzo Set",
    category: "Festive Sets",
    price: 2899,
    mrp: 3699,
    size: "L / XL",
    color: "Sage Green",
    fabric: "Star georgette",
    stock: 2,
    image: "/products/sage-palazzo.jpeg",
    description:
      "A sage green palazzo set with relaxed elegance and refined festive embroidery."
  }
];

const filters = ["All", "Kurtis", "Festive Sets", "Lehengas"];

function money(value) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

export default function App() {
  const [products, setProducts] = useState(starterProducts);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [cart, setCart] = useState([]);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [editing, setEditing] = useState(null);

  const visibleProducts = useMemo(() => {
    if (activeFilter === "All") return products;
    return products.filter((item) => item.category === activeFilter);
  }, [activeFilter, products]);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function addToCart(product) {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...items, { ...product, qty: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart((items) => items.filter((item) => item.id !== id));
  }

  function submitProduct(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const product = {
      id: editing?.id || Date.now(),
      name: form.get("name"),
      category: form.get("category"),
      price: Number(form.get("price")),
      mrp: Number(form.get("mrp")),
      size: form.get("size"),
      color: form.get("color"),
      fabric: form.get("fabric"),
      stock: Number(form.get("stock")),
      image: form.get("image"),
      description: form.get("description")
    };

    setProducts((items) =>
      editing
        ? items.map((item) => (item.id === editing.id ? product : item))
        : [product, ...items]
    );
    setEditing(null);
    event.currentTarget.reset();
  }

  return (
    <div className="site-shell">
      <header className="nav">
        <a className="brand" href="#top" aria-label="Aarohi Atelier home">
          <span className="brand-mark">A</span>
          <span>
            <strong>Aarohi Atelier</strong>
            <small>Ethnic Boutique</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#collection">Collection</a>
          <a href="#cart">Bag</a>
          <button type="button" onClick={() => setAdminOpen(true)}>Admin</button>
        </nav>
      </header>

      <main id="top">
        <section className="collection" id="collection">
          <div className="filter-row" aria-label="Product categories">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={filter === activeFilter ? "filter active" : "filter"}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <button type="button" className="image-button" onClick={() => setSelected(product)}>
                  <img src={product.image} alt={product.name} />
                </button>
                <div className="product-info">
                  <div>
                    <p className="category-label">{product.category}</p>
                    <h3>{product.name}</h3>
                  </div>
                  <div className="price-line">
                    <span>{money(product.price)}</span>
                    <del>{money(product.mrp)}</del>
                  </div>
                  <div className="mini-meta">
                    <span>{product.size}</span>
                    <span>{product.color}</span>
                  </div>
                  <button className="add-button" type="button" onClick={() => addToCart(product)}>
                    Add to bag
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cart-section" id="cart">
          <div className="section-heading compact">
            <p className="eyebrow">Checkout preview</p>
            <h2>Your bag</h2>
          </div>

          {cart.length === 0 ? (
            <p className="empty-bag">Your bag is empty.</p>
          ) : (
            <div className="bag-layout">
              <div className="bag-list">
                {cart.map((item) => (
                  <div className="bag-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <strong>{item.name}</strong>
                      <small>Qty {item.qty} · {item.size}</small>
                    </div>
                    <span>{money(item.price * item.qty)}</span>
                    <button type="button" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                ))}
              </div>
              <aside className="bag-summary">
                <span>Total</span>
                <strong>{money(total)}</strong>
                <button type="button">Proceed to payment</button>
              </aside>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <span>Aarohi Atelier</span>
        <span>Secure payment · WhatsApp support · Limited stock</span>
      </footer>

      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelected(null)}
          onAdd={() => {
            addToCart(selected);
            setSelected(null);
          }}
        />
      )}

      {adminOpen && (
        <AdminModal
          products={products}
          setProducts={setProducts}
          adminUnlocked={adminUnlocked}
          setAdminUnlocked={setAdminUnlocked}
          pin={pin}
          setPin={setPin}
          editing={editing}
          setEditing={setEditing}
          submitProduct={submitProduct}
          onClose={() => setAdminOpen(false)}
        />
      )}
    </div>
  );
}

function ProductModal({ product, onClose, onAdd }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="product-modal">
        <button className="close-button" type="button" onClick={onClose}>×</button>
        <img src={product.image} alt={product.name} />
        <div className="modal-copy">
          <p className="eyebrow">{product.category}</p>
          <h2>{product.name}</h2>
          <div className="price-line large">
            <span>{money(product.price)}</span>
            <del>{money(product.mrp)}</del>
          </div>
          <p>{product.description}</p>
          <dl className="detail-list">
            <div><dt>Size</dt><dd>{product.size}</dd></div>
            <div><dt>Color</dt><dd>{product.color}</dd></div>
            <div><dt>Fabric</dt><dd>{product.fabric}</dd></div>
            <div><dt>Stock</dt><dd>{product.stock} piece(s)</dd></div>
          </dl>
          <button className="primary-button" type="button" onClick={onAdd}>Add to bag</button>
        </div>
      </div>
    </div>
  );
}

function AdminModal({
  products,
  setProducts,
  adminUnlocked,
  setAdminUnlocked,
  pin,
  setPin,
  editing,
  setEditing,
  submitProduct,
  onClose
}) {
  function login() {
    if (pin === "1234") {
      setAdminUnlocked(true);
      setPin("");
    } else {
      alert("Wrong PIN. Prototype PIN is 1234.");
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="admin-modal">
        <button className="close-button" type="button" onClick={onClose}>×</button>
        <h2>Admin</h2>

        {!adminUnlocked ? (
          <div className="login-box">
            <p>Prototype PIN: 1234</p>
            <input value={pin} onChange={(event) => setPin(event.target.value)} placeholder="Enter PIN" />
            <button type="button" onClick={login}>Unlock</button>
          </div>
        ) : (
          <div className="admin-grid">
            <form className="admin-form" onSubmit={submitProduct}>
              <h3>{editing ? "Edit product" : "Add product"}</h3>
              <input name="name" placeholder="Product name" defaultValue={editing?.name || ""} required />
              <select name="category" defaultValue={editing?.category || "Kurtis"}>
                <option>Kurtis</option>
                <option>Festive Sets</option>
                <option>Lehengas</option>
              </select>
              <div className="two-fields">
                <input name="price" type="number" placeholder="Price" defaultValue={editing?.price || ""} required />
                <input name="mrp" type="number" placeholder="MRP" defaultValue={editing?.mrp || ""} required />
              </div>
              <div className="two-fields">
                <input name="size" placeholder="Size" defaultValue={editing?.size || ""} required />
                <input name="stock" type="number" placeholder="Stock" defaultValue={editing?.stock || ""} required />
              </div>
              <input name="color" placeholder="Color" defaultValue={editing?.color || ""} />
              <input name="fabric" placeholder="Fabric" defaultValue={editing?.fabric || ""} />
              <input name="image" placeholder="Image path, e.g. /products/name.jpeg" defaultValue={editing?.image || ""} required />
              <textarea name="description" placeholder="Description" defaultValue={editing?.description || ""} />
              <button type="submit">Save product</button>
              {editing && <button type="button" onClick={() => setEditing(null)}>Cancel edit</button>}
            </form>

            <div className="admin-list">
              {products.map((product) => (
                <div className="admin-item" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <div>
                    <strong>{product.name}</strong>
                    <small>{money(product.price)} · Stock {product.stock}</small>
                  </div>
                  <button type="button" onClick={() => setEditing(product)}>Edit</button>
                  <button type="button" onClick={() => setProducts((items) => items.filter((item) => item.id !== product.id))}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
