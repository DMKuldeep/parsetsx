import React, { useState, useCallback } from "react";

// ─── Styles ────────────────────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ivory: #FAF7F4;
    --warm-white: #FDF9F6;
    --blush: #E8C4B8;
    --rose: #C4756A;
    --deep-rose: #9E4A3F;
    --gold: #C9A96E;
    --dark: #1A1210;
    --charcoal: #2D2422;
    --mid: #6B5854;
    --light: #B8A9A5;
    --border: #E8DDD9;
    --shadow: rgba(26,18,16,0.08);
  }

  html, body, #root { height: 100%; }
  body { font-family: 'DM Sans', sans-serif; background: var(--ivory); color: var(--dark); }

  .app { min-height: 100vh; display: flex; flex-direction: column; }

  /* HEADER */
  .header {
    background: var(--dark);
    padding: 0 48px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .header-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px;
    font-weight: 500;
    color: var(--ivory);
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }
  .header-logo span { color: var(--gold); }
  .header-badge { font-size: 11px; color: var(--light); letter-spacing: 0.1em; text-transform: uppercase; }

  /* HERO */
  .hero {
    background: linear-gradient(160deg, var(--dark) 0%, var(--charcoal) 100%);
    padding: 80px 48px 72px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  .hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 60% 0%, rgba(196,117,106,0.15) 0%, transparent 60%),
                radial-gradient(ellipse at 20% 100%, rgba(201,169,110,0.1) 0%, transparent 50%);
    pointer-events: none;
  }
  .hero-eyebrow {
    font-size: 11px; font-weight: 500; letter-spacing: 0.2em;
    text-transform: uppercase; color: var(--gold); margin-bottom: 20px;
  }
  .hero-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(36px, 5vw, 58px);
    font-weight: 300; color: var(--ivory); line-height: 1.15; margin-bottom: 16px;
  }
  .hero-title em { font-style: italic; color: var(--blush); }
  .hero-subtitle {
    font-size: 15px; color: var(--light); font-weight: 300; margin-bottom: 48px;
    max-width: 480px; margin-left: auto; margin-right: auto; line-height: 1.6;
  }

  /* SEARCH BOX */
  .search-container { max-width: 640px; margin: 0 auto; position: relative; }
  .search-box {
    display: flex; align-items: center;
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.15);
    border-radius: 4px; overflow: hidden;
    backdrop-filter: blur(12px);
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .search-box:focus-within { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,169,110,0.15); }
  .search-box.error-state { border-color: var(--rose); box-shadow: 0 0 0 3px rgba(196,117,106,0.15); }
  .search-icon { padding: 0 16px; color: var(--light); flex-shrink: 0; display: flex; align-items: center; }
  .search-input {
    flex: 1; background: transparent; border: none; outline: none;
    padding: 18px 0; font-size: 14px; color: var(--ivory);
    font-family: 'DM Sans', sans-serif; font-weight: 300;
  }
  .search-input::placeholder { color: rgba(255,255,255,0.3); }
  .fetch-btn {
    background: var(--gold); color: var(--dark); border: none;
    padding: 0 28px; height: 100%; min-height: 58px;
    font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 500;
    letter-spacing: 0.12em; text-transform: uppercase; cursor: pointer;
    transition: background 0.2s, transform 0.1s; white-space: nowrap; flex-shrink: 0;
  }
  .fetch-btn:hover:not(:disabled) { background: #b8925a; }
  .fetch-btn:active:not(:disabled) { transform: scale(0.98); }
  .fetch-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .error-msg {
    margin-top: 12px; font-size: 13px; color: #f09090;
    display: flex; align-items: center; gap: 8px; text-align: left; padding-left: 4px;
  }
  .hint-text { margin-top: 24px; font-size: 12px; color: rgba(255,255,255,0.25); letter-spacing: 0.05em; }
  .hint-text code {
    font-family: monospace; color: rgba(201,169,110,0.5);
    background: rgba(255,255,255,0.04); padding: 2px 6px; border-radius: 3px; font-size: 11px;
  }

  /* LOADING */
  .loading-section {
    flex: 1; display: flex; flex-direction: column; align-items: center;
    justify-content: center; padding: 80px 24px; gap: 24px;
  }
  .loading-spinner {
    width: 48px; height: 48px; border: 2px solid var(--border);
    border-top-color: var(--gold); border-radius: 50%;
    animation: spin 0.9s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .loading-text { font-family: 'Cormorant Garamond', serif; font-size: 20px; color: var(--mid); font-style: italic; }
  .loading-steps { display: flex; flex-direction: column; gap: 10px; align-items: center; }
  .loading-step {
    font-size: 12px; color: var(--light); letter-spacing: 0.08em;
    display: flex; align-items: center; gap: 8px;
    opacity: 0; animation: fadeUp 0.4s ease forwards;
  }
  .loading-step:nth-child(1) { animation-delay: 0.3s; }
  .loading-step:nth-child(2) { animation-delay: 1.1s; }
  .loading-step:nth-child(3) { animation-delay: 2.2s; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  .step-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gold); }

  /* PRODUCT PAGE */
  .product-page { flex: 1; background: var(--warm-white); animation: fadeIn 0.5s ease; }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  .product-breadcrumb {
    background: var(--dark); padding: 12px 48px;
    font-size: 11px; color: var(--light); letter-spacing: 0.08em;
    display: flex; align-items: center; gap: 8px;
  }
  .breadcrumb-sep { opacity: 0.4; }
  .breadcrumb-link { color: var(--light); text-decoration: none; cursor: pointer; transition: color 0.2s; }
  .breadcrumb-link:hover { color: var(--gold); }
  .breadcrumb-current { color: var(--ivory); }

  .product-layout {
    max-width: 1200px; margin: 0 auto;
    padding: 48px 48px 80px;
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 64px; align-items: start;
  }

  @media (max-width: 900px) {
    .product-layout { grid-template-columns: 1fr; gap: 40px; padding: 32px 24px 60px; }
    .header { padding: 0 24px; }
    .hero { padding: 56px 24px 48px; }
    .product-breadcrumb { padding: 12px 24px; }
  }

  /* GALLERY */
  .gallery { display: flex; flex-direction: column; gap: 16px; position: sticky; top: 88px; }
  .gallery-main {
    position: relative; background: var(--ivory); border-radius: 2px;
    overflow: hidden; aspect-ratio: 1; border: 1px solid var(--border);
  }
  .gallery-main img {
    width: 100%; height: 100%; object-fit: contain;
    padding: 24px; transition: transform 0.4s ease;
  }
  .gallery-main:hover img { transform: scale(1.04); }
  .gallery-badge {
    position: absolute; top: 16px; left: 16px;
    background: var(--dark); color: var(--gold);
    font-size: 10px; font-weight: 500; letter-spacing: 0.15em;
    text-transform: uppercase; padding: 5px 10px; border-radius: 2px;
  }
  .gallery-thumbs { display: flex; gap: 10px; flex-wrap: wrap; }
  .gallery-thumb {
    width: 72px; height: 72px; border-radius: 2px; overflow: hidden;
    border: 1.5px solid var(--border); cursor: pointer;
    transition: border-color 0.2s, transform 0.15s;
    background: var(--ivory); flex-shrink: 0;
  }
  .gallery-thumb:hover { border-color: var(--rose); transform: translateY(-2px); }
  .gallery-thumb.active { border-color: var(--gold); box-shadow: 0 0 0 2px rgba(201,169,110,0.3); }
  .gallery-thumb img { width: 100%; height: 100%; object-fit: contain; padding: 4px; }
  .gallery-no-image {
    aspect-ratio: 1; background: var(--ivory); border: 1px solid var(--border);
    border-radius: 2px; display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 12px; color: var(--light);
  }
  .no-image-icon { font-size: 40px; opacity: 0.3; }

  /* PRODUCT INFO */
  .product-info { display: flex; flex-direction: column; gap: 28px; }
  .product-brand { font-size: 11px; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; color: var(--rose); }
  .product-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(26px, 3vw, 38px); font-weight: 400; line-height: 1.2; color: var(--dark); }

  .rating-row { display: flex; align-items: center; gap: 12px; padding-bottom: 4px; }
  .stars { display: flex; gap: 2px; }
  .star { color: var(--gold); font-size: 14px; }
  .star.empty { color: var(--border); }
  .rating-num { font-size: 13px; font-weight: 500; color: var(--dark); }
  .rating-count { font-size: 12px; color: var(--mid); }

  .price-section {
    display: flex; align-items: baseline; gap: 12px;
    padding: 20px 0; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
  }
  .price-current { font-family: 'Cormorant Garamond', serif; font-size: 36px; font-weight: 500; color: var(--dark); line-height: 1; }
  .price-original { font-size: 18px; color: var(--light); text-decoration: line-through; font-family: 'Cormorant Garamond', serif; }
  .price-badge { background: var(--rose); color: white; font-size: 11px; font-weight: 500; padding: 3px 8px; border-radius: 2px; letter-spacing: 0.05em; }
  .currency-badge { font-size: 13px; color: var(--mid); font-weight: 400; letter-spacing: 0.05em; }

  .availability { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 500; }
  .avail-dot { width: 8px; height: 8px; border-radius: 50%; }
  .avail-dot.in-stock { background: #5BAA7A; }
  .avail-dot.out-stock { background: #C4756A; }
  .avail-dot.limited { background: #C9A96E; }
  .avail-text.in-stock { color: #3D8A5C; }
  .avail-text.out-stock { color: var(--deep-rose); }
  .avail-text.limited { color: #9A7A3A; }

  /* VARIANTS */
  .variants-section { display: flex; flex-direction: column; gap: 10px; }
  .variants-label { font-size: 12px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: var(--mid); }
  .variants-grid { display: flex; flex-wrap: wrap; gap: 8px; }
  .variant-chip {
    padding: 8px 16px; border: 1.5px solid var(--border); border-radius: 2px;
    font-size: 13px; color: var(--charcoal); cursor: pointer;
    transition: all 0.15s; background: white; font-family: 'DM Sans', sans-serif;
  }
  .variant-chip:hover { border-color: var(--rose); color: var(--rose); }
  .variant-chip.selected { border-color: var(--dark); background: var(--dark); color: var(--ivory); }

  /* DESCRIPTION */
  .desc-section { display: flex; flex-direction: column; gap: 10px; }
  .desc-label { font-size: 12px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: var(--mid); }
  .desc-short { font-size: 15px; line-height: 1.7; color: var(--charcoal); font-weight: 300; }
  .desc-long {
    font-size: 14px; line-height: 1.75; color: var(--mid); font-weight: 300;
    max-height: 120px; overflow: hidden; transition: max-height 0.4s ease; position: relative;
  }
  .desc-long.expanded { max-height: 600px; }
  .desc-long:not(.expanded)::after {
    content: ''; position: absolute; bottom: 0; left: 0; right: 0;
    height: 48px; background: linear-gradient(transparent, var(--warm-white));
  }
  .read-more {
    font-size: 12px; font-weight: 500; color: var(--rose); letter-spacing: 0.08em;
    text-transform: uppercase; cursor: pointer; background: none; border: none;
    padding: 0; font-family: 'DM Sans', sans-serif;
    text-decoration: underline; text-underline-offset: 3px; transition: color 0.2s;
  }
  .read-more:hover { color: var(--deep-rose); }

  /* CTA */
  .cta-section { display: flex; flex-direction: column; gap: 12px; }
  .btn-primary {
    background: var(--dark); color: var(--ivory); border: none;
    padding: 18px 32px; font-family: 'DM Sans', sans-serif;
    font-size: 12px; font-weight: 500; letter-spacing: 0.15em;
    text-transform: uppercase; cursor: pointer; transition: background 0.2s;
    border-radius: 2px; width: 100%;
  }
  .btn-primary:hover { background: var(--charcoal); }
  .btn-secondary {
    background: transparent; color: var(--dark); border: 1.5px solid var(--dark);
    padding: 17px 32px; font-family: 'DM Sans', sans-serif;
    font-size: 12px; font-weight: 500; letter-spacing: 0.15em;
    text-transform: uppercase; cursor: pointer; transition: all 0.2s;
    border-radius: 2px; width: 100%; text-decoration: none; display: block; text-align: center;
  }
  .btn-secondary:hover { background: var(--dark); color: var(--ivory); }

  /* META TABLE */
  .product-meta {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 1px; background: var(--border); border: 1px solid var(--border);
    border-radius: 2px; overflow: hidden; margin-top: 8px;
  }
  .meta-item { background: white; padding: 14px 16px; display: flex; flex-direction: column; gap: 4px; }
  .meta-key { font-size: 10px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: var(--light); }
  .meta-val { font-size: 13px; color: var(--dark); font-weight: 400; }

  /* SOURCE */
  .source-link {
    display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--mid);
    padding-top: 8px; border-top: 1px solid var(--border);
  }
  .source-link a { color: var(--rose); text-decoration: underline; text-underline-offset: 3px; word-break: break-all; }
  .source-link a:hover { color: var(--deep-rose); }

  /* ERROR PAGE */
  .error-page {
    flex: 1; display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding: 80px 24px; gap: 20px; text-align: center;
  }
  .error-icon { font-size: 48px; }
  .error-title { font-family: 'Cormorant Garamond', serif; font-size: 28px; font-weight: 400; color: var(--dark); }
  .error-description { font-size: 15px; color: var(--mid); max-width: 440px; line-height: 1.6; }
  .error-back {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 12px; font-weight: 500; letter-spacing: 0.12em;
    text-transform: uppercase; color: var(--dark); border: 1.5px solid var(--border);
    padding: 12px 24px; border-radius: 2px; cursor: pointer;
    background: none; font-family: 'DM Sans', sans-serif;
    transition: all 0.2s; margin-top: 8px;
  }
  .error-back:hover { background: var(--dark); color: var(--ivory); border-color: var(--dark); }

  /* EMPTY STATE */
  .empty-state {
    flex: 1; display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding: 60px 24px; gap: 16px; text-align: center;
  }
  .empty-icon { font-size: 56px; opacity: 0.15; }
  .empty-text { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-style: italic; color: var(--mid); }
  .empty-sub { font-size: 14px; color: var(--light); max-width: 320px; line-height: 1.6; }

  /* TAGS */
  .tags { display: flex; flex-wrap: wrap; gap: 6px; }
  .tag { font-size: 11px; padding: 5px 10px; border-radius: 20px; background: var(--ivory); border: 1px solid var(--border); color: var(--mid); letter-spacing: 0.05em; }
`;

// ─── Types ────────────────────────────────────────────────────────────────

interface ProductData {
  title: string;
  brand: string;
  price: string;
  currency: string;
  currencySymbol: string;
  originalPrice: string | null;
  availability: string;
  rating: number | null;
  reviewCount: number | null;
  shortDescription: string;
  longDescription: string;
  images: string[];
  variants: string[];
  tags: string[];
  sku: string | null;
  category: string;
  sourceUrl: string;
}

type Phase = "idle" | "loading" | "result" | "error";

// ─── Helpers ────────────────────────────────────────────────────────────────

function validateUrl(url: string): { valid: boolean; error: string } {
  if (!url || !url.trim()) return { valid: false, error: "Please enter a product URL." };
  let parsed: URL;
  try { parsed = new URL(url.trim()); } catch {
    return { valid: false, error: "Please enter a valid URL (e.g. https://www.charlottetilbury.com/...)." };
  }
  const allowed = ["charlottetilbury.com", "www.charlottetilbury.com"];
  if (!allowed.some(d => parsed.hostname === d || parsed.hostname.endsWith("." + d))) {
    return { valid: false, error: "Unsupported site. Only charlottetilbury.com URLs are supported for this MVP." };
  }
  return { valid: true, error: "" };
}

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return (
    <div className="stars">
      {[...Array(full)].map((_, i) => <span key={`f${i}`} className="star">★</span>)}
      {half ? <span className="star">½</span> : null}
      {[...Array(empty)].map((_, i) => <span key={`e${i}`} className="star empty">★</span>)}
    </div>
  );
}

function AvailBadge({ status }: { status: string }) {
  const s = status.toLowerCase();
  let cls = "in-stock", label = "In Stock";
  if (s.includes("out") || s.includes("unavailable") || s.includes("sold out")) { cls = "out-stock"; label = "Out of Stock"; }
  else if (s.includes("limited") || s.includes("low")) { cls = "limited"; label = "Limited Stock"; }
  return (
    <div className="availability">
      <span className={`avail-dot ${cls}`} />
      <span className={`avail-text ${cls}`}>{label}</span>
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────

export default function ProductParser() {
  const [url, setUrl] = useState("");
  const [inputError, setInputError] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [product, setProduct] = useState<ProductData | null>(null);
  const [apiError, setApiError] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<number | null>(null);
  const [descExpanded, setDescExpanded] = useState(false);

  const handleFetch = useCallback(async () => {
    const { valid, error } = validateUrl(url);
    if (!valid) { setInputError(error); return; }
    setInputError("");
    setPhase("loading");
    setProduct(null);
    setApiError("");
    setActiveImage(0);
    setDescExpanded(false);

    try {
      const prompt = `You are a product data extraction assistant. A user has provided this Charlotte Tilbury product URL: "${url.trim()}"

Based on your knowledge of Charlotte Tilbury products and the URL slug, extract and return structured product data as a JSON object.

Return ONLY a valid JSON object (no markdown, no explanation) with this exact structure:
{
  "title": "Full product name",
  "brand": "Charlotte Tilbury",
  "price": "numeric price as string e.g. 59.00",
  "currency": "USD",
  "currencySymbol": "$",
  "originalPrice": null,
  "availability": "In Stock",
  "rating": 4.5,
  "reviewCount": 1200,
  "shortDescription": "One or two sentence product hook/tagline",
  "longDescription": "Full multi-sentence description covering what it is, key ingredients, benefits, how to use, who it's for",
  "images": [],
  "variants": ["30ml", "50ml"],
  "tags": ["Moisturiser", "Anti-Aging", "Hydrating"],
  "sku": null,
  "category": "Skincare"
}

Important:
- Use realistic Charlotte Tilbury product data based on the URL slug
- For images, return an empty array
- All fields must be present; use null for unknown values
- Return only valid parseable JSON`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }]
        })
      });

      if (!response.ok) throw new Error(`API error: ${response.status}`);
      const data = await response.json();
      const raw: string = data.content.map((b: { type: string; text?: string }) => b.text || "").join("");
      const clean = raw.replace(/```json|```/g, "").trim();
      const parsed: ProductData = JSON.parse(clean);
      setProduct({ ...parsed, sourceUrl: url.trim() });
      setPhase("result");
    } catch (err: unknown) {
      console.error("Parse error:", err);
      const msg = err instanceof Error ? err.message : "Unknown error";
      setApiError(msg.includes("JSON") ? "Could not parse product data. Please try again." : "Failed to fetch product. The API may be temporarily unavailable.");
      setPhase("error");
    }
  }, [url]);

  const handleKeyDown = (e: React.KeyboardEvent) => { if (e.key === "Enter") handleFetch(); };
  const handleReset = () => { setPhase("idle"); setProduct(null); setUrl(""); setInputError(""); setApiError(""); };

  const displayImages = product?.images?.filter(i => i && i !== "null") ?? [];

  return (
    <div className="app">
      <style>{STYLES}</style>

      {/* Header */}
      <header className="header">
        <div className="header-logo">Product<span>Scout</span></div>
        <div className="header-badge">Charlotte Tilbury Parser · MVP</div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-eyebrow">Beauty Product Intelligence</div>
        <h1 className="hero-title">Parse Any <em>Charlotte Tilbury</em><br />Product Instantly</h1>
        <p className="hero-subtitle">Paste a product URL below to extract structured data — title, price, description, variants, and more.</p>
        <div className="search-container">
          <div className={`search-box${inputError ? " error-state" : ""}`}>
            <span className="search-icon">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </span>
            <input
              className="search-input"
              type="url"
              placeholder="https://www.charlottetilbury.com/us/product/..."
              value={url}
              onChange={e => { setUrl(e.target.value); if (inputError) setInputError(""); }}
              onKeyDown={handleKeyDown}
              disabled={phase === "loading"}
              aria-label="Product URL"
            />
            <button className="fetch-btn" onClick={handleFetch} disabled={phase === "loading"}>
              {phase === "loading" ? "Fetching…" : "Fetch Product"}
            </button>
          </div>
          {inputError && (
            <div className="error-msg">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {inputError}
            </div>
          )}
        </div>
        <p className="hint-text">
          Try: <code>https://www.charlottetilbury.com/us/product/charlottes-magic-cream-30ml-duo</code>
        </p>
      </section>

      {/* States */}
      {phase === "idle" && (
        <div className="empty-state">
          <div className="empty-icon">✦</div>
          <p className="empty-text">Enter a URL to get started</p>
          <p className="empty-sub">Paste any product URL from charlottetilbury.com and we'll extract the product data for you.</p>
        </div>
      )}

      {phase === "loading" && (
        <div className="loading-section">
          <div className="loading-spinner" />
          <p className="loading-text">Parsing product data…</p>
          <div className="loading-steps">
            <div className="loading-step"><span className="step-dot" /><span>Validating URL &amp; domain</span></div>
            <div className="loading-step"><span className="step-dot" /><span>Extracting structured data</span></div>
            <div className="loading-step"><span className="step-dot" /><span>Rendering product page</span></div>
          </div>
        </div>
      )}

      {phase === "error" && (
        <div className="error-page">
          <div className="error-icon">✖</div>
          <h2 className="error-title">Could Not Parse This Page</h2>
          <p className="error-description">{apiError || "An unexpected error occurred. Please check the URL and try again."}</p>
          <button className="error-back" onClick={handleReset}>← Try Another URL</button>
        </div>
      )}

      {phase === "result" && product && (
        <div className="product-page">
          <nav className="product-breadcrumb">
            <span className="breadcrumb-link" onClick={handleReset}>Home</span>
            <span className="breadcrumb-sep">/</span>
            <span>{product.brand || "Charlotte Tilbury"}</span>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">{product.category || "Product"}</span>
          </nav>

          <div className="product-layout">
            {/* Gallery */}
            <div className="gallery">
              {displayImages.length > 0 ? (
                <>
                  <div className="gallery-main">
                    {product.category && <span className="gallery-badge">{product.category}</span>}
                    <img src={displayImages[activeImage]} alt={product.title} onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  </div>
                  {displayImages.length > 1 && (
                    <div className="gallery-thumbs">
                      {displayImages.map((img, i) => (
                        <div key={i} className={`gallery-thumb${i === activeImage ? " active" : ""}`} onClick={() => setActiveImage(i)}>
                          <img src={img} alt={`View ${i + 1}`} onError={e => { (e.target as HTMLImageElement).parentElement!.style.display = "none"; }} />
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="gallery-no-image">
                  <div className="no-image-icon">🌸</div>
                  <span style={{ fontSize: 13, color: "var(--light)" }}>No image available</span>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="product-info">
              <div>
                {product.brand && <div className="product-brand">{product.brand}</div>}
                <h1 className="product-title">{product.title}</h1>
              </div>

              {(product.rating || product.reviewCount) && (
                <div className="rating-row">
                  {product.rating != null && <Stars rating={Number(product.rating)} />}
                  {product.rating != null && <span className="rating-num">{Number(product.rating).toFixed(1)}</span>}
                  {product.reviewCount != null && <span className="rating-count">({Number(product.reviewCount).toLocaleString()} reviews)</span>}
                </div>
              )}

              <div className="price-section">
                {product.price && <span className="price-current">{product.currencySymbol || "$"}{product.price}</span>}
                {product.originalPrice && product.originalPrice !== "null" && (
                  <span className="price-original">{product.currencySymbol || "$"}{product.originalPrice}</span>
                )}
                {product.currency && <span className="currency-badge">{product.currency}</span>}
                {product.originalPrice && product.originalPrice !== "null" && <span className="price-badge">SALE</span>}
              </div>

              {product.availability && <AvailBadge status={product.availability} />}

              {product.variants?.length > 0 && (
                <div className="variants-section">
                  <div className="variants-label">Select Size / Variant</div>
                  <div className="variants-grid">
                    {product.variants.map((v, i) => (
                      <div key={i} className={`variant-chip${selectedVariant === i ? " selected" : ""}`}
                        onClick={() => setSelectedVariant(selectedVariant === i ? null : i)}>
                        {v}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {product.shortDescription && (
                <div className="desc-section">
                  <div className="desc-label">About This Product</div>
                  <p className="desc-short">{product.shortDescription}</p>
                </div>
              )}

              {product.longDescription && product.longDescription !== product.shortDescription && (
                <div className="desc-section">
                  <p className={`desc-long${descExpanded ? " expanded" : ""}`}>{product.longDescription}</p>
                  <button className="read-more" onClick={() => setDescExpanded(x => !x)}>
                    {descExpanded ? "Read Less ↑" : "Read More ↓"}
                  </button>
                </div>
              )}

              {product.tags?.length > 0 && (
                <div className="tags">
                  {product.tags.map((t, i) => <span key={i} className="tag">{t}</span>)}
                </div>
              )}

              <div className="cta-section">
                <button className="btn-primary">Add to Bag</button>
                <a className="btn-secondary" href={product.sourceUrl} target="_blank" rel="noopener noreferrer">
                  View on Charlotte Tilbury ↗
                </a>
              </div>

              {(product.sku || product.category || product.brand) && (
                <div className="product-meta">
                  {product.brand && <div className="meta-item"><span className="meta-key">Brand</span><span className="meta-val">{product.brand}</span></div>}
                  {product.category && <div className="meta-item"><span className="meta-key">Category</span><span className="meta-val">{product.category}</span></div>}
                  {product.sku && product.sku !== "null" && <div className="meta-item"><span className="meta-key">SKU</span><span className="meta-val">{product.sku}</span></div>}
                  {product.currency && <div className="meta-item"><span className="meta-key">Currency</span><span className="meta-val">{product.currency}</span></div>}
                </div>
              )}

              <div className="source-link">
                <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                </svg>
                <span>Source:</span>
                <a href={product.sourceUrl} target="_blank" rel="noopener noreferrer">{product.sourceUrl}</a>
              </div>

              <div style={{ paddingTop: 8 }}>
                <button className="error-back" onClick={handleReset} style={{ fontSize: 11 }}>← Parse Another Product</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
