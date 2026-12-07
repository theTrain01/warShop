import { useState, type FormEvent } from "react";
import { adminApi, type ProductInput } from "../api/admin";
import type { Product } from "../types/product";
import { useLang } from "../context/LangContext";
import type { TranslationKey } from "../i18n/translations";
import "./ProductFormModal.css";

interface Props {
  product: Product | null; // null = создание
  onClose: () => void;
  onSaved: () => void;
}

const emptyInput: ProductInput = {
  name: "",
  price: 0,
  category: "clothing",
  color: "",
  images: [""],
  sizes: [{ label: "", available: true }],
  descriptionRu: "",
  descriptionEn: "",
  specs: [],
};

export default function ProductFormModal({ product, onClose, onSaved }: Props) {
  const { t } = useLang();

  const [form, setForm] = useState<ProductInput>(() =>
    product
      ? {
          name: product.name,
          price: product.price,
          category: product.category,
          color: product.color,
          images: product.images.length > 0 ? product.images : [""],
          sizes:
            product.sizes.length > 0
              ? product.sizes
              : [{ label: "", available: true }],
          descriptionRu: product.descriptionRu,
          descriptionEn: product.descriptionEn,
          specs: product.specs,
        }
      : emptyInput
  );

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = <K extends keyof ProductInput>(
    key: K,
    value: ProductInput[K]
  ) => setForm((f) => ({ ...f, [key]: value }));

  /* --- images --- */
  const setImage = (i: number, v: string) => {
    const next = [...form.images];
    next[i] = v;
    update("images", next);
  };
  const addImage = () => update("images", [...form.images, ""]);
  const removeImage = (i: number) =>
    update("images", form.images.filter((_, x) => x !== i));

  /* --- sizes --- */
  const setSize = (i: number, patch: Partial<ProductInput["sizes"][number]>) => {
    const next = form.sizes.map((s, x) => (x === i ? { ...s, ...patch } : s));
    update("sizes", next);
  };
  const addSize = () =>
    update("sizes", [...form.sizes, { label: "", available: true }]);
  const removeSize = (i: number) =>
    update("sizes", form.sizes.filter((_, x) => x !== i));

  /* --- specs --- */
  const setSpec = (i: number, patch: Partial<ProductInput["specs"][number]>) => {
    const next = form.specs.map((s, x) => (x === i ? { ...s, ...patch } : s));
    update("specs", next);
  };
  const addSpec = () =>
    update("specs", [
      ...form.specs,
      { labelRu: "", labelEn: "", valueRu: "", valueEn: "" },
    ]);
  const removeSpec = (i: number) =>
    update("specs", form.specs.filter((_, x) => x !== i));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    // базовая чистка
    const cleaned: ProductInput = {
      ...form,
      name: form.name.trim(),
      color: form.color.trim(),
      images: form.images.map((s) => s.trim()).filter(Boolean),
      sizes: form.sizes.filter((s) => s.label.trim()),
      specs: form.specs.filter(
        (s) =>
          s.labelRu.trim() ||
          s.labelEn.trim() ||
          s.valueRu.trim() ||
          s.valueEn.trim()
      ),
    };

    if (!cleaned.name) {
      setError(t("admin.err.name"));
      return;
    }
    if (cleaned.price < 1) {
      setError(t("admin.err.price"));
      return;
    }
    if (cleaned.images.length === 0) {
      setError(t("admin.err.images"));
      return;
    }
    if (cleaned.sizes.length === 0) {
      setError(t("admin.err.sizes"));
      return;
    }

    setBusy(true);
    try {
      if (product) {
        await adminApi.updateProduct(product.id, cleaned);
      } else {
        await adminApi.createProduct(cleaned);
      }
      onSaved();
    } catch {
      setError(t("admin.err.save"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="pform" onClick={onClose}>
      <div className="pform__box" onClick={(e) => e.stopPropagation()}>
        <header className="pform__head">
          <h2 className="pform__title">
            {product ? t("admin.edit_product") : t("admin.add_product")}
          </h2>
          <button className="pform__close" onClick={onClose}>×</button>
        </header>

        <form className="pform__body" onSubmit={onSubmit} noValidate>
          {/* --- ОСНОВНОЕ --- */}
          <section className="pform__section">
            <h3 className="pform__section-title">{t("admin.section_main")}</h3>

            <div className="pfield">
              <label className="pfield__label">{t("admin.p_name")}</label>
              <input
                className="pfield__input"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                disabled={busy}
              />
            </div>

            <div className="pfield-row">
              <div className="pfield">
                <label className="pfield__label">{t("admin.p_price")}</label>
                <input
                  className="pfield__input"
                  type="number"
                  min="1"
                  value={form.price}
                  onChange={(e) => update("price", parseInt(e.target.value) || 0)}
                  disabled={busy}
                />
              </div>

              <div className="pfield">
                <label className="pfield__label">{t("admin.p_category")}</label>
                <select
                  className="pfield__input"
                  value={form.category}
                  onChange={(e) =>
                    update("category", e.target.value as "clothing" | "shoes")
                  }
                  disabled={busy}
                >
                  <option value="clothing">{t("shop.clothing")}</option>
                  <option value="shoes">{t("shop.shoes")}</option>
                </select>
              </div>

              <div className="pfield">
                <label className="pfield__label">{t("admin.p_color")}</label>
                <input
                  className="pfield__input"
                  value={form.color}
                  onChange={(e) => update("color", e.target.value)}
                  disabled={busy}
                />
              </div>
            </div>
          </section>

          {/* --- КАРТИНКИ --- */}
          <section className="pform__section">
            <h3 className="pform__section-title">{t("admin.section_images")}</h3>
            {form.images.map((img, i) => (
              <div key={i} className="pfield-row">
                <div className="pfield" style={{ flex: 1 }}>
                  <input
                    className="pfield__input"
                    placeholder="/images/tee-01.webp"
                    value={img}
                    onChange={(e) => setImage(i, e.target.value)}
                    disabled={busy}
                  />
                </div>
                <button
                  type="button"
                  className="pfield__remove"
                  onClick={() => removeImage(i)}
                  disabled={busy || form.images.length === 1}
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              className="pform__add-row"
              onClick={addImage}
              disabled={busy}
            >
              + {t("admin.add_image")}
            </button>
          </section>

          {/* --- РАЗМЕРЫ --- */}
          <section className="pform__section">
            <h3 className="pform__section-title">{t("admin.section_sizes")}</h3>
            {form.sizes.map((s, i) => (
              <div key={i} className="pfield-row">
                <div className="pfield" style={{ flex: 1 }}>
                  <input
                    className="pfield__input"
                    placeholder="S / 42"
                    value={s.label}
                    onChange={(e) => setSize(i, { label: e.target.value })}
                    disabled={busy}
                  />
                </div>
                <label className="pfield__check">
                  <input
                    type="checkbox"
                    checked={s.available}
                    onChange={(e) =>
                      setSize(i, { available: e.target.checked })
                    }
                    disabled={busy}
                  />
                  <span>{t("admin.available")}</span>
                </label>
                <button
                  type="button"
                  className="pfield__remove"
                  onClick={() => removeSize(i)}
                  disabled={busy || form.sizes.length === 1}
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              className="pform__add-row"
              onClick={addSize}
              disabled={busy}
            >
              + {t("admin.add_size")}
            </button>
          </section>

          {/* --- ОПИСАНИЯ --- */}
          <section className="pform__section">
            <h3 className="pform__section-title">{t("admin.section_description")}</h3>
            <div className="pfield">
              <label className="pfield__label">RU</label>
              <textarea
                className="pfield__input pfield__textarea"
                rows={3}
                value={form.descriptionRu}
                onChange={(e) => update("descriptionRu", e.target.value)}
                disabled={busy}
              />
            </div>
            <div className="pfield">
              <label className="pfield__label">EN</label>
              <textarea
                className="pfield__input pfield__textarea"
                rows={3}
                value={form.descriptionEn}
                onChange={(e) => update("descriptionEn", e.target.value)}
                disabled={busy}
              />
            </div>
          </section>

          {/* --- SPECS --- */}
          <section className="pform__section">
            <h3 className="pform__section-title">{t("admin.section_specs")}</h3>
            {form.specs.map((s, i) => (
              <div key={i} className="pspec-row">
                <input
                  className="pfield__input"
                  placeholder="Label RU"
                  value={s.labelRu}
                  onChange={(e) => setSpec(i, { labelRu: e.target.value })}
                  disabled={busy}
                />
                <input
                  className="pfield__input"
                  placeholder="Label EN"
                  value={s.labelEn}
                  onChange={(e) => setSpec(i, { labelEn: e.target.value })}
                  disabled={busy}
                />
                <input
                  className="pfield__input"
                  placeholder="Value RU"
                  value={s.valueRu}
                  onChange={(e) => setSpec(i, { valueRu: e.target.value })}
                  disabled={busy}
                />
                <input
                  className="pfield__input"
                  placeholder="Value EN"
                  value={s.valueEn}
                  onChange={(e) => setSpec(i, { valueEn: e.target.value })}
                  disabled={busy}
                />
                <button
                  type="button"
                  className="pfield__remove"
                  onClick={() => removeSpec(i)}
                  disabled={busy}
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              className="pform__add-row"
              onClick={addSpec}
              disabled={busy}
            >
              + {t("admin.add_spec")}
            </button>
          </section>

          {error && <div className="pform__error">{error}</div>}

          <footer className="pform__footer">
            <button
              type="button"
              className="pform__cancel"
              onClick={onClose}
              disabled={busy}
            >
              {t("admin.cancel")}
            </button>
            <button
              type="submit"
              className="pform__submit"
              disabled={busy}
            >
              {busy ? "..." : t("admin.save")}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}