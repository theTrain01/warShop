export type Lang = "ru" | "en";

export interface LocalizedString {
  ru: string;
  en: string;
}

export const translations = {
  ru: {
    // --- AUTH ---
    "auth.register_title": "СОЗДАТЬ АККАУНТ",
    "auth.login_title": "ВОЙТИ",
    "auth.email": "Email",
    "auth.password": "Пароль",
    "auth.confirm_password": "Повторите пароль",
    "auth.create": "СОЗДАТЬ АККАУНТ",
    "auth.sign_in": "ВОЙТИ",
    "auth.sign_out": "ВЫЙТИ",
    "auth.already_member": "УЖЕ ЕСТЬ АККАУНТ? ВОЙТИ",
    "auth.no_account": "НЕТ АККАУНТА? СОЗДАТЬ",
    "auth.back_to_shop": "← Вернуться в магазин",
    "auth.show_password": "Показать",
    "auth.hide_password": "Скрыть",
  
     // --- PROFILE ---
     "profile.title": "ЛИЧНЫЙ КАБИНЕТ",
     "profile.tab_orders": "Мои заказы",
     "profile.tab_settings": "Настройки",
     "profile.email": "Email",
     "profile.username": "Логин",
     "profile.no_orders": "У вас пока нет заказов.",
     "profile.need_login": "Войдите, чтобы открыть личный кабинет",
     "profile.change_password": "Смена пароля",
     "profile.old_password": "Текущий пароль",
     "profile.new_password": "Новый пароль",
     "profile.save_password": "СОХРАНИТЬ ПАРОЛЬ",
     "profile.saved": "Пароль изменён",
     "profile.err.old_required": "Введите текущий пароль",
     "profile.err.new_required": "Введите новый пароль",
     "profile.err.new_short": "Минимум 8 символов",
     "profile.err.mismatch": "Пароли не совпадают",
     "profile.err.wrong_old": "Неверный текущий пароль",
     "profile.err.same": "Новый пароль совпадает с текущим",
     "profile.err.unknown": "Не удалось сохранить. Попробуйте позже",

    "admin.notif_ask":
    "Включите уведомления, чтобы не пропустить новые заказы.",
  "admin.notif_denied":
    "Уведомления заблокированы в браузере. Разрешите их в настройках сайта.",
  "admin.notif_enable": "Включить",

    "auth.err.email_required": "Введите email",
    "auth.err.email_invalid": "Некорректный email",
    "auth.err.password_required": "Введите пароль",
    "auth.err.password_short": "Минимум 8 символов",
    "auth.err.password_mismatch": "Пароли не совпадают",
    "auth.err.email_exists": "Этот email уже зарегистрирован",
    "auth.err.invalid_credentials": "Неверный email или пароль",
    "auth.err.network": "Ошибка сети. Попробуйте позже",
    "auth.err.unknown": "Что-то пошло не так",

    "auth.username": "Логин",
    "auth.err.username_required": "Введите логин",
    "auth.err.username_short": "Минимум 3 символа",
    "auth.err.username_long": "Максимум 30 символов",
    "auth.err.username_invalid": "Только буквы, цифры, _ и -",
    "auth.err.username_exists": "Этот логин занят",
    "auth.email_or_username": "Email или логин",
    "auth.err.login_required": "Введите email или логин",


    // --- ORDER ---
    "order.thanks": "СПАСИБО ЗА ЗАКАЗ",
    "order.confirmed": "Мы получили ваш заказ и свяжемся с вами в ближайшее время.",
    "order.number": "Номер заказа",
    "order.date": "Дата",
    "order.email": "Email",
    "order.items": "Товары",
    "order.shipping_address": "Адрес доставки",
    "order.not_found": "ЗАКАЗ НЕ НАЙДЕН",
    "checkout.err_unknown": "Не удалось оформить заказ. Попробуйте ещё раз.",
    "checkout.err_product_gone": "Один из товаров больше недоступен.",
    "checkout.err_empty": "Корзина пуста.",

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
    "admin.orders_empty": "Заказов пока нет",
    "admin.status.all": "Все",
    "admin.status.new": "Новые",
    "admin.status.paid": "Оплачены",
    "admin.status.shipped": "Отправлены",
    "admin.status.done": "Завершены",
    "admin.status.cancelled": "Отменены",
      // --- ADMIN ---
      "admin.title": "АДМИН-ПАНЕЛЬ",
      "admin.welcome": "Вы вошли как",
      "admin.forbidden": "Доступ запрещён",
      "admin.card_orders": "ЗАКАЗЫ",
      "admin.card_products": "ТОВАРЫ",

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

    "admin.add_product": "Добавить товар",
    "admin.edit_product": "Редактировать товар",
    "admin.products_empty": "Товаров пока нет",
    "admin.p_image": "Фото",
    "admin.p_name": "Название",
    "admin.p_category": "Категория",
    "admin.p_price": "Цена",
    "admin.p_color": "Цвет",
    "admin.p_sizes": "Размеры",
    "admin.edit": "Изменить",
    "admin.delete": "Удалить",
    "admin.cancel": "Отмена",
    "admin.save": "Сохранить",
    "admin.available": "В наличии",
    "admin.add_image": "добавить фото",
    "admin.add_size": "добавить размер",
    "admin.add_spec": "добавить характеристику",
    "admin.section_main": "Основное",
    "admin.section_images": "Фотографии",
    "admin.section_sizes": "Размеры",
    "admin.section_description": "Описание",
    "admin.section_specs": "Характеристики",
    "admin.confirm_delete": "Удалить товар?",
    "admin.product_in_use": "Этот товар есть в заказах, удалить нельзя",
    "admin.err.name": "Введите название",
    "admin.err.price": "Цена должна быть больше 0",
    "admin.err.images": "Добавьте хотя бы одно фото",
    "admin.err.sizes": "Добавьте хотя бы один размер",
    "admin.err.save": "Не удалось сохранить. Попробуйте позже",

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

     // --- AUTH ---
     "auth.register_title": "CREATE ACCOUNT",
     "auth.login_title": "SIGN IN",
     "auth.email": "Email",
     "auth.password": "Password",
     "auth.confirm_password": "Confirm password",
     "auth.create": "CREATE ACCOUNT",
     "auth.sign_in": "SIGN IN",
     "auth.sign_out": "SIGN OUT",
     "auth.already_member": "ALREADY A MEMBER? SIGN IN",
     "auth.no_account": "NO ACCOUNT? CREATE ONE",
     "auth.back_to_shop": "← Return to shop",
     "auth.show_password": "Show",
     "auth.hide_password": "Hide",
     "auth.username": "Username",
     "auth.err.username_required": "Enter your username",
     "auth.err.username_short": "Minimum 3 characters",
     "auth.err.username_long": "Maximum 30 characters",
     "auth.err.username_invalid": "Only letters, numbers, _ and -",
     "auth.err.username_exists": "This username is taken",
     "auth.email_or_username": "Email or username",
    "auth.err.login_required": "Enter your email or username",
    "admin.orders_empty": "No orders yet",
    "admin.status.all": "All",
    "admin.status.new": "New",
    "admin.status.paid": "Paid",
    "admin.status.shipped": "Shipped",
    "admin.status.done": "Done",
    "admin.status.cancelled": "Cancelled",
     // Auth validation
     "auth.err.email_required": "Enter your email",
     "auth.err.email_invalid": "Invalid email",
     "auth.err.password_required": "Enter your password",
     "auth.err.password_short": "Minimum 8 characters",
     "auth.err.password_mismatch": "Passwords do not match",
     "auth.err.email_exists": "This email is already registered",
     "auth.err.invalid_credentials": "Wrong email or password",
     "auth.err.network": "Network error. Please try again",
     "auth.err.unknown": "Something went wrong",
    // --- NAV ---
    "nav.home": "HOME",
    "nav.shop": "SHOP",
    "nav.info": "INFO",
    "nav.cart": "CART",

     // --- PROFILE ---
     "profile.title": "MY ACCOUNT",
     "profile.tab_orders": "My orders",
     "profile.tab_settings": "Settings",
     "profile.email": "Email",
     "profile.username": "Username",
     "profile.no_orders": "You have no orders yet.",
     "profile.need_login": "Sign in to open your account",
     "profile.change_password": "Change password",
     "profile.old_password": "Current password",
     "profile.new_password": "New password",
     "profile.save_password": "SAVE PASSWORD",
     "profile.saved": "Password changed",
     "profile.err.old_required": "Enter your current password",
     "profile.err.new_required": "Enter a new password",
     "profile.err.new_short": "Minimum 8 characters",
     "profile.err.mismatch": "Passwords do not match",
     "profile.err.wrong_old": "Wrong current password",
     "profile.err.same": "New password is the same as current",
     "profile.err.unknown": "Could not save. Try again later",

    "admin.notif_ask":
    "Enable notifications so you don't miss new orders.",
  "admin.notif_denied":
    "Notifications are blocked. Allow them in your browser settings.",
  "admin.notif_enable": "Enable",

        // --- ADMIN ---
        "admin.title": "ADMIN PANEL",
        "admin.welcome": "Signed in as",
        "admin.forbidden": "Access denied",
        "admin.card_orders": "ORDERS",
        "admin.card_products": "PRODUCTS",

    // --- ORDER ---
    "order.thanks": "THANK YOU FOR YOUR ORDER",
    "order.confirmed": "We received your order and will contact you shortly.",
    "order.number": "Order number",
    "order.date": "Date",
    "order.email": "Email",
    "order.items": "Items",
    "order.shipping_address": "Shipping address",
    "order.not_found": "ORDER NOT FOUND",
    "checkout.err_unknown": "Could not place order. Please try again.",
    "checkout.err_product_gone": "One of the items is no longer available.",
    "checkout.err_empty": "Your cart is empty.",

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


      "admin.add_product": "Add product",
      "admin.edit_product": "Edit product",
      "admin.products_empty": "No products yet",
      "admin.p_image": "Image",
      "admin.p_name": "Name",
      "admin.p_category": "Category",
      "admin.p_price": "Price",
      "admin.p_color": "Color",
      "admin.p_sizes": "Sizes",
      "admin.edit": "Edit",
      "admin.delete": "Delete",
      "admin.cancel": "Cancel",
      "admin.save": "Save",
      "admin.available": "Available",
      "admin.add_image": "add image",
      "admin.add_size": "add size",
      "admin.add_spec": "add spec",
      "admin.section_main": "Main",
      "admin.section_images": "Images",
      "admin.section_sizes": "Sizes",
      "admin.section_description": "Description",
      "admin.section_specs": "Specifications",
      "admin.confirm_delete": "Delete product?",
      "admin.product_in_use": "This product is used in orders, cannot delete",
      "admin.err.name": "Enter a name",
      "admin.err.price": "Price must be greater than 0",
      "admin.err.images": "Add at least one image",
      "admin.err.sizes": "Add at least one size",
      "admin.err.save": "Could not save. Try again later",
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