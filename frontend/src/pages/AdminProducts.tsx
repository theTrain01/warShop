import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminApi, type ProductInput } from "../api/admin";
import type { Product } from "../types/product";
import { useLang } from "../context/LangContext";
import { productsApi } from "../api/products";
import ProductFormModal from "../components/ProductFormModal";
import "./AdminProducts.css";

export default function AdminProducts() {
  const { t } = useLang();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    productsApi
      .list()
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (p: Product) => {
    setError(null);
    try {
      await adminApi.deleteProduct(p.id);
      setProducts((prev) => prev.filter((x) => x.id !== p.id));
      setConfirmDelete(null);
    } catch {
      setError(t("admin.product_in_use"));
      setConfirmDelete(null);
    }
  };

  return (
    <div className="admin-products">
      <header className="admin-products__head">
        <div>
          <Link to="/admin" className="admin-products__back">
            ← {t("admin.title")}
          </Link>
          <h1 className="admin-products__title">{t("admin.card_products")}</h1>
        </div>

        <button
          className="admin-products__add"
          onClick={() => setCreating(true)}
        >
          + {t("admin.add_product")}
        </button>
      </header>

      {error && <div className="admin-products__error">{error}</div>}

      {loading ? (
        <div className="admin-products__loading">...</div>
      ) : products.length === 0 ? (
        <div className="admin-products__empty">{t("admin.products_empty")}</div>
      ) : (
        <div className="admin-products__list">
          <div className="product-row product-row--head">
            <span>{t("admin.p_image")}</span>
            <span>{t("admin.p_name")}</span>
            <span>{t("admin.p_category")}</span>
            <span>{t("admin.p_price")}</span>
            <span>{t("admin.p_sizes")}</span>
            <span></span>
          </div>

          {products.map((p) => (
            <div key={p.id} className="product-row">
              <div className="product-row__image">
                <img src={p.images[0]} alt={p.name} />
              </div>

              <span className="product-row__name">{p.name}</span>

              <span className="product-row__category">
                {t(p.category === "clothing" ? "shop.clothing" : "shop.shoes")}
              </span>

              <span className="product-row__price">
                {p.price.toLocaleString("ru-RU")} ₽
              </span>

              <span className="product-row__sizes">
                {p.sizes.map((s) => (
                  <span
                    key={s.label}
                    className={
                      "size-chip" +
                      (s.available ? "" : " size-chip--off")
                    }
                  >
                    {s.label}
                  </span>
                ))}
              </span>

              <div className="product-row__actions">
                <button
                  className="product-row__btn"
                  onClick={() => setEditing(p)}
                >
                  {t("admin.edit")}
                </button>
                <button
                  className="product-row__btn product-row__btn--danger"
                  onClick={() => setConfirmDelete(p)}
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {(creating || editing) && (
        <ProductFormModal
          product={editing}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
          onSaved={() => {
            setCreating(false);
            setEditing(null);
            load();
          }}
        />
      )}

      {confirmDelete && (
        <div className="admin-confirm" onClick={() => setConfirmDelete(null)}>
          <div
            className="admin-confirm__box"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="admin-confirm__title">{t("admin.confirm_delete")}</h2>
            <p className="admin-confirm__text">{confirmDelete.name}</p>
            <div className="admin-confirm__actions">
              <button
                className="admin-confirm__cancel"
                onClick={() => setConfirmDelete(null)}
              >
                {t("admin.cancel")}
              </button>
              <button
                className="admin-confirm__ok"
                onClick={() => handleDelete(confirmDelete)}
              >
                {t("admin.delete")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}