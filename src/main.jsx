import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BadgeIndianRupee,
  Check,
  ChevronDown,
  Clock,
  Edit,
  Eye,
  Filter,
  Home,
  LayoutDashboard,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  Phone,
  Plus,
  Search,
  Settings,
  Shield,
  ShoppingBag,
  Star,
  StarHalf,
  Trash2,
  X
} from "lucide-react";
import "./styles.css";

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "919876543210";

const bestForStyles = {
  Home: "tag tag-home",
  Shop: "tag tag-shop",
  Parking: "tag tag-parking",
  Office: "tag tag-office",
  Warehouse: "tag tag-warehouse"
};

const productsSeed = [
  {
    id: "p1",
    name: "DS-2CD2143 4MP Dome",
    brand: "Hikvision",
    category: "IP Camera",
    resolution: "4MP",
    type: "IP Camera",
    indoorOutdoor: "Both",
    price: 4850,
    stockStatus: "In Stock",
    images: ["Pixel Icon: dome-camera", "Pixel Icon: security-lens", "Pixel Icon: ceiling-camera"],
    bestForTags: ["Home", "Shop"],
    specs: {
      Resolution: "4MP",
      Lens: "2.8mm wide-angle",
      "Night Vision": "30m IR",
      "Weatherproof rating": "IP67",
      Warranty: "2 years",
      Storage: "NVR compatible",
      Audio: "No"
    },
    rating: 4.3,
    reviewCount: 18,
    reviews: [
      { id: "r1", name: "Prakash", rating: 5, date: "2 days ago", text: "Very clear view for my shop entrance and quick installation.", verified: true, yes: 9, no: 1 },
      { id: "r2", name: "Anonymous", rating: 4, date: "1 week ago", text: "Good night vision. App setup took a little guidance.", verified: false, yes: 4, no: 0 }
    ]
  },
  {
    id: "p2",
    name: "HAC-HDW1200 2MP Bullet",
    brand: "Dahua",
    category: "Analog",
    resolution: "2MP",
    type: "Analog Camera",
    indoorOutdoor: "Outdoor",
    price: 2200,
    stockStatus: "In Stock",
    images: ["Pixel Icon: bullet-camera", "Pixel Icon: ir-camera", "Pixel Icon: wall-mount"],
    bestForTags: ["Parking", "Shop"],
    specs: {
      Resolution: "2MP",
      Lens: "3.6mm",
      "Night Vision": "30m IR",
      "Weatherproof rating": "IP67",
      Warranty: "1 year",
      Storage: "DVR compatible",
      Audio: "No"
    },
    rating: 4.1,
    reviewCount: 11,
    reviews: [
      { id: "r3", name: "Meena", rating: 4, date: "3 days ago", text: "Solid camera for outdoor parking coverage.", verified: true, yes: 6, no: 0 }
    ]
  },
  {
    id: "p3",
    name: "UVR-1801E1-H 16CH NVR",
    brand: "CP Plus",
    category: "NVR",
    resolution: "Other",
    type: "NVR",
    indoorOutdoor: "Indoor",
    price: 11500,
    stockStatus: "Call for Availability",
    images: ["Pixel Icon: nvr-recorder", "Pixel Icon: network-storage", "Pixel Icon: rack-device"],
    bestForTags: ["Home", "Parking"],
    specs: {
      Channels: "16CH",
      "Video output": "HDMI/VGA",
      "Night Vision": "Camera dependent",
      "Weatherproof rating": "Indoor device",
      Warranty: "2 years",
      Storage: "Up to 8TB",
      Network: "Remote mobile viewing"
    },
    rating: 4.6,
    reviewCount: 29,
    reviews: [
      { id: "r4", name: "Rafiq", rating: 5, date: "5 days ago", text: "Works smoothly with multiple IP cameras.", verified: true, yes: 12, no: 1 }
    ]
  },
  {
    id: "p4",
    name: "Ezviz C6N Smart Indoor",
    brand: "Ezviz",
    category: "IP Camera",
    resolution: "2MP",
    type: "Wi-Fi IP Camera",
    indoorOutdoor: "Indoor",
    price: 3250,
    stockStatus: "In Stock",
    images: ["Pixel Icon: pan-tilt-camera", "Pixel Icon: wifi-camera", "Pixel Icon: home-monitor"],
    bestForTags: ["Home", "Office"],
    specs: {
      Resolution: "2MP",
      Lens: "Pan/Tilt",
      "Night Vision": "10m IR",
      "Weatherproof rating": "Indoor only",
      Warranty: "1 year",
      Storage: "SD card/cloud",
      Audio: "Two-way audio"
    },
    rating: 4.4,
    reviewCount: 23,
    reviews: [
      { id: "r5", name: "Sonal", rating: 5, date: "yesterday", text: "Nice for baby monitoring and hall coverage.", verified: true, yes: 5, no: 0 }
    ]
  },
  {
    id: "p5",
    name: "SecurePro 8MP Turret",
    brand: "SecurePro",
    category: "IP Camera",
    resolution: "8MP",
    type: "IP Camera",
    indoorOutdoor: "Both",
    price: 7850,
    stockStatus: "In Stock",
    images: ["Pixel Icon: turret-camera", "Pixel Icon: 4k-security", "Pixel Icon: poe-camera"],
    bestForTags: ["Warehouse", "Parking"],
    specs: {
      Resolution: "8MP",
      Lens: "2.8mm",
      "Night Vision": "50m IR",
      "Weatherproof rating": "IP67",
      Warranty: "3 years",
      Storage: "NVR compatible",
      Audio: "Built-in mic"
    },
    rating: 4.8,
    reviewCount: 15,
    reviews: [
      { id: "r6", name: "Arun", rating: 5, date: "2 weeks ago", text: "Excellent detail for our warehouse loading bay.", verified: true, yes: 8, no: 0 }
    ]
  },
  {
    id: "p6",
    name: "RG59 Copper CCTV Cable 90m",
    brand: "Finolex",
    category: "Cables & Accessories",
    resolution: "Other",
    type: "Cable",
    indoorOutdoor: "Both",
    price: 1750,
    stockStatus: "In Stock",
    images: ["Pixel Icon: cable-roll", "Pixel Icon: bnc-connector", "Pixel Icon: toolkit"],
    bestForTags: ["Home", "Shop", "Office"],
    specs: {
      Length: "90m",
      Material: "Copper conductor",
      "Night Vision": "N/A",
      "Weatherproof rating": "Installer dependent",
      Warranty: "Manufacturer warranty",
      Use: "Analog CCTV wiring"
    },
    rating: 4.0,
    reviewCount: 8,
    reviews: [
      { id: "r7", name: "Anonymous", rating: 4, date: "1 month ago", text: "Good cable quality for the price.", verified: false, yes: 2, no: 0 }
    ]
  }
];

const bundleSeed = [
  {
    id: "b1",
    name: "Home Security Starter Kit",
    description: "Compact apartment and home coverage with mobile viewing.",
    image: "Pixel Icon: home-security-kit",
    price: 18900,
    save: 1700,
    bestForTags: ["Home"],
    components: [
      { name: "4MP Dome Camera", qty: 2 },
      { name: "4CH NVR", qty: 1 },
      { name: "PoE cable set", qty: 1 },
      { name: "Installation visit", qty: 1 }
    ]
  },
  {
    id: "b2",
    name: "Retail Shop Watch Kit",
    description: "Entrance, counter, and aisle visibility for small businesses.",
    image: "Pixel Icon: shop-cctv-kit",
    price: 26800,
    save: 2400,
    bestForTags: ["Shop", "Office"],
    components: [
      { name: "4MP Dome Camera", qty: 2 },
      { name: "2MP Bullet Camera", qty: 2 },
      { name: "8CH DVR/NVR", qty: 1 },
      { name: "1TB surveillance HDD", qty: 1 }
    ]
  },
  {
    id: "b3",
    name: "Parking Coverage Kit",
    description: "Outdoor-ready cameras for gates, parking lanes, and perimeters.",
    image: "Pixel Icon: parking-camera-kit",
    price: 45200,
    save: 3900,
    bestForTags: ["Parking", "Warehouse"],
    components: [
      { name: "8MP Turret Camera", qty: 4 },
      { name: "16CH NVR", qty: 1 },
      { name: "PoE switch", qty: 1 },
      { name: "Weatherproof junction boxes", qty: 4 }
    ]
  }
];

function currency(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

function whatsappLink(productName = "CCTV solutions") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I'm interested in ${productName}`)}`;
}

function PixelIcon({ name, large = false }) {
  return (
    <div className={large ? "pixel-icon pixel-icon-large" : "pixel-icon"} title={`Placeholder for ${name}`}>
      <span>{name}</span>
    </div>
  );
}

function Stars({ rating, interactive = false, onRate }) {
  return (
    <div className="stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          className={interactive ? "star-button" : "star-static"}
          onClick={() => interactive && onRate(star)}
          type="button"
          aria-label={interactive ? `Rate ${star} stars` : undefined}
        >
          {rating >= star ? <Star fill="currentColor" /> : rating > star - 1 ? <StarHalf fill="currentColor" /> : <Star />}
        </button>
      ))}
    </div>
  );
}

function Toast({ toast }) {
  return toast ? <div className="toast">{toast}</div> : null;
}

function Navbar({ page, setPage, compareCount }) {
  const [open, setOpen] = useState(false);
  const items = [
    ["home", "Products"],
    ["packages", "Packages"],
    ["compare", `Compare${compareCount ? ` (${compareCount})` : ""}`],
    ["contact", "Contact"]
  ];
  return (
    <header className="navbar">
      <button className="brand" onClick={() => setPage("home")} aria-label="SecureVision home">
        <span className="brand-mark"><Shield size={16} fill="currentColor" /></span>
        <span>SecureVision</span>
      </button>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Open menu">
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {items.map(([id, label]) => (
          <button key={id} className={page === id ? "active" : ""} onClick={() => { setPage(id); setOpen(false); }}>
            {label}
          </button>
        ))}
        <a className="nav-whatsapp" href={whatsappLink()} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </nav>
    </header>
  );
}

function Hero({ setPage }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="overline">CCTV Solutions - Hubbali</p>
        <h1>Secure Your Space With Confidence</h1>
        <p>Professional CCTV systems for homes, shops and commercial spaces. Trusted by businesses across Hubbali.</p>
        <div className="hero-actions">
          <button className="btn btn-gold" onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}>
            Browse Products <ChevronDown size={14} />
          </button>
          <button className="btn btn-outline" onClick={() => setPage("packages")}>View Packages</button>
        </div>
      </div>
      <div className="hero-grid" aria-hidden="true">
        <PixelIcon name="streamline-pixel/security-grid" large />
      </div>
    </section>
  );
}

function FilterBar({ filters, setFilters }) {
  const update = (key, value) => setFilters({ ...filters, [key]: value });
  return (
    <section className="filterbar" aria-label="Product filters">
      <div className="filter-title"><Filter size={14} /> Smart filter</div>
      <select value={filters.category} onChange={(e) => update("category", e.target.value)} aria-label="Product type">
        {["All", "IP Camera", "Analog", "NVR", "DVR", "Cables & Accessories"].map((item) => <option key={item}>{item}</option>)}
      </select>
      <select value={filters.resolution} onChange={(e) => update("resolution", e.target.value)} aria-label="Resolution">
        {["All", "2MP", "4MP", "8MP", "Other"].map((item) => <option key={item}>{item}</option>)}
      </select>
      <div className="segmented" role="group" aria-label="Indoor outdoor filter">
        {["Indoor", "Both", "Outdoor"].map((item) => (
          <button key={item} className={filters.indoorOutdoor === item ? "selected" : ""} onClick={() => update("indoorOutdoor", item)}>
            {item}
          </button>
        ))}
      </div>
      <label className="searchbox">
        <Search size={15} />
        <input value={filters.search} onChange={(e) => update("search", e.target.value)} placeholder="Search products..." />
      </label>
      <button className="clear-link" onClick={() => setFilters({ category: "All", resolution: "All", indoorOutdoor: "Both", search: "" })}>
        Clear
      </button>
    </section>
  );
}

function TagList({ tags }) {
  return <div className="tags">{tags.map((tag) => <span key={tag} className={bestForStyles[tag] || "tag"}>{tag}</span>)}</div>;
}

function ProductCard({ product, compare, toggleCompare, setPage, setSelectedProduct }) {
  const selected = compare.includes(product.id);
  return (
    <article className="product-card">
      <div className="product-image">
        <span className="brand-chip">{product.brand}</span>
        <button
          className={selected ? "compare-check selected" : "compare-check"}
          onClick={() => toggleCompare(product.id)}
          aria-label={`${selected ? "Remove" : "Add"} ${product.name} comparison`}
        >
          {selected ? <Check size={13} /> : <Plus size={13} />}
        </button>
        <PixelIcon name={product.images[0]} large />
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <TagList tags={product.bestForTags} />
        <p className="spec-line">{product.resolution} - {product.type} - {product.specs["Night Vision"]}</p>
        <p className="price">{currency(product.price)}</p>
        <div className="rating-row"><Stars rating={product.rating} /><span>{product.rating.toFixed(1)} ({product.reviewCount} reviews)</span></div>
        <div className="card-actions">
          <button className="btn btn-black" onClick={() => { setSelectedProduct(product.id); setPage("detail", product.id); }}>View Details</button>
          <a className="square-whatsapp" href={whatsappLink(product.name)} target="_blank" rel="noreferrer" aria-label="WhatsApp enquiry">
            <MessageCircle size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}

function HomePage({ products, compare, toggleCompare, setPage, setSelectedProduct }) {
  const [filters, setFilters] = useState({ category: "All", resolution: "All", indoorOutdoor: "Both", search: "" });
  const filtered = products.filter((product) => {
    const matchesCategory = filters.category === "All" || product.category === filters.category;
    const matchesResolution = filters.resolution === "All" || product.resolution === filters.resolution;
    const matchesPlace = filters.indoorOutdoor === "Both" || product.indoorOutdoor === filters.indoorOutdoor || product.indoorOutdoor === "Both";
    const needle = filters.search.trim().toLowerCase();
    const matchesSearch = !needle || `${product.name} ${product.brand} ${product.type}`.toLowerCase().includes(needle);
    return matchesCategory && matchesResolution && matchesPlace && matchesSearch;
  });
  return (
    <>
      <Hero setPage={setPage} />
      <FilterBar filters={filters} setFilters={setFilters} />
      <section id="products" className="section">
        <div className="section-heading">
          <p className="overline">3-col desktop - 2-col tablet - 1-col mobile</p>
          <h2>Browse CCTV Solutions</h2>
        </div>
        <div className="product-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} compare={compare} toggleCompare={toggleCompare} setPage={setPage} setSelectedProduct={setSelectedProduct} />
          ))}
        </div>
      </section>
    </>
  );
}

function ProductDetail({ product, products, bundles, setPage, setSelectedProduct, compare, toggleCompare, showToast }) {
  const [image, setImage] = useState(product.images[0]);
  const [reviews, setReviews] = useState(product.reviews);
  const [review, setReview] = useState({ name: "", rating: 0, text: "" });
  const avg = reviews.length ? reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length : product.rating;
  const breakdown = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((item) => item.rating === star).length;
    return { star, pct: reviews.length ? Math.round((count / reviews.length) * 100) : 0 };
  });
  function submitReview(e) {
    e.preventDefault();
    if (review.rating < 1 || review.text.trim().length < 10) {
      showToast("Please add a star rating and at least 10 characters.");
      return;
    }
    setReviews([
      { id: crypto.randomUUID(), name: review.name || "Anonymous", rating: review.rating, date: "just now", text: review.text, verified: false, yes: 0, no: 0 },
      ...reviews
    ]);
    setReview({ name: "", rating: 0, text: "" });
    showToast("Review submitted successfully.");
  }
  return (
    <main className="section">
      <button className="breadcrumb" onClick={() => setPage("home")}>Home &gt; Products &gt; {product.name}</button>
      <div className="detail-layout">
        <section className="detail-left">
          <div className="gallery-main"><PixelIcon name={image} large /></div>
          <div className="thumb-strip">
            {product.images.map((item) => <button key={item} onClick={() => setImage(item)} className={image === item ? "active" : ""}><PixelIcon name={item} /></button>)}
          </div>
          <h2>Specifications</h2>
          <table className="spec-table"><tbody>{Object.entries(product.specs).map(([key, value]) => <tr key={key}><th>{key}</th><td>{value}</td></tr>)}</tbody></table>
        </section>
        <aside className="detail-right">
          <p className="overline">{product.brand}</p>
          <h1>{product.name}</h1>
          <TagList tags={product.bestForTags} />
          <p className="detail-price">{currency(product.price)}</p>
          <span className={product.stockStatus === "In Stock" ? "stock in" : "stock call"}>{product.stockStatus}</span>
          <a className="btn btn-gold wide" href={whatsappLink(product.name)} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp Enquiry</a>
          <button className="btn btn-outline wide" onClick={() => setPage("contact")}>Request Quote</button>
          <button className="btn btn-black wide" onClick={() => toggleCompare(product.id)}>{compare.includes(product.id) ? "Remove from Compare" : "+ Add to Compare"}</button>
        </aside>
      </div>
      <section className="section-inline">
        <h2>Related Products</h2>
        <div className="horizontal-strip">
          {products.filter((item) => item.id !== product.id).slice(0, 4).map((item) => (
            <button key={item.id} className="mini-card" onClick={() => { setSelectedProduct(item.id); setPage("detail", item.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <PixelIcon name={item.images[0]} />
              <span>{item.name}</span>
              <strong>{currency(item.price)}</strong>
            </button>
          ))}
        </div>
      </section>
      <section className="section-inline">
        <h2>Package Bundles Including Similar Items</h2>
        <div className="bundle-grid compact">
          {bundles.slice(0, 2).map((bundle) => <BundleCard key={bundle.id} bundle={bundle} />)}
        </div>
      </section>
      <ReviewsSection avg={avg} breakdown={breakdown} reviews={reviews} review={review} setReview={setReview} submitReview={submitReview} />
    </main>
  );
}

function ReviewsSection({ avg, breakdown, reviews, review, setReview, submitReview }) {
  return (
    <section className="reviews">
      <div className="rating-summary">
        <div>
          <strong>{avg.toFixed(1)} / 5</strong>
          <Stars rating={avg} />
          <p>{reviews.length} total reviews</p>
        </div>
        <div className="breakdown">
          {breakdown.map((row) => (
            <div key={row.star} className="breakdown-row"><span>{row.star}★</span><div><i style={{ width: `${row.pct}%` }} /></div><em>{row.pct}%</em></div>
          ))}
        </div>
      </div>
      <div className="review-layout">
        <div className="review-list">
          {reviews.map((item) => (
            <article key={item.id} className="review-card">
              <div className="review-head"><strong>{item.name || "Anonymous"}</strong><Stars rating={item.rating} /></div>
              <p className="muted">{item.date} {item.verified && <span className="verified">Verified Buyer</span>}</p>
              <p>{item.text}</p>
              <div className="helpful"><button>👍 {item.yes}</button><button>👎 {item.no}</button></div>
            </article>
          ))}
        </div>
        <form className="review-form" onSubmit={submitReview}>
          <h3>Write a Review</h3>
          <input value={review.name} onChange={(e) => setReview({ ...review, name: e.target.value })} placeholder="Your name or Anonymous" />
          <Stars rating={review.rating} interactive onRate={(rating) => setReview({ ...review, rating })} />
          <textarea maxLength="500" value={review.text} onChange={(e) => setReview({ ...review, text: e.target.value })} placeholder="Share your experience..." />
          <p className="char-count">{review.text.length}/500</p>
          <button className="btn btn-gold" type="submit">Submit Review</button>
        </form>
      </div>
    </section>
  );
}

function BundleCard({ bundle }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="bundle-card">
      <div className="bundle-visual"><PixelIcon name={bundle.image} large /></div>
      <div>
        <h3>{bundle.name}</h3>
        <p>{bundle.description}</p>
        <TagList tags={bundle.bestForTags} />
        <ul>{bundle.components.slice(0, open ? bundle.components.length : 3).map((item) => <li key={item.name}>{item.qty} x {item.name}</li>)}</ul>
        <div className="bundle-price"><strong>{currency(bundle.price)}</strong><span>Save {currency(bundle.save)}</span></div>
        <div className="bundle-actions">
          <a className="btn btn-gold" href={whatsappLink(bundle.name)} target="_blank" rel="noreferrer">WhatsApp Enquiry</a>
          <button className="btn btn-outline" onClick={() => setOpen(!open)}>{open ? "Hide Details" : "View Full Details"}</button>
        </div>
      </div>
    </article>
  );
}

function PackagesPage({ bundles }) {
  return (
    <main className="section">
      <div className="page-header">
        <p className="overline">Ready configurations</p>
        <h1>Ready-Made Security Packages</h1>
      </div>
      <div className="bundle-grid">
        {bundles.map((bundle) => <BundleCard key={bundle.id} bundle={bundle} />)}
      </div>
    </main>
  );
}

function CompareView({ products, compare, clearCompare }) {
  const items = compare.map((id) => products.find((product) => product.id === id)).filter(Boolean);
  const rows = [
    ["Image", (p) => <PixelIcon name={p.images[0]} />],
    ["Name", (p) => p.name],
    ["Price", (p) => currency(p.price)],
    ["Resolution", (p) => p.resolution],
    ["Type", (p) => p.type],
    ["Night Vision", (p) => p.specs["Night Vision"]],
    ["Weatherproof rating", (p) => p.specs["Weatherproof rating"]],
    ["Warranty", (p) => p.specs.Warranty],
    ["Average Rating", (p) => `${p.rating.toFixed(1)} (${p.reviewCount})`],
    ["Best For", (p) => <TagList tags={p.bestForTags} />],
    ["WhatsApp", (p) => <a className="btn btn-gold small" href={whatsappLink(p.name)} target="_blank" rel="noreferrer">Enquire</a>]
  ];
  return (
    <main className="section">
      <div className="page-header compare-head">
        <div>
          <p className="overline">Side-by-side</p>
          <h1>Compare Products</h1>
        </div>
        <button className="btn btn-outline" onClick={clearCompare}>Clear Comparison</button>
      </div>
      {items.length < 2 && <div className="empty-state">Select a product to compare. You can compare up to two products at a time.</div>}
      <div className="compare-table">
        {rows.map(([label, render]) => {
          const different = items.length === 2 && String(render(items[0])) !== String(render(items[1])) && !["Image", "WhatsApp", "Best For"].includes(label);
          return (
            <div key={label} className={different ? "compare-row diff" : "compare-row"}>
              <strong>{label}</strong>
              {[0, 1].map((index) => <div key={index}>{items[index] ? render(items[index]) : <span className="placeholder">Select product</span>}</div>)}
            </div>
          );
        })}
      </div>
    </main>
  );
}

function ContactPage({ products, showToast }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", product: "", message: "" });
  const [errors, setErrors] = useState({});
  function submit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Full name is required.";
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) next.phone = "Enter a valid 10-digit Indian phone number.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email.";
    if (!form.message.trim()) next.message = "Tell us what you need.";
    setErrors(next);
    if (!Object.keys(next).length) {
      showToast("Enquiry ready to send. Backend connection comes in Phase 3.");
      setForm({ name: "", phone: "", email: "", product: "", message: "" });
    }
  }
  return (
    <main className="section contact-layout">
      <form className="contact-form" onSubmit={submit}>
        <p className="overline">Request quote</p>
        <h1>Tell us your CCTV requirement</h1>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full Name" />
        {errors.name && <span className="error">{errors.name}</span>}
        <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone Number" />
        {errors.phone && <span className="error">{errors.phone}</span>}
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email optional" />
        {errors.email && <span className="error">{errors.email}</span>}
        <select value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })}>
          <option value="">Product of Interest</option>
          {products.map((product) => <option key={product.id}>{product.name}</option>)}
        </select>
        <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Message / Requirements" />
        {errors.message && <span className="error">{errors.message}</span>}
        <div className="captcha-placeholder">Google reCAPTCHA v2 placeholder</div>
        <button className="btn btn-gold" type="submit">Send Enquiry</button>
      </form>
      <aside className="store-info">
        <h2>SecureVision Hubbali</h2>
        <p><MapPin size={16} /> Keshwapur, Hubbali, Karnataka 580029</p>
        <p><Phone size={16} /> +91 98765 43210</p>
        <p><MessageCircle size={16} /> WhatsApp available</p>
        <p><Mail size={16} /> info@securevision.in</p>
        <p><Clock size={16} /> Mon-Sat, 9 AM - 7 PM</p>
        <div className="map-placeholder">Google Maps embed placeholder</div>
      </aside>
    </main>
  );
}

function AdminPage({ products, bundles, showToast }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [active, setActive] = useState("Products");
  const [login, setLogin] = useState({ username: "", password: "" });
  const nav = [
    ["Products", ShoppingBag],
    ["Bundles", Package],
    ["Enquiries", Mail],
    ["Reviews", Star],
    ["Settings", Settings]
  ];
  if (!loggedIn) {
    return (
      <main className="admin-login">
        <form onSubmit={(e) => { e.preventDefault(); setLoggedIn(true); showToast("Mock admin session started."); }}>
          <Shield />
          <h1>Admin Login</h1>
          <input value={login.username} onChange={(e) => setLogin({ ...login, username: e.target.value })} placeholder="Username" />
          <input value={login.password} onChange={(e) => setLogin({ ...login, password: e.target.value })} placeholder="Password" type="password" />
          <button className="btn btn-gold" type="submit">Login</button>
          <p className="muted">JWT auth connects in backend phase.</p>
        </form>
      </main>
    );
  }
  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand"><Shield size={16} /> SecureVision</div>
        {nav.map(([item, Icon]) => <button key={item} className={active === item ? "active" : ""} onClick={() => setActive(item)}><Icon size={15} /> {item}</button>)}
      </aside>
      <section className="admin-panel">
        <div className="admin-top"><h1>{active}</h1><button className="btn btn-outline"><Plus size={14} /> Add {active === "Products" ? "Product" : active.slice(0, -1)}</button></div>
        {active === "Products" && <ProductsAdmin products={products} />}
        {active === "Bundles" && <BundlesAdmin bundles={bundles} />}
        {active === "Enquiries" && <EnquiriesAdmin />}
        {active === "Reviews" && <ReviewsAdmin products={products} />}
        {active === "Settings" && <SettingsAdmin />}
      </section>
    </main>
  );
}

function ProductsAdmin({ products }) {
  return (
    <>
      <div className="table-wrap"><table className="admin-table"><thead><tr><th>Name</th><th>Brand</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead><tbody>{products.map((product) => <tr key={product.id}><td>{product.name}</td><td>{product.brand}</td><td>{currency(product.price)}</td><td><span className="stock in">{product.stockStatus}</span></td><td><button><Edit size={13} /> Edit</button><button><Trash2 size={13} /> Delete</button></td></tr>)}</tbody></table></div>
      <form className="admin-form"><h2>Add New Product</h2><input placeholder="Name" /><input placeholder="Brand" /><input placeholder="Category" /><input placeholder="Resolution" /><input placeholder="Type" /><input placeholder="Indoor / Outdoor" /><input placeholder="Price" /><textarea placeholder="Specs JSON, image names, Best-For tags, stock status" /><button className="btn btn-gold">Save Product</button></form>
    </>
  );
}

function BundlesAdmin({ bundles }) {
  return <div className="admin-cards">{bundles.map((bundle) => <div key={bundle.id} className="admin-card"><h3>{bundle.name}</h3><p>{currency(bundle.price)}</p><button><Edit size={13} /> Edit</button><button><Trash2 size={13} /> Delete</button></div>)}<form className="admin-form"><h2>Add / Edit Bundle</h2><input placeholder="Bundle name" /><textarea placeholder="Components JSON, best-for tags, image, price" /><button className="btn btn-gold">Save Bundle</button></form></div>;
}

function EnquiriesAdmin() {
  return <div className="admin-cards">{["New home quote", "Shop camera upgrade", "Parking NVR enquiry"].map((item, index) => <div key={item} className="admin-card"><h3>{item}</h3><p>Status: {index === 0 ? "new" : "read"}</p><button><Eye size={13} /> Mark resolved</button></div>)}</div>;
}

function ReviewsAdmin({ products }) {
  const reviews = products.flatMap((product) => product.reviews.map((review) => ({ ...review, product: product.name, flagged: /bad|spam/i.test(review.text) })));
  return <div className="admin-cards">{reviews.map((review) => <div key={review.id} className="admin-card"><h3>{review.product}</h3><Stars rating={review.rating} /><p>{review.text}</p>{review.flagged && <span className="stock call">Flagged</span>}<button><Check size={13} /> Approve</button><button><Trash2 size={13} /> Delete</button></div>)}</div>;
}

function SettingsAdmin() {
  return <form className="admin-form settings-form"><h2>Store Settings</h2><input placeholder="Store phone" defaultValue="+91 98765 43210" /><input placeholder="WhatsApp number" defaultValue={WHATSAPP_NUMBER} /><input placeholder="Address" defaultValue="Keshwapur, Hubbali, Karnataka 580029" /><input placeholder="Business hours" defaultValue="Mon-Sat, 9 AM - 7 PM" /><button className="btn btn-gold">Update Settings</button></form>;
}

function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div>
        <h3>SecureVision</h3>
        <p>Hubbali, Karnataka 580029</p>
        <p>+91 98765 43210</p>
        <p>info@securevision.in</p>
        <p>Mon-Sat 9 AM - 7 PM</p>
      </div>
      <div>
        <h4>Products</h4>
        <button onClick={() => setPage("home")}>IP Cameras</button>
        <button onClick={() => setPage("home")}>Analog Cameras</button>
        <button onClick={() => setPage("home")}>NVR / DVR</button>
        <button onClick={() => setPage("packages")}>Packages</button>
      </div>
      <div>
        <h4>Company</h4>
        <button onClick={() => setPage("contact")}>Contact</button>
        <button onClick={() => setPage("admin")}>Admin</button>
        <a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
      <div className="footer-map">Google Maps embed placeholder</div>
      <p className="copyright">© 2026 SecureVision. All rights reserved. Made with care in Hubbali.</p>
    </footer>
  );
}

function routeToState() {
  const path = window.location.pathname;
  if (path.startsWith("/products/")) return { page: "detail", selectedProduct: path.split("/").pop() };
  if (path === "/packages") return { page: "packages", selectedProduct: "p1" };
  if (path === "/compare") return { page: "compare", selectedProduct: "p1" };
  if (path === "/contact") return { page: "contact", selectedProduct: "p1" };
  if (path === "/admin") return { page: "admin", selectedProduct: "p1" };
  return { page: "home", selectedProduct: "p1" };
}

function pageToPath(page, productId) {
  if (page === "detail") return `/products/${productId || "p1"}`;
  if (page === "packages") return "/packages";
  if (page === "compare") return "/compare";
  if (page === "contact") return "/contact";
  if (page === "admin") return "/admin";
  return "/";
}

function App() {
  const initialRoute = routeToState();
  const [page, setPageState] = useState(initialRoute.page);
  const [selectedProduct, setSelectedProduct] = useState(initialRoute.selectedProduct);
  const [compare, setCompare] = useState([]);
  const [toast, setToast] = useState("");
  const products = productsSeed;
  const bundles = bundleSeed;
  const activeProduct = useMemo(() => products.find((item) => item.id === selectedProduct) || products[0], [selectedProduct, products]);
  useEffect(() => {
    const onPop = () => {
      const next = routeToState();
      setPageState(next.page);
      setSelectedProduct(next.selectedProduct);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  function setPage(nextPage, productId = selectedProduct) {
    setPageState(nextPage);
    if (nextPage === "detail") setSelectedProduct(productId);
    window.history.pushState({}, "", pageToPath(nextPage, productId));
  }
  function showToast(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }
  function toggleCompare(id) {
    if (compare.includes(id)) {
      setCompare(compare.filter((item) => item !== id));
      return;
    }
    if (compare.length >= 2) {
      showToast("You can compare a maximum of two products.");
      return;
    }
    setCompare([...compare, id]);
  }
  return (
    <>
      <Navbar page={page} setPage={setPage} compareCount={compare.length} />
      {page === "home" && <HomePage products={products} compare={compare} toggleCompare={toggleCompare} setPage={setPage} setSelectedProduct={setSelectedProduct} />}
      {page === "detail" && <ProductDetail product={activeProduct} products={products} bundles={bundles} setPage={setPage} setSelectedProduct={setSelectedProduct} compare={compare} toggleCompare={toggleCompare} showToast={showToast} />}
      {page === "packages" && <PackagesPage bundles={bundles} />}
      {page === "compare" && <CompareView products={products} compare={compare} clearCompare={() => setCompare([])} />}
      {page === "contact" && <ContactPage products={products} showToast={showToast} />}
      {page === "admin" && <AdminPage products={products} bundles={bundles} showToast={showToast} />}
      {page !== "admin" && <Footer setPage={setPage} />}
      <a className="floating-whatsapp" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp SecureVision">
        <MessageCircle />
      </a>
      <Toast toast={toast} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
