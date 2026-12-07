import { useEffect, useState } from "react";
import type { Product } from "../types/product";
import { useCart } from "../context/CartContext";
import { useLang } from "../context/LangContext";
import { getDescription, getSpecLabel, getSpecValue } from "../utils/product";
import "./ProductModal.css";

interface Props {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: Props) {
  const [imageIdx, setImageIdx] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const { lang, t } = useLang();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const handleAdd = () => {
    if (!size) return;
    add(product, size, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal__box" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal__close"
          onClick={onClose}
          aria-label={t("modal.close")}
        >
          ×
        </button>

        <div className="modal__gallery">
          <div className="modal__image">
            <img src={product.images[imageIdx]} alt={product.name} />
          </div>

          {product.images.length > 1 && (
            <div className="modal__thumbs">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={
                    "modal__thumb" + (i === imageIdx ? " active" : "")
                  }
                  onClick={() => setImageIdx(i)}
                >
                  <img src={img} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="modal__info">
          <h2 className="modal__name">{product.name}</h2>
          <p className="modal__price">
            {product.price.toLocaleString("ru-RU")} ₽
          </p>

          <div className="modal__row">
            <span className="modal__label">{t("modal.color")}</span>
            <span className="modal__value">{product.color}</span>
          </div>

          <div className="modal__row">
            <span className="modal__label">
              {t("modal.size")}
              <button className="modal__sizechart">
                {t("modal.size_chart")}
              </button>
            </span>
            <div className="modal__sizes">
              {product.sizes.map((s) => (
                <button
                  key={s.label}
                  className={
                    "modal__size" +
                    (size === s.label ? " active" : "") +
                    (!s.available ? " disabled" : "")
                  }
                  onClick={() => s.available && setSize(s.label)}
                  disabled={!s.available}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="modal__row">
            <span className="modal__label">{t("modal.quantity")}</span>
            <div className="modal__qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
          </div>

          <button
            className={"modal__add" + (added ? " added" : "")}
            onClick={handleAdd}
            disabled={!size}
          >
            {added
              ? t("modal.added")
              : size
              ? t("modal.add_to_cart")
              : t("modal.choose_size")}
          </button>

          <div className="modal__accordion">
            <details>
              <summary>{t("modal.description")}</summary>
              <div className="modal__accordion-body">
                
              </div><p>{getDescription(product, lang)}</p>
            </details>

            <details>
              <summary>{t("modal.specs")}</summary>
              <div className="modal__accordion-body">
                <dl className="modal__specs">
                  {product.specs.map((sp, i) => (
                    <div key={i} className="modal__spec">
                      <dt>{getSpecLabel(sp, lang)}</dt>
                      <dd>{getSpecValue(sp, lang)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </details>

            <details>
              <summary>{t("modal.delivery_return")}</summary>
              <div className="modal__accordion-body">
                <p>{t("modal.delivery_text")}</p>
                <p>{t("modal.return_text")}</p>
              </div>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}