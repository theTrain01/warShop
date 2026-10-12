import React, { useState } from "react";
import "./About.css";

type Section = "about" | "delivery" | "return" | "payment" | "contacts";

const sections: { id: Section; label: string }[] = [
  { id: "about", label: "О НАС" },
  { id: "delivery", label: "ДОСТАВКА" },
  { id: "return", label: "ВОЗВРАТ" },
  { id: "payment", label: "ОПЛАТА" },
  { id: "contacts", label: "КОНТАКТЫ" },
];

/* ---------- Stagger: вешает --i на каждого потомка ---------- */

function Stagger({ children }: { children: React.ReactNode }) {
  return (
    <section className="info__section">
      {React.Children.map(children, (child, i) => {
        if (!React.isValidElement(child)) return child;
        const el = child as React.ReactElement<{ style?: React.CSSProperties }>;
        return React.cloneElement(el, {
          style: {
            ...(el.props.style ?? {}),
            "--i": i,
          } as React.CSSProperties,
        });
      })}
    </section>
  );
}

/* ---------- Страница ---------- */

export default function About() {
  const [active, setActive] = useState<Section>("about");

  return (
    <div className="info">
      <aside className="info__nav">
        {sections.map((s) => (
          <button
            key={s.id}
            className={active === s.id ? "info__nav-item active" : "info__nav-item"}
            onClick={() => setActive(s.id)}
          >
            {s.label}
          </button>
        ))}
      </aside>

      <div className="info__content" key={active}>
        {active === "about" && <SectionAbout />}
        {active === "delivery" && <SectionDelivery />}
        {active === "return" && <SectionReturn />}
        {active === "payment" && <SectionPayment />}
        {active === "contacts" && <SectionContacts />}
      </div>
    </div>
  );
}

/* ---------- Секции ---------- */

function SectionAbout() {
  return (
    <Stagger>
      <h2>О нас</h2>
      <p>WARBORN EAST — независимый бренд одежды.</p>
      <p>
        Мы выпускаем вещи небольшими коллекциями, уделяя внимание дизайну,
        принтам и деталям.
      </p>
      <p>Каждый дроп — отдельная часть бренда.</p>
      <p className="info__sign">WARBORN EAST.</p>
    </Stagger>
  );
}

function SectionDelivery() {
  return (
    <Stagger>
      <h2>Доставка</h2>
      <h3>По стране</h3>
      <p>Срок доставки: 3–7 рабочих дней.</p>
      <h3>Международная доставка</h3>
      <p>Срок доставки: 10–15 рабочих дней.</p>
      <p>
        Сроки указаны ориентировочно и могут меняться в зависимости от региона
        и работы службы доставки.
      </p>
      <p>
        После отправки заказа покупатель получает трек-номер для отслеживания.
      </p>
      <p>Стоимость доставки рассчитывается при оформлении заказа.</p>
      <p className="info__sign">WARBORN EAST</p>
    </Stagger>
  );
}

function SectionReturn() {
  return (
    <Stagger>
      <h2>Возврат</h2>
      <p>
        Вы можете запросить возврат товара в течение 14 дней после получения
        заказа.
      </p>
      <h3>Условия возврата</h3>
      <ul>
        <li>Вещь не была в употреблении.</li>
        <li>
          Сохранены первоначальный вид, комплектность и товарные ярлыки.
        </li>
        <li>
          Товар не имеет следов носки или повреждений, возникших после
          получения.
        </li>
      </ul>
      <p>
        Для оформления возврата свяжитесь с нами по электронной почте или через
        Telegram, указав номер заказа и причину возврата.
      </p>
      <p>
        Стоимость обратной доставки и порядок возмещения денежных средств
        согласовываются при оформлении возврата с учётом применимых правил
        защиты прав потребителей.
      </p>
      <p className="info__sign">WARBORN EAST</p>
    </Stagger>
  );
}

function SectionPayment() {
  return (
    <Stagger>
      <h2>Оплата</h2>
      <p>Доступные способы оплаты:</p>
      <h3>Банковская карта</h3>
      <p>Оплата картой через доступный платёжный сервис.</p>
      <h3>Банковский перевод</h3>
      <p>Перевод по предоставленным реквизитам после подтверждения заказа.</p>
      <h3>Криптовалюта</h3>
      <p>Возможность оплаты в USDT уточняется перед оформлением заказа.</p>
      <h3>Оплата при получении</h3>
      <p>Доступность зависит от службы доставки и региона.</p>
      <p>
        Перед оплатой покупатель видит итоговую стоимость заказа, включая
        стоимость доставки, если она предусмотрена.
      </p>
      <p className="info__sign">WARBORN EAST</p>
    </Stagger>
  );
}

function SectionContacts() {
  return (
    <Stagger>
      <h2>Контакты</h2>
      <p>По вопросам заказов, размеров, доставки и сотрудничества:</p>

      <div className="info__contact">
        <span className="info__contact-label">EMAIL</span>
        <a href="mailto:hello@warborneast@mail.ru">warborneast@mail.ru</a>
      </div>

      <div className="info__contact">
        <span className="info__contact-label">INSTAGRAM</span>
        <a
          href="https://instagram.com/warborn_east"
          target="_blank"
          rel="noreferrer"
        >
          instagram.com/warborn_east
        </a>
      </div>

      <div className="info__contact">
        <span className="info__contact-label">TELEGRAM</span>
        <a href="https://t.me/warborn_east" target="_blank" rel="noreferrer">
          t.me/warborn_east
        </a>
      </div>

      <p className="info__note">
        По вопросам конкретного заказа указывайте его номер в сообщении.
      </p>

      <p className="info__sign">WARBORN EAST</p>
    </Stagger>
  );
}