import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { productsApi } from "../api/products";
import type { Category, Product } from "../types/product";
import ProductModal from "../components/ProductModal";
import { useLang } from "../context/LangContext";
import "./Shop.css";

type Filter = Category | "all";

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const catParam = params.get("cat") as Filter | null;
  const { t } = useLang();

  const [filter, setFilter] = useState<Filter>(
    catParam === "clothing" || catParam === "shoes" ? catParam : "all"
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [openProduct, setOpenProduct] = useState<Product | null>(null);

  useEffect(() => {
    productsApi
      .list()
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (catParam === "clothing" || catParam === "shoes") {
      setFilter(catParam);
    } else if (catParam === null) {
      setFilter("all");
    }
  }, [catParam]);

  const changeFilter = (next: Filter) => {
    setFilter(next);
    if (next === "all") {
      params.delete("cat");
      setParams(params, { replace: true });
    } else {
      setParams({ cat: next }, { replace: true });
    }
  };

  const filtered =
    filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <div className="shop">
      <h1 className="shop__title">{t("shop.title")}</h1>

      <div className="shop__tabs">
        <button
          className={filter === "all" ? "shop__tab active" : "shop__tab"}
          onClick={() => changeFilter("all")}
        >
          {t("shop.all")}
        </button>
        <button
          className={filter === "clothing" ? "shop__tab active" : "shop__tab"}
          onClick={() => changeFilter("clothing")}
        >
          {t("shop.clothing")}
        </button>
        <button
          className={filter === "shoes" ? "shop__tab active" : "shop__tab"}
          onClick={() => changeFilter("shoes")}
        >
          {t("shop.shoes")}
        </button>
      </div>

      {loading ? (
        <div className="home__loading">...</div>
      ) : (
        <div className="home__grid">
          {filtered.map((p) => (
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

      {openProduct && (
        <ProductModal
          product={openProduct}
          onClose={() => setOpenProduct(null)}
        />
      )}
    </div>
  );
}