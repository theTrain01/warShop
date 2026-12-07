import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { productsApi } from "../api/products";
import type { Product } from "../types/product";
import ProductModal from "../components/ProductModal";
import { useLang } from "../context/LangContext";
import "./Home.css";

export default function Home() {
  const [openProduct, setOpenProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLang();

  useEffect(() => {
    productsApi
      .list()
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const featured = products.slice(0, 4);
  const clothingImg = products.find((p) => p.category === "clothing")?.images[0];
  const shoesImg = products.find((p) => p.category === "shoes")?.images[0];

  return (
    <div className="home">
      <section className="home__hero">
        <h1 className="home__title">WARBORN EAST</h1>
        <p className="home__subtitle">{t("home.subtitle")}</p>
      </section>

      <section className="home__featured">
        <div className="home__section-head">
          <span className="home__section-label">{t("home.featured")}</span>
        </div>

        {loading ? (
          <div className="home__loading">...</div>
        ) : (
          <div className="home__grid">
            {featured.map((p) => (
              <button
                key={p.id}
                className="card"
                onClick={() => setOpenProduct(p)}
              >
                <div className="card__image">
                  <img src={p.images[0]} alt={p.name} loading="lazy" />
                </div>
                <div className="card__info">
                  <span className="card__name">{p.name}</span>
                  <span className="card__price">
                    {p.price.toLocaleString("ru-RU")} ₽
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        <Link to="/shop" className="home__view-all">
          {t("home.view_all")}
        </Link>
      </section>

      <section className="home__categories">
        <Link to="/shop?cat=clothing" className="home__cat">
          {clothingImg && (
            <img src={clothingImg} alt="" className="home__cat-img" />
          )}
          <div className="home__cat-overlay" />
          <span className="home__cat-label">{t("home.clothing")}</span>
        </Link>

        <Link to="/shop?cat=shoes" className="home__cat">
          {shoesImg && (
            <img src={shoesImg} alt="" className="home__cat-img" />
          )}
          <div className="home__cat-overlay" />
          <span className="home__cat-label">{t("home.footwear")}</span>
        </Link>
      </section>

      {openProduct && (
        <ProductModal
          product={openProduct}
          onClose={() => setOpenProduct(null)}
        />
      )}
    </div>
  );
}