export type Lang = "ru" | "en";

export interface LocalizedString {
  ru: string;
  en: string;
}

export const translations = {
  ru: {
    // --- NAV ---
    "nav.home": "ГЛАВНАЯ",
    "nav.shop": "КАТАЛОГ",
    "nav.info": "ИНФО",
    "nav.cart": "КОРЗИНА",

    // --- FOOTER ---
    "footer.slogan": "САМОБЫТНОСТЬ ПРЕВЫШЕ ВСЕГО.",
    "footer.info": "ИНФО",
    "footer.delivery": "ДОСТАВКА И ОПЛАТА",
    "footer.return": "ВОЗВРАТ",
    "footer.contacts": "КОНТАКТЫ",
    "footer.rights": "© WARBORN EAST, 2026",

    // --- HOME ---
    "home.subtitle": "САМОБЫТНОСТЬ ПРЕВЫШЕ ВСЕГО.",
    "home.featured": "ИЗБРАННОЕ",
    "home.view_all": "СМОТРЕТЬ ВСЁ",
    "home.clothing": "ОДЕЖДА",
    "home.footwear": "ОБУВЬ",

    // --- SHOP ---
    "shop.title": "КАТАЛОГ",
    "shop.all": "ВСЕ",
    "shop.clothing": "ОДЕЖДА",
    "shop.shoes": "ОБУВЬ",

    // --- CART ---
    "cart.title": "КОРЗИНА",
    "cart.empty_title": "КОРЗИНА ПУСТА",
    "cart.empty_text": "В корзине пока ничего нет.",
    "cart.continue": "ПРОДОЛЖИТЬ ПОКУПКИ",
    "cart.size": "РАЗМЕР",
    "cart.per_item": "₽ / шт.",
    "cart.remove": "УДАЛИТЬ",
    "cart.summary": "ИТОГ ЗАКАЗА",
    "cart.items": "Товары",
    "cart.shipping": "Доставка",
    "cart.shipping_later": "рассчитывается при оформлении",
    "cart.total": "ИТОГО",
    "cart.checkout": "ОФОРМИТЬ ЗАКАЗ",

    // --- CHECKOUT ---
    "checkout.title": "ОФОРМЛЕНИЕ",
    "checkout.subtitle": "Завершите оформление заказа.",
    "checkout.contact": "Контактная информация",
    "checkout.email": "Email",
    "checkout.phone": "Номер телефона",
    "checkout.optional": "(необязательно)",
    "checkout.shipping_address": "Адрес доставки",
    "checkout.first_name": "Имя",
    "checkout.last_name": "Фамилия",
    "checkout.country": "Страна / Регион",
    "checkout.city": "Город",
    "checkout.street": "Улица, дом",
    "checkout.apartment": "Квартира, офис и т.д.",
    "checkout.postal_code": "Индекс",
    "checkout.delivery_method": "Способ доставки",
    "checkout.standard_delivery": "Стандартная доставка",
    "checkout.calculated_later": "Рассчитывается позже",
    "checkout.delivery_note": "Стоимость доставки рассчитывается после подтверждения заказа.",
    "checkout.payment": "Оплата",
    "checkout.payment_soon": "Способы оплаты появятся в ближайшее время.",
    "checkout.summary": "ИТОГ ЗАКАЗА",
    "checkout.subtotal": "Подытог",
    "checkout.shipping": "Доставка",
    "checkout.total": "Итого",
    "checkout.return": "← Вернуться в корзину",
    "checkout.place_order": "ОФОРМИТЬ ЗАКАЗ",
    "checkout.notice": "Оформление заказов временно недоступно. Заходите позже.",
    "checkout.empty_title": "КОРЗИНА ПУСТА",
    "checkout.empty_text": "Оформить заказ невозможно — в корзине нет товаров.",
    "checkout.size_short": "РАЗМЕР",

    // --- VALIDATION ---
    "valid.email_required": "Введите email",
    "valid.email_invalid": "Некорректный email",
    "valid.first_required": "Введите имя",
    "valid.last_required": "Введите фамилию",
    "valid.country_required": "Введите страну",
    "valid.city_required": "Введите город",
    "valid.street_required": "Введите адрес",
    "valid.postal_required": "Введите индекс",

    // --- MODAL ---
    "modal.close": "Закрыть",
    "modal.color": "Цвет",
    "modal.size": "Размер",
    "modal.size_chart": "Размерная сетка",
    "modal.quantity": "Количество",
    "modal.added": "ДОБАВЛЕНО ✓",
    "modal.add_to_cart": "ДОБАВИТЬ В КОРЗИНУ",
    "modal.choose_size": "ВЫБЕРИТЕ РАЗМЕР",
    "modal.description": "Описание товара",
    "modal.specs": "Характеристики",
    "modal.delivery_return": "Доставка и возврат",
    "modal.delivery_text":
      "Доставка по стране — 3–7 рабочих дней. Международная — 10–15 рабочих дней.",
    "modal.return_text":
      "Возврат возможен в течение 14 дней после получения заказа. Вещь не должна быть в употреблении, ярлыки сохранены.",

    // --- ABOUT ---
    "about.title": "ИНФО",
    "about.nav.about": "О НАС",
    "about.nav.delivery": "ДОСТАВКА",
    "about.nav.return": "ВОЗВРАТ",
    "about.nav.payment": "ОПЛАТА",
    "about.nav.contacts": "КОНТАКТЫ",

    "about.about.h2": "О нас",
    "about.about.p1": "WARBORN EAST — независимый бренд одежды.",
    "about.about.p2":
      "Мы выпускаем вещи небольшими коллекциями, уделяя внимание дизайну, принтам и деталям.",
    "about.about.p3": "Каждый дроп — отдельная часть бренда.",

    "about.delivery.h2": "Доставка",
    "about.delivery.h3_1": "По стране",
    "about.delivery.p1": "Срок доставки: 3–7 рабочих дней.",
    "about.delivery.h3_2": "Международная доставка",
    "about.delivery.p2": "Срок доставки: 10–15 рабочих дней.",
    "about.delivery.p3":
      "Сроки указаны ориентировочно и могут меняться в зависимости от региона и работы службы доставки.",
    "about.delivery.p4":
      "После отправки заказа покупатель получает трек-номер для отслеживания.",
    "about.delivery.p5": "Стоимость доставки рассчитывается при оформлении заказа.",

    "about.return.h2": "Возврат",
    "about.return.p1":
      "Вы можете запросить возврат товара в течение 14 дней после получения заказа.",
    "about.return.h3": "Условия возврата",
    "about.return.li1": "Вещь не была в употреблении.",
    "about.return.li2":
      "Сохранены первоначальный вид, комплектность и товарные ярлыки.",
    "about.return.li3":
      "Товар не имеет следов носки или повреждений, возникших после получения.",
    "about.return.p2":
      "Для оформления возврата свяжитесь с нами по электронной почте или через Telegram, указав номер заказа и причину возврата.",
    "about.return.p3":
      "Стоимость обратной доставки и порядок возмещения денежных средств согласовываются при оформлении возврата с учётом применимых правил защиты прав потребителей.",

    "about.payment.h2": "Оплата",
    "about.payment.p0": "Доступные способы оплаты:",
    "about.payment.h3_1": "Банковская карта",
    "about.payment.p1": "Оплата картой через доступный платёжный сервис.",
    "about.payment.h3_2": "Банковский перевод",
    "about.payment.p2":
      "Перевод по предоставленным реквизитам после подтверждения заказа.",
    "about.payment.h3_3": "Криптовалюта",
    "about.payment.p3":
      "Возможность оплаты в USDT уточняется перед оформлением заказа.",
    "about.payment.h3_4": "Оплата при получении",
    "about.payment.p4":
      "Доступность зависит от службы доставки и региона.",
    "about.payment.p5":
      "Перед оплатой покупатель видит итоговую стоимость заказа, включая стоимость доставки, если она предусмотрена.",

    "about.contacts.h2": "Контакты",
    "about.contacts.p1":
      "По вопросам заказов, размеров, доставки и сотрудничества:",
    "about.contacts.note":
      "По вопросам конкретного заказа указывайте его номер в сообщении.",
  },

  en: {
    // --- NAV ---
    "nav.home": "HOME",
    "nav.shop": "SHOP",
    "nav.info": "INFO",
    "nav.cart": "CART",

    // --- FOOTER ---
    "footer.slogan": "INDIVIDUALITY ABOVE ALL.",
    "footer.info": "INFO",
    "footer.delivery": "SHIPPING & PAYMENT",
    "footer.return": "RETURNS",
    "footer.contacts": "CONTACTS",
    "footer.rights": "© WARBORN EAST, 2026",

    // --- HOME ---
    "home.subtitle": "INDIVIDUALITY ABOVE ALL.",
    "home.featured": "FEATURED",
    "home.view_all": "VIEW ALL",
    "home.clothing": "CLOTHING",
    "home.footwear": "FOOTWEAR",

    // --- SHOP ---
    "shop.title": "CATALOG",
    "shop.all": "ALL",
    "shop.clothing": "CLOTHING",
    "shop.shoes": "FOOTWEAR",

    // --- CART ---
    "cart.title": "CART",
    "cart.empty_title": "YOUR CART IS EMPTY",
    "cart.empty_text": "Nothing here yet.",
    "cart.continue": "CONTINUE SHOPPING",
    "cart.size": "SIZE",
    "cart.per_item": "₽ / pc.",
    "cart.remove": "REMOVE",
    "cart.summary": "ORDER SUMMARY",
    "cart.items": "Items",
    "cart.shipping": "Shipping",
    "cart.shipping_later": "calculated at checkout",
    "cart.total": "TOTAL",
    "cart.checkout": "CHECKOUT",

    // --- CHECKOUT ---
    "checkout.title": "CHECKOUT",
    "checkout.subtitle": "Complete your order.",
    "checkout.contact": "Contact information",
    "checkout.email": "Email address",
    "checkout.phone": "Phone number",
    "checkout.optional": "(optional)",
    "checkout.shipping_address": "Shipping address",
    "checkout.first_name": "First name",
    "checkout.last_name": "Last name",
    "checkout.country": "Country / Region",
    "checkout.city": "City",
    "checkout.street": "Street address",
    "checkout.apartment": "Apartment, suite, etc.",
    "checkout.postal_code": "Postal code",
    "checkout.delivery_method": "Delivery method",
    "checkout.standard_delivery": "Standard delivery",
    "checkout.calculated_later": "Calculated later",
    "checkout.delivery_note":
      "Delivery cost will be calculated after the order is confirmed.",
    "checkout.payment": "Payment",
    "checkout.payment_soon": "Payment options will be available soon.",
    "checkout.summary": "ORDER SUMMARY",
    "checkout.subtotal": "Subtotal",
    "checkout.shipping": "Shipping",
    "checkout.total": "Total",
    "checkout.return": "← Return to cart",
    "checkout.place_order": "PLACE ORDER",
    "checkout.notice":
      "Order submission is currently unavailable. Please check back soon.",
    "checkout.empty_title": "YOUR CART IS EMPTY",
    "checkout.empty_text": "Cannot proceed — your cart has no items.",
    "checkout.size_short": "SIZE",

    // --- VALIDATION ---
    "valid.email_required": "Enter your email",
    "valid.email_invalid": "Invalid email",
    "valid.first_required": "Enter your first name",
    "valid.last_required": "Enter your last name",
    "valid.country_required": "Enter your country",
    "valid.city_required": "Enter your city",
    "valid.street_required": "Enter your address",
    "valid.postal_required": "Enter your postal code",

    // --- MODAL ---
    "modal.close": "Close",
    "modal.color": "Color",
    "modal.size": "Size",
    "modal.size_chart": "Size chart",
    "modal.quantity": "Quantity",
    "modal.added": "ADDED ✓",
    "modal.add_to_cart": "ADD TO CART",
    "modal.choose_size": "SELECT A SIZE",
    "modal.description": "Description",
    "modal.specs": "Specifications",
    "modal.delivery_return": "Shipping & returns",
    "modal.delivery_text":
      "Domestic shipping — 3–7 business days. International — 10–15 business days.",
    "modal.return_text":
      "Returns accepted within 14 days of delivery. Item must be unworn with tags attached.",

    // --- ABOUT ---
    "about.title": "INFO",
    "about.nav.about": "ABOUT",
    "about.nav.delivery": "SHIPPING",
    "about.nav.return": "RETURNS",
    "about.nav.payment": "PAYMENT",
    "about.nav.contacts": "CONTACTS",

    "about.about.h2": "About us",
    "about.about.p1": "WARBORN EAST is an independent clothing brand.",
    "about.about.p2":
      "We release garments in small collections, focusing on design, prints, and details.",
    "about.about.p3": "Each drop is a separate part of the brand.",

    "about.delivery.h2": "Shipping",
    "about.delivery.h3_1": "Domestic",
    "about.delivery.p1": "Delivery time: 3–7 business days.",
    "about.delivery.h3_2": "International",
    "about.delivery.p2": "Delivery time: 10–15 business days.",
    "about.delivery.p3":
      "Timeframes are approximate and may vary depending on region and courier service.",
    "about.delivery.p4":
      "After dispatch, the customer receives a tracking number.",
    "about.delivery.p5": "Shipping cost is calculated at checkout.",

    "about.return.h2": "Returns",
    "about.return.p1":
      "You can request a return within 14 days of receiving your order.",
    "about.return.h3": "Return conditions",
    "about.return.li1": "The item has not been worn.",
    "about.return.li2":
      "Original appearance, completeness and tags are preserved.",
    "about.return.li3":
      "The item shows no signs of wear or damage received after delivery.",
    "about.return.p2":
      "To request a return, contact us by email or via Telegram, specifying the order number and reason for return.",
    "about.return.p3":
      "Return shipping cost and refund procedure are agreed upon when processing the return, in accordance with applicable consumer protection rules.",

    "about.payment.h2": "Payment",
    "about.payment.p0": "Available payment methods:",
    "about.payment.h3_1": "Bank card",
    "about.payment.p1": "Card payment via an available payment service.",
    "about.payment.h3_2": "Bank transfer",
    "about.payment.p2":
      "Transfer to the provided details after order confirmation.",
    "about.payment.h3_3": "Cryptocurrency",
    "about.payment.p3":
      "USDT payment availability is confirmed before placing the order.",
    "about.payment.h3_4": "Cash on delivery",
    "about.payment.p4":
      "Availability depends on the courier service and region.",
    "about.payment.p5":
      "Before payment, the customer sees the final order total, including shipping costs where applicable.",

    "about.contacts.h2": "Contacts",
    "about.contacts.p1":
      "For questions about orders, sizing, shipping, and collaboration:",
    "about.contacts.note":
      "For questions about a specific order, please include its number in your message.",
  },
} as const;

export type TranslationKey = keyof typeof translations.ru;