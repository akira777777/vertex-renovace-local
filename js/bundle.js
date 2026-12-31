(function () {
"use strict";

// === js/i18n.js ===
const EXCHANGE_RATE_EUR = 25.2;

const I18N_SUPPORTED_LANGS = ['ru', 'cs', 'en'];
const I18N_SUPPORTED_CURRENCIES = ['CZK', 'EUR'];
const I18N_SUPPORTED_TABS = ['newBuild', 'renovation', 'stages', 'trades'];

const I18N_STORAGE_KEYS = {
  lang: 'vertex_lang',
  currency: 'vertex_currency',
  theme: 'vertex_theme',
};

const state = {
  lang: 'ru',
  currency: 'CZK',
  activePricingTab: 'newBuild',
  theme: 'dark',
};

const I18N_SERVICE_BADGE_PRICES_CZK = {
  turnkey: 42000,
  shell: 19000,
  renovation: 8500,
  facade: 1900,
};

const I18N_TRADE_BADGE_PRICES_CZK = {
  tile: { amount: 550, unit: 'm2' },
  handyman: { amount: 650, unit: 'hour' },
  callout: { amount: 850, unit: 'hour' },
  floor: { amount: 280, unit: 'm2' },
};

const TRANSLATIONS = {
  ru: {
    meta_title: 'Vertex Renovace s.r.o. — Строительство домов под ключ и реконструкция в Чехии',
    meta_desc: 'Строительство семейных домов с нуля, hrubá stavba, энергоэффективные дома PENB A и комплексная реконструкция в Праге и Среднечешском крае.',
    skip_to_content: 'Перейти к основному содержанию',

    // Nav
    nav_services: 'Услуги',
    nav_process: 'Этапы',
    nav_catalog: 'Проекты домов',
    nav_portfolio: 'Портфолио',
    nav_pricing: 'Цены',
    nav_calculator: 'Калькулятор',
    nav_faq: 'Вопросы',
    nav_contact: 'Контакты',
    header_cta: 'Рассчитать смету',

    // Hero
    hero_eyebrow: '00 — СТРОИТЕЛЬСТВО ДОМОВ С НУЛЯ И РЕНОВАЦИЯ',
    hero_title: 'Архитектурное строительство домов и реконструкция в Чехии',
    hero_subtitle: 'От проекта и получения разрешения на строительство до передачи ключей от дома стандарта PENB A. Прозрачная постатейная смета, технический надзор и поэтапная оплата в Праге и Среднечешском крае.',
    hero_cta_primary: 'Рассчитать бюджет',
    hero_cta_secondary: 'Смотреть проекты',
    stat_1_label: 'Строительство под ключ',
    stat_2_val: '10–14 мес.',
    stat_2_label: 'Средний цикл от плиты до сдачи',
    stat_3_val: '60 мес.',
    stat_3_label: 'Гарантия на конструктив и работы',
    hero_card_kicker: 'Реализованный объект · Praha 5',
    hero_card_area_label: 'Площадь',
    hero_card_energy_label: 'Класс',
    hero_card_turn_label: 'Срок',
    hero_card_turn_val: '13 мес.',

    // Services
    services_eyebrow: '01 — НАПРАВЛЕНИЯ РАБОТ',
    services_title: 'Полный цикл: от фундамента до готового интерьера',
    services_subtitle: 'Работаем с новым строительством, достройкой коробок и комплексной реконструкцией существующих домов по чешским нормам ČSN.',
    srv_from_label: 'от',
    srv_cta: 'Рассчитать в калькуляторе',
    trade_eyebrow: 'УЗКИЕ РАБОТЫ',
    trade_title: 'Кладка, выезд и мелкий ремонт',
    trade_subtitle: 'Отдельные задачи без стройки дома: плитка, муж на час, сантехник или электрик по вызову. Ориентир — работа с DPH 21 %, материал считается отдельно.',
    trade_cta: 'Запросить выезд',
    trade_tile_title: 'Кладка плитки',
    trade_tile_desc: 'Пол и стены в санузле, кухне и прихожей: раскладка, резка и затирка.',
    trade_tile_f1: 'Напольная плитка и керамогранит',
    trade_tile_f2: 'Облицовка стен и кухонный фартук',
    trade_tile_f3: 'Затирка швов, плитка заказчика или наша закупка',
    trade_hour_title: 'Муж на час',
    trade_hour_desc: 'Мелкий ремонт по дому без проекта: собрать, закрепить, отрегулировать, заменить.',
    trade_hour_f1: 'Сборка мебели и крепёж',
    trade_hour_f2: 'Карнизы, полки, двери, мелкая фурнитура',
    trade_hour_f3: 'Минимум два часа на выезд',
    trade_call_title: 'Сантехник и электрик',
    trade_call_desc: 'Точечный выезд, когда не нужна реконструкция всего дома.',
    trade_call_f1: 'Смеситель, сифон, унитаз, локальная протечка',
    trade_call_f2: 'Розетка, светильник, автомат, диагностика',
    trade_call_f3: 'Без проекта и ревизии всей сети',
    trade_floor_title: 'Ламинат и покраска',
    trade_floor_desc: 'Чистая отделка одной комнаты или квартиры: пол и стены.',
    trade_floor_f1: 'Ламинат и виниловая укладка',
    trade_floor_f2: 'Подложка и плинтус по договорённости',
    trade_floor_f3: 'Грунт и покраска в два слоя',
    srv_1_title: 'Строительство домов под ключ',
    srv_1_desc: 'Семейные дома из кирпича и газобетона в стандартах Standard, Komfort PENB A и Passive с полной инженерией и чистовой отделкой.',
    srv_1_f1: 'Проект, геодезия и stavební povolení',
    srv_1_f2: 'Постатейная смета (položkový rozpočet)',
    srv_1_f3: 'Тепловой насос, рекуперация, сдача в kolaudace',
    srv_2_title: 'Коробка дома (Hrubá stavba)',
    srv_2_desc: 'Возведение несущего контура с фиксированным графиком: фундаментная плита, стены, перекрытия, кровля и энергоэффективное остекление.',
    srv_2_f1: 'Монолитная плита и гидроизоляция от радона',
    srv_2_f2: 'Кладка Porotherm / Ytong и ж/б перекрытия',
    srv_2_f3: 'Стропильная система, кровля, окна с тройным стеклопакетом',
    srv_3_title: 'Комплексная реконструкция',
    srv_3_desc: 'Капитальное обновление домов и вилл: перепланировка, усиление конструкций, полная замена сетей, новые полы и интерьеры под ключ.',
    srv_3_f1: 'Обследование конструкций и снос перегородок',
    srv_3_f2: 'Новые сети воды, канализации, электрики и отопления',
    srv_3_f3: 'Чистовая отделка, санузлы, двери и покраска',
    srv_4_title: 'Фасады, кровля и инженерия',
    srv_4_desc: 'Утепление фасадов по системе ETICS, модернизация кровли, установка тепловых насосов, фотовольтаики и благоустройство участка.',
    srv_4_f1: 'Утепление ETICS (EPS / минеральная вата)',
    srv_4_f2: 'Подготовка и подача на дотации Nová zelená úsporám',
    srv_4_f3: 'Водяной тёплый пол, приточные установки, дренаж',

    // Process
    process_eyebrow: '02 — СТРУКТУРА БЮДЖЕТА И ПРОЦЕСС',
    process_title: 'Шесть контролируемых этапов без скрытых доплат',
    process_subtitle: 'Каждый этап закрывается актом сдачи-приёмки и фотоотчётом. Ориентировочная доля в бюджете дома под ключ указана для прозрачного планирования финансирования.',
    budget_leg_1: '7% · Проект',
    budget_leg_2: '45% · Фундамент и коробка',
    budget_leg_3: '20% · Инженерия и TZB',
    budget_leg_4: '18% · Отделка',
    budget_leg_5: '10% · Экстерьер и сдача',
    proc_1_share: '7%',
    proc_1_title: 'Проект, изыскания и разрешения',
    proc_1_desc: 'Геология, радоновый тест, архитектурное решение, проектная документация, согласование сетей и сопровождение stavební povolení.',
    proc_2_share: '45%',
    proc_2_title: 'Фундамент и коробка (Hrubá stavba)',
    proc_2_desc: 'Земляные работы, утеплённая фундаментная плита, несущие стены, перекрытия, стропила, кровельное покрытие и герметичный контур окон.',
    proc_3_share: '20%',
    proc_3_title: 'Инженерные системы (TZB)',
    proc_3_desc: 'Электрика, водоснабжение и канализация, тепловой насос, водяной тёплый пол, рекуперация воздуха и подготовка под солнечные панели.',
    proc_4_share: '18%',
    proc_4_title: 'Чистовая отделка и интерьеры',
    proc_4_desc: 'Штукатурки, стяжки, плитка, сантехника, напольные покрытия, межкомнатные двери, финальная малярная отделка и монтаж света.',
    proc_5_share: '10%',
    proc_5_title: 'Наружные работы и участок',
    proc_5_desc: 'Ввод инженерных сетей, террасы, мощение, ограждение, отмостка, ливневая канализация и базовая планировка рельефа.',
    proc_6_share: 'Финал',
    proc_6_title: 'Технадзор, сдача и гарантия',
    proc_6_desc: 'Пусконаладка оборудования, комплект исполнительной документации, сопровождение kolaudace и 60 месяцев гарантийного сервиса.',

    // Catalog
    catalog_eyebrow: '03 — ТИПОВЫЕ ПРОЕКТЫ',
    catalog_title: 'Архитектурные серии домов с планировками',
    catalog_subtitle: 'Четыре проверенные концепции, оптимизированные под чешские участки, нормы PENB A и бюджет 2026 года. Любой проект адаптируется под рельеф и загружается в калькулятор в один клик.',
    catalog_btn_calc: 'Загрузить в калькулятор',
    catalog_min_plot: 'Участок от',
    catalog_floors: 'Этажей',
    catalog_energy: 'Энергокласс',
    catalog_layout: 'Планировка',

    // Portfolio
    portfolio_eyebrow: '04 — ПОРТФОЛИО',
    portfolio_title: 'Избранные дома и реконструкции',
    portfolio_subtitle: 'Дома и реконструкции в Праге и Среднечешском крае. Свои фотографии можно подставить в карточки локально, в этом браузере.',
    ba_eyebrow: 'СРАВНЕНИЕ «ДО / ПОСЛЕ»',
    ba_title: 'Наглядная трансформация объекта',
    ba_subtitle: 'Передвигайте ползунок, чтобы сравнить черновой этап с готовым домом. Вы также можете загрузить собственные пары фотографий локально.',
    ba_label_before: 'До · Hrubá stavba',
    ba_label_after: 'После · Под ключ',
    ba_upload_before: 'Загрузить «До»',
    ba_upload_after: 'Загрузить «После»',
    ba_reset: 'Сбросить',
    filter_all: 'Все объекты',
    filter_new: 'Новое строительство',
    filter_reno: 'Реконструкция',
    filter_progress: 'В процессе',
    portfolio_manage_photos: 'Заменить фото',
    portfolio_manage_active: 'Завершить замену',
    portfolio_reset_photos: 'Сбросить все фото',
    portfolio_add_slot: '+ Добавить слот',
    portfolio_export_json: 'Экспорт JSON',
    portfolio_hint_title: 'Локальная замена фотографий и метаданных',
    portfolio_hint_body: 'Перетащите JPG/PNG прямо на карточку, отредактируйте параметры через кнопку «Изменить» или добавьте новый слот. Данные сохраняются в браузере и экспортируются в JSON.',
    slot_edit_btn: 'Изменить',
    slot_edit_title_heading: 'Редактирование карточки объекта',
    slot_edit_save: 'Сохранить изменения',
    slot_edit_cancel: 'Отмена',
    slot_edit_name_label: 'Название проекта',
    slot_edit_loc_label: 'Локация',
    slot_edit_cat_label: 'Категория',
    slot_edit_area_label: 'Площадь (м²)',
    slot_edit_dur_label: 'Срок (мес.)',
    slot_edit_energy_label: 'Энергокласс / статус',
    slot_edit_min_label: 'Бюджет от (Kč)',
    slot_edit_max_label: 'Бюджет до (Kč)',
    modal_cta: 'Обсудить похожий проект',
    modal_close_label: 'Закрыть',

    // Pricing
    pricing_eyebrow: '05 — ОРИЕНТИРЫ ЦЕН 2026',
    pricing_title: 'Рыночные диапазоны по Чехии (включая DPH 12 %)',
    pricing_subtitle: 'Прозрачные ценовые ориентиры для планирования бюджета в 2026 году. Итоговая цена фиксируется в договоре на основании položkový rozpočet.',
    pricing_disclaimer: 'Указанные диапазоны являются ориентиром рынка Чехии 2026 г. с учётом сниженной ставки НДС 12 % (DPH 12 %) для жилой недвижимости площадью до 350 м². Не включают стоимость земельного участка, кухни и отдельной мебели.',
    tab_new_build: 'Новое строительство',
    tab_renovation: 'Реконструкция',
    tab_stages: 'Отдельные этапы',
    tab_trades: 'Узкие работы',
    pricing_trade_note: 'Узкие работы — отдельный ориентир 2026 г. с DPH 21 %. В цену входит работа. Плитка, краска, ламинат и комплектующие считаются отдельно и фиксируются до выезда.',
    col_service: 'Позиция / стандарт',
    col_scope: 'Что входит',
    col_price: 'Ориентир цены',
    col_note: 'Примечание',
    aria_pricing_table: 'Таблица ориентировочных цен',
    pricing_scroll_hint: 'Таблицу можно прокручивать по горизонтали',

    // Calculator
    calc_eyebrow: '06 — КАЛЬКУЛЯТОР БЮДЖЕТА',
    calc_title: 'Оцените стоимость строительства или ремонта',
    calc_subtitle: 'Выберите тип работ, условия участка, технологию стен и уровень оснащения. Расчёт автоматически оценивает дотации NZÚ 2026 и ежемесячный платёж по ипотеке.',
    calc_type_label: 'Тип проекта',
    calc_type_new: 'Строительство дома',
    calc_type_reno: 'Реконструкция',
    calc_plot_label: 'Состояние участка',
    plot_flat: 'Ровный участок',
    plot_slope: 'С уклоном (+9% коробка)',
    plot_demo: 'Со сносом объекта',
    calc_wall_label: 'Технология несущих стен',
    wall_ceramic: 'Porotherm Profi (1.00×)',
    wall_ytong: 'Ytong Lambda (0.97×)',
    wall_monolith: 'Монолит + клинкер (1.08×)',
    calc_area_label: 'Полезная площадь',
    calc_tier_label: 'Уровень исполнения',
    calc_addons_label: 'Дополнительные пакеты',
    addon_project_title: 'Проект и инжиниринг',
    addon_project_desc: 'Архитектура, рабочие чертежи и сопровождение разрешений.',
    addon_utilities_title: 'Инженерные подключения',
    addon_utilities_desc: 'Вода, канализация, электричество и подготовка вводов на участке.',
    addon_energy_title: 'Тепловой насос + ФВЭ',
    addon_energy_desc: 'Система «воздух–вода», аккумуляция и фотоэлектрическая станция.',
    addon_exterior_title: 'Благоустройство участка',
    addon_exterior_desc: 'Подъездная дорожка, терраса, отмостка, ограждение и дренаж.',
    calc_res_eyebrow: 'ПРЕДВАРИТЕЛЬНАЯ ОЦЕНКА',
    calc_res_title: 'Прогнозируемый бюджет',
    calc_res_per_m2: 'Эффективная цена',
    calc_res_reserve: 'Рекомендуемый резерв (10 %)',
    calc_res_duration: 'Ориентир срока',
    calc_nzu_label: 'Ориентир дотации NZÚ 2026',
    calc_nzu_hint: 'Доступно для стандарта PENB A / FVE',
    calc_mortgage_toggle: 'Ипотечный калькулятор (CZ)',
    mortgage_ltv_label: 'LTV (кредит)',
    mortgage_years_label: 'Срок (лет)',
    mortgage_rate_label: 'Ставка годовых',
    mortgage_monthly_label: 'Платёж в месяц',
    mortgage_equity_label: 'Собственные средства',
    calc_breakdown_title: 'Распределение по этапам',
    calc_apply_btn: 'Перенести расчёт в заявку',
    calc_save_compare: 'В сравнение',
    calc_print_btn: 'Смета / Печать',
    calc_share_btn: 'Ссылка',
    calc_share_copied: 'Скопировано!',
    compare_title: 'Сравнение конфигураций (до 3)',
    compare_clear: 'Очистить',
    est_modal_eyebrow: 'ПРЕДВАРИТЕЛЬНЫЙ РАСЧЁТ БЮДЖЕТА',
    est_modal_title: 'Смета-лист Vertex Renovace s.r.o.',
    est_print_btn: 'Печать / PDF',
    est_download_btn: 'Скачать HTML',

    // FAQ
    faq_eyebrow: '07 — ЧАСТЫЕ ВОПРОСЫ',
    faq_title: 'Прозрачно об условиях работы в Чехии',
    faq_subtitle: 'Коротко отвечаем на вопросы, которые чаще всего возникают перед стартом проекта.',
    faq_1_q: 'Входит ли НДС (DPH 12 %) в расчёт на сайте?',
    faq_1_a: 'Да. Для строительства и реконструкции жилых домов в Чехии общей площадью до 350 м² применяется сниженная ставка DPH 12 %. При коммерческом назначении или превышении площади 350 м² действует базовая ставка 21 %.',
    faq_2_q: 'Почему указывается диапазон цен, а не одна цифра?',
    faq_2_a: 'Итоговая стоимость зависит от геологии участка, перепада высот, выбранных отделочных материалов, типа окон и инженерного оснащения. Точную фиксированную сумму мы выдаём после разработки položkový rozpočet по проекту.',
    faq_3_q: 'Помогаете ли вы с получением stavební povolení и ипотекой?',
    faq_3_a: 'Да, мы берём на себя инженерную часть, согласование с úřady и поставщиками сетей, а также готовим постатейный бюджет и акты выполненных работ в формате, подходящем для банковского финансирования.',
    faq_4_q: 'Как происходит оплата этапов?',
    faq_4_a: 'Оплата привязана к реально завершённым этапам строительства согласно договору подряда (smlouva o dílo). Аванс используется исключительно на закупку материалов длительного срока поставки, таких как окна, стропила или тепловой насос.',
    faq_5_q: 'Какой резерв бюджета стоит предусмотреть?',
    faq_5_a: 'Даже при детально проработанном проекте мы рекомендуем закладывать финансовый резерв 10 %. Он закрывает непредвиденные особенности грунта, корректировки планировок по ходу работ или рост стоимости выбранной отделки.',

    // Contact
    contact_eyebrow: '08 — КОНТАКТЫ И ЗАЯВКА',
    contact_title: 'Обсудим ваш участок или объект реконструкции',
    contact_subtitle: 'Оставьте заявку — инженер-сметчик свяжется с вами в течение одного рабочего дня, уточнит параметры и предложит план первых шагов.',
    contact_office_label: 'Офис',
    contact_ico_label: 'IČO',
    contact_phone_label: 'Телефон',
    contact_email_label: 'E-mail',
    contact_hours_label: 'Часы работы',
    contact_hours_val: 'Пн–Пт: 08:30 – 17:30 (встреча по записи)',
    contact_note: 'Выезжаем на осмотр участков и объектов в Праге и Среднечешском крае (до 60 км от Праги).',
    form_name_label: 'Имя и фамилия',
    form_name_ph: 'Например, Алексей Новак',
    form_phone_label: 'Телефон',
    form_phone_ph: '+420 777 000 000',
    form_email_label: 'E-mail',
    form_email_ph: 'name@example.cz',
    form_loc_label: 'Локация участка / объекта',
    form_loc_ph: 'Например, Praha-západ, Říčany',
    form_channel_label: 'Удобный способ связи',
    ch_phone: 'Телефонный звонок',
    ch_whatsapp: 'WhatsApp',
    ch_telegram: 'Telegram',
    ch_email: 'E-mail',
    form_service_label: 'Интересующая услуга',
    srv_opt_turnkey: 'Строительство дома под ключ',
    srv_opt_shell: 'Коробка дома (Hrubá stavba)',
    srv_opt_reno: 'Комплексная реконструкция',
    srv_opt_facade: 'Фасад, кровля или инженерия',
    srv_opt_consult: 'Консультация / осмотр участка',
    srv_opt_tile: 'Кладка плитки',
    srv_opt_handyman: 'Муж на час',
    srv_opt_callout: 'Сантехник или электрик по вызову',
    srv_opt_finish: 'Ламинат или покраска',
    form_msg_label: 'Коротко о проекте',
    form_msg_ph: 'Локация, площадь, наличие участка или проекта, желаемые сроки…',
    form_submit: 'Отправить заявку',
    form_success_title: 'Запрос сохранён в браузере',
    form_success_body: 'Мы не отправили заявку на сервер. Копия лежит в этом браузере. Скачайте её или откройте письмо, чтобы отправить его сами.',
    form_download_brief: 'Скачать копию заявки',
    form_mailto: 'Открыть письмо',
    form_privacy: 'Имя, телефон и e-mail остаются в этом браузере, пока вы сами не отправите письмо.',
    form_err_required: 'Пожалуйста, заполните имя, телефон и корректный e-mail.',
    form_err_email: 'Пожалуйста, введите корректный адрес электронной почты.',
    form_err_phone: 'Введите телефон: не меньше 9 цифр.',
    menu_open: 'Открыть меню',
    menu_close: 'Закрыть меню',
    compare_load: 'Загрузить',
    slot_delete_btn: 'Удалить слот',
    slot_deleted_toast: 'Слот удалён:',
    portfolio_empty_title: 'В этой категории пока нет проектов.',
    portfolio_empty_reset: 'Показать все объекты',

    // ARIA labels
    aria_home: 'Vertex Renovace S.R.O. — На главную',
    aria_main_nav: 'Основная навигация',
    aria_lang_group: 'Язык',
    aria_curr_group: 'Валюта',
    aria_mobile_nav: 'Мобильная навигация',
    aria_budget_bar: 'Распределение бюджета по этапам',
    aria_ba_slider: 'Сравнение до и после',
    aria_portfolio_filters: 'Фильтр проектов',
    aria_pricing_tabs: 'Категории прайс-листа',
    aria_calc_type: 'Тип проекта',
    aria_calc_plot: 'Участок и рельеф',
    aria_calc_wall: 'Технология стен',
    aria_calc_area_range: 'Полезная площадь в квадратных метрах',
    aria_calc_area_presets: 'Быстрый выбор площади',
    aria_calc_summary: 'Сводный расчёт бюджета',
    aria_mortgage_rate: 'Процентная ставка ипотеки',
    alt_hero_house: 'Vertex Renovace — современный энергоэффективный дом под ключ в Праге',
    alt_ba_after: 'После реконструкции — готовый дом под ключ',
    alt_ba_before: 'До завершения — этап черновой коробки (hrubá stavba)',
    alt_company_banner: 'Vertex Renovace s.r.o. — Архитектурное строительство и реконструкция',
    form_copy_brief: 'Скопировать текст',
    form_copied_brief: 'Скопировано',

    // Footer
    footer_tagline: 'Архитектурное строительство домов с нуля и комплексная реконструкция в Праге и Среднечешском крае.',
    footer_nav_title: 'Разделы',
    footer_services_title: 'Услуги',
    footer_legal_title: 'Реквизиты',
    footer_rights: 'Все права защищены.',
    footer_vat_footer: 'Ценовые ориентиры 2026 г. указаны с DPH 12 % для жилых домов до 350 м².',
    // Cookie
    cookie_title: 'Файлы cookie и конфиденциальность',
    cookie_desc: 'Мы используем файлы cookie для работы сайта, аналитики и сохранения ваших настроек языка и калькулятора. Продолжая, вы принимаете нашу',
    cookie_policy: 'политику конфиденциальности.',
    cookie_accept: 'Принять все',
    cookie_essential: 'Только необходимые',
    // Theme
    theme_toggle: 'Переключить тему',
    theme_light: 'Включить светлую тему',
    theme_dark: 'Включить тёмную тему',
    aria_theme_group: 'Тема оформления',

  },

  cs: {
    meta_title: 'Vertex Renovace s.r.o. — Stavba domů na klíč a rekonstrukce v ČR',
    meta_desc: 'Stavba rodinných domů od základové desky, hrubá stavba, nízkoenergetický dům PENB A a kompletní rekonstrukce v Praze a Středočeském kraji.',
    skip_to_content: 'Přejít na hlavní obsah',

    // Nav
    nav_services: 'Služby',
    nav_process: 'Postup',
    nav_catalog: 'Typové domy',
    nav_portfolio: 'Portfolio',
    nav_pricing: 'Ceník',
    nav_calculator: 'Kalkulačka',
    nav_faq: 'FAQ',
    nav_contact: 'Kontakt',
    header_cta: 'Spočítat rozpočet',

    // Hero
    hero_eyebrow: '00 — STAVBA DOMŮ NA KLÍČ A REKONSTRUKCE',
    hero_title: 'Architektonická výstavba domů a rekonstrukce v Česku',
    hero_subtitle: 'Od projektu a stavebního povolení až po předání klíčů nízkoenergetického domu PENB A. Transparentní položkový rozpočet, technický dozor a etapové financování v Praze a okolí.',
    hero_cta_primary: 'Spočítat rozpočet',
    hero_cta_secondary: 'Prohlédnout realizace',
    stat_1_label: 'Stavba na klíč',
    stat_2_val: '10–14 měs.',
    stat_2_label: 'Typická doba od desky po kolaudaci',
    stat_3_val: '60 měs.',
    stat_3_label: 'Záruka na konstrukce a provedené práce',
    hero_card_kicker: 'Realizovaný projekt · Praha 5',
    hero_card_area_label: 'Plocha',
    hero_card_energy_label: 'Energetika',
    hero_card_turn_label: 'Termín',
    hero_card_turn_val: '13 měs.',

    // Services
    services_eyebrow: '01 — NAŠE SLUŽBY',
    services_title: 'Kompletní cyklus: od základové desky po hotový interiér',
    services_subtitle: 'Realizujeme novostavby, hrubé stavby i náročné rekonstrukce stávajících domů v souladu s normami ČSN.',
    srv_from_label: 'od',
    srv_cta: 'Spočítat v kalkulačce',
    trade_eyebrow: 'DÍLČÍ PRÁCE',
    trade_title: 'Obklady, hodinový manžel a drobné opravy',
    trade_subtitle: 'Samostatné zakázky bez stavby domu: dlažba a obklady, hodinový manžel, instalatér nebo elektrikář. Orientační cena je za práci včetně DPH 21 %, materiál účtujeme zvlášť.',
    trade_cta: 'Objednat výjezd',
    trade_tile_title: 'Pokládka dlažby a obkladů',
    trade_tile_desc: 'Podlaha i stěny v koupelně, kuchyni a chodbě: rozměření, řezání a spárování.',
    trade_tile_f1: 'Dlažba a velkoformátová keramika na podlahu',
    trade_tile_f2: 'Obklad stěn a kuchyňská zástěna',
    trade_tile_f3: 'Spárování, dlažba zákazníka nebo náš nákup',
    trade_hour_title: 'Hodinový manžel',
    trade_hour_desc: 'Drobné opravy v bytě a domě bez projektu: smontovat, ukotvit, seřídit, vyměnit.',
    trade_hour_f1: 'Montáž nábytku a kotevní práce',
    trade_hour_f2: 'Garnýže, police, dveře a drobné kování',
    trade_hour_f3: 'Minimálně dvě hodiny na výjezd',
    trade_call_title: 'Instalatér a elektrikář',
    trade_call_desc: 'Bodový výjezd, když není potřeba rekonstruovat celý dům.',
    trade_call_f1: 'Baterie, sifon, WC, lokální únik',
    trade_call_f2: 'Zásuvka, svítidlo, jistič, diagnostika',
    trade_call_f3: 'Bez projektu a revize celé sítě',
    trade_floor_title: 'Podlahy a malování',
    trade_floor_desc: 'Čistá úprava jedné místnosti nebo bytu: podlaha a stěny.',
    trade_floor_f1: 'Plovoucí podlaha a vinyl',
    trade_floor_f2: 'Podložka a lišty podle dohody',
    trade_floor_f3: 'Penetrace a dva nátěry',
    srv_1_title: 'Stavba na klíč',
    srv_1_desc: 'Zděné rodinné domy ve standardech Standard, Komfort PENB A a Pasivní včetně kompletních instalací TZB a čistých interiérů.',
    srv_1_f1: 'Projektová dokumentace a stavební povolení',
    srv_1_f2: 'Pevný položkový rozpočet bez skrytých položek',
    srv_1_f3: 'Tepelné čerpadlo, rekuperace a součinnost při kolaudaci',
    srv_2_title: 'Hrubá stavba',
    srv_2_desc: 'Nosná konstrukce v jasném harmonogramu: základová deska, zdivo, stropy, krov, střešní krytina a osazení výplní otvorů.',
    srv_2_f1: 'Základová deska s protiradonovou izolací',
    srv_2_f2: 'Zdivo Porotherm / Ytong a železobetonové stropy',
    srv_2_f3: 'Střecha, krov a okna s izolačním trojsklem',
    srv_3_title: 'Kompletní rekonstrukce',
    srv_3_desc: 'Celková obnova rodinných domů a vil: změny dispozic, statické úpravy, nové rozvody, podlahy a interiér na klíč.',
    srv_3_f1: 'Stavební průzkum, bourací a statické práce',
    srv_3_f2: 'Kompletní výměna elektro, vody, kanalizace a topení',
    srv_3_f3: 'Omítky, obklady, sanita, podlahy a dveře',
    srv_4_title: 'Fasády, střechy a TZB',
    srv_4_desc: 'Zateplení fasády systémem ETICS, výměna střešního pláště, instalace tepelných čerpadel, FVE a venkovních úprav.',
    srv_4_f1: 'Certifikované zateplení ETICS (EPS / minerální vata)',
    srv_4_f2: 'Podklady pro dotační program Nová zelená úsporám',
    srv_4_f3: 'Podlahové vytápění, rekuperace, retenční nádrže',

    // Process
    process_eyebrow: '02 — ROZPOČET A POSTUP REALIZACE',
    process_title: 'Šest kontrolovaných fází bez nepříjemných překvapení',
    process_subtitle: 'Každou etapu přebíráte na základě předávacího protokolu a fotodokumentace. Podíly vycházejí z typické stavby rodinného domu na klíč.',
    budget_leg_1: '7% · Projekt',
    budget_leg_2: '45% · Deska a hrubá stavba',
    budget_leg_3: '20% · Rozvody a TZB',
    budget_leg_4: '18% · Interiéry',
    budget_leg_5: '10% · Exteriér a kolaudace',
    proc_1_share: '7%',
    proc_1_title: 'Projekt, průzkumy a povolení',
    proc_1_desc: 'Geologický a radonový průzkum, studie, projekt pro stavební povolení, vyjádření dotčených orgánů a zajištění inženýringu.',
    proc_2_share: '45%',
    proc_2_title: 'Základová deska a hrubá stavba',
    proc_2_desc: 'Výkopy, základová deska, nosné zdivo, stropní konstrukce, tesařský krov, střešní krytina a utěsněná okna.',
    proc_3_share: '20%',
    proc_3_title: 'Rozvody a technologie (TZB)',
    proc_3_desc: 'Elektroinstalace, voda a kanalizace, tepelné čerpadlo, teplovodní podlahové vytápění, řízená rekuperace a příprava pro FVE.',
    proc_4_share: '18%',
    proc_4_title: 'Dokončovací práce a interiér',
    proc_4_desc: 'Vnitřní omítky, lité podlahy, obklady a dlažby, zařizovací předměty, podlahové krytiny, dveře a malby.',
    proc_5_share: '10%',
    proc_5_title: 'Přípojky a venkovní úpravy',
    proc_5_desc: 'Inženýrské přípojky na pozemku, terasa, zpevněné plochy, oplocení, vsakování dešťové vody a hrubé terénní úpravy.',
    proc_6_share: 'Finále',
    proc_6_title: 'Dozor, kolaudace a záruka',
    proc_6_desc: 'Zkoušky a regulace technologií, předání dokumentace skutečného provedení, podpora při kolaudaci a 60 měsíců záruky.',

    // Catalog
    catalog_eyebrow: '03 — TYPOVÉ PROJEKTY DOMŮ',
    catalog_title: 'Architektonické řady domů s půdorysy',
    catalog_subtitle: 'Čtyři ověřené koncepty optimalizované pro české pozemky, standard PENB A a ceny roku 2026. Každý model upravíme pro váš terén a přeneseme jedním klikem do kalkulačky.',
    catalog_btn_calc: 'Načíst do kalkulačky',
    catalog_min_plot: 'Pozemek od',
    catalog_floors: 'Podlaží',
    catalog_energy: 'Energetika',
    catalog_layout: 'Dispozice',

    // Portfolio
    portfolio_eyebrow: '04 — PORTFOLIO',
    portfolio_title: 'Vybrané novostavby a rekonstrukce',
    portfolio_subtitle: 'Realizace v Praze a Středočeském kraji. Vlastní fotografie lze do karet vložit lokálně, jen v tomto prohlížeči.',
    ba_eyebrow: 'SROVNÁNÍ „PŘED / PO“',
    ba_title: 'Proměna stavby na jednom místě',
    ba_subtitle: 'Posunem lišty porovnáte hrubou stavbu s dokončeným domem. Lokálně můžete nahrát i vlastní dvojici fotografií.',
    ba_label_before: 'Před · Hrubá stavba',
    ba_label_after: 'Po · Na klíč',
    ba_upload_before: 'Nahrát „Před“',
    ba_upload_after: 'Nahrát „Po“',
    ba_reset: 'Obnovit',
    filter_all: 'Všechny projekty',
    filter_new: 'Novostavby',
    filter_reno: 'Rekonstrukce',
    filter_progress: 'Rozestavěno',
    portfolio_manage_photos: 'Správa fotek',
    portfolio_manage_active: 'Hotovo',
    portfolio_reset_photos: 'Obnovit výchozí fotky',
    portfolio_add_slot: '+ Přidat slot',
    portfolio_export_json: 'Export JSON',
    portfolio_hint_title: 'Lokální výměna fotografií a údajů',
    portfolio_hint_body: 'Přetáhněte JPG/PNG přímo na kartu projektu, upravte parametry tlačítkem „Upravit“ nebo přidejte nový slot. Data se ukládají v prohlížeči a lze je exportovat do JSON.',
    slot_edit_btn: 'Upravit',
    slot_edit_title_heading: 'Úprava karty projektu',
    slot_edit_save: 'Uložit změny',
    slot_edit_cancel: 'Zrušit',
    slot_edit_name_label: 'Název projektu',
    slot_edit_loc_label: 'Lokalita',
    slot_edit_cat_label: 'Kategorie',
    slot_edit_area_label: 'Plocha (m²)',
    slot_edit_dur_label: 'Termín (měs.)',
    slot_edit_energy_label: 'Energetická třída / stav',
    slot_edit_min_label: 'Rozpočet od (Kč)',
    slot_edit_max_label: 'Rozpočet do (Kč)',
    modal_cta: 'Poptat podobný projekt',
    modal_close_label: 'Zavřít',

    // Pricing
    pricing_eyebrow: '05 — ORIENTAČNÍ CENÍK 2026',
    pricing_title: 'Tržní cenová pásma v ČR (včetně DPH 12 %)',
    pricing_subtitle: 'Aktuální benchmarky pro plánování investice v roce 2026. Přesnou cenu smluvně fixujeme na základě vypracovaného položkového rozpočtu.',
    pricing_disclaimer: 'Uvedená pásma představují tržní orientaci v ČR pro rok 2026 včetně snížené sazby DPH 12 % pro bytovou výstavbu do 350 m². Nezahrnují cenu pozemku, kuchyňskou linku ani volný nábytek.',
    tab_new_build: 'Novostavby',
    tab_renovation: 'Rekonstrukce',
    tab_stages: 'Jednotlivé etapy',
    tab_trades: 'Dílčí práce',
    pricing_trade_note: 'Dílčí práce jsou samostatný orientační ceník 2026 včetně DPH 21 %. Cena je za práci. Dlažba, barvy, podlaha a doplňky se počítají zvlášť a domluví se před výjezdem.',
    col_service: 'Položka / standard',
    col_scope: 'Rozsah dodávky',
    col_price: 'Orientační cena',
    col_note: 'Poznámka',
    aria_pricing_table: 'Tabulka orientačních cen',
    pricing_scroll_hint: 'Tabulku lze posouvat vodorovně',

    // Calculator
    calc_eyebrow: '06 — KALKULAČKA ROZPOČTU',
    calc_title: 'Odhadněte cenu stavby nebo rekonstrukce',
    calc_subtitle: 'Zvolte typ zakázky, podmínky pozemku, technologii zdiva a standard. Kalkulačka automaticky odhaduje i dotaci NZÚ 2026 a splátku hypotéky.',
    calc_type_label: 'Typ zakázky',
    calc_type_new: 'Novostavba domu',
    calc_type_reno: 'Rekonstrukce',
    calc_plot_label: 'Stav pozemku',
    plot_flat: 'Rovný pozemek',
    plot_slope: 'Svažitý (+9% hrubá)',
    plot_demo: 'S demolicí objektu',
    calc_wall_label: 'Technologie nosných stěn',
    wall_ceramic: 'Porotherm Profi (1.00×)',
    wall_ytong: 'Ytong Lambda (0.97×)',
    wall_monolith: 'Monolit + klinker (1.08×)',
    calc_area_label: 'Užitná plocha',
    calc_tier_label: 'Standard provedení',
    calc_addons_label: 'Volitelné balíčky',
    addon_project_title: 'Projekt a inženýring',
    addon_project_desc: 'Architektonický návrh, projektová dokumentace a stavební povolení.',
    addon_utilities_title: 'Inženýrské přípojky',
    addon_utilities_desc: 'Napojení vody, kanalizace, elektřiny a prostupy na pozemku.',
    addon_energy_title: 'Tepelné čerpadlo + FVE',
    addon_energy_desc: 'Systém vzduch–voda, akumulace a fotovoltaická elektrárna.',
    addon_exterior_title: 'Venkovní úpravy',
    addon_exterior_desc: 'Příjezd, terasa, okapový chodník, oplocení a terénní úpravy.',
    calc_res_eyebrow: 'PŘEDBĚŽNÝ ODHAD',
    calc_res_title: 'Předpokládaný rozpočet',
    calc_res_per_m2: 'Efektivní cena za m²',
    calc_res_reserve: 'Doporučená rezerva (10 %)',
    calc_res_duration: 'Orientační doba',
    calc_nzu_label: 'Odhad dotace NZÚ 2026',
    calc_nzu_hint: 'Dostupné pro PENB A / FVE',
    calc_mortgage_toggle: 'Hypoteční kalkulačka (CZ)',
    mortgage_ltv_label: 'LTV (úvěr)',
    mortgage_years_label: 'Splatnost (let)',
    mortgage_rate_label: 'Úroková sazba',
    mortgage_monthly_label: 'Měsíční splátka',
    mortgage_equity_label: 'Vlastní zdroje',
    calc_breakdown_title: 'Rozpad nákladů po etapách',
    calc_apply_btn: 'Přenést výpočet do poptávky',
    calc_save_compare: 'Porovnat',
    calc_print_btn: 'Rozpočet / Tisk',
    calc_share_btn: 'Odkaz',
    calc_share_copied: 'Zkopírováno!',
    compare_title: 'Porovnání variant (max. 3)',
    compare_clear: 'Vymazat',
    est_modal_eyebrow: 'PŘEDBĚŽNÝ ODHAD ROZPOČTU',
    est_modal_title: 'Rozpočtový list Vertex Renovace s.r.o.',
    est_print_btn: 'Tisk / PDF',
    est_download_btn: 'Stáhnout HTML',

    // FAQ
    faq_eyebrow: '07 — ČASTÉ DOTAZY',
    faq_title: 'Jasná pravidla spolupráce v Česku',
    faq_subtitle: 'Stručné odpovědi na otázky, které investoři nejčastěji řeší před zahájením stavby.',
    faq_1_q: 'Je v kalkulaci započtena sazba DPH 12 %?',
    faq_1_a: 'Ano. Pro výstavbu a rekonstrukci rodinných domů v ČR s celkovou podlahovou plochou do 350 m² platí snížená sazba DPH 12 %. U staveb nad 350 m² nebo komerčních objektů se uplatňuje sazba 21 %.',
    faq_2_q: 'Proč uvádíte cenový rozsah místo jedné pevné částky?',
    faq_2_a: 'Konečná cena závisí na geologii pozemku, svažitosti, typu založení, vybraných zařizovacích předmětech a energetickém standardu. Přesnou cenu garantujeme na základě finálního položkového rozpočtu.',
    faq_3_q: 'Zajišťujete stavební povolení i podklady pro hypotéku?',
    faq_3_a: 'Ano. Kompletně vyřídíme inženýring a komunikaci s úřady i správci sítí a připravíme harmonogram financování a položkový rozpočet akceptovaný bankami.',
    faq_4_q: 'Jak probíhá fakturace jednotlivých etap?',
    faq_4_a: 'Platby navazují na skutečně provedené a protokolárně převzaté etapy dle smlouvy o dílo. Zálohy slouží výhradně na objednávku materiálů s delší dodací lhůtou (okna, krov, tepelné čerpadlo).',
    faq_5_q: 'Jakou finanční rezervu doporučujete?',
    faq_5_a: 'I při podrobném projektu doporučujeme počítat s rezervou 10 %. Pokryje případné složitější základové poměry, úpravy dispozic v průběhu stavby nebo nadstandardní výběr interiérových materiálů.',

    // Contact
    contact_eyebrow: '08 — KONTAKT A POPTÁVKA',
    contact_title: 'Probereme váš pozemek nebo plánovanou rekonstrukci',
    contact_subtitle: 'Odešlete nezávaznou poptávku — náš rozpočtář se ozve do jednoho pracovního dne a navrhne další postup.',
    contact_office_label: 'Kancelář',
    contact_ico_label: 'IČO',
    contact_phone_label: 'Telefon',
    contact_email_label: 'E-mail',
    contact_hours_label: 'Otevírací doba',
    contact_hours_val: 'Po–Pá: 08:30 – 17:30 (schůzka po domluvě)',
    contact_note: 'Zajišťujeme prohlídky pozemků a objektů v Praze a Středočeském kraji (do 60 km od Prahy).',
    form_name_label: 'Jméno a příjmení',
    form_name_ph: 'Např. Jan Dvořák',
    form_phone_label: 'Telefon',
    form_phone_ph: '+420 777 000 000',
    form_email_label: 'E-mail',
    form_email_ph: 'jmeno@priklad.cz',
    form_loc_label: 'Lokalita pozemku / stavby',
    form_loc_ph: 'Např. Praha-západ, Říčany',
    form_channel_label: 'Preferovaný kontakt',
    ch_phone: 'Telefonický hovor',
    ch_whatsapp: 'WhatsApp',
    ch_telegram: 'Telegram',
    ch_email: 'E-mail',
    form_service_label: 'Požadovaná služba',
    srv_opt_turnkey: 'Stavba domu na klíč',
    srv_opt_shell: 'Hrubá stavba',
    srv_opt_reno: 'Kompletní rekonstrukce',
    srv_opt_facade: 'Fasáda, střecha nebo TZB',
    srv_opt_consult: 'Konzultace / prohlídka pozemku',
    srv_opt_tile: 'Pokládka dlažby a obkladů',
    srv_opt_handyman: 'Hodinový manžel',
    srv_opt_callout: 'Instalatér nebo elektrikář',
    srv_opt_finish: 'Podlaha nebo malování',
    form_msg_label: 'Stručný popis projektu',
    form_msg_ph: 'Lokalita, plocha, stav projektu nebo pozemku, plánovaný termín…',
    form_submit: 'Odeslat poptávku',
    form_success_title: 'Poptávka je uložená v prohlížeči',
    form_success_body: 'Poptávku jsme neodeslali na server. Kopie zůstává v tomto prohlížeči. Stáhněte ji, nebo otevřete e-mail a odešlete ho sami.',
    form_download_brief: 'Stáhnout kopii poptávky',
    form_mailto: 'Otevřít e-mail',
    form_privacy: 'Jméno, telefon a e-mail zůstanou v tomto prohlížeči, dokud e-mail neodešlete sami.',
    form_err_required: 'Vyplňte prosím jméno, telefon a platnou e-mailovou adresu.',
    form_err_email: 'Zadejte prosím platnou e-mailovou adresu.',
    form_err_phone: 'Zadejte telefon: alespoň 9 číslic.',
    menu_open: 'Otevřít menu',
    menu_close: 'Zavřít menu',
    compare_load: 'Načíst',
    slot_delete_btn: 'Smazat slot',
    slot_deleted_toast: 'Slot smazán:',
    portfolio_empty_title: 'V této kategorii zatím nejsou žádné projekty.',
    portfolio_empty_reset: 'Zobrazit všechny projekty',

    // ARIA labels
    aria_home: 'Vertex Renovace S.R.O. — Domů',
    aria_main_nav: 'Hlavní navigace',
    aria_lang_group: 'Jazyk',
    aria_curr_group: 'Měna',
    aria_mobile_nav: 'Mobilní navigace',
    aria_budget_bar: 'Rozdělení rozpočtu po etapách',
    aria_ba_slider: 'Srovnání před a po',
    aria_portfolio_filters: 'Filtr projektů',
    aria_pricing_tabs: 'Kategorie ceníku',
    aria_calc_type: 'Typ projektu',
    aria_calc_plot: 'Pozemek a terén',
    aria_calc_wall: 'Technologie zdiva',
    aria_calc_area_range: 'Užitná plocha v metrech čtverečních',
    aria_calc_area_presets: 'Rychlá volba plochy',
    aria_calc_summary: 'Souhrnný odhad rozpočtu',
    aria_mortgage_rate: 'Úroková sazba hypotéky',
    alt_hero_house: 'Vertex Renovace — moderní nízkoenergetický dům na klíč v Praze',
    alt_ba_after: 'Po dokončení — hotový dům na klíč',
    alt_ba_before: 'Před dokončením — fáze hrubé stavby',
    alt_company_banner: 'Vertex Renovace s.r.o. — Prémiová výstavba a rekonstrukce',
    form_copy_brief: 'Kopírovat text',
    form_copied_brief: 'Zkopírováno',

    // Footer
    footer_tagline: 'Architektonická výstavba domů na klíč a kompletní rekonstrukce v Praze a Středočeském kraji.',
    footer_nav_title: 'Navigace',
    footer_services_title: 'Služby',
    footer_legal_title: 'Údaje o firmě',
    footer_rights: 'Všechna práva vyhrazena.',
    footer_vat_footer: 'Cenové orientace pro rok 2026 jsou uvedeny včetně DPH 12 % pro domy do 350 m².',
    // Cookie
    cookie_title: 'Soubory cookie a ochrana soukromí',
    cookie_desc: 'Používáme soubory cookie pro provoz webu, analýzy a uložení vašeho nastavení jazyka a kalkulačky. Pokračováním přijímáte naše',
    cookie_policy: 'zásady ochrany osobních údajů.',
    cookie_accept: 'Přijmout vše',
    cookie_essential: 'Pouze nezbytné',

    // Theme
    theme_toggle: 'Přepnout motiv',
    theme_light: 'Přepnout na světlý režim',
    theme_dark: 'Přepnout na tmavý režim',
    aria_theme_group: 'Vzhled stránky',

  },

  en: {
    meta_title: 'Vertex Renovace s.r.o. — Turnkey Home Building & Renovation in Czechia',
    meta_desc: 'Ground-up family house construction, structural shells, PENB A low-energy homes, and complete renovations across Prague and Central Bohemia.',
    skip_to_content: 'Skip to main content',

    // Nav
    nav_services: 'Services',
    nav_process: 'Process',
    nav_catalog: 'House Models',
    nav_portfolio: 'Portfolio',
    nav_pricing: 'Pricing',
    nav_calculator: 'Calculator',
    nav_faq: 'FAQ',
    nav_contact: 'Contact',
    header_cta: 'Estimate budget',

    // Hero
    hero_eyebrow: '00 — GROUND-UP CONSTRUCTION & RENOVATION',
    hero_title: 'Architectural home construction and renovation in Czechia',
    hero_subtitle: 'From architectural design and building permits to handing over keys to a PENB A low-energy home. Itemized budgets, independent site supervision, and stage-based payments across Prague and Central Bohemia.',
    hero_cta_primary: 'Calculate budget',
    hero_cta_secondary: 'View projects',
    stat_1_label: 'Turnkey build',
    stat_2_val: '10–14 mo',
    stat_2_label: 'Typical cycle from slab to handover',
    stat_3_val: '60 mo',
    stat_3_label: 'Warranty on structure & workmanship',
    hero_card_kicker: 'Featured project · Praha 5',
    hero_card_area_label: 'Area',
    hero_card_energy_label: 'Rating',
    hero_card_turn_label: 'Timeline',
    hero_card_turn_val: '13 mo',

    // Services
    services_eyebrow: '01 — CORE SERVICES',
    services_title: 'Full cycle: from foundation slab to turnkey interior',
    services_subtitle: 'We deliver ground-up residences, structural shells, and full-scale renovations engineered to Czech ČSN building standards.',
    srv_from_label: 'from',
    srv_cta: 'Open in calculator',
    trade_eyebrow: 'FOCUSED TRADES',
    trade_title: 'Tiling, handyman visits and small repairs',
    trade_subtitle: 'Single tasks that are not a whole-house build: tiling, a handyman hour, a plumber or an electrician. Figures are labour with 21% VAT. Materials are priced separately.',
    trade_cta: 'Request a visit',
    trade_tile_title: 'Tile laying',
    trade_tile_desc: 'Floors and walls in bathrooms, kitchens and halls: setting out, cutting and grouting.',
    trade_tile_f1: 'Floor tile and porcelain',
    trade_tile_f2: 'Wall tile and kitchen splashbacks',
    trade_tile_f3: 'Grouting, your tiles or ours',
    trade_hour_title: 'Handyman hour',
    trade_hour_desc: 'Small jobs around the house with no design package: assemble, fix, adjust, replace.',
    trade_hour_f1: 'Furniture assembly and fixings',
    trade_hour_f2: 'Rails, shelves, doors and hardware',
    trade_hour_f3: 'Two-hour minimum per visit',
    trade_call_title: 'Plumber and electrician',
    trade_call_desc: 'A short call-out when the whole house does not need rebuilding.',
    trade_call_f1: 'Tap, trap, toilet, a local leak',
    trade_call_f2: 'Socket, light, breaker, fault finding',
    trade_call_f3: 'Not a full network design or inspection',
    trade_floor_title: 'Flooring and painting',
    trade_floor_desc: 'Finish work for one room or a flat: floors and walls.',
    trade_floor_f1: 'Laminate and vinyl laying',
    trade_floor_f2: 'Underlay and skirtings by agreement',
    trade_floor_f3: 'Primer and two coats of paint',
    srv_1_title: 'Turnkey Home Building',
    srv_1_desc: 'Brick and aerated concrete family houses built to Standard, Comfort PENB A, or Passive specifications including full MEP and interior finishes.',
    srv_1_f1: 'Architectural design & building permit (stavební povolení)',
    srv_1_f2: 'Fixed itemized budget (položkový rozpočet)',
    srv_1_f3: 'Heat pump, HRV ventilation, final handover support',
    srv_2_title: 'Structural Shell (Hrubá stavba)',
    srv_2_desc: 'Load-bearing structure delivered on a strict timeline: insulated slab, masonry walls, floor decks, roof structure, and triple-glazed windows.',
    srv_2_f1: 'Reinforced slab with radon barrier insulation',
    srv_2_f2: 'Porotherm / Ytong masonry and concrete decks',
    srv_2_f3: 'Timber roof truss, roofing, and airtight glazing',
    srv_3_title: 'Full Renovation',
    srv_3_desc: 'Comprehensive upgrades for houses and villas: layout reconfiguration, structural reinforcement, complete MEP replacement, and bespoke finishes.',
    srv_3_f1: 'Structural assessment and selective demolition',
    srv_3_f2: 'New electrical, plumbing, drainage, and heating',
    srv_3_f3: 'Plastering, tiling, bathrooms, flooring, and doors',
    srv_4_title: 'Façades, Roofs & MEP',
    srv_4_desc: 'ETICS thermal insulation systems, roof replacements, heat pumps, rooftop solar (PV), and outdoor site engineering.',
    srv_4_f1: 'Certified ETICS insulation (EPS / mineral wool)',
    srv_4_f2: 'Documentation for Nová zelená úsporám grants',
    srv_4_f3: 'Hydronic underfloor heating, HRV, site drainage',

    // Process
    process_eyebrow: '02 — BUDGET STRUCTURE & PROCESS',
    process_title: 'Six transparent stages with zero hidden markups',
    process_subtitle: 'Each stage is signed off with an inspection protocol and photo log. Budget shares reflect a typical turnkey family home in Czechia.',
    budget_leg_1: '7% · Design',
    budget_leg_2: '45% · Foundation & shell',
    budget_leg_3: '20% · MEP systems',
    budget_leg_4: '18% · Finishes',
    budget_leg_5: '10% · Exterior & handover',
    proc_1_share: '7%',
    proc_1_title: 'Design, Surveys & Permits',
    proc_1_desc: 'Geotechnical and radon surveys, architectural plans, detailed permit package, utility approvals, and full permit management.',
    proc_2_share: '45%',
    proc_2_title: 'Foundation & Shell',
    proc_2_desc: 'Excavation, insulated foundation slab, load-bearing masonry, floor decks, roof framing, roofing tiles, and airtight window installation.',
    proc_3_share: '20%',
    proc_3_title: 'Mechanical & Electrical (MEP)',
    proc_3_desc: 'Electrical wiring, plumbing, sewer lines, heat pump, underfloor heating loops, heat-recovery ventilation, and solar pre-wiring.',
    proc_4_share: '18%',
    proc_4_title: 'Interior Finishes',
    proc_4_desc: 'Interior plasters, self-leveling screeds, ceramic tiling, sanitaryware, timber or vinyl flooring, interior doors, and final painting.',
    proc_5_share: '10%',
    proc_5_title: 'Utilities & Exterior Works',
    proc_5_desc: 'Utility connections, outdoor terrace, paving, perimeter fencing, rainwater retention, and final site grading.',
    proc_6_share: 'Final',
    proc_6_title: 'Supervision, Handover & Warranty',
    proc_6_desc: 'System commissioning, as-built documentation, final occupancy approval (kolaudace), and a 60-month structural warranty.',

    // Catalog
    catalog_eyebrow: '03 — MODEL HOUSE CATALOG',
    catalog_title: 'Architectural house models with floorplans',
    catalog_subtitle: 'Four proven residences tailored for Czech plots, PENB A performance, and 2026 benchmarks. Every model adapts to your terrain and loads directly into the calculator.',
    catalog_btn_calc: 'Load in calculator',
    catalog_min_plot: 'Min. plot',
    catalog_floors: 'Floors',
    catalog_energy: 'Energy class',
    catalog_layout: 'Layout',

    // Portfolio
    portfolio_eyebrow: '04 — PORTFOLIO',
    portfolio_title: 'Selected homes and renovations',
    portfolio_subtitle: 'Homes and renovations in Prague and Central Bohemia. Your own photos can be placed in the cards locally, in this browser.',
    ba_eyebrow: 'BEFORE / AFTER COMPARISON',
    ba_title: 'See the transformation side by side',
    ba_subtitle: 'Drag the divider to compare the structural shell with the finished home. You can also upload your own image pair locally.',
    ba_label_before: 'Before · Hrubá stavba',
    ba_label_after: 'After · Turnkey',
    ba_upload_before: 'Upload Before',
    ba_upload_after: 'Upload After',
    ba_reset: 'Reset',
    filter_all: 'All projects',
    filter_new: 'New builds',
    filter_reno: 'Renovations',
    filter_progress: 'In progress',
    portfolio_manage_photos: 'Manage photos',
    portfolio_manage_active: 'Done editing',
    portfolio_reset_photos: 'Reset all photos',
    portfolio_add_slot: '+ Add slot',
    portfolio_export_json: 'Export JSON',
    portfolio_hint_title: 'Local photo & metadata editor',
    portfolio_hint_body: 'Drop JPG/PNG images straight onto any project card, edit specs via the Edit button, or add a new slot. Changes are saved in your browser and exportable as JSON.',
    slot_edit_btn: 'Edit',
    slot_edit_title_heading: 'Edit project card details',
    slot_edit_save: 'Save changes',
    slot_edit_cancel: 'Cancel',
    slot_edit_name_label: 'Project title',
    slot_edit_loc_label: 'Location',
    slot_edit_cat_label: 'Category',
    slot_edit_area_label: 'Area (m²)',
    slot_edit_dur_label: 'Timeline (mo)',
    slot_edit_energy_label: 'Energy rating / status',
    slot_edit_min_label: 'Budget min (CZK)',
    slot_edit_max_label: 'Budget max (CZK)',
    modal_cta: 'Discuss a similar project',
    modal_close_label: 'Close',

    // Pricing
    pricing_eyebrow: '05 — 2026 PRICE BENCHMARKS',
    pricing_title: 'Czechia market ranges (incl. 12% VAT)',
    pricing_subtitle: 'Transparent reference ranges for planning your 2026 build budget. Final pricing is locked contractually via an itemized bill of quantities.',
    pricing_disclaimer: 'Ranges reflect 2026 Czechia market benchmarks including the reduced 12% residential VAT rate (DPH 12 %) for homes up to 350 m². Land plot, kitchen cabinetry, and loose furniture are excluded.',
    tab_new_build: 'New build',
    tab_renovation: 'Renovation',
    tab_stages: 'Individual stages',
    tab_trades: 'Small jobs',
    pricing_trade_note: 'Small jobs use a separate 2026 guide including 21% VAT. The figure is labour. Tiles, paint, flooring and fittings are quoted separately before the visit.',
    col_service: 'Item / specification',
    col_scope: 'Included scope',
    col_price: 'Estimated range',
    col_note: 'Note',
    aria_pricing_table: 'Indicative price table',
    pricing_scroll_hint: 'The table can be scrolled horizontally',

    // Calculator
    calc_eyebrow: '06 — BUDGET CALCULATOR',
    calc_title: 'Estimate your construction or renovation budget',
    calc_subtitle: 'Choose work type, plot condition, wall technology, and specification tier. Includes live NZÚ 2026 grant estimates and Czech mortgage math.',
    calc_type_label: 'Project type',
    calc_type_new: 'New home build',
    calc_type_reno: 'Renovation',
    calc_plot_label: 'Plot condition',
    plot_flat: 'Flat plot',
    plot_slope: 'Sloped (+9% shell)',
    plot_demo: 'With demolition',
    calc_wall_label: 'Wall technology',
    wall_ceramic: 'Porotherm Profi (1.00×)',
    wall_ytong: 'Ytong Lambda (0.97×)',
    wall_monolith: 'Monolith + clinker (1.08×)',
    calc_area_label: 'Usable floor area',
    calc_tier_label: 'Specification tier',
    calc_addons_label: 'Optional packages',
    addon_project_title: 'Design & Permitting',
    addon_project_desc: 'Architectural plans, engineering drawings, and building permit filing.',
    addon_utilities_title: 'Utility Connections',
    addon_utilities_desc: 'Water, sewer, power connections, and on-plot service trenches.',
    addon_energy_title: 'Heat Pump + Solar PV',
    addon_energy_desc: 'Air-to-water heat pump, buffer tank, and rooftop solar array.',
    addon_exterior_title: 'Exterior & Landscaping',
    addon_exterior_desc: 'Driveway, terrace, perimeter walkway, fencing, and grading.',
    calc_res_eyebrow: 'PRELIMINARY ESTIMATE',
    calc_res_title: 'Projected budget',
    calc_res_per_m2: 'Effective cost per m²',
    calc_res_reserve: 'Recommended reserve (10%)',
    calc_res_duration: 'Estimated duration',
    calc_nzu_label: 'Est. NZÚ 2026 grant',
    calc_nzu_hint: 'Eligible for PENB A / Solar PV',
    calc_mortgage_toggle: 'Mortgage estimator (CZ)',
    mortgage_ltv_label: 'LTV (loan ratio)',
    mortgage_years_label: 'Term (years)',
    mortgage_rate_label: 'Annual rate',
    mortgage_monthly_label: 'Monthly payment',
    mortgage_equity_label: 'Own equity',
    calc_breakdown_title: 'Estimated cost breakdown',
    calc_apply_btn: 'Transfer estimate to inquiry',
    calc_save_compare: 'Compare',
    calc_print_btn: 'Estimate / Print',
    calc_share_btn: 'Share link',
    calc_share_copied: 'Copied!',
    compare_title: 'Compare configurations (up to 3)',
    compare_clear: 'Clear',
    est_modal_eyebrow: 'PRELIMINARY BUDGET ESTIMATE',
    est_modal_title: 'Estimate Sheet — Vertex Renovace s.r.o.',
    est_print_btn: 'Print / PDF',
    est_download_btn: 'Download HTML',

    // FAQ
    faq_eyebrow: '07 — FAQ',
    faq_title: 'Clear terms for building in Czechia',
    faq_subtitle: 'Concise answers to the questions clients ask most often before starting a project.',
    faq_1_q: 'Is the 12% VAT (DPH 12 %) included in the estimate?',
    faq_1_a: 'Yes. Residential construction and renovation in Czechia for houses up to 350 m² qualify for the reduced 12% VAT rate (DPH 12 %). Larger residences or commercial properties carry the standard 21% rate.',
    faq_2_q: 'Why show price ranges instead of a single fixed figure?',
    faq_2_a: 'Actual cost depends on soil conditions, slope, foundation depth, window specs, and interior finish selections. A fixed contractual sum is issued after preparing the itemized bill of quantities.',
    faq_3_q: 'Do you handle building permits and mortgage paperwork?',
    faq_3_a: 'Yes. We manage permitting, utility approvals, and authority sign-offs, and provide bank-ready itemized budgets and stage completion certificates for mortgage drawdowns.',
    faq_4_q: 'How are construction stages billed?',
    faq_4_a: 'Billing follows completed and signed-off milestones defined in the construction contract (smlouva o dílo). Advance payments are restricted to long-lead orders such as windows, trusses, or heat pumps.',
    faq_5_q: 'How much contingency reserve should we plan for?',
    faq_5_a: 'Even with a detailed design package, we recommend keeping a 10% reserve for unforeseen ground conditions, minor layout adjustments during construction, or upgraded finish choices.',

    // Contact
    contact_eyebrow: '08 — CONTACT & INQUIRY',
    contact_title: 'Let’s discuss your plot or renovation project',
    contact_subtitle: 'Send a brief inquiry and our estimator will reach out within one business day to align on scope and next steps.',
    contact_office_label: 'Office',
    contact_ico_label: 'IČO',
    contact_phone_label: 'Phone',
    contact_email_label: 'Email',
    contact_hours_label: 'Business hours',
    contact_hours_val: 'Mon–Fri: 08:30 – 17:30 (by appointment)',
    contact_note: 'On-site plot and property inspections across Prague and Central Bohemia (within 60 km).',
    form_name_label: 'Full name',
    form_name_ph: 'e.g. Martin Svoboda',
    form_phone_label: 'Phone',
    form_phone_ph: '+420 777 000 000',
    form_email_label: 'Email',
    form_email_ph: 'name@example.cz',
    form_loc_label: 'Plot / property location',
    form_loc_ph: 'e.g. Praha-západ, Říčany',
    form_channel_label: 'Preferred channel',
    ch_phone: 'Phone call',
    ch_whatsapp: 'WhatsApp',
    ch_telegram: 'Telegram',
    ch_email: 'Email',
    form_service_label: 'Service of interest',
    srv_opt_turnkey: 'Turnkey home building',
    srv_opt_shell: 'Structural shell (Hrubá stavba)',
    srv_opt_reno: 'Full renovation',
    srv_opt_facade: 'Façade, roof, or MEP',
    srv_opt_consult: 'Consultation / plot inspection',
    srv_opt_tile: 'Tile laying',
    srv_opt_handyman: 'Handyman hour',
    srv_opt_callout: 'Plumber or electrician call-out',
    srv_opt_finish: 'Flooring or painting',
    form_msg_label: 'Project summary',
    form_msg_ph: 'Location, floor area, plot or permit status, target schedule…',
    form_submit: 'Send inquiry',
    form_success_title: 'Request saved in this browser',
    form_success_body: 'We did not send this request to a server. The copy stays in this browser. Download it, or open an email and send it yourself.',
    form_download_brief: 'Download inquiry copy',
    form_mailto: 'Open email',
    form_privacy: 'Your name, phone and email stay in this browser until you send the email yourself.',
    form_err_required: 'Please enter your name, phone number, and a valid email address.',
    form_err_email: 'Please enter a valid email address.',
    form_err_phone: 'Enter a phone number with at least 9 digits.',
    menu_open: 'Open menu',
    menu_close: 'Close menu',
    compare_load: 'Load',
    slot_delete_btn: 'Delete slot',
    slot_deleted_toast: 'Slot deleted:',
    portfolio_empty_title: 'No projects in this category yet.',
    portfolio_empty_reset: 'Show all projects',

    // ARIA labels
    aria_home: 'Vertex Renovace S.R.O. — Home',
    aria_main_nav: 'Main navigation',
    aria_lang_group: 'Language',
    aria_curr_group: 'Currency',
    aria_mobile_nav: 'Mobile navigation',
    aria_budget_bar: 'Budget share by construction phase',
    aria_ba_slider: 'Before and after comparison',
    aria_portfolio_filters: 'Project filter',
    aria_pricing_tabs: 'Pricing categories',
    aria_calc_type: 'Project type',
    aria_calc_plot: 'Plot condition',
    aria_calc_wall: 'Wall structure technology',
    aria_calc_area_range: 'Floor area in square meters',
    aria_calc_area_presets: 'Quick floor area presets',
    aria_calc_summary: 'Estimated budget summary',
    aria_mortgage_rate: 'Mortgage annual interest rate',
    alt_hero_house: 'Vertex Renovace — contemporary PENB A turnkey residence in Prague',
    alt_ba_after: 'After — completed turnkey residence',
    alt_ba_before: 'Before — structural shell phase (hrubá stavba)',
    alt_company_banner: 'Vertex Renovace s.r.o. — Architectural Construction & Renovation',
    form_copy_brief: 'Copy brief',
    form_copied_brief: 'Copied',

    // Footer
    footer_tagline: 'Architectural ground-up home building and complete renovation across Prague and Central Bohemia.',
    footer_nav_title: 'Navigation',
    footer_services_title: 'Services',
    footer_legal_title: 'Company details',
    footer_rights: 'All rights reserved.',
    footer_vat_footer: '2026 benchmark pricing includes 12% VAT (DPH 12 %) for residences up to 350 m².',
    // Cookie
    cookie_title: 'Cookies and Privacy',
    cookie_desc: 'We use cookies for site operation, analytics, and saving your language and calculator settings. By continuing, you accept our',
    cookie_policy: 'privacy policy.',
    cookie_accept: 'Accept all',
    cookie_essential: 'Essential only',

    // Theme
    theme_toggle: 'Switch theme',
    theme_light: 'Switch to light theme',
    theme_dark: 'Switch to dark theme',
    aria_theme_group: 'Theme',

  },
};

const PRICING_DATA = {
  newBuild: [
    {
      featured: false,
      minCzk: 160000,
      maxCzk: 380000,
      unitType: 'project',
      name: {
        ru: 'Проект и инжиниринг',
        cs: 'Projekt a inženýring',
        en: 'Design & Permitting',
      },
      scope: {
        ru: 'Архитектурный эскиз, рабочие чертежи, расчёт сетей, сопровождение stavební povolení',
        cs: 'Studie, dokumentace pro stavební povolení, prováděcí projekt a inženýring',
        en: 'Architectural concept, permit drawings, engineering specs, permit management',
      },
      note: {
        ru: '4–8 мес. согласований',
        cs: '4–8 měs. povolování',
        en: '4–8 mo permitting',
      },
    },
    {
      featured: false,
      minCzk: 2500,
      maxCzk: 3500,
      unitType: 'm2',
      name: {
        ru: 'Фундаментная плита',
        cs: 'Základová deska',
        en: 'Foundation Slab',
      },
      scope: {
        ru: 'Земляные работы, подушка, утепление, армирование, бетонирование, радоновая защита',
        cs: 'Výkopy, podkladní vrstvy, hydroizolace proti radonu, armatura a betonáž',
        en: 'Excavation, sub-base, rebar, poured concrete slab, radon barrier',
      },
      note: {
        ru: 'С DPH 12 % · ровный участок',
        cs: 'Vč. DPH 12 % · rovný pozemek',
        en: 'Incl. 12% VAT · flat plot',
      },
    },
    {
      featured: false,
      minCzk: 19000,
      maxCzk: 27000,
      unitType: 'm2',
      name: {
        ru: 'Коробка дома (Hrubá stavba)',
        cs: 'Hrubá stavba',
        en: 'Structural Shell',
      },
      scope: {
        ru: 'Фундамент, несущие стены, перекрытия, кровля, водостоки и базовый закрытый контур',
        cs: 'Základová deska, zdivo, stropy, krov, střešní krytina a klempířské prvky',
        en: 'Slab, load-bearing masonry, floor decks, roof structure, roofing & gutters',
      },
      note: {
        ru: 'С DPH 12 % · 5–7 мес.',
        cs: 'Vč. DPH 12 % · 5–7 měs.',
        en: 'Incl. 12% VAT · 5–7 mo',
      },
    },
    {
      featured: false,
      minCzk: 33000,
      maxCzk: 42000,
      unitType: 'm2',
      name: {
        ru: 'Дом под отделку (K dokončení)',
        cs: 'Stavba k dokončení',
        en: 'Shell Ready for Finishes',
      },
      scope: {
        ru: 'Закрытая коробка с окнами, утеплением фасада, черновыми сетями, штукатурками и стяжками',
        cs: 'Uzavřená hrubá stavba s okny, fasádou, hrubými rozvody TZB, omítkami a potěry',
        en: 'Weather-tight shell with windows, façade insulation, rough MEP, plasters & screeds',
      },
      note: {
        ru: 'С DPH 12 % · 8–10 мес.',
        cs: 'Vč. DPH 12 % · 8–10 měs.',
        en: 'Incl. 12% VAT · 8–10 mo',
      },
    },
    {
      featured: true,
      minCzk: 42000,
      maxCzk: 52000,
      unitType: 'm2',
      name: {
        ru: 'Дом под ключ — Standard',
        cs: 'Dům na klíč — Standard',
        en: 'Turnkey Home — Standard',
      },
      scope: {
        ru: 'Полный цикл с чистовой отделкой, сантехникой, тёплым полом, дверьми и готовностью к заселению',
        cs: 'Kompletní stavba na klíč včetně podlah, sanity, obkladů, dveří a podlahového vytápění',
        en: 'Complete turnkey delivery with flooring, bathrooms, doors, and underfloor heating',
      },
      note: {
        ru: 'С DPH 12 % · 10–13 мес.',
        cs: 'Vč. DPH 12 % · 10–13 měs.',
        en: 'Incl. 12% VAT · 10–13 mo',
      },
    },
    {
      featured: false,
      minCzk: 52000,
      maxCzk: 65000,
      unitType: 'm2',
      name: {
        ru: 'Дом под ключ — Komfort PENB A',
        cs: 'Dům na klíč — Komfort PENB A',
        en: 'Turnkey Home — Comfort PENB A',
      },
      scope: {
        ru: 'Низкоэнергетический дом PENB A: тепловой насос, рекуперация, улучшенные окна и отделка',
        cs: 'Nízkoenergetický dům PENB A: tepelné čerpadlo, rekuperace, trojskla a vyšší standard',
        en: 'Low-energy PENB A spec: heat pump, HRV ventilation, upgraded glazing & finishes',
      },
      note: {
        ru: 'С DPH 12 % · 11–14 мес.',
        cs: 'Vč. DPH 12 % · 11–14 měs.',
        en: 'Incl. 12% VAT · 11–14 mo',
      },
    },
    {
      featured: false,
      minCzk: 65000,
      maxCzk: 80000,
      unitType: 'm2',
      name: {
        ru: 'Дом под ключ — Premium / Pasivní',
        cs: 'Dům na klíč — Premium / Pasivní',
        en: 'Turnkey Home — Premium / Passive',
      },
      scope: {
        ru: 'Пассивный стандарт, blower-door тест, солнечные панели (FVE), умный дом и дизайн-отделка',
        cs: 'Pasivní standard, blower-door test, příprava / FVE, chytrá domácnost a prémiové materiály',
        en: 'Passive-house envelope, blower-door certified, solar PV, smart home & architectural finishes',
      },
      note: {
        ru: 'С DPH 12 % · 13–16 мес.',
        cs: 'Vč. DPH 12 % · 13–16 měs.',
        en: 'Incl. 12% VAT · 13–16 mo',
      },
    },
  ],

  renovation: [
    {
      featured: false,
      minCzk: 3500,
      maxCzk: 7000,
      unitType: 'm2',
      name: {
        ru: 'Косметическое обновление',
        cs: 'Kosmetická obnova',
        en: 'Cosmetic Refresh',
      },
      scope: {
        ru: 'Малярные работы, замена напольных покрытий, освещение, мелкий ремонт без переноса сетей',
        cs: 'Malby, výměna podlahových krytin, svítidla a drobné opravy bez zásahu do rozvodů',
        en: 'Painting, flooring replacement, lighting updates, minor repairs without MEP changes',
      },
      note: {
        ru: 'С DPH 12 % · 1–2 мес.',
        cs: 'Vč. DPH 12 % · 1–2 měs.',
        en: 'Incl. 12% VAT · 1–2 mo',
      },
    },
    {
      featured: false,
      minCzk: 8500,
      maxCzk: 14500,
      unitType: 'm2',
      name: {
        ru: 'Средняя реконструкция',
        cs: 'Střední rekonstrukce',
        en: 'Mid-Level Renovation',
      },
      scope: {
        ru: 'Частичная замена электрики и сантехники, ремонт санузлов, новые штукатурки, двери и полы',
        cs: 'Částečná výměna elektro a vody, nová koupelna, omítky, podlahy a interiérové dveře',
        en: 'Partial electrical/plumbing upgrades, updated bathrooms, plasters, flooring & doors',
      },
      note: {
        ru: 'С DPH 12 % · 2–4 мес.',
        cs: 'Vč. DPH 12 % · 2–4 měs.',
        en: 'Incl. 12% VAT · 2–4 mo',
      },
    },
    {
      featured: true,
      minCzk: 16000,
      maxCzk: 30000,
      unitType: 'm2',
      name: {
        ru: 'Полная реконструкция под ключ',
        cs: 'Kompletní rekonstrukce na klíč',
        en: 'Complete Turnkey Renovation',
      },
      scope: {
        ru: 'Демонтаж, перепланировка, полная замена всех сетей TZB, отопление, окна и чистовая отделка',
        cs: 'Bourací práce, změna dispozic, kompletní rozvody TZB, vytápění, okna a čistý interiér',
        en: 'Strip-out, new layout, full MEP & heating replacement, windows and turnkey interior',
      },
      note: {
        ru: 'С DPH 12 % · 4–7 мес.',
        cs: 'Vč. DPH 12 % · 4–7 měs.',
        en: 'Incl. 12% VAT · 4–7 mo',
      },
    },
    {
      featured: false,
      minCzk: 24000,
      maxCzk: 38000,
      unitType: 'm2',
      name: {
        ru: 'Капитальная / сложная реконструкция',
        cs: 'Náročná rekonstrukce',
        en: 'Heavy Structural Renovation',
      },
      scope: {
        ru: 'Усиление фундаментов и стен, гидроизоляция, пристройки, новая кровля и исторические объекты',
        cs: 'Statické zajištění, podřezání a hydroizolace, přístavby, krov a památkově citlivé obnovy',
        en: 'Underpinning, structural steel, waterproofing, extensions, new roof & heritage houses',
      },
      note: {
        ru: 'С DPH 12 % · 6–10 мес.',
        cs: 'Vč. DPH 12 % · 6–10 měs.',
        en: 'Incl. 12% VAT · 6–10 mo',
      },
    },
  ],

  stages: [
    {
      featured: false,
      minCzk: 1900,
      maxCzk: 2900,
      unitType: 'm2_facade',
      name: {
        ru: 'Утепление и фасад ETICS',
        cs: 'Zateplení a fasáda ETICS',
        en: 'ETICS Façade Insulation',
      },
      scope: {
        ru: 'Леса, утеплитель EPS / минвата 160–200 мм, армирование, силиконовая декоративная штукатурка',
        cs: 'Lešení, EPS / minerální vata 160–200 mm, stěrka s perlinkou a silikonová omítka',
        en: 'Scaffolding, 160–200 mm EPS/mineral wool, mesh basecoat & silicone finish plaster',
      },
      note: {
        ru: 'С DPH 12 % · подходит под дотации',
        cs: 'Vč. DPH 12 % · NZÚ způsobilé',
        en: 'Incl. 12% VAT · NZÚ grant eligible',
      },
    },
    {
      featured: false,
      minCzk: 400000,
      maxCzk: 580000,
      unitType: 'complex',
      name: {
        ru: 'Кровля и стропильная система (~130 м²)',
        cs: 'Střecha a krov (~130 m²)',
        en: 'Roof & Timber Truss (~130 m²)',
      },
      scope: {
        ru: 'Монтаж стропил, диффузионная мембрана, контробрешётка, черепица, желоба и подшивка',
        cs: 'Tesařský krov, pojistná hydroizolace, laťování, krytina, okapy a podbití',
        en: 'Timber truss framing, breathable membrane, battens, roof tiles, gutters & soffits',
      },
      note: {
        ru: 'Для дома ~130 м² пятна',
        cs: 'Pro plochu střechy ~130 m²',
        en: 'Sized for ~130 m² roof area',
      },
    },
    {
      featured: false,
      minCzk: 280000,
      maxCzk: 460000,
      unitType: 'complex',
      name: {
        ru: 'Тепловой насос + тёплый пол',
        cs: 'Tepelné čerpadlo + podlahové vytápění',
        en: 'Heat Pump + Underfloor Heating',
      },
      scope: {
        ru: 'Насос воздух–вода, коллекторы, укладка контуров водяного тёплого пола, запуск и настройка',
        cs: 'TČ vzduch–voda, rozdělovače, pokládka teplovodního podlahového vytápění a regulace',
        en: 'Air-to-water heat pump, manifolds, hydronic floor loops & system commissioning',
      },
      note: {
        ru: 'С DPH 12 % · без стоимости FVE',
        cs: 'Vč. DPH 12 % · bez FVE',
        en: 'Incl. 12% VAT · excludes PV',
      },
    },
    {
      featured: false,
      minCzk: 180000,
      maxCzk: 400000,
      unitType: 'complex',
      name: {
        ru: 'Инженерные подключения на участке',
        cs: 'Inženýrské přípojky',
        en: 'Site Utility Connections',
      },
      scope: {
        ru: 'Траншеи, вводы воды, канализации, электричества, ревизионные колодцы и обратная засыпка',
        cs: 'Výkopy, přípojka vody, kanalizace a elektřiny, šachty, revize a zásyp',
        en: 'Trenching, water/sewer/power hookups, inspection shafts, tests & backfill',
      },
      note: {
        ru: 'Зависит от удалённости сетей',
        cs: 'Dle vzdálenosti od sítí',
        en: 'Depends on tie-in distance',
      },
    },
    {
      featured: false,
      minCzk: 250000,
      maxCzk: 600000,
      unitType: 'complex',
      name: {
        ru: 'Благоустройство участка',
        cs: 'Venkovní úpravy',
        en: 'Exterior & Landscaping',
      },
      scope: {
        ru: 'Парковочная площадка, дорожки, терраса, отмостка, базовое ограждение и планировка грунта',
        cs: 'Parkovací stání, chodníky, terasa, okapový chodník, oplocení a terénní úpravy',
        en: 'Parking pad, walkways, terrace, perimeter gravel strip, fencing & final grading',
      },
      note: {
        ru: 'По индивидуальному объёму',
        cs: 'Dle rozsahu a materiálů',
        en: 'Scaled by plot & materials',
      },
    },
  ],

  trades: [
    {
      featured: true,
      minCzk: 650,
      maxCzk: 950,
      unitType: 'hour',
      name: {
        ru: 'Муж на час',
        cs: 'Hodinový manžel',
        en: 'Handyman hour',
      },
      scope: {
        ru: 'Сборка, крепёж, регулировка дверей и фурнитуры, мелкий ремонт без проекта',
        cs: 'Montáž, kotvení, seřízení dveří a kování, drobné opravy bez projektu',
        en: 'Assembly, fixings, door and hardware adjustment, small repairs with no design package',
      },
      note: {
        ru: 'DPH 21 % · минимум 2 часа · материал отдельно',
        cs: 'DPH 21 % · minimum 2 hodiny · materiál zvlášť',
        en: '21% VAT · 2-hour minimum · materials extra',
      },
    },
    {
      featured: true,
      minCzk: 550,
      maxCzk: 950,
      unitType: 'm2',
      name: {
        ru: 'Кладка напольной плитки',
        cs: 'Pokládka dlažby',
        en: 'Floor tile laying',
      },
      scope: {
        ru: 'Подготовка основания, клей, укладка, резка и затирка. Плитка заказчика или по закупке',
        cs: 'Příprava podkladu, lepidlo, pokládka, řezání a spárování. Dlažba zákazníka nebo náš nákup',
        en: 'Subfloor prep, adhesive, laying, cutting and grouting. Your tiles or ours',
      },
      note: {
        ru: 'DPH 21 % · только работа',
        cs: 'DPH 21 % · pouze práce',
        en: '21% VAT · labour only',
      },
    },
    {
      featured: false,
      minCzk: 700,
      maxCzk: 1200,
      unitType: 'm2',
      name: {
        ru: 'Облицовка стен плиткой',
        cs: 'Obklad stěn',
        en: 'Wall tiling',
      },
      scope: {
        ru: 'Санузел, кухонный фартук, ниши: раскладка, резка под углом и затирка',
        cs: 'Koupelna, kuchyňská zástěna, niky: rozměření, řezy a spárování',
        en: 'Bathroom, splashback and niches: setting out, cuts and grouting',
      },
      note: {
        ru: 'DPH 21 % · только работа',
        cs: 'DPH 21 % · pouze práce',
        en: '21% VAT · labour only',
      },
    },
    {
      featured: false,
      minCzk: 280,
      maxCzk: 480,
      unitType: 'm2',
      name: {
        ru: 'Ламинат и винил',
        cs: 'Plovoucí podlaha a vinyl',
        en: 'Laminate and vinyl',
      },
      scope: {
        ru: 'Подложка и укладка плавающим способом, плинтус по договорённости',
        cs: 'Podložka a plovoucí pokládka, lišty podle dohody',
        en: 'Underlay and floating lay, skirtings by agreement',
      },
      note: {
        ru: 'DPH 21 % · покрытие отдельно',
        cs: 'DPH 21 % · krytina zvlášť',
        en: '21% VAT · flooring extra',
      },
    },
    {
      featured: false,
      minCzk: 220,
      maxCzk: 420,
      unitType: 'm2',
      name: {
        ru: 'Малярные работы',
        cs: 'Malířské práce',
        en: 'Painting',
      },
      scope: {
        ru: 'Грунтовка, локальная шпаклёвка и два слоя краски по стенам и потолку',
        cs: 'Penetrace, lokální tmelení a dva nátěry stěn a stropu',
        en: 'Primer, local filling and two coats on walls and ceilings',
      },
      note: {
        ru: 'DPH 21 % · краска отдельно',
        cs: 'DPH 21 % · barva zvlášť',
        en: '21% VAT · paint extra',
      },
    },
    {
      featured: false,
      minCzk: 850,
      maxCzk: 1400,
      unitType: 'hour',
      name: {
        ru: 'Сантехник по вызову',
        cs: 'Instalatér na výjezd',
        en: 'Plumber call-out',
      },
      scope: {
        ru: 'Смеситель, сифон, унитаз, локальная протечка и мелкие подключения',
        cs: 'Baterie, sifon, WC, lokální únik a drobná připojení',
        en: 'Tap, trap, toilet, a local leak and small connections',
      },
      note: {
        ru: 'DPH 21 % · минимум 1 час · материал отдельно',
        cs: 'DPH 21 % · minimum 1 hodina · materiál zvlášť',
        en: '21% VAT · 1-hour minimum · materials extra',
      },
    },
    {
      featured: false,
      minCzk: 850,
      maxCzk: 1400,
      unitType: 'hour',
      name: {
        ru: 'Электрик по вызову',
        cs: 'Elektrikář na výjezd',
        en: 'Electrician call-out',
      },
      scope: {
        ru: 'Розетка, светильник, автомат и диагностика без проекта всей сети',
        cs: 'Zásuvka, svítidlo, jistič a diagnostika bez projektu celé sítě',
        en: 'Socket, light, breaker and fault finding, not a full network design',
      },
      note: {
        ru: 'DPH 21 % · минимум 1 час · материал отдельно',
        cs: 'DPH 21 % · minimum 1 hodina · materiál zvlášť',
        en: '21% VAT · 1-hour minimum · materials extra',
      },
    },
  ],
};

function i18n_readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function i18n_writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

const I18N_NUMBER_FORMATTER = new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 0 });

function i18n_formatNumber(value) {
  return I18N_NUMBER_FORMATTER
    .format(Math.round(value))
    .replace(/[\u00a0\u202f ]/g, '\u00a0');
}

function i18n_convertFromCzk(czkAmount) {
  const numeric = Number(czkAmount) || 0;
  return state.currency === 'EUR' ? numeric / EXCHANGE_RATE_EUR : numeric;
}

function i18n_getCurrencySymbol() {
  return state.currency === 'EUR' ? '€' : 'Kč';
}

function getAreaUnit() {
  return state.lang === 'ru' ? 'м²' : 'm²';
}

function t(key) {
  const currentPack = TRANSLATIONS[state.lang] || TRANSLATIONS.ru;
  if (Object.prototype.hasOwnProperty.call(currentPack, key)) {
    return currentPack[key];
  }
  if (Object.prototype.hasOwnProperty.call(TRANSLATIONS.ru, key)) {
    return TRANSLATIONS.ru[key];
  }
  return key;
}

function formatMoney(czkAmount) {
  const converted = Math.round(i18n_convertFromCzk(czkAmount));
  return `${i18n_formatNumber(converted)}\u00a0${i18n_getCurrencySymbol()}`;
}

function formatRange(minCzk, maxCzk, unitSuffix = '') {
  const minVal = Math.round(i18n_convertFromCzk(minCzk));
  const maxVal = Math.round(i18n_convertFromCzk(maxCzk));
  const sym = i18n_getCurrencySymbol();

  let suffix = '';
  if (unitSuffix) {
    suffix = /^[\s/]/.test(unitSuffix) ? unitSuffix : ` ${unitSuffix}`;
  }

  if (minVal === maxVal) {
    return `${i18n_formatNumber(minVal)}\u00a0${sym}${suffix}`;
  }

  return `${i18n_formatNumber(minVal)}\u00a0– ${i18n_formatNumber(maxVal)}\u00a0${sym}${suffix}`;
}

function i18n_getPricingUnitSuffix(unitType) {
  const area = getAreaUnit();
  switch (unitType) {
  case 'm2':
    return ` / ${area}`;
  case 'm2_facade':
    if (state.lang === 'cs') return ` / ${area} fasády`;
    if (state.lang === 'en') return ` / ${area} façade`;
    return ` / ${area} фасада`;
  case 'project':
    if (state.lang === 'cs') return ' / projekt';
    if (state.lang === 'en') return ' / project';
    return ' / проект';
  case 'complex':
    if (state.lang === 'cs') return ' / komplet';
    if (state.lang === 'en') return ' / package';
    return ' / комплекс';
  case 'hour':
    if (state.lang === 'cs') return ' / hod';
    if (state.lang === 'en') return ' / hour';
    return ' / час';
  default:
    return '';
  }
}

function i18n_tradeUnitLabel(unit) {
  if (unit === 'hour') {
    if (state.lang === 'cs') return 'hod';
    if (state.lang === 'en') return 'hour';
    return 'час';
  }
  return getAreaUnit();
}

function i18n_updatePriceBadges() {
  if (typeof document === 'undefined') return;
  const area = getAreaUnit();
  const fromLabel = t('srv_from_label');

  document.querySelectorAll('[data-price-badge]').forEach((el) => {
    const key = el.getAttribute('data-price-badge');
    const trade = I18N_TRADE_BADGE_PRICES_CZK[key];
    if (trade) {
      el.textContent = `${fromLabel} ${formatMoney(trade.amount)} / ${i18n_tradeUnitLabel(trade.unit)}`;
      return;
    }
    const amount = I18N_SERVICE_BADGE_PRICES_CZK[key];
    if (typeof amount === 'number') {
      el.textContent = `${fromLabel} ${formatMoney(amount)} / ${area}`;
    }
  });

  const heroPrice = document.getElementById('hero-starting-price');
  if (heroPrice) {
    heroPrice.textContent = `${formatMoney(I18N_SERVICE_BADGE_PRICES_CZK.turnkey)}/${area}`;
  }
}

function i18n_updateToggleStates() {
  if (typeof document === 'undefined') return;

  I18N_SUPPORTED_LANGS.forEach((code) => {
    const btn = document.getElementById(`lang-${code}`);
    if (btn) {
      const isActive = state.lang === code;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    }
  });

  const currMap = { CZK: 'curr-czk', EUR: 'curr-eur' };
  I18N_SUPPORTED_CURRENCIES.forEach((code) => {
    const btn = document.getElementById(currMap[code]);
    if (btn) {
      const isActive = state.currency === code;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    }
  });

  const tabMap = {
    newBuild: 'tab-new-build',
    renovation: 'tab-renovation',
    stages: 'tab-stages',
    trades: 'tab-trades',
  };
  I18N_SUPPORTED_TABS.forEach((key) => {
    const btn = document.getElementById(tabMap[key]);
    if (btn) {
      const isActive = state.activePricingTab === key;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    }
  });
}

function i18n_applyTranslations() {
  if (typeof document === 'undefined') return;

  document.documentElement.lang = state.lang;
  document.title = t('meta_title');

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', t('meta_desc'));
  } // Open Graph & Twitter
  const ogTitle = document.getElementById('meta-og-title');
  if (ogTitle) ogTitle.setAttribute('content', t('meta_title'));

  const ogDesc = document.getElementById('meta-og-desc');
  if (ogDesc) ogDesc.setAttribute('content', t('meta_desc'));

  const ogLocale = document.getElementById('meta-og-locale');
  if (ogLocale) {
    const localeMap = { ru: 'ru_RU', cs: 'cs_CZ', en: 'en_US' };
    ogLocale.setAttribute('content', localeMap[state.lang] || 'ru_RU');
  }

  const canonical = document.getElementById('link-canonical');
  if (canonical) {
    const langSuffix = state.lang !== 'ru' ? '?lang=' + state.lang : '';
    canonical.setAttribute('href', 'https://vertex-renovace.vercel.app/' + langSuffix);
  }

  const twTitle = document.getElementById('meta-twitter-title');
  if (twTitle) twTitle.setAttribute('content', t('meta_title'));

  const twDesc = document.getElementById('meta-twitter-desc');
  if (twDesc) twDesc.setAttribute('content', t('meta_desc'));

  // JSON-LD structured data
  const jsonLd = document.getElementById('json-ld');
  if (jsonLd) {
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'HomeAndConstructionBusiness',
      name: t('meta_title').split(' — ')[0],
      url: 'https://vertex-renovace.vercel.app/' + (state.lang !== 'ru' ? '?lang=' + state.lang : ''),
      image: 'https://vertex-renovace.vercel.app/assets/brand/brand-banner.jpg',
      logo: 'https://vertex-renovace.vercel.app/assets/brand/logo-emblem.png',
      description: t('meta_desc'),
      telephone: '+420228885490',
      email: 'info@vertexrenovace.cz',
      priceRange: '',
      areaServed: [
        { '@type': 'City', name: 'Praha' },
        { '@type': 'AdministrativeArea', name: 'Středočeský kraj' },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jindřicha Plachty 596/8',
        addressLocality: 'Praha 5',
        postalCode: '150 00',
        addressCountry: 'CZ',
      },
    };
    jsonLd.textContent = JSON.stringify(ld, null, 2);
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) {
      el.textContent = t(key);
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key && 'placeholder' in el) {
      el.placeholder = t(key);
    }
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria-label');
    if (!key) return;
    const pack = TRANSLATIONS[state.lang] || TRANSLATIONS.ru;
    if (
      Object.prototype.hasOwnProperty.call(pack, key) ||
      Object.prototype.hasOwnProperty.call(TRANSLATIONS.ru, key)
    ) {
      el.setAttribute('aria-label', t(key));
    }
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.getAttribute('data-i18n-alt');
    if (key) {
      el.setAttribute('alt', t(key));
    }
  });

  const areaUnit = getAreaUnit();
  document.querySelectorAll('[data-area-unit]').forEach((el) => {
    el.textContent = areaUnit;
  });
  document.querySelectorAll('[data-area-val]').forEach((el) => {
    const val = el.getAttribute('data-area-val');
    if (val) el.textContent = `${val}\u00a0${areaUnit}`;
  });
  document.querySelectorAll('[data-area-preset]').forEach((el) => {
    const val = el.getAttribute('data-area-preset');
    if (val) el.textContent = `${val}\u00a0${areaUnit}`;
  });

  // Runs last: the generic `data-i18n-aria-label` pass above would otherwise
  // overwrite the action-specific label with the generic one.
  i18n_syncThemeToggle();
}

function i18n_dispatchLocaleChange() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('vertex:localechange', { detail: { ...state } }));
}

function renderPricingTable() {
  if (typeof document === 'undefined') return;
  const tbody = document.getElementById('pricing-table-body');
  if (!tbody) return;

  const rows = PRICING_DATA[state.activePricingTab] || PRICING_DATA.newBuild;
  const lang = state.lang;

  const fragment = document.createDocumentFragment();
  rows.forEach((item) => {
    const tr = document.createElement('tr');
    tr.setAttribute('role', 'row');
    if (item.featured) {
      tr.className = 'row-featured';
    }

    const tdName = document.createElement('td');
    tdName.className = 'col-service-cell';
    tdName.setAttribute('role', 'rowheader');
    const nameSpan = document.createElement('span');
    nameSpan.className = 'service-name';
    nameSpan.textContent = item.name[lang] || item.name.ru;
    tdName.appendChild(nameSpan);

    const tdScope = document.createElement('td');
    tdScope.className = 'col-scope-cell';
    tdScope.setAttribute('role', 'cell');
    tdScope.dataset.label = t('col_scope');
    tdScope.textContent = item.scope[lang] || item.scope.ru;

    const tdPrice = document.createElement('td');
    tdPrice.className = 'col-price-cell price-cell';
    tdPrice.setAttribute('role', 'cell');
    tdPrice.dataset.label = t('col_price');
    tdPrice.textContent = formatRange(item.minCzk, item.maxCzk, i18n_getPricingUnitSuffix(item.unitType));

    const tdNote = document.createElement('td');
    tdNote.className = 'col-note-cell';
    tdNote.setAttribute('role', 'cell');
    tdNote.dataset.label = t('col_note');
    tdNote.textContent = item.note[lang] || item.note.ru;

    tr.appendChild(tdName);
    tr.appendChild(tdScope);
    tr.appendChild(tdPrice);
    tr.appendChild(tdNote);
    fragment.appendChild(tr);
  });

  tbody.replaceChildren(fragment);

  const tradesOn = state.activePricingTab === 'trades';
  const tradeNote = document.getElementById('pricing-trade-note');
  const houseNote = document.getElementById('pricing-house-note');
  if (tradeNote) tradeNote.classList.toggle('hidden', !tradesOn);
  if (houseNote) houseNote.classList.toggle('hidden', tradesOn);
}

function setLanguage(lang) {
  if (!I18N_SUPPORTED_LANGS.includes(lang) || state.lang === lang) return;
  state.lang = lang;
  i18n_writeStorage(I18N_STORAGE_KEYS.lang, lang);
  i18n_updateToggleStates();
  i18n_applyTranslations();
  i18n_updatePriceBadges();
  renderPricingTable();
  i18n_dispatchLocaleChange();
}

function setCurrency(curr) {
  if (!I18N_SUPPORTED_CURRENCIES.includes(curr) || state.currency === curr) return;
  state.currency = curr;
  i18n_writeStorage(I18N_STORAGE_KEYS.currency, curr);
  i18n_updateToggleStates();
  i18n_updatePriceBadges();
  renderPricingTable();
  i18n_dispatchLocaleChange();
}

function setPricingTab(tabKey) {
  if (!I18N_SUPPORTED_TABS.includes(tabKey)) return;
  const changed = state.activePricingTab !== tabKey;
  state.activePricingTab = tabKey;
  i18n_updateToggleStates();
  renderPricingTable();
  if (!changed || typeof document === 'undefined') return;
  const wrap = document.querySelector('.pricing-table-wrap');
  if (!wrap) return;
  wrap.classList.remove('is-refresh');
  void wrap.offsetWidth;
  wrap.classList.add('is-refresh');
}

function i18n_wireCookieBanner() {
  if (typeof document === 'undefined') return;
  const banner = document.getElementById('cookie-banner');
  const acceptBtn = document.getElementById('cookie-accept');
  const essentialBtn = document.getElementById('cookie-accept-essential');
  const storageKey = 'vertex_cookie_consent';

  if (!banner || !acceptBtn || !essentialBtn) return;

  const saved = i18n_readStorage(storageKey);
  if (saved) {
    banner.classList.add('hidden');
    return;
  }

  // The banner is fixed to the bottom of the viewport, so the document needs
  // a matching padding to keep the last section reachable.
  const syncBodyOffset = () => {
    const body = document.body;
    if (!body) return;
    body.style.paddingBottom = banner.classList.contains('hidden')
      ? ''
      : `${banner.offsetHeight}px`;
  };

  const previouslyFocused = document.activeElement;
  const dismiss = (level) => {
    i18n_writeStorage(storageKey, level);
    banner.classList.add('hidden');
    syncBodyOffset();
    if (
      previouslyFocused &&
      previouslyFocused !== document.body &&
      typeof previouslyFocused.focus === 'function' &&
      previouslyFocused.isConnected
    ) {
      previouslyFocused.focus();
    }
  };

  banner.classList.remove('hidden');
  syncBodyOffset();
  acceptBtn.focus();

  acceptBtn.addEventListener('click', () => dismiss('all'));
  essentialBtn.addEventListener('click', () => dismiss('essential'));

  // Esc dismisses the banner; same effect as choosing essential-only cookies.
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || banner.classList.contains('hidden')) return;
    dismiss('essential');
  });

  window.addEventListener('resize', syncBodyOffset);
}

function setTheme(theme) {
  if (!['dark', 'light'].includes(theme) || state.theme === theme) return;
  state.theme = theme;
  i18n_writeStorage(I18N_STORAGE_KEYS.theme, theme);
  document.documentElement.setAttribute('data-theme', theme);
  i18n_syncThemeToggle();
  i18n_dispatchLocaleChange();
}

/*
   The theme switch shows a sun/moon icon, so its accessible name has to
   describe the *action* ("switch to light theme"), not the current state.
*/
function i18n_syncThemeToggle() {
  if (typeof document === 'undefined') return;
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;
  const isLight = state.theme === 'light';
  toggle.classList.toggle('active', isLight);
  toggle.setAttribute('aria-label', t(isLight ? 'theme_dark' : 'theme_light'));
}

function initTheme() {
  if (typeof document === 'undefined') return;
  const saved = i18n_readStorage(I18N_STORAGE_KEYS.theme);
  if (saved && ['dark', 'light'].includes(saved)) {
    state.theme = saved;
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    state.theme = 'light';
  }
  document.documentElement.setAttribute('data-theme', state.theme);
  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => setTheme(state.theme === 'dark' ? 'light' : 'dark'));
  }
  i18n_syncThemeToggle();
}

function initI18n() {
  const savedLang = i18n_readStorage(I18N_STORAGE_KEYS.lang);
  const savedCurrency = i18n_readStorage(I18N_STORAGE_KEYS.currency);

  if (savedLang && I18N_SUPPORTED_LANGS.includes(savedLang)) {
    state.lang = savedLang;
  }
  if (savedCurrency && I18N_SUPPORTED_CURRENCIES.includes(savedCurrency)) {
    state.currency = savedCurrency;
  }

  if (typeof window !== 'undefined' && window.location.search) {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    const paramCurr = (params.get('curr') || '').toUpperCase();
    if (paramLang && I18N_SUPPORTED_LANGS.includes(paramLang)) {
      state.lang = paramLang;
      i18n_writeStorage(I18N_STORAGE_KEYS.lang, paramLang);
    }
    if (paramCurr && I18N_SUPPORTED_CURRENCIES.includes(paramCurr)) {
      state.currency = paramCurr;
      i18n_writeStorage(I18N_STORAGE_KEYS.currency, paramCurr);
    }
  }

  i18n_updateToggleStates();
  i18n_applyTranslations();
  i18n_updatePriceBadges();
  renderPricingTable();
  initTheme();
  i18n_dispatchLocaleChange();
}
i18n_wireCookieBanner();

// === js/calculator.js ===
const CALC_MIN_AREA = 40;
const CALC_MAX_AREA = 350;
const CALC_DEFAULT_AREA = 130;
const CALC_MAX_COMPARE = 3;
const CALC_COMPARE_STORAGE_KEY = 'vertex_compare_v2';

const CALC_COLORS = {
  shell: '#C6A15A',
  engineering: '#8E8B84',
  interior: '#A89878',
  exterior: '#8C7344',
  project: '#5C5852',
};

const CALC_WALL_MULTIPLIERS = {
  ceramic: 1.0,
  ytong: 0.97,
  monolith: 1.08,
};

const CALC_PLOT_OPTIONS = {
  flat: { id: 'plot-flat', shellFactor: 1.0, extraMinCzk: 0, extraMaxCzk: 0, extraMonths: 0 },
  slope: { id: 'plot-slope', shellFactor: 1.09, extraMinCzk: 0, extraMaxCzk: 0, extraMonths: 0 },
  demolition: { id: 'plot-demolition', shellFactor: 1.0, extraMinCzk: 220000, extraMaxCzk: 420000, extraMonths: 1 },
};

const CALC_WALL_BTN_IDS = {
  ceramic: 'wall-ceramic',
  ytong: 'wall-ytong',
  monolith: 'wall-monolith',
};

const CALC_TIERS = {
  'new-build': [
    {
      id: 'shell',
      minPerM2: 19000,
      maxPerM2: 27000,
      minMonths: 5,
      maxMonths: 7,
      shares: { shell: 78, engineering: 12, interior: 0, exterior: 0, project: 10 },
      title: {
        ru: 'Коробка (Hrubá stavba)',
        cs: 'Hrubá stavba',
        en: 'Structural Shell',
      },
      desc: {
        ru: 'Плита, стены, перекрытия, кровля',
        cs: 'Deska, zdivo, stropy, krov a krytina',
        en: 'Slab, masonry, floor decks & roof',
      },
    },
    {
      id: 'finish_ready',
      minPerM2: 33000,
      maxPerM2: 42000,
      minMonths: 8,
      maxMonths: 10,
      shares: { shell: 55, engineering: 25, interior: 12, exterior: 0, project: 8 },
      title: {
        ru: 'Под отделку (K dokončení)',
        cs: 'Stavba k dokončení',
        en: 'Ready for Finishes',
      },
      desc: {
        ru: 'Закрытый контур, окна, сети, стяжки',
        cs: 'Okna, fasáda, hrubé rozvody a potěry',
        en: 'Airtight shell, windows, rough MEP & screeds',
      },
    },
    {
      id: 'standard',
      minPerM2: 42000,
      maxPerM2: 52000,
      minMonths: 10,
      maxMonths: 13,
      shares: { shell: 45, engineering: 20, interior: 18, exterior: 10, project: 7 },
      title: {
        ru: 'Под ключ\u00a0— Standard',
        cs: 'Dům na klíč Standard',
        en: 'Turnkey Standard',
      },
      desc: {
        ru: 'Полный цикл, готов к заселению',
        cs: 'Kompletní provedení včetně interiérů',
        en: 'Complete build ready to move in',
      },
    },
    {
      id: 'comfort',
      minPerM2: 52000,
      maxPerM2: 65000,
      minMonths: 11,
      maxMonths: 14,
      shares: { shell: 43, engineering: 23, interior: 18, exterior: 9, project: 7 },
      title: {
        ru: 'Komfort PENB A',
        cs: 'Komfort PENB A',
        en: 'Comfort PENB A',
      },
      desc: {
        ru: 'Тёплый контур, насос, рекуперация',
        cs: 'Nízkoenergetický standard PENB A',
        en: 'Low-energy envelope, heat pump & HRV',
      },
    },
    {
      id: 'passive',
      minPerM2: 65000,
      maxPerM2: 80000,
      minMonths: 13,
      maxMonths: 16,
      shares: { shell: 41, engineering: 26, interior: 17, exterior: 9, project: 7 },
      title: {
        ru: 'Premium\u00a0/ Pasivní',
        cs: 'Premium\u00a0/ Pasivní',
        en: 'Premium\u00a0/ Passive',
      },
      desc: {
        ru: 'Пассивный дом, FVE, умный дом',
        cs: 'Pasivní standard, blower-door a FVE',
        en: 'Passive spec, blower-door & smart home',
      },
    },
  ],
  renovation: [
    {
      id: 'cosmetic',
      minPerM2: 3500,
      maxPerM2: 7000,
      minMonths: 1,
      maxMonths: 2,
      shares: { shell: 8, engineering: 10, interior: 75, exterior: 0, project: 7 },
      title: {
        ru: 'Косметическая обнова',
        cs: 'Kosmetická obnova',
        en: 'Cosmetic Refresh',
      },
      desc: {
        ru: 'Покраска, полы, свет без сноса',
        cs: 'Malby, podlahy a drobné opravy',
        en: 'Painting, flooring & light updates',
      },
    },
    {
      id: 'medium',
      minPerM2: 8500,
      maxPerM2: 14500,
      minMonths: 2,
      maxMonths: 4,
      shares: { shell: 20, engineering: 26, interior: 46, exterior: 0, project: 8 },
      title: {
        ru: 'Средняя реконструкция',
        cs: 'Střední rekonstrukce',
        en: 'Mid-Level Renovation',
      },
      desc: {
        ru: 'Обновление сетей, санузлов и отделки',
        cs: 'Částečné rozvody, koupelna, povrchy',
        en: 'Targeted MEP, baths & fresh finishes',
      },
    },
    {
      id: 'complete',
      minPerM2: 16000,
      maxPerM2: 30000,
      minMonths: 4,
      maxMonths: 7,
      shares: { shell: 28, engineering: 28, interior: 32, exterior: 5, project: 7 },
      title: {
        ru: 'Полная реконструкция',
        cs: 'Kompletní rekonstrukce',
        en: 'Complete Renovation',
      },
      desc: {
        ru: 'Перепланировка, все сети и отделка',
        cs: 'Nové dispozice, rozvody a interiér',
        en: 'Full gut, new layout, MEP & finishes',
      },
    },
    {
      id: 'heavy',
      minPerM2: 24000,
      maxPerM2: 38000,
      minMonths: 6,
      maxMonths: 10,
      shares: { shell: 38, engineering: 25, interior: 24, exterior: 6, project: 7 },
      title: {
        ru: 'Капитальная\u00a0/ сложная',
        cs: 'Náročná rekonstrukce',
        en: 'Heavy Structural',
      },
      desc: {
        ru: 'Усиление конструкций, кровля, пристройки',
        cs: 'Statika, hydroizolace, krov a přístavby',
        en: 'Structural steel, waterproofing & roof',
      },
    },
  ],
};

const CALC_ADDONS = {
  project: {
    checkboxId: 'addon-project',
    priceId: 'addon-project-price',
    bucket: 'project',
    rates: {
      'new-build': { min: 160000, max: 380000, extraMinMonths: 1, extraMaxMonths: 2 },
      renovation: { min: 65000, max: 180000, extraMinMonths: 0, extraMaxMonths: 1 },
    },
  },
  utilities: {
    checkboxId: 'addon-utilities',
    priceId: 'addon-utilities-price',
    bucket: 'engineering',
    rates: {
      'new-build': { min: 180000, max: 400000, extraMinMonths: 0, extraMaxMonths: 1 },
      renovation: { min: 180000, max: 400000, extraMinMonths: 0, extraMaxMonths: 1 },
    },
  },
  energy: {
    checkboxId: 'addon-energy',
    priceId: 'addon-energy-price',
    bucket: 'engineering',
    rates: {
      'new-build': { min: 320000, max: 580000, extraMinMonths: 0, extraMaxMonths: 1 },
      renovation: { min: 320000, max: 580000, extraMinMonths: 0, extraMaxMonths: 1 },
    },
  },
  exterior: {
    checkboxId: 'addon-exterior',
    priceId: 'addon-exterior-price',
    bucket: 'exterior',
    rates: {
      'new-build': { min: 250000, max: 600000, extraMinMonths: 0, extraMaxMonths: 1 },
      renovation: { min: 250000, max: 600000, extraMinMonths: 0, extraMaxMonths: 1 },
    },
  },
};

const CALC_TEXT = {
  ru: {
    monthsUnit: 'мес.',
    yearsUnit: 'лет',
    perMonthSuffix: '/мес.',
    vatNote: 'В расчёт включена сниженная ставка DPH 12 % для жилых домов до 350 м². Не включены: земельный участок, кухня и отдельная мебель, административные пошлины.',
    breakdownAria: 'Структура бюджета по этапам строительства',
    bucketsNew: {
      shell: 'Фундамент и коробка',
      engineering: 'Инженерные системы (TZB)',
      interior: 'Чистовая отделка',
      exterior: 'Участок и наружные работы',
      project: 'Проект и технадзор',
    },
    bucketsReno: {
      shell: 'Демонтаж и конструктив',
      engineering: 'Инженерные системы (TZB)',
      interior: 'Чистовая отделка',
      exterior: 'Фасад и наружные работы',
      project: 'Проект и надзор',
    },
    addonsLabel: {
      project: 'Проект и инжиниринг',
      utilities: 'Инженерные подключения',
      energy: 'Тепловой насос + ФВЭ',
      exterior: 'Благоустройство участка',
    },
    modeLabel: {
      'new-build': 'Строительство дома',
      renovation: 'Реконструкция',
    },
    plotLabel: {
      flat: 'Ровный участок',
      slope: 'Участок с уклоном (+9%)',
      demolition: 'Со сносом объекта',
    },
    wallLabel: {
      ceramic: 'Porotherm Profi (1.00×)',
      ytong: 'Ytong Lambda (0.97×)',
      monolith: 'Монолит + клинкер (1.08×)',
    },
    nzuEligibleHint: 'Ориентир программы Nová zelená úsporám 2026',
    nzuUnavailableHint: 'Доступно для PENB A / FVE',
    compareRemove: 'Удалить',
    comparePerM2: 'За м²',
    compareNzu: 'NZÚ',
    compareMortgage: 'Ипотека',
    compareTerm: 'Срок',
    compareNone: '—',
    estRefLabel: 'Номер расчёта',
    estDateLabel: 'Дата',
    estSpecHeading: 'Выбранные параметры',
    estScheduleHeading: (count) => {
      const word = count === 1 ? 'этап' : (count >= 2 && count <= 4 ? 'этапа' : 'этапов');
      return `График поэтапного финансирования (${count} ${word})`;
    },
    estColStage: 'Этап',
    estColShare: 'Доля',
    estColAmount: 'Ориентир суммы',
    estRowMode: 'Тип проекта',
    estRowTier: 'Стандарт исполнения',
    estRowArea: 'Полезная площадь',
    estRowPlot: 'Состояние участка',
    estRowWall: 'Технология стен',
    estRowAddons: 'Дополнительные пакеты',
    estRowDuration: 'Ориентировочный срок',
    estRowPerM2: 'Эффективная цена',
    estRowReserve: 'Рекомендуемый резерв (10 %)',
    estRowTotal: 'Итоговый ориентир (с DPH 12 %)',
    estRowNzu: 'Ориентир дотации NZÚ 2026',
    estRowMortgage: 'Ипотека (среднее значение)',
    estNoAddons: 'Не выбраны',
    estDisclaimer: 'Документ носит предварительный информационный характер и не является публичной офертой. Итоговая цена фиксируется в договоре подряда (smlouva o dílo) на основании детального položkový rozpočet. Ставка DPH 12 % применима к жилым объектам площадью до 350 м².',
    summaryTitle: 'Расчёт из калькулятора',
    summaryLine: ({ mode, tier, area, unit, plot, wall, addons, range, duration, reserve, nzu, mortgage }) => {
      const techPart = wall ? `\nСтены: ${wall}` : '';
      const addonsPart = addons.length ? `\nОпции: ${addons.join(', ')}` : '';
      const nzuPart = nzu ? `\nNZÚ 2026 (ориентир): ${nzu}` : '';
      const mortPart = mortgage ? `\nИпотека: ${mortgage}` : '';
      return `${mode} · ${tier} · ${area} ${unit}\nУчасток: ${plot}${techPart}${addonsPart}\nОриентир бюджета: ${range} (с DPH 12 %)\nРезерв 10 %: ${reserve} · Срок: ${duration}${nzuPart}${mortPart}`;
    },
    summaryBanner: ({ mode, tier, area, unit, range }) =>
      `Расчёт перенесён: ${mode} · ${tier} · ${area} ${unit} — ${range}`,
  },
  cs: {
    monthsUnit: 'měs.',
    yearsUnit: 'let',
    perMonthSuffix: '/měs.',
    vatNote: 'V odhadu je zahrnuta snížená sazba DPH 12 % pro rodinné domy do 350 m². Nezahrnuje pozemek, kuchyňskou linku, volný nábytek ani správní poplatky.',
    breakdownAria: 'Struktura rozpočtu po etapách stavby',
    bucketsNew: {
      shell: 'Základová deska a hrubá stavba',
      engineering: 'Rozvody a technologie (TZB)',
      interior: 'Dokončovací práce a interiér',
      exterior: 'Venkovní úpravy a pozemek',
      project: 'Projekt a dozor',
    },
    bucketsReno: {
      shell: 'Bourání a konstrukční práce',
      engineering: 'Rozvody a technologie (TZB)',
      interior: 'Dokončovací práce a interiér',
      exterior: 'Fasáda a venkovní práce',
      project: 'Projekt a dozor',
    },
    addonsLabel: {
      project: 'Projekt a inženýring',
      utilities: 'Inženýrské přípojky',
      energy: 'Tepelné čerpadlo + FVE',
      exterior: 'Venkovní úpravy',
    },
    modeLabel: {
      'new-build': 'Novostavba domu',
      renovation: 'Rekonstrukce',
    },
    plotLabel: {
      flat: 'Rovný pozemek',
      slope: 'Svažitý pozemek (+9%)',
      demolition: 'S demolicí objektu',
    },
    wallLabel: {
      ceramic: 'Porotherm Profi (1.00×)',
      ytong: 'Ytong Lambda (0.97×)',
      monolith: 'Monolit + klinker (1.08×)',
    },
    nzuEligibleHint: 'Odhad programu Nová zelená úsporám 2026',
    nzuUnavailableHint: 'Dostupné pro PENB A / FVE',
    compareRemove: 'Odstranit',
    comparePerM2: 'Za m²',
    compareNzu: 'NZÚ',
    compareMortgage: 'Hypotéka',
    compareTerm: 'Termín',
    compareNone: '—',
    estRefLabel: 'Číslo odhadu',
    estDateLabel: 'Datum',
    estSpecHeading: 'Zvolené parametry',
    estScheduleHeading: (count) => {
      const word = count === 1 ? 'etapa' : (count >= 2 && count <= 4 ? 'etapy' : 'etap');
      return `Etapový platební harmonogram (${count} ${word})`;
    },
    estColStage: 'Etapa',
    estColShare: 'Podíl',
    estColAmount: 'Orientační částka',
    estRowMode: 'Typ zakázky',
    estRowTier: 'Standard provedení',
    estRowArea: 'Užitná plocha',
    estRowPlot: 'Stav pozemku',
    estRowWall: 'Technologie zdiva',
    estRowAddons: 'Volitelné balíčky',
    estRowDuration: 'Orientační doba',
    estRowPerM2: 'Efektivní cena za m²',
    estRowReserve: 'Doporučená rezerva (10 %)',
    estRowTotal: 'Celkový odhad (vč. DPH 12 %)',
    estRowNzu: 'Odhad dotace NZÚ 2026',
    estRowMortgage: 'Hypotéka (střední hodnota)',
    estNoAddons: 'Nezvoleno',
    estDisclaimer: 'Tento dokument má orientační informativní charakter a nepředstavuje závaznou nabídku. Konečná cena je stanovena ve smlouvě o dílo na základě detailního položkového rozpočtu. Sazba DPH 12 % platí pro obytné stavby do 350 m².',
    summaryTitle: 'Přenesený odhad z kalkulačky',
    summaryLine: ({ mode, tier, area, unit, plot, wall, addons, range, duration, reserve, nzu, mortgage }) => {
      const techPart = wall ? `\nZdivo: ${wall}` : '';
      const addonsPart = addons.length ? `\nBalíčky: ${addons.join(', ')}` : '';
      const nzuPart = nzu ? `\nNZÚ 2026 (odhad): ${nzu}` : '';
      const mortPart = mortgage ? `\nHypotéka: ${mortgage}` : '';
      return `${mode} · ${tier} · ${area} ${unit}\nPozemek: ${plot}${techPart}${addonsPart}\nOdhad rozpočtu: ${range} (vč. DPH 12 %)\nRezerva 10 %: ${reserve} · Doba: ${duration}${nzuPart}${mortPart}`;
    },
    summaryBanner: ({ mode, tier, area, unit, range }) =>
      `Přenesený odhad: ${mode} · ${tier} · ${area} ${unit} — ${range}`,
  },
  en: {
    monthsUnit: 'mo',
    yearsUnit: 'yr',
    perMonthSuffix: '/mo',
    vatNote: 'Includes reduced 12% residential VAT (DPH 12 %) for houses up to 350 m². Excludes land plot, kitchen cabinetry, loose furniture, and municipal permit fees.',
    breakdownAria: 'Estimated budget breakdown by construction stage',
    bucketsNew: {
      shell: 'Foundation & structural shell',
      engineering: 'Mechanical & electrical (MEP)',
      interior: 'Interior finishes',
      exterior: 'Site & exterior works',
      project: 'Design & supervision',
    },
    bucketsReno: {
      shell: 'Strip-out & structure',
      engineering: 'Mechanical & electrical (MEP)',
      interior: 'Interior finishes',
      exterior: 'Façade & exterior works',
      project: 'Design & supervision',
    },
    addonsLabel: {
      project: 'Design & Permitting',
      utilities: 'Utility Connections',
      energy: 'Heat Pump + Solar PV',
      exterior: 'Exterior & Landscaping',
    },
    modeLabel: {
      'new-build': 'New home build',
      renovation: 'Renovation',
    },
    plotLabel: {
      flat: 'Flat plot',
      slope: 'Sloped plot (+9%)',
      demolition: 'With demolition',
    },
    wallLabel: {
      ceramic: 'Porotherm Profi (1.00×)',
      ytong: 'Ytong Lambda (0.97×)',
      monolith: 'Monolith + clinker (1.08×)',
    },
    nzuEligibleHint: 'Estimated Nová zelená úsporám 2026 grant',
    nzuUnavailableHint: 'Available for PENB A / Solar PV',
    compareRemove: 'Remove',
    comparePerM2: 'Per m²',
    compareNzu: 'NZÚ',
    compareMortgage: 'Mortgage',
    compareTerm: 'Term',
    compareNone: '—',
    estRefLabel: 'Reference',
    estDateLabel: 'Date',
    estSpecHeading: 'Selected specification',
    estScheduleHeading: (count) => `Stage payment schedule (${count} ${count === 1 ? 'stage' : 'stages'})`,
    estColStage: 'Stage',
    estColShare: 'Share',
    estColAmount: 'Estimated range',
    estRowMode: 'Project type',
    estRowTier: 'Specification tier',
    estRowArea: 'Usable floor area',
    estRowPlot: 'Plot condition',
    estRowWall: 'Wall technology',
    estRowAddons: 'Optional packages',
    estRowDuration: 'Estimated timeline',
    estRowPerM2: 'Effective cost per m²',
    estRowReserve: 'Recommended reserve (10%)',
    estRowTotal: 'Total estimate (incl. 12% VAT)',
    estRowNzu: 'Est. NZÚ 2026 grant',
    estRowMortgage: 'Mortgage (midpoint)',
    estNoAddons: 'None selected',
    estDisclaimer: 'This sheet is a preliminary estimate for planning purposes only and does not constitute a binding offer. Final fixed pricing is agreed in the construction contract (smlouva o dílo) based on an itemized bill of quantities. The 12% VAT rate applies to residences up to 350 m².',
    summaryTitle: 'Transferred calculator estimate',
    summaryLine: ({ mode, tier, area, unit, plot, wall, addons, range, duration, reserve, nzu, mortgage }) => {
      const techPart = wall ? `\nWalls: ${wall}` : '';
      const addonsPart = addons.length ? `\nAdd-ons: ${addons.join(', ')}` : '';
      const nzuPart = nzu ? `\nNZÚ 2026 (est.): ${nzu}` : '';
      const mortPart = mortgage ? `\nMortgage: ${mortgage}` : '';
      return `${mode} · ${tier} · ${area} ${unit}\nPlot: ${plot}${techPart}${addonsPart}\nProjected budget: ${range} (incl. 12% VAT)\n10% reserve: ${reserve} · Timeline: ${duration}${nzuPart}${mortPart}`;
    },
    summaryBanner: ({ mode, tier, area, unit, range }) =>
      `Estimate attached: ${mode} · ${tier} · ${area} ${unit} — ${range}`,
  },
};

const calc_state = {
  mode: 'new-build',
  area: CALC_DEFAULT_AREA,
  plot: 'flat',
  wall: 'ceramic',
  selectedTier: {
    'new-build': 'standard',
    renovation: 'complete',
  },
  mortgageOpen: false,
  mortgage: {
    ltv: 80,
    years: 25,
    rate: 4.3,
  },
  hasAppliedSummary: false,
  estModalOpen: false,
  estLastFocused: null,
  estPrevBodyOverflow: '',
  shareTimer: null,
  initialized: false,
};

let calc_compareItems = [];

function calc_scrollBehavior() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';
}

function calc_trapModalFocus(event, modal) {
  if (event.key !== 'Tab' || !modal) return;
  const focusables = Array.from(
    modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  ).filter((el) => el.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function calc_getText() {
  return CALC_TEXT[state.lang] || CALC_TEXT.ru;
}

function calc_esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function calc_clampArea(value) {
  if (value === null || value === undefined || String(value).trim() === '') return CALC_DEFAULT_AREA;
  const num = Number(value);
  if (!Number.isFinite(num)) return CALC_DEFAULT_AREA;
  return Math.min(CALC_MAX_AREA, Math.max(CALC_MIN_AREA, Math.round(num)));
}

function calc_getActiveTier(mode = calc_state.mode, tierId = null) {
  const list = CALC_TIERS[mode] || CALC_TIERS['new-build'];
  const targetId = tierId || calc_state.selectedTier[mode];
  return list.find((item) => item.id === targetId) || list[0];
}

function calc_getSelectedAddonKeys() {
  if (typeof document === 'undefined') return [];
  return Object.keys(CALC_ADDONS).filter((key) => {
    const el = document.getElementById(CALC_ADDONS[key].checkboxId);
    return Boolean(el && el.checked);
  });
}

function calc_readCompareStorage() {
  try {
    const raw = window.localStorage.getItem(CALC_COMPARE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, CALC_MAX_COMPARE) : [];
  } catch {
    return [];
  }
}

function calc_writeCompareStorage() {
  try {
    if (calc_compareItems.length === 0) {
      window.localStorage.removeItem(CALC_COMPARE_STORAGE_KEY);
    } else {
      window.localStorage.setItem(CALC_COMPARE_STORAGE_KEY, JSON.stringify(calc_compareItems));
    }
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

function calc_computeMortgage(midTotalCzk, ltv = calc_state.mortgage.ltv, years = calc_state.mortgage.years, annualRate = calc_state.mortgage.rate) {
  const safeMid = Math.max(0, Number(midTotalCzk) || 0);
  const loan = safeMid * (ltv / 100);
  const r = (annualRate / 100) / 12;
  const n = years * 12;
  const monthly = n > 0
    ? (r > 0 ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n)
    : 0;

  const totalRounded = Math.round(safeMid);
  const loanCzk = Math.round(loan);
  const equityCzk = Math.max(0, totalRounded - loanCzk);

  return {
    loanCzk,
    equityCzk,
    monthlyCzk: Math.round(monthly),
  };
}

function calc_computeNzu(mode, tierId, selectedAddons) {
  const hasEnergy = selectedAddons.includes('energy');
  if (mode === 'new-build') {
    if (tierId === 'passive') return { min: 420000, max: 535000 };
    if (tierId === 'comfort' || hasEnergy) return { min: 220000, max: 380000 };
    return { min: 0, max: 0 };
  }
  if ((tierId === 'heavy' || tierId === 'complete') && hasEnergy) {
    return { min: 280000, max: 550000 };
  }
  if (tierId === 'medium' && hasEnergy) {
    return { min: 160000, max: 260000 };
  }
  return { min: 0, max: 0 };
}

function calc_allocateIntegerPercentages(items) {
  const total = items.reduce((sum, item) => sum + item.mid, 0);
  if (total <= 0) return items.map((item) => ({ ...item, pct: 0 }));

  const exact = items.map((item, idx) => {
    const raw = (item.mid / total) * 100;
    const floor = Math.floor(raw);
    return { idx, floor, rem: raw - floor };
  });

  const remaining = 100 - exact.reduce((sum, e) => sum + e.floor, 0);
  exact.sort((a, b) => b.rem - a.rem);
  for (let i = 0; i < remaining; i += 1) {
    exact[i % exact.length].floor += 1;
  }

  const pctByIdx = new Map(exact.map((e) => [e.idx, e.floor]));
  return items.map((item, idx) => ({ ...item, pct: pctByIdx.get(idx) || 0 }));
}

function calc_computeEstimate(override = null) {
  const mode = override?.mode || calc_state.mode;
  const area = override?.area ?? calc_state.area;
  const plot = override?.plot || calc_state.plot;
  const wall = override?.wall || calc_state.wall;
  const selectedAddons = override?.addons || calc_getSelectedAddonKeys();
  const tier = calc_getActiveTier(mode, override?.tierId || null);

  const baseMin = area * tier.minPerM2;
  const baseMax = area * tier.maxPerM2;

  const bucketKeys = ['shell', 'engineering', 'interior', 'exterior', 'project'];
  const buckets = {};
  bucketKeys.forEach((key) => {
    const share = (tier.shares[key] || 0) / 100;
    buckets[key] = {
      key,
      color: CALC_COLORS[key],
      min: baseMin * share,
      max: baseMax * share,
    };
  });

  // Apply wall technology multiplier to shell bucket in new-build mode only
  if (mode === 'new-build') {
    const wallMult = CALC_WALL_MULTIPLIERS[wall] ?? 1.0;
    buckets.shell.min *= wallMult;
    buckets.shell.max *= wallMult;
  }

  // Apply plot condition adjustment to shell bucket
  const plotSpec = CALC_PLOT_OPTIONS[plot] || CALC_PLOT_OPTIONS.flat;
  if (plotSpec.shellFactor !== 1.0) {
    buckets.shell.min *= plotSpec.shellFactor;
    buckets.shell.max *= plotSpec.shellFactor;
  }
  buckets.shell.min += plotSpec.extraMinCzk;
  buckets.shell.max += plotSpec.extraMaxCzk;

  let minMonths = tier.minMonths + plotSpec.extraMonths;
  let maxMonths = tier.maxMonths + plotSpec.extraMonths;

  selectedAddons.forEach((addonKey) => {
    const addon = CALC_ADDONS[addonKey];
    if (!addon) return;
    const rate = addon.rates[mode];
    if (!rate) return;
    minMonths += rate.extraMinMonths;
    maxMonths += rate.extraMaxMonths;
    buckets[addon.bucket].min += rate.min;
    buckets[addon.bucket].max += rate.max;
  });

  let totalMin = 0;
  let totalMax = 0;
  bucketKeys.forEach((key) => {
    totalMin += buckets[key].min;
    totalMax += buckets[key].max;
  });

  const nonZeroBuckets = bucketKeys
    .map((key) => buckets[key])
    .filter((b) => b.max > 0)
    .map((b) => ({
      ...b,
      min: Math.round(b.min),
      max: Math.round(b.max),
      mid: (b.min + b.max) / 2,
    }));

  const breakdown = calc_allocateIntegerPercentages(nonZeroBuckets);
  const nzu = calc_computeNzu(mode, tier.id, selectedAddons);
  const midTotal = (totalMin + totalMax) / 2;
  const mortgage = calc_computeMortgage(midTotal);

  return {
    mode,
    plot,
    wall,
    tier,
    area,
    selectedAddons,
    totalMin: Math.round(totalMin),
    totalMax: Math.round(totalMax),
    perM2Min: Math.round(totalMin / (area > 0 ? area : 1)),
    perM2Max: Math.round(totalMax / (area > 0 ? area : 1)),
    reserveMin: Math.round(totalMin * 0.1),
    reserveMax: Math.round(totalMax * 0.1),
    minMonths,
    maxMonths,
    breakdown,
    nzu,
    mortgage,
  };
}

function calc_makeRefCode(estimate) {
  const sig = `${estimate.mode}|${estimate.area}|${estimate.tier.id}|${estimate.plot}|${estimate.wall}|${estimate.selectedAddons.slice().sort().join(',')}`;
  let hash = 2166136261;
  for (let i = 0; i < sig.length; i += 1) {
    hash ^= sig.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const num = String((hash >>> 0) % 9000 + 1000);
  return `VR-2026-${num}`;
}

function calc_updateModeButtons() {
  const newBtn = document.getElementById('calc-type-new');
  const renoBtn = document.getElementById('calc-type-reno');
  if (newBtn) {
    const isNew = calc_state.mode === 'new-build';
    newBtn.classList.toggle('active', isNew);
    newBtn.setAttribute('aria-pressed', String(isNew));
  }
  if (renoBtn) {
    const isReno = calc_state.mode === 'renovation';
    renoBtn.classList.toggle('active', isReno);
    renoBtn.setAttribute('aria-pressed', String(isReno));
  }
}

function calc_updatePlotButtons() {
  Object.entries(CALC_PLOT_OPTIONS).forEach(([key, spec]) => {
    const btn = document.getElementById(spec.id);
    if (btn) {
      const isActive = calc_state.plot === key;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    }
  });
}

function calc_updateWallGroup() {
  const group = document.getElementById('calc-wall-group');
  if (group) {
    group.classList.toggle('hidden', calc_state.mode === 'renovation');
  }
  Object.entries(CALC_WALL_BTN_IDS).forEach(([key, id]) => {
    const btn = document.getElementById(id);
    if (btn) {
      const isActive = calc_state.wall === key;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    }
  });
}

function calc_updateAreaPresets() {
  document.querySelectorAll('[data-area-preset]').forEach((btn) => {
    const preset = Number(btn.getAttribute('data-area-preset'));
    const isActive = preset === calc_state.area;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

function calc_renderTiers() {
  const container = document.getElementById('calc-tiers');
  if (!container) return;

  const lang = state.lang;
  const txt = calc_getText();
  const areaUnit = getAreaUnit();
  const activeTierId = calc_getActiveTier().id;
  const fragment = document.createDocumentFragment();

  CALC_TIERS[calc_state.mode].forEach((tier) => {
    const isActive = tier.id === activeTierId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = isActive ? 'tier-card active' : 'tier-card';
    btn.setAttribute('data-tier', tier.id);
    btn.setAttribute('aria-pressed', String(isActive));

    const header = document.createElement('span');
    header.className = 'tier-card-header';

    const title = document.createElement('span');
    title.className = 'tier-card-title';
    title.textContent = tier.title[lang] || tier.title.ru;

    const duration = document.createElement('span');
    duration.className = 'tier-card-duration';
    duration.textContent = `${tier.minMonths}–${tier.maxMonths} ${txt.monthsUnit}`;

    header.appendChild(title);
    header.appendChild(duration);

    const desc = document.createElement('span');
    desc.className = 'tier-card-desc';
    desc.textContent = tier.desc[lang] || tier.desc.ru;

    const price = document.createElement('span');
    price.className = 'tier-card-price';
    price.textContent = formatRange(tier.minPerM2, tier.maxPerM2, `/${areaUnit}`);

    btn.appendChild(header);
    btn.appendChild(desc);
    btn.appendChild(price);

    btn.addEventListener('click', () => {
      calc_state.selectedTier[calc_state.mode] = tier.id;
      calc_renderTiers();
      recalculate();
    });

    fragment.appendChild(btn);
  });

  container.replaceChildren(fragment);
}

function calc_updateAddonLabels() {
  Object.values(CALC_ADDONS).forEach((addon) => {
    const priceEl = document.getElementById(addon.priceId);
    const rate = addon.rates[calc_state.mode];
    if (priceEl && rate) {
      priceEl.textContent = `+ ${formatRange(rate.min, rate.max)}`;
    }
    const checkbox = document.getElementById(addon.checkboxId);
    if (checkbox) {
      const card = checkbox.closest('label');
      if (card) {
        card.classList.toggle('checked', checkbox.checked);
      }
    }
  });
}

function calc_renderBreakdown(breakdown) {
  const container = document.getElementById('calc-breakdown-bars');
  if (!container) return;

  const txt = calc_getText();
  const labels = calc_state.mode === 'new-build' ? txt.bucketsNew : txt.bucketsReno;

  const bar = document.createElement('div');
  bar.className = 'breakdown-bar';
  bar.setAttribute('role', 'img');
  bar.setAttribute('aria-label', txt.breakdownAria);

  const legend = document.createElement('div');
  legend.className = 'breakdown-legend';

  breakdown.forEach((seg) => {
    const labelText = labels[seg.key] || seg.key;
    const formattedRange = formatRange(seg.min, seg.max);

    const segEl = document.createElement('div');
    segEl.className = 'breakdown-seg';
    segEl.style.width = `${seg.pct}%`;
    segEl.style.backgroundColor = seg.color;
    segEl.title = `${labelText}: ${seg.pct}% (${formattedRange})`;
    bar.appendChild(segEl);

    const row = document.createElement('div');
    row.className = 'breakdown-row';

    const left = document.createElement('span');
    left.className = 'breakdown-label';

    const dot = document.createElement('span');
    dot.className = 'breakdown-dot';
    dot.style.backgroundColor = seg.color;

    const name = document.createElement('span');
    name.className = 'breakdown-name';
    name.textContent = labelText;

    const pct = document.createElement('span');
    pct.className = 'breakdown-pct';
    pct.textContent = `${seg.pct}%`;

    left.appendChild(dot);
    left.appendChild(name);
    left.appendChild(pct);

    const amount = document.createElement('span');
    amount.className = 'breakdown-amount';
    amount.textContent = formattedRange;

    row.appendChild(left);
    row.appendChild(amount);
    legend.appendChild(row);
  });

  container.replaceChildren(bar, legend);
}

function calc_renderNzu(nzu) {
  const txt = calc_getText();
  const box = document.getElementById('calc-nzu-box');
  const valEl = document.getElementById('calc-result-nzu');
  const hintEl = box ? box.querySelector('.calc-nzu-hint') : null;

  const eligible = nzu.min > 0 && nzu.max > 0;
  if (box) {
    box.classList.toggle('nzu-eligible', eligible);
  }
  if (valEl) {
    valEl.textContent = eligible ? formatRange(nzu.min, nzu.max) : '—';
  }
  if (hintEl) {
    hintEl.textContent = eligible ? txt.nzuEligibleHint : (t('calc_nzu_hint') || txt.nzuUnavailableHint);
  }
}

function calc_renderMortgage(mortgage) {
  const txt = calc_getText();
  const rateValEl = document.getElementById('mortgage-rate-val');
  const monthlyEl = document.getElementById('mortgage-monthly-val');
  const equityEl = document.getElementById('mortgage-equity-val');

  if (rateValEl) {
    rateValEl.textContent = `${calc_state.mortgage.rate.toFixed(1)}%`;
  }
  if (monthlyEl) {
    monthlyEl.textContent = `${formatMoney(mortgage.monthlyCzk)}${txt.perMonthSuffix}`;
  }
  if (equityEl) {
    equityEl.textContent = formatMoney(mortgage.equityCzk);
  }
}

function calc_renderCompareTray() {
  const tray = document.getElementById('calc-compare-tray');
  const grid = document.getElementById('calc-compare-grid');
  if (!tray || !grid) return;

  if (calc_compareItems.length === 0) {
    tray.classList.add('hidden');
    grid.replaceChildren();
    return;
  }

  tray.classList.remove('hidden');
  const txt = calc_getText();
  const lang = state.lang;
  const unit = getAreaUnit();
  const curEst = calc_computeEstimate();
  const activeSig = `${curEst.mode}|${curEst.area}|${curEst.tier.id}|${curEst.plot}|${curEst.wall}|${[...curEst.selectedAddons].sort().join(',')}`;
  const fragment = document.createDocumentFragment();

  calc_compareItems.forEach((item) => {
    const tier = calc_getActiveTier(item.mode, item.tierId);
    const est = calc_computeEstimate({
      mode: item.mode,
      area: item.area,
      tierId: item.tierId,
      plot: item.plot,
      wall: item.wall,
      addons: Array.isArray(item.addons) ? item.addons : [],
    });
    const mort = calc_computeMortgage(
      (est.totalMin + est.totalMax) / 2,
      item.ltv ?? calc_state.mortgage.ltv,
      item.years ?? calc_state.mortgage.years,
      item.rate ?? calc_state.mortgage.rate,
    );

    const card = document.createElement('article');
    card.className = item.sig === activeSig ? 'compare-card is-current' : 'compare-card';
    card.setAttribute('data-compare-id', item.id);

    const header = document.createElement('div');
    header.className = 'compare-card-head';

    const titleWrap = document.createElement('div');
    const title = document.createElement('strong');
    title.className = 'compare-card-title';
    title.textContent = `${tier.title[lang] || tier.title.ru}`;
    const meta = document.createElement('span');
    meta.className = 'compare-card-meta';
    const techSuffix = item.mode === 'new-build' ? ` · ${txt.wallLabel[item.wall] || item.wall}` : '';
    meta.textContent = `${item.area} ${unit} · ${txt.plotLabel[item.plot] || item.plot}${techSuffix}`;
    titleWrap.appendChild(title);
    titleWrap.appendChild(meta);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'compare-remove';
    removeBtn.setAttribute('aria-label', txt.compareRemove);
    removeBtn.textContent = '×';
    removeBtn.addEventListener('click', () => {
      calc_compareItems = calc_compareItems.filter((entry) => entry.id !== item.id);
      calc_writeCompareStorage();
      calc_renderCompareTray();
    });

    header.appendChild(titleWrap);
    header.appendChild(removeBtn);

    const total = document.createElement('div');
    total.className = 'compare-card-total';
    total.textContent = formatRange(est.totalMin, est.totalMax);

    const list = document.createElement('dl');
    list.className = 'compare-card-metrics';

    const rows = [
      [txt.comparePerM2, formatRange(est.perM2Min, est.perM2Max, `/${unit}`)],
      [txt.compareNzu, est.nzu.min > 0 ? formatRange(est.nzu.min, est.nzu.max) : txt.compareNone],
      [txt.compareMortgage, `${formatMoney(mort.monthlyCzk)}${txt.perMonthSuffix}`],
      [txt.compareTerm, `${est.minMonths}–${est.maxMonths} ${txt.monthsUnit}`],
    ];

    rows.forEach(([k, v]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      dt.textContent = k;
      const dd = document.createElement('dd');
      dd.textContent = v;
      row.appendChild(dt);
      row.appendChild(dd);
      list.appendChild(row);
    });

    const actions = document.createElement('div');
    actions.className = 'compare-card-actions';

    const loadBtn = document.createElement('button');
    loadBtn.type = 'button';
    loadBtn.className = 'compare-load';
    loadBtn.textContent = t('compare_load');
    loadBtn.addEventListener('click', () => {
      if (item.ltv) {
        calc_state.mortgage.ltv = Number(item.ltv) || calc_state.mortgage.ltv;
        const ltvEl = document.getElementById('mortgage-ltv');
        if (ltvEl) ltvEl.value = String(calc_state.mortgage.ltv);
      }
      if (item.years) {
        calc_state.mortgage.years = Number(item.years) || calc_state.mortgage.years;
        const yearsEl = document.getElementById('mortgage-years');
        if (yearsEl) yearsEl.value = String(calc_state.mortgage.years);
      }
      if (item.rate) {
        calc_state.mortgage.rate = Number(item.rate) || calc_state.mortgage.rate;
        const rateEl = document.getElementById('mortgage-rate');
        if (rateEl) rateEl.value = String(calc_state.mortgage.rate);
      }
      applyPresetConfig({
        mode: item.mode,
        area: item.area,
        tier: item.tierId,
        plot: item.plot,
        wall: item.wall,
        addons: Array.isArray(item.addons) ? [...item.addons] : [],
      });
    });

    actions.appendChild(loadBtn);

    card.appendChild(header);
    card.appendChild(total);
    card.appendChild(list);
    card.appendChild(actions);
    fragment.appendChild(card);
  });

  grid.replaceChildren(fragment);
}

function calc_pinCurrentToCompare() {
  const est = calc_computeEstimate();
  const addonsSorted = [...est.selectedAddons].sort();
  const sig = `${est.mode}|${est.area}|${est.tier.id}|${est.plot}|${est.wall}|${addonsSorted.join(',')}`;

  const item = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    sig,
    mode: est.mode,
    area: est.area,
    tierId: est.tier.id,
    plot: est.plot,
    wall: est.wall,
    addons: addonsSorted,
    ltv: calc_state.mortgage.ltv,
    years: calc_state.mortgage.years,
    rate: calc_state.mortgage.rate,
  };

  // Deduplicate identical signature so users get distinct comparisons
  calc_compareItems = calc_compareItems.filter((entry) => entry.sig !== sig);
  calc_compareItems.push(item);
  if (calc_compareItems.length > CALC_MAX_COMPARE) {
    calc_compareItems = calc_compareItems.slice(calc_compareItems.length - CALC_MAX_COMPARE);
  }

  calc_writeCompareStorage();
  calc_renderCompareTray();

  const tray = document.getElementById('calc-compare-tray');
  if (tray) {
    tray.scrollIntoView({ behavior: calc_scrollBehavior(), block: 'nearest' });
  }
}

function calc_buildEstimateSheetMarkup(estimate, options = {}) {
  const standalone = Boolean(options.standalone);
  const txt = calc_getText();
  const lang = state.lang;
  const unit = getAreaUnit();
  const labels = estimate.mode === 'new-build' ? txt.bucketsNew : txt.bucketsReno;
  const refCode = calc_makeRefCode(estimate);
  const dateLocale = lang === 'cs' ? 'cs-CZ' : (lang === 'en' ? 'en-GB' : 'ru-RU');
  const todayStr = new Intl.DateTimeFormat(dateLocale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  const addonText = estimate.selectedAddons.length
    ? estimate.selectedAddons.map((k) => txt.addonsLabel[k] || k).join(', ')
    : txt.estNoAddons;

  const specRows = [
    { label: txt.estRowMode, val: txt.modeLabel[estimate.mode] },
    { label: txt.estRowTier, val: estimate.tier.title[lang] || estimate.tier.title.ru },
    { label: txt.estRowArea, val: `${estimate.area} ${unit}` },
    { label: txt.estRowPlot, val: txt.plotLabel[estimate.plot] || estimate.plot },
  ];
  if (estimate.mode === 'new-build') {
    specRows.push({ label: txt.estRowWall, val: txt.wallLabel[estimate.wall] || estimate.wall });
  }
  specRows.push(
    { label: txt.estRowAddons, val: addonText },
    { label: txt.estRowDuration, val: `${estimate.minMonths}–${estimate.maxMonths} ${txt.monthsUnit}` },
    { label: txt.estRowPerM2, val: formatRange(estimate.perM2Min, estimate.perM2Max, `/${unit}`) },
    { label: txt.estRowReserve, val: formatRange(estimate.reserveMin, estimate.reserveMax) },
    { label: txt.estRowTotal, val: formatRange(estimate.totalMin, estimate.totalMax), isTotal: true },
    { label: txt.estRowNzu, val: estimate.nzu.min > 0 ? formatRange(estimate.nzu.min, estimate.nzu.max) : txt.compareNone },
    {
      label: txt.estRowMortgage,
      val: `${formatMoney(estimate.mortgage.monthlyCzk)}${txt.perMonthSuffix} (LTV ${calc_state.mortgage.ltv}%, ${calc_state.mortgage.years}\u00a0${txt.yearsUnit}, ${calc_state.mortgage.rate.toFixed(1)}%)`,
    },
  );

  const specRowsHtml = specRows
    .map(({ label, val, isTotal }) => {
      const cls = isTotal ? ' class="estimate-row-total"' : '';
      return `<tr${cls}><th>${calc_esc(label)}</th><td>${calc_esc(val)}</td></tr>`;
    })
    .join('');

  const scheduleRowsHtml = estimate.breakdown
    .map(
      (seg) => `<tr>
        <td>${calc_esc(labels[seg.key] || seg.key)}</td>
        <td class="num">${calc_esc(seg.pct)}%</td>
        <td class="num">${calc_esc(formatRange(seg.min, seg.max))}</td>
      </tr>`,
    )
    .join('');

  const logoSrc = (typeof window !== 'undefined' && window.__VR_ASSETS && window.__VR_ASSETS['assets/brand/logo-emblem.png']) || 'assets/brand/logo-emblem.png';
  const brandMarkHtml = standalone
    ? `<svg width="48" height="48" viewBox="0 0 48 48" role="img" aria-label="Vertex Renovace" xmlns="http://www.w3.org/2000/svg" style="border-radius:3px;flex-shrink:0;display:block;">
        <rect width="48" height="48" fill="#141517"/>
        <rect x="1.5" y="1.5" width="45" height="45" fill="none" stroke="#C6A15A" stroke-opacity="0.65" stroke-width="1.5"/>
        <path d="M12 14L24 35L36 14" fill="none" stroke="#C6A15A" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter"/>
        <path d="M19 14L24 23L29 14" fill="none" stroke="#F6F4EF" stroke-width="1.8" stroke-linecap="square"/>
      </svg>`
    : `<img src="${logoSrc}" alt="Vertex Renovace" style="width:48px;height:48px;border-radius:3px;object-fit:cover;background:#141517;border:1px solid rgba(158,115,36,0.45);flex-shrink:0;">`;

  return `
    <div class="estimate-letterhead">
      <div style="display:flex;align-items:center;gap:12px;">
        ${brandMarkHtml}
        <div>
          <div class="estimate-brand">Vertex Renovace s.r.o.</div>
          <div class="estimate-company-meta">IČO: 29549639 · Jindřicha Plachty 596/8, Smíchov, 150 00 Praha 5</div>
          <div class="estimate-company-meta">+420 228 885 490 · info@vertexrenovace.cz</div>
        </div>
      </div>
      <div class="estimate-ref-block">
        <div><span>${calc_esc(txt.estRefLabel)}:</span> <strong>${calc_esc(refCode)}</strong></div>
        <div><span>${calc_esc(txt.estDateLabel)}:</span> <strong>${calc_esc(todayStr)}</strong></div>
      </div>
    </div>
    <h4 class="estimate-section-heading">${calc_esc(txt.estSpecHeading)}</h4>
    <table class="estimate-table">
      <tbody>${specRowsHtml}</tbody>
    </table>
    <h4 class="estimate-section-heading">${calc_esc(typeof txt.estScheduleHeading === 'function' ? txt.estScheduleHeading(estimate.breakdown.length) : txt.estScheduleHeading)}</h4>
    <table class="estimate-table">
      <thead>
        <tr>
          <th>${calc_esc(txt.estColStage)}</th>
          <th class="num">${calc_esc(txt.estColShare)}</th>
          <th class="num">${calc_esc(txt.estColAmount)}</th>
        </tr>
      </thead>
      <tbody>${scheduleRowsHtml}</tbody>
    </table>
    <p class="estimate-disclaimer">${calc_esc(txt.estDisclaimer)}</p>
  `;
}

function calc_renderEstimateSheetModal() {
  const body = document.getElementById('estimate-sheet-body');
  if (!body) return;
  const estimate = calc_computeEstimate();
  body.innerHTML = calc_buildEstimateSheetMarkup(estimate);
}

function calc_openEstimateModal() {
  const modal = document.getElementById('estimate-sheet-modal');
  if (!modal) return;
  calc_state.estLastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  calc_renderEstimateSheetModal();
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  calc_state.estModalOpen = true;
  document.body.classList.add('modal-open');
  const closeBtn = document.getElementById('estimate-sheet-close');
  if (closeBtn) closeBtn.focus();
}

function calc_closeEstimateModal() {
  const modal = document.getElementById('estimate-sheet-modal');
  if (!modal || modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  calc_state.estModalOpen = false;
  document.body.classList.toggle('modal-open', Boolean(document.querySelector('.modal:not(.hidden)')));
  if (calc_state.estLastFocused && calc_state.estLastFocused.isConnected) {
    calc_state.estLastFocused.focus();
  }
  calc_state.estLastFocused = null;
}

function calc_downloadEstimateHtml() {
  const estimate = calc_computeEstimate();
  const inner = calc_buildEstimateSheetMarkup(estimate, { standalone: true });
  const title = `${t('est_modal_title')} — ${calc_makeRefCode(estimate)}`;
  const docHtml = `<!DOCTYPE html>
<html lang="${calc_esc(state.lang)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${calc_esc(title)}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #18191B; background: #fff; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.5; }
    .estimate-letterhead { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; border-bottom: 2px solid #18191B; padding-bottom: 16px; margin-bottom: 24px; flex-wrap: wrap; }
    .estimate-brand { font-size: 20px; font-weight: 800; letter-spacing: -0.02em; }
    .estimate-company-meta { font-size: 12px; color: #52555A; margin-top: 2px; }
    .estimate-ref-block { text-align: right; font-size: 12px; font-variant-numeric: tabular-nums; }
    .estimate-section-heading { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #52555A; margin: 22px 0 10px; }
    .estimate-table { width: 100%; border-collapse: collapse; font-size: 13.5px; margin-bottom: 12px; font-variant-numeric: tabular-nums; }
    .estimate-table th, .estimate-table td { padding: 8px 10px; border-bottom: 1px solid #DDD8CE; text-align: left; }
    .estimate-table th { font-weight: 600; color: #52555A; }
    .estimate-table .num { text-align: right; white-space: nowrap; }
    .estimate-row-total th, .estimate-row-total td { font-weight: 800; color: #18191B; border-top: 2px solid #18191B; border-bottom: 2px solid #18191B; background: #F6F4EF; }
    .estimate-disclaimer { margin-top: 24px; padding-top: 12px; border-top: 1px solid #DDD8CE; font-size: 11.5px; color: #52555A; }
    @media print { body { margin: 0; } }
  </style>
</head>
<body>${inner}</body>
</html>`;

  const blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'vertex-renovace-estimate.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function calc_buildShareUrl() {
  const addons = calc_getSelectedAddonKeys().sort().join(',');
  const url = new URL(window.location.href);
  url.searchParams.set('lang', state.lang);
  url.searchParams.set('curr', state.currency);
  url.searchParams.set('mode', calc_state.mode);
  url.searchParams.set('area', String(calc_state.area));
  url.searchParams.set('tier', calc_getActiveTier().id);
  url.searchParams.set('plot', calc_state.plot);
  url.searchParams.set('wall', calc_state.wall);
  if (addons) {
    url.searchParams.set('addons', addons);
  } else {
    url.searchParams.delete('addons');
  }
  url.hash = '#calculator-section';
  return url.toString();
}

function calc_copyShareLink() {
  const shareBtn = document.getElementById('calc-share-btn');
  const shareUrl = calc_buildShareUrl();
  try {
    window.history.replaceState(null, '', shareUrl);
  } catch {
    // Ignore history API errors (e.g., restricted file:// origin)
  }

  const showCopied = () => {
    if (!shareBtn) return;
    shareBtn.textContent = t('calc_share_copied');
    shareBtn.classList.add('copied');
    if (calc_state.shareTimer) {
      clearTimeout(calc_state.shareTimer);
    }
    calc_state.shareTimer = setTimeout(() => {
      calc_state.shareTimer = null;
      shareBtn.textContent = t('calc_share_btn');
      shareBtn.classList.remove('copied');
    }, 2000);
  };

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(shareUrl).then(showCopied).catch(() => {
      calc_fallbackCopy(shareUrl);
      showCopied();
    });
  } else {
    calc_fallbackCopy(shareUrl);
    showCopied();
  }
}

function calc_fallbackCopy(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  } catch {
    // Ignore clipboard fallback failures
  }
}

function calc_buildSummaryPayload(estimate) {
  const txt = calc_getText();
  const lang = state.lang;
  const areaUnit = getAreaUnit();
  const rangeStr = formatRange(estimate.totalMin, estimate.totalMax);
  const reserveStr = formatRange(estimate.reserveMin, estimate.reserveMax);
  const durationStr = `${estimate.minMonths}–${estimate.maxMonths} ${txt.monthsUnit}`;
  const addonNames = estimate.selectedAddons.map((key) => txt.addonsLabel[key] || key);
  const nzuStr = estimate.nzu.min > 0 ? formatRange(estimate.nzu.min, estimate.nzu.max) : '';
  const mortgageStr = `${formatMoney(estimate.mortgage.monthlyCzk)}${txt.perMonthSuffix} (LTV ${calc_state.mortgage.ltv}%, ${calc_state.mortgage.rate.toFixed(1)}%)`;

  const data = {
    mode: txt.modeLabel[estimate.mode],
    tier: estimate.tier.title[lang] || estimate.tier.title.ru,
    area: estimate.area,
    unit: areaUnit,
    plot: txt.plotLabel[estimate.plot] || estimate.plot,
    wall: estimate.mode === 'new-build' ? (txt.wallLabel[estimate.wall] || estimate.wall) : '',
    addons: addonNames,
    range: rangeStr,
    reserve: reserveStr,
    duration: durationStr,
    nzu: nzuStr,
    mortgage: mortgageStr,
  };

  return {
    bannerText: txt.summaryBanner(data),
    messageText: txt.summaryLine(data),
  };
}

function calc_applyEstimateToContactForm(shouldScroll = true) {
  const estimate = calc_computeEstimate();
  const payload = calc_buildSummaryPayload(estimate);

  const serviceSelect = document.getElementById('contact-service');
  if (serviceSelect) {
    if (calc_state.mode === 'renovation') {
      serviceSelect.value = 'renovation';
    } else if (estimate.tier.id === 'shell') {
      serviceSelect.value = 'shell';
    } else {
      serviceSelect.value = 'turnkey';
    }
  }

  const summaryBanner = document.getElementById('contact-calc-summary');
  if (summaryBanner) {
    summaryBanner.textContent = payload.bannerText;
    summaryBanner.classList.remove('hidden');
  }

  const messageField = document.getElementById('contact-message');
  if (messageField && shouldScroll) {
    messageField.value = payload.messageText;
  }

  calc_state.hasAppliedSummary = true;

  if (shouldScroll) {
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: calc_scrollBehavior(), block: 'start' });
    }
  }
}

function applyPresetConfig(config = {}, shouldScroll = true) {
  if (typeof document === 'undefined') return;

  if (config.mode === 'new-build' || config.mode === 'renovation') {
    calc_state.mode = config.mode;
  }
  if (config.area !== undefined && config.area !== null) {
    calc_state.area = calc_clampArea(config.area);
  }
  if (config.tier) {
    const tierList = CALC_TIERS[calc_state.mode];
    if (tierList && tierList.some((item) => item.id === config.tier)) {
      calc_state.selectedTier[calc_state.mode] = config.tier;
    }
  }
  if (config.plot && Object.prototype.hasOwnProperty.call(CALC_PLOT_OPTIONS, config.plot)) {
    calc_state.plot = config.plot;
  }
  if (config.wall && Object.prototype.hasOwnProperty.call(CALC_WALL_MULTIPLIERS, config.wall)) {
    calc_state.wall = config.wall;
  }

  // Sync area inputs
  const areaInput = document.getElementById('calc-area-input');
  const areaRange = document.getElementById('calc-area-range');
  if (areaInput) areaInput.value = String(calc_state.area);
  if (areaRange) areaRange.value = String(calc_state.area);

  // Sync addons checkboxes only if explicitly passed
  if (Array.isArray(config.addons)) {
    const activeSet = new Set(config.addons);
    Object.entries(CALC_ADDONS).forEach(([key, spec]) => {
      const cb = document.getElementById(spec.checkboxId);
      if (cb) {
        cb.checked = activeSet.has(key);
      }
    });
  }

  calc_updateModeButtons();
  calc_updatePlotButtons();
  calc_updateWallGroup();
  calc_updateAreaPresets();
  calc_renderTiers();
  recalculate();

  if (shouldScroll && config.scroll !== false) {
    const section = document.getElementById('calculator-section');
    if (section) {
      section.scrollIntoView({ behavior: calc_scrollBehavior(), block: 'start' });
    }
  }
}

function calc_hydrateFromQueryParams() {
  if (typeof window === 'undefined' || !window.location.search) return;
  const params = new URLSearchParams(window.location.search);
  const mode = params.get('mode');
  const area = params.get('area');
  const tier = params.get('tier');
  const plot = params.get('plot');
  const wall = params.get('wall');
  const addonsParam = params.get('addons');

  const hasAny = mode || area || tier || plot || wall || addonsParam !== null;
  if (!hasAny) return;

  const cfg = {};
  if (mode === 'new-build' || mode === 'renovation') cfg.mode = mode;
  if (area && Number.isFinite(Number(area))) cfg.area = Number(area);
  if (tier) cfg.tier = tier;
  if (plot) cfg.plot = plot;
  if (wall) cfg.wall = wall;
  if (addonsParam !== null) {
    cfg.addons = addonsParam
      .split(',')
      .map((s) => s.trim())
      .filter((s) => Object.prototype.hasOwnProperty.call(CALC_ADDONS, s));
  }

  applyPresetConfig(cfg, false);
  return true;
}

function recalculate() {
  if (typeof document === 'undefined') return;
  const txt = calc_getText();
  const areaUnit = getAreaUnit();
  const estimate = calc_computeEstimate();

  calc_updateAddonLabels();

  const rangeEl = document.getElementById('calc-result-range');
  if (rangeEl) {
    rangeEl.textContent = formatRange(estimate.totalMin, estimate.totalMax);
  }

  const perM2El = document.getElementById('calc-result-per-m2');
  if (perM2El) {
    perM2El.textContent = formatRange(estimate.perM2Min, estimate.perM2Max, `/${areaUnit}`);
  }

  const reserveEl = document.getElementById('calc-result-reserve');
  if (reserveEl) {
    reserveEl.textContent = formatRange(estimate.reserveMin, estimate.reserveMax);
  }

  const durationEl = document.getElementById('calc-result-duration');
  if (durationEl) {
    durationEl.textContent = `${estimate.minMonths}–${estimate.maxMonths} ${txt.monthsUnit}`;
  }

  const vatNoteEl = document.getElementById('calc-vat-note');
  if (vatNoteEl) {
    vatNoteEl.textContent = txt.vatNote;
  }

  calc_renderBreakdown(estimate.breakdown);
  calc_renderNzu(estimate.nzu);
  calc_renderMortgage(estimate.mortgage);

  if (calc_state.hasAppliedSummary) {
    const summaryBanner = document.getElementById('contact-calc-summary');
    if (summaryBanner && !summaryBanner.classList.contains('hidden')) {
      summaryBanner.textContent = calc_buildSummaryPayload(estimate).bannerText;
    }
  }

  if (calc_state.estModalOpen) {
    calc_renderEstimateSheetModal();
  }
}

function calc_setMode(nextMode) {
  if (nextMode !== 'new-build' && nextMode !== 'renovation') return;
  calc_state.mode = nextMode;
  calc_updateModeButtons();
  calc_updateWallGroup();
  calc_renderTiers();
  recalculate();
}

function calc_setPlot(nextPlot) {
  if (!Object.prototype.hasOwnProperty.call(CALC_PLOT_OPTIONS, nextPlot)) return;
  calc_state.plot = nextPlot;
  calc_updatePlotButtons();
  recalculate();
}

function calc_setWall(nextWall) {
  if (!Object.prototype.hasOwnProperty.call(CALC_WALL_MULTIPLIERS, nextWall)) return;
  calc_state.wall = nextWall;
  calc_updateWallGroup();
  recalculate();
}

function initCalculator() {
  if (typeof document === 'undefined') return;

  const newBtn = document.getElementById('calc-type-new');
  const renoBtn = document.getElementById('calc-type-reno');
  const areaInput = document.getElementById('calc-area-input');
  const areaRange = document.getElementById('calc-area-range');
  const applyBtn = document.getElementById('calc-apply-to-form');

  const mortgageToggle = document.getElementById('calc-mortgage-toggle');
  const mortgagePanel = document.getElementById('calc-mortgage-panel');
  const ltvSelect = document.getElementById('mortgage-ltv');
  const yearsSelect = document.getElementById('mortgage-years');
  const rateSlider = document.getElementById('mortgage-rate');

  const saveCompareBtn = document.getElementById('calc-save-compare');
  const clearCompareBtn = document.getElementById('calc-compare-clear');
  const printBtn = document.getElementById('calc-print-btn');
  const shareBtn = document.getElementById('calc-share-btn');

  const estModal = document.getElementById('estimate-sheet-modal');
  const estCloseBtn = document.getElementById('estimate-sheet-close');
  const triggerPrintBtn = document.getElementById('trigger-window-print');
  const downloadEstBtn = document.getElementById('download-estimate-html');

  if (areaInput) areaInput.value = String(calc_state.area);
  if (areaRange) areaRange.value = String(calc_state.area);

  if (ltvSelect) calc_state.mortgage.ltv = Number(ltvSelect.value) || 80;
  if (yearsSelect) calc_state.mortgage.years = Number(yearsSelect.value) || 25;
  if (rateSlider) calc_state.mortgage.rate = Number(rateSlider.value) || 4.3;

  calc_compareItems = calc_readCompareStorage();

  if (!calc_state.initialized) {
    calc_state.initialized = true;

    if (newBtn) newBtn.addEventListener('click', () => calc_setMode('new-build'));
    if (renoBtn) renoBtn.addEventListener('click', () => calc_setMode('renovation'));

    Object.entries(CALC_PLOT_OPTIONS).forEach(([key, spec]) => {
      const btn = document.getElementById(spec.id);
      if (btn) btn.addEventListener('click', () => calc_setPlot(key));
    });

    Object.entries(CALC_WALL_BTN_IDS).forEach(([key, id]) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', () => calc_setWall(key));
    });

    if (areaInput) {
      areaInput.addEventListener('input', () => {
        if (areaInput.value.trim() === '') return;
        const nextArea = calc_clampArea(areaInput.value);
        calc_state.area = nextArea;
        if (areaRange) areaRange.value = String(nextArea);
        calc_updateAreaPresets();
        recalculate();
      });
      areaInput.addEventListener('blur', () => {
        const nextArea = calc_clampArea(areaInput.value);
        calc_state.area = nextArea;
        areaInput.value = String(nextArea);
        if (areaRange) areaRange.value = String(nextArea);
        calc_updateAreaPresets();
        recalculate();
      });
    }

    if (areaRange) {
      areaRange.addEventListener('input', () => {
        const nextArea = calc_clampArea(areaRange.value);
        calc_state.area = nextArea;
        if (areaInput) areaInput.value = String(nextArea);
        calc_updateAreaPresets();
        recalculate();
      });
    }

    document.querySelectorAll('[data-area-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextArea = calc_clampArea(btn.getAttribute('data-area-preset'));
        calc_state.area = nextArea;
        if (areaInput) areaInput.value = String(nextArea);
        if (areaRange) areaRange.value = String(nextArea);
        calc_updateAreaPresets();
        recalculate();
      });
    });

    Object.values(CALC_ADDONS).forEach((addon) => {
      const checkbox = document.getElementById(addon.checkboxId);
      if (checkbox) {
        checkbox.addEventListener('change', () => recalculate());
      }
    });

    if (mortgageToggle && mortgagePanel) {
      mortgageToggle.addEventListener('click', () => {
        calc_state.mortgageOpen = !calc_state.mortgageOpen;
        mortgagePanel.classList.toggle('hidden', !calc_state.mortgageOpen);
        mortgageToggle.setAttribute('aria-expanded', String(calc_state.mortgageOpen));
      });
    }

    if (ltvSelect) {
      ltvSelect.addEventListener('change', () => {
        calc_state.mortgage.ltv = Number(ltvSelect.value) || 80;
        recalculate();
      });
    }
    if (yearsSelect) {
      yearsSelect.addEventListener('change', () => {
        calc_state.mortgage.years = Number(yearsSelect.value) || 25;
        recalculate();
      });
    }
    if (rateSlider) {
      rateSlider.addEventListener('input', () => {
        calc_state.mortgage.rate = Number(rateSlider.value) || 4.3;
        recalculate();
      });
    }

    if (saveCompareBtn) {
      saveCompareBtn.addEventListener('click', () => calc_pinCurrentToCompare());
    }
    if (clearCompareBtn) {
      clearCompareBtn.addEventListener('click', () => {
        calc_compareItems = [];
        calc_writeCompareStorage();
        calc_renderCompareTray();
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', () => calc_openEstimateModal());
    }
    if (estCloseBtn) {
      estCloseBtn.addEventListener('click', () => calc_closeEstimateModal());
    }
    if (estModal) {
      estModal.addEventListener('click', (event) => {
        if (event.target === estModal || event.target.classList.contains('modal-backdrop')) {
          calc_closeEstimateModal();
        }
      });
    }
    if (triggerPrintBtn) {
      triggerPrintBtn.addEventListener('click', () => window.print());
    }
    if (downloadEstBtn) {
      downloadEstBtn.addEventListener('click', () => calc_downloadEstimateHtml());
    }

    if (shareBtn) {
      shareBtn.addEventListener('click', () => calc_copyShareLink());
    }

    if (applyBtn) {
      applyBtn.addEventListener('click', () => calc_applyEstimateToContactForm(true));
    }

    document.addEventListener('keydown', (event) => {
      if (!calc_state.estModalOpen) return;
      if (event.key === 'Escape') {
        calc_closeEstimateModal();
      } else if (event.key === 'Tab') {
        calc_trapModalFocus(event, document.getElementById('estimate-sheet-modal'));
      }
    });

    window.addEventListener('vertex:localechange', () => {
      calc_updateModeButtons();
      calc_updatePlotButtons();
      calc_updateWallGroup();
      calc_renderTiers();
      recalculate();
      calc_renderCompareTray();
    });
  }

  if (!calc_hydrateFromQueryParams()) {
    calc_updateModeButtons();
    calc_updatePlotButtons();
    calc_updateWallGroup();
    calc_updateAreaPresets();
    calc_renderTiers();
    recalculate();
  }
  calc_renderCompareTray();
}

function computeEstimate(override = null) {
  return calc_computeEstimate(override);
}

// === js/catalog.js ===
const HOUSE_MODELS = [
  {
    id: 'b110',
    code: 'VERTEX B110',
    name: {
      ru: 'Компактное бунгало B110',
      cs: 'Kompaktní bungalov B110',
      en: 'Compact Bungalow B110',
    },
    layout: {
      ru: '3+kk',
      cs: '3+kk',
      en: '3+kk',
    },
    areaM2: 110,
    floors: 1,
    minPlotM2: 550,
    energyClass: {
      ru: 'PENB A',
      cs: 'PENB A',
      en: 'PENB A',
    },
    tier: 'standard',
    defaultWall: 'ytong',
    defaultAddons: [],
    dims: '13.4 × 9.2 m',
  },
  {
    id: 'l138',
    code: 'VERTEX L138',
    name: {
      ru: 'Бунгало L-формы L138',
      cs: 'Bungalov do L · L138',
      en: 'L-Shape Courtyard L138',
    },
    layout: {
      ru: '4+kk',
      cs: '4+kk',
      en: '4+kk',
    },
    areaM2: 138,
    floors: 1,
    minPlotM2: 680,
    energyClass: {
      ru: 'PENB A',
      cs: 'PENB A',
      en: 'PENB A',
    },
    tier: 'comfort',
    defaultWall: 'ceramic',
    defaultAddons: ['energy'],
    dims: '15.6 × 11.4 m',
  },
  {
    id: 'v185',
    code: 'VERTEX V185',
    name: {
      ru: 'Двухэтажная вилла V185',
      cs: 'Patrová vila V185',
      en: 'Two-Storey Villa V185',
    },
    layout: {
      ru: '5+kk + гараж',
      cs: '5+kk + garáž',
      en: '5+kk + garage',
    },
    areaM2: 185,
    floors: 2,
    minPlotM2: 750,
    energyClass: {
      ru: 'PENB A',
      cs: 'PENB A',
      en: 'PENB A',
    },
    tier: 'comfort',
    defaultWall: 'ceramic',
    defaultAddons: ['energy', 'exterior'],
    dims: '12.2 × 9.6 m',
  },
  {
    id: 'p215',
    code: 'VERTEX P215',
    name: {
      ru: 'Пассивная резиденция P215',
      cs: 'Pasivní rezidence P215',
      en: 'Passive Residence P215',
    },
    layout: {
      ru: '5+kk + FVE',
      cs: '5+kk + FVE',
      en: '5+kk + PV',
    },
    areaM2: 215,
    floors: 2,
    minPlotM2: 850,
    energyClass: {
      ru: 'A+ Пассивный',
      cs: 'A+ Pasivní',
      en: 'A+ Passive',
    },
    tier: 'passive',
    defaultWall: 'monolith',
    defaultAddons: ['energy', 'exterior'],
    dims: '14.0 × 10.2 m',
  },
];

const CAT_ROOMS = {
  ru: {
    living: 'Общая зона',
    kitchen: 'Кухня',
    bedroom: 'Спальня',
    master: 'Мастер',
    kids: 'Детская',
    study: 'Кабинет',
    bath: 'Санузел',
    tech: 'Тех. блок',
    entry: 'Прихожая',
    terrace: 'Терраса',
    garage: 'Гараж',
    void: 'Второй свет',
    fve: 'Зона FVE',
    planAlt: 'Архитектурный план проекта',
    monthsUnit: 'мес.',
    floorSuffix1: '1 эт.',
    floorSuffix2: '2 эт.',
    north: 'С',
  },
  cs: {
    living: 'Obývací pokoj',
    kitchen: 'Kuchyně',
    bedroom: 'Ložnice',
    master: 'Rodičovská',
    kids: 'Pokoj',
    study: 'Pracovna',
    bath: 'Koupelna',
    tech: 'Technická',
    entry: 'Zádveří',
    terrace: 'Terasa',
    garage: 'Garáž',
    void: 'Galerie',
    fve: 'Zóna FVE',
    planAlt: 'Architektonický půdorys projektu',
    monthsUnit: 'měs.',
    floorSuffix1: '1 NP',
    floorSuffix2: '2 NP',
    north: 'S',
  },
  en: {
    living: 'Living Area',
    kitchen: 'Kitchen',
    bedroom: 'Bedroom',
    master: 'Primary',
    kids: 'Room',
    study: 'Study',
    bath: 'Bath',
    tech: 'Utility',
    entry: 'Entry',
    terrace: 'Terrace',
    garage: 'Garage',
    void: 'Double Height',
    fve: 'Solar PV',
    planAlt: 'Architectural floorplan for',
    monthsUnit: 'mo',
    floorSuffix1: '1 floor',
    floorSuffix2: '2 floors',
    north: 'N',
  },
};

let cat_initialized = false;

function cat_esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cat_getText() {
  return CAT_ROOMS[state.lang] || CAT_ROOMS.ru;
}

function cat_loc(obj) {
  if (typeof obj === 'string') return obj;
  return obj[state.lang] || obj.ru || '';
}

function cat_svgHeader(modelId, code, title, dims, northLabel) {
  const safeId = cat_esc(modelId);
  const gridId = `cat-grid-${safeId}`;
  const hatchId = `cat-hatch-${safeId}`;
  const deckId = `cat-deck-${safeId}`;
  return `<svg viewBox="0 0 360 220" class="catalog-blueprint-svg" role="img" aria-label="${cat_esc(title)}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="${gridId}" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#E8E2D6" stroke-opacity="0.045" stroke-width="0.6"/>
      </pattern>
      <pattern id="${hatchId}" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="6" stroke="#C6A15A" stroke-opacity="0.22" stroke-width="1"/>
      </pattern>
      <pattern id="${deckId}" width="8" height="8" patternUnits="userSpaceOnUse">
        <line x1="0" y1="4" x2="8" y2="4" stroke="#C6A15A" stroke-opacity="0.26" stroke-width="0.85"/>
      </pattern>
    </defs>
    <!-- Drafting grid & registration hairlines -->
    <rect x="0" y="0" width="360" height="220" fill="url(#${gridId})"/>
    <g stroke="#C6A15A" stroke-opacity="0.22" stroke-width="0.7">
      <line x1="16" y1="16" x2="344" y2="16"/>
      <line x1="16" y1="202" x2="344" y2="202"/>
      <path d="M16,22 L16,16 L22,16 M338,16 L344,16 L344,22 M16,196 L16,202 L22,202 M338,202 L344,202 L344,196" fill="none" stroke-opacity="0.5"/>
    </g>
    <!-- North arrow -->
    <g transform="translate(328, 36)" fill="none" stroke="#C6A15A" stroke-width="1.1">
      <circle cx="0" cy="0" r="11.5" stroke-opacity="0.42"/>
      <polygon points="0,-8.5 3.4,2.2 0,-0.8 -3.4,2.2" fill="#C6A15A" stroke="none"/>
      <line x1="0" y1="2" x2="0" y2="8" stroke-opacity="0.55"/>
      <text x="0" y="-14.5" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7.4" fill="#EAE3D5" stroke="none" font-weight="600">${cat_esc(northLabel)}</text>
    </g>
    <text x="18" y="213" font-family="IBM Plex Mono, monospace" font-size="7.2" fill="#8F887B" letter-spacing="0.07em">SCALE 1:100 · ${cat_esc(dims)}</text>
    <text x="342" y="213" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="7.2" fill="#C6A15A" letter-spacing="0.09em" font-weight="600">${cat_esc(code)}</text>`;
}

function cat_dimH(x1, x2, y, label) {
  const cx = (x1 + x2) / 2;
  const pillW = Math.max(38, String(label).length * 4.8 + 10);
  return `<g stroke="#8A8275" stroke-width="0.75">
    <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>
    <line x1="${x1}" y1="${y - 4}" x2="${x1}" y2="${y + 4}"/>
    <line x1="${x2}" y1="${y - 4}" x2="${x2}" y2="${y + 4}"/>
    <line x1="${x1 - 2.5}" y1="${y + 2.5}" x2="${x1 + 2.5}" y2="${y - 2.5}" stroke="#C6A15A" stroke-width="1"/>
    <line x1="${x2 - 2.5}" y1="${y + 2.5}" x2="${x2 + 2.5}" y2="${y - 2.5}" stroke="#C6A15A" stroke-width="1"/>
  </g>
  <rect x="${cx - pillW / 2}" y="${y - 5.5}" width="${pillW}" height="10.5" rx="1" fill="#11100D"/>
  <text x="${cx}" y="${y + 2.3}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7.4" fill="#DDD6C7">${cat_esc(label)}</text>`;
}

function cat_dimV(x, y1, y2, label) {
  const cy = (y1 + y2) / 2;
  return `<g stroke="#8A8275" stroke-width="0.75">
    <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/>
    <line x1="${x - 4}" y1="${y1}" x2="${x + 4}" y2="${y1}"/>
    <line x1="${x - 4}" y1="${y2}" x2="${x + 4}" y2="${y2}"/>
    <line x1="${x - 2.5}" y1="${y1 + 2.5}" x2="${x + 2.5}" y2="${y1 - 2.5}" stroke="#C6A15A" stroke-width="1"/>
    <line x1="${x - 2.5}" y1="${y2 + 2.5}" x2="${x + 2.5}" y2="${y2 - 2.5}" stroke="#C6A15A" stroke-width="1"/>
  </g>
  <rect x="${x - 17}" y="${cy - 5.2}" width="34" height="10.5" rx="1" fill="#11100D"/>
  <text x="${x}" y="${cy + 2.3}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7.2" fill="#DDD6C7">${cat_esc(label)}</text>`;
}

function cat_lbl(x, y, text, sub = '') {
  const subEl = sub
    ? `<text x="${x}" y="${y + 9.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.7" fill="#A9A193">${cat_esc(sub)}</text>`
    : '';
  return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="8.1" font-weight="600" fill="#F2ECE0">${cat_esc(text)}</text>${subEl}`;
}

function cat_winH(x, y, w) {
  return `<g>
    <rect x="${x}" y="${y - 2.3}" width="${w}" height="4.6" fill="#11100D"/>
    <line x1="${x}" y1="${y - 1.1}" x2="${x + w}" y2="${y - 1.1}" stroke="#E4C98A" stroke-width="1.15"/>
    <line x1="${x}" y1="${y + 1.1}" x2="${x + w}" y2="${y + 1.1}" stroke="#9A9284" stroke-width="0.9"/>
  </g>`;
}

function cat_winV(x, y, h) {
  return `<g>
    <rect x="${x - 2.3}" y="${y}" width="4.6" height="${h}" fill="#11100D"/>
    <line x1="${x - 1.1}" y1="${y}" x2="${x - 1.1}" y2="${y + h}" stroke="#E4C98A" stroke-width="1.15"/>
    <line x1="${x + 1.1}" y1="${y}" x2="${x + 1.1}" y2="${y + h}" stroke="#9A9284" stroke-width="0.9"/>
  </g>`;
}

function cat_buildFloorplanSvg(model) {
  const r = cat_getText();
  const unit = getAreaUnit();
  const aria = `${r.planAlt} ${model.code} (${model.areaM2} ${unit})`;
  const deckFill = `url(#cat-deck-${cat_esc(model.id)})`;
  const hatchFill = `url(#cat-hatch-${cat_esc(model.id)})`;

  if (model.id === 'b110') {
    // Clean rectangular 3+kk bungalow (13.4 × 9.2 m)
    return `${cat_svgHeader(model.id, model.code, aria, model.dims, r.north)}
      ${cat_dimH(58, 286, 35, '13.4 m')}
      ${cat_dimV(32, 50, 152, '9.2 m')}
      <!-- Terrace decking -->
      <rect x="60" y="152" width="132" height="34" fill="#171511"/>
      <rect x="60" y="152" width="132" height="34" fill="${deckFill}" stroke="#C6A15A" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="3 2.5"/>
      ${cat_lbl(126, 169, r.terrace, `22 ${unit}`)}
      <!-- Main footprint -->
      <rect x="58" y="50" width="228" height="102" fill="#1A1814" stroke="#EAE3D5" stroke-width="3.4"/>
      <!-- Interior partitions -->
      <g stroke="#7E776B" stroke-width="1.4" fill="none">
        <line x1="176" y1="50" x2="176" y2="152"/>
        <line x1="176" y1="100" x2="286" y2="100"/>
        <line x1="226" y1="50" x2="226" y2="100"/>
        <line x1="230" y1="100" x2="230" y2="152"/>
        <line x1="112" y1="50" x2="112" y2="86"/>
      </g>
      <!-- Door swing arcs -->
      <g stroke="#C6A15A" stroke-opacity="0.55" stroke-width="0.9" fill="none">
        <path d="M176,118 A12,12 0 0,0 188,106"/>
        <path d="M214,100 A11,11 0 0,1 225,89"/>
        <path d="M176,72 A11,11 0 0,1 187,83"/>
      </g>
      <!-- Windows -->
      ${cat_winH(74, 152, 54)}
      ${cat_winH(138, 152, 26)}
      ${cat_winH(72, 50, 30)}
      ${cat_winH(126, 50, 34)}
      ${cat_winH(240, 50, 30)}
      ${cat_winV(286, 62, 24)}
      ${cat_winV(286, 114, 24)}
      <!-- Labels -->
      ${cat_lbl(122, 118, r.living, `34 ${unit}`)}
      ${cat_lbl(85, 70, r.kitchen, `11 ${unit}`)}
      ${cat_lbl(144, 70, r.entry, `7 ${unit}`)}
      ${cat_lbl(201, 76, r.bath, `8 ${unit}`)}
      ${cat_lbl(256, 76, r.tech, `7 ${unit}`)}
      ${cat_lbl(203, 128, r.kids, `14 ${unit}`)}
      ${cat_lbl(258, 128, r.master, `17 ${unit}`)}
    </svg>`;
  }

  if (model.id === 'l138') {
    // Architectural L-shape courtyard bungalow (15.6 × 11.4 m)
    return `${cat_svgHeader(model.id, model.code, aria, model.dims, r.north)}
      ${cat_dimH(54, 294, 34, '15.6 m')}
      ${cat_dimV(30, 48, 178, '11.4 m')}
      <!-- Courtyard Terrace -->
      <rect x="166" y="114" width="126" height="62" fill="#171511"/>
      <rect x="166" y="114" width="126" height="62" fill="${deckFill}" stroke="#C6A15A" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="3 2.5"/>
      ${cat_lbl(229, 146, r.terrace, `31 ${unit}`)}
      <!-- L-shape shell -->
      <polygon points="54,48 294,48 294,114 166,114 166,178 54,178" fill="#1A1814" stroke="#EAE3D5" stroke-width="3.4" stroke-linejoin="miter"/>
      <!-- Partitions -->
      <g stroke="#7E776B" stroke-width="1.4" fill="none">
        <line x1="166" y1="48" x2="166" y2="114"/>
        <line x1="54" y1="114" x2="166" y2="114"/>
        <line x1="210" y1="48" x2="210" y2="114"/>
        <line x1="252" y1="48" x2="252" y2="114"/>
        <line x1="108" y1="114" x2="108" y2="178"/>
        <line x1="108" y1="48" x2="108" y2="82"/>
      </g>
      <!-- Door swings -->
      <g stroke="#C6A15A" stroke-opacity="0.55" stroke-width="0.9" fill="none">
        <path d="M166,94 A11,11 0 0,0 177,83"/>
        <path d="M138,114 A11,11 0 0,1 149,125"/>
      </g>
      <!-- Glazing toward courtyard -->
      ${cat_winH(182, 114, 96)}
      ${cat_winV(166, 126, 40)}
      ${cat_winH(70, 48, 28)}
      ${cat_winH(124, 48, 28)}
      ${cat_winH(220, 48, 22)}
      ${cat_winH(262, 48, 22)}
      ${cat_winH(68, 178, 28)}
      <!-- Labels -->
      ${cat_lbl(114, 95, r.living, `40 ${unit}`)}
      ${cat_lbl(81, 63, r.kitchen, `13 ${unit}`)}
      ${cat_lbl(188, 82, r.bath, `10 ${unit}`)}
      ${cat_lbl(231, 82, r.kids, `14 ${unit}`)}
      ${cat_lbl(273, 82, r.master, `16 ${unit}`)}
      ${cat_lbl(81, 148, r.kids, `14 ${unit}`)}
      ${cat_lbl(137, 148, r.tech, `11 ${unit}`)}
    </svg>`;
  }

  if (model.id === 'v185') {
    // Two-storey villa with attached garage (12.2 × 9.6 m + garage wing)
    return `${cat_svgHeader(model.id, model.code, aria, model.dims, r.north)}
      ${cat_dimH(54, 298, 34, '12.2 m + gar.')}
      ${cat_dimV(30, 50, 152, '9.6 m')}
      <!-- Garage hatched slab -->
      <rect x="218" y="50" width="80" height="102" fill="#151310"/>
      <rect x="218" y="50" width="80" height="102" fill="${hatchFill}" stroke="#EAE3D5" stroke-width="3.0"/>
      <!-- Terrace -->
      <rect x="54" y="152" width="164" height="32" fill="#171511"/>
      <rect x="54" y="152" width="164" height="32" fill="${deckFill}" stroke="#C6A15A" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="3 2.5"/>
      ${cat_lbl(136, 168, r.terrace, `28 ${unit}`)}
      <!-- Main two-storey block -->
      <rect x="54" y="50" width="164" height="102" fill="#1A1814" stroke="#EAE3D5" stroke-width="3.4"/>
      <!-- Interior partitions & stair core -->
      <g stroke="#7E776B" stroke-width="1.4" fill="none">
        <line x1="150" y1="50" x2="150" y2="152"/>
        <line x1="150" y1="96" x2="218" y2="96"/>
        <line x1="54" y1="96" x2="108" y2="96"/>
      </g>
      <!-- Staircase treads -->
      <g stroke="#C6A15A" stroke-opacity="0.5" stroke-width="0.85" fill="#242018" fill-opacity="0.7">
        <rect x="150" y="96" width="18" height="56"/>
        <line x1="150" y1="104" x2="168" y2="104"/>
        <line x1="150" y1="112" x2="168" y2="112"/>
        <line x1="150" y1="120" x2="168" y2="120"/>
        <line x1="150" y1="128" x2="168" y2="128"/>
        <line x1="150" y1="136" x2="168" y2="136"/>
        <line x1="150" y1="144" x2="168" y2="144"/>
      </g>
      <!-- Windows & wide garage door -->
      ${cat_winH(68, 152, 66)}
      ${cat_winH(68, 50, 30)}
      ${cat_winH(162, 50, 42)}
      ${cat_winH(230, 152, 56)}
      ${cat_winV(54, 108, 30)}
      <!-- Labels -->
      ${cat_lbl(102, 126, r.living, `44 ${unit}`)}
      ${cat_lbl(81, 74, r.kitchen, `15 ${unit}`)}
      ${cat_lbl(129, 74, r.entry, `10 ${unit}`)}
      ${cat_lbl(184, 74, r.study, `14 ${unit}`)}
      ${cat_lbl(193, 126, r.tech, `9 ${unit}`)}
      ${cat_lbl(258, 100, r.garage, `36 ${unit}`)}
      <rect x="198" y="55" width="16" height="10.5" rx="1" fill="#C6A15A"/>
      <text x="206" y="62.5" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.4" font-weight="600" fill="#14110A">2F</text>
    </svg>`;
  }

  // Default / 'p215': Passive 2-storey residence with FVE array
  return `${cat_svgHeader(model.id, model.code, aria, model.dims, r.north)}
    ${cat_dimH(52, 296, 34, '14.0 m')}
    ${cat_dimV(30, 48, 154, '10.2 m')}
    <!-- Cantilevered terrace -->
    <rect x="52" y="154" width="194" height="32" fill="#171511"/>
    <rect x="52" y="154" width="194" height="32" fill="${deckFill}" stroke="#C6A15A" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="3 2.5"/>
    ${cat_lbl(149, 170, r.terrace, `34 ${unit}`)}
    <!-- Main passive thermal shell (thicker wall) -->
    <rect x="52" y="48" width="244" height="106" fill="#1A1814" stroke="#EAE3D5" stroke-width="4.0"/>
    <!-- FVE solar array diagram on eastern roof wing -->
    <g stroke="#C6A15A" stroke-opacity="0.65" stroke-width="0.85" fill="#C6A15A" fill-opacity="0.12">
      <rect x="226" y="58" width="58" height="34"/>
      <line x1="245" y1="58" x2="245" y2="92"/>
      <line x1="264" y1="58" x2="264" y2="92"/>
      <line x1="226" y1="75" x2="284" y2="75"/>
    </g>
    <!-- Partitions -->
    <g stroke="#7E776B" stroke-width="1.4" fill="none">
      <line x1="158" y1="48" x2="158" y2="154"/>
      <line x1="216" y1="48" x2="216" y2="154"/>
      <line x1="52" y1="98" x2="112" y2="98"/>
      <line x1="158" y1="102" x2="296" y2="102"/>
    </g>
    <!-- Void / gallery dashed X -->
    <g stroke="#C6A15A" stroke-opacity="0.45" stroke-width="0.9" stroke-dasharray="3 2.5">
      <line x1="160" y1="104" x2="214" y2="152"/>
      <line x1="214" y1="104" x2="160" y2="152"/>
    </g>
    <!-- Passive South triple-glazing strip -->
    ${cat_winH(68, 154, 78)}
    ${cat_winH(168, 154, 38)}
    ${cat_winH(230, 154, 48)}
    ${cat_winH(66, 48, 32)}
    ${cat_winH(170, 48, 32)}
    <!-- Labels -->
    ${cat_lbl(105, 128, r.living, `48 ${unit}`)}
    ${cat_lbl(82, 74, r.kitchen, `18 ${unit}`)}
    ${cat_lbl(135, 74, r.entry, `11 ${unit}`)}
    ${cat_lbl(187, 76, r.bath, `12 ${unit}`)}
    ${cat_lbl(187, 130, r.void, 'OPEN')}
    ${cat_lbl(255, 128, r.master, `22 ${unit}`)}
    <text x="255" y="99.5" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.3" fill="#E4C98A" font-weight="600">${cat_esc(r.fve)} · 10 kWp</text>
    <rect x="274" y="106" width="16" height="10.5" rx="1" fill="#C6A15A"/>
    <text x="282" y="113.5" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.4" font-weight="600" fill="#14110A">A+</text>
  </svg>`;
}

function getModelEstimate(model) {
  return computeEstimate({
    mode: 'new-build',
    area: model.areaM2,
    plot: 'flat',
    wall: model.defaultWall,
    tierId: model.tier,
    addons: [...model.defaultAddons],
  });
}

function renderCatalog() {
  if (typeof document === 'undefined') return;
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;

  const r = cat_getText();
  const unit = getAreaUnit();
  const fragment = document.createDocumentFragment();

  HOUSE_MODELS.forEach((model) => {
    const card = document.createElement('article');
    card.className = 'catalog-card';
    card.setAttribute('data-model-id', model.id);

    const planWrap = document.createElement('div');
    planWrap.className = 'catalog-plan-wrap';
    planWrap.innerHTML = cat_buildFloorplanSvg(model);

    const body = document.createElement('div');
    body.className = 'catalog-body';

    const topRow = document.createElement('div');
    topRow.className = 'catalog-head-row';

    const code = document.createElement('span');
    code.className = 'catalog-code';
    code.textContent = model.code;

    const badge = document.createElement('span');
    badge.className = model.tier === 'passive' ? 'catalog-energy catalog-energy-passive' : 'catalog-energy';
    badge.textContent = cat_loc(model.energyClass);

    topRow.appendChild(code);
    topRow.appendChild(badge);

    const title = document.createElement('h3');
    title.className = 'catalog-title';
    title.textContent = cat_loc(model.name);

    const modelEst = getModelEstimate(model);
    const specs = document.createElement('dl');
    specs.className = 'catalog-specs catalog-meta';

    const specItems = [
      [t('catalog_layout'), cat_loc(model.layout)],
      [t('hero_card_area_label'), `${model.areaM2} ${unit}`],
      [t('catalog_floors'), model.floors === 1 ? r.floorSuffix1 : r.floorSuffix2],
      [t('catalog_min_plot'), `${model.minPlotM2} ${unit}`],
      [t('catalog_energy'), cat_loc(model.energyClass)],
      [t('hero_card_turn_label'), `${modelEst.minMonths}–${modelEst.maxMonths} ${r.monthsUnit}`],
    ];

    specItems.forEach(([label, val]) => {
      const pair = document.createElement('div');
      pair.className = 'catalog-spec-item';
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = val;
      pair.appendChild(dt);
      pair.appendChild(dd);
      specs.appendChild(pair);
    });

    const footer = document.createElement('div');
    footer.className = 'catalog-footer';

    const priceWrap = document.createElement('div');
    priceWrap.className = 'catalog-price';
    priceWrap.textContent = formatRange(modelEst.totalMin, modelEst.totalMax);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-primary btn-catalog-calc';
    btn.setAttribute('data-model-calc', model.id);
    btn.textContent = t('catalog_btn_calc');
    btn.addEventListener('click', () => {
      applyPresetConfig({
        mode: 'new-build',
        area: model.areaM2,
        tier: model.tier,
        wall: model.defaultWall,
        plot: 'flat',
        addons: [...model.defaultAddons],
      });
    });

    footer.appendChild(priceWrap);
    footer.appendChild(btn);

    body.appendChild(topRow);
    body.appendChild(title);
    body.appendChild(specs);
    body.appendChild(footer);

    card.appendChild(planWrap);
    card.appendChild(body);
    fragment.appendChild(card);
  });

  grid.replaceChildren(fragment);
}

function initCatalog() {
  if (typeof document === 'undefined') return;
  if (!cat_initialized) {
    cat_initialized = true;
    window.addEventListener('vertex:localechange', () => {
      renderCatalog();
    });
  }
  renderCatalog();
}

// === js/portfolio.js ===
const PF_STORAGE_PREFIX = 'vertex_slot_photo_';
const PF_META_STORAGE_KEY = 'vertex_slot_meta_v2';
const PF_CUSTOM_SLOTS_KEY = 'vertex_custom_slots_v2';
const PF_BA_BEFORE_KEY = 'vertex_ba_before';
const PF_BA_AFTER_KEY = 'vertex_ba_after';
const PF_BA_DEFAULT_BEFORE = 'assets/projects/project-04.jpg';
const PF_BA_DEFAULT_AFTER = 'assets/projects/project-01.jpg';
const PF_DEFAULT_SLOT_IMAGE = 'assets/projects/project-01.jpg';
const PF_MAX_UPLOAD_WIDTH = 1400;
const PF_JPEG_QUALITY = 0.82;
const PF_VALID_CATEGORIES = ['new-build', 'renovation', 'in-progress'];

const PROJECT_SLOTS = [
  {
    id: 'slot-01',
    slotNumber: '01',
    category: 'new-build',
    image: 'assets/projects/project-01.jpg',
    areaM2: 185,
    minBudgetCzk: 9600000,
    maxBudgetCzk: 11800000,
    durationMonths: 13,
    energyClass: 'PENB A',
    year: 2026,
    recommendedSize: '1600 × 1066 px',
    categoryBadge: {
      ru: 'Новый дом',
      cs: 'Novostavba',
      en: 'New Build',
    },
    title: {
      ru: 'Резиденция «Баррандов»',
      cs: 'Rezidence Barrandov',
      en: 'Barrandov Residence',
    },
    location: {
      ru: 'Прага 5 — Смихов / Баррандов',
      cs: 'Praha 5 — Smíchov / Barrandov',
      en: 'Prague 5 — Smíchov / Barrandov',
    },
    description: {
      ru: 'Современный двухэтажный кирпичный дом с минеральной штукатуркой, крупноформатным остеклением и энергоэффективным контуром PENB A. Полный цикл под ключ: от фундаментной плиты и разводки TZB до финишной отделки и благоустройства террасы.',
      cs: 'Moderní dvoupodlažní zděný dům s minerální omítkou, velkoformátovým zasklením a nízkoenergetickou obálkou PENB A. Kompletní realizace na klíč: od základové desky a rozvodů TZB až po finální interiéry a venkovní terasu.',
      en: 'Contemporary two-story brick-and-plaster residence featuring floor-to-ceiling glazing and a PENB A low-energy envelope. Full turnkey delivery from slab foundation and MEP systems through bespoke interior finishes and terrace landscaping.',
    },
    energyLabel: {
      ru: 'PENB A',
      cs: 'PENB A',
      en: 'PENB A',
    },
  },
  {
    id: 'slot-02',
    slotNumber: '02',
    category: 'new-build',
    image: 'assets/projects/project-02.jpg',
    areaM2: 128,
    minBudgetCzk: 5600000,
    maxBudgetCzk: 6800000,
    durationMonths: 10,
    energyClass: 'PENB A',
    year: 2026,
    recommendedSize: '1600 × 1066 px',
    categoryBadge: {
      ru: 'Новый дом',
      cs: 'Novostavba',
      en: 'New Build',
    },
    title: {
      ru: 'Бунгало «Бероун»',
      cs: 'Bungalov Beroun',
      en: 'Beroun Bungalow',
    },
    location: {
      ru: 'Бероун — Среднечешский край',
      cs: 'Beroun — Středočeský kraj',
      en: 'Beroun — Central Bohemia',
    },
    description: {
      ru: 'Одноэтажный L-образный бунгало с защищённой приватной террасой, водяным тёплым полом и тепловым насосом воздух-вода. Рациональная планировка без лишних коридоров позволила уложиться в 10 месяцев строительства.',
      cs: 'Přízemní bungalov půdorysu do L s chráněnou soukromou terasou, teplovodním podlahovým vytápěním a tepelným čerpadlem vzduch-voda. Racionální dispozice bez zbytečných chodeb umožnila dokončení za 10 měsíců.',
      en: 'Single-story L-shaped bungalow wrapping a sheltered private terrace, equipped with hydronic underfloor heating and an air-to-water heat pump. Efficient circulation delivered the finished home in 10 months.',
    },
    energyLabel: {
      ru: 'PENB A',
      cs: 'PENB A',
      en: 'PENB A',
    },
  },
  {
    id: 'slot-03',
    slotNumber: '03',
    category: 'new-build',
    image: 'assets/projects/project-03.jpg',
    areaM2: 210,
    minBudgetCzk: 13600000,
    maxBudgetCzk: 16400000,
    durationMonths: 15,
    energyClass: 'A+ Pasivní',
    year: 2025,
    recommendedSize: '1600 × 1066 px',
    categoryBadge: {
      ru: 'Новый дом',
      cs: 'Novostavba',
      en: 'New Build',
    },
    title: {
      ru: 'Пассивная вилла «Шарка»',
      cs: 'Pasivní vila Šárka',
      en: 'Šárka Passive Villa',
    },
    location: {
      ru: 'Дивока Шарка, Прага 6',
      cs: 'Divoká Šárka, Praha 6',
      en: 'Divoká Šárka, Prague 6',
    },
    description: {
      ru: 'Архитектурная пассивная вилла с интегрированной солнечной станцией (ФВЭ), системой рекуперации тепла и фасадными ламелями. Показатели герметичности подтверждены blower-door тестом для соответствия стандарту A+ Pasivní.',
      cs: 'Architektonická pasivní vila s integrovanou fotovoltaickou elektrárnou (FVE), řízenou rekuperací tepla a venkovními žaluziemi. Vzduchotěsnost obálky ověřena blower-door testem pro standard A+ Pasivní.',
      en: 'Architectural passive villa featuring an integrated solar PV roof array, heat-recovery ventilation, and exterior shading louvers. Airtightness verified via blower-door testing to meet the A+ Passive standard.',
    },
    energyLabel: {
      ru: 'A+ Пассивный',
      cs: 'A+ Pasivní',
      en: 'A+ Passive',
    },
  },
  {
    id: 'slot-04',
    slotNumber: '04',
    category: 'in-progress',
    image: 'assets/projects/project-04.jpg',
    areaM2: 146,
    minBudgetCzk: 2950000,
    maxBudgetCzk: 3850000,
    durationMonths: 6,
    energyClass: 'Hrubá stavba',
    year: 2026,
    recommendedSize: '1600 × 1066 px',
    categoryBadge: {
      ru: 'В работе',
      cs: 'Ve výstavbě',
      en: 'In Progress',
    },
    title: {
      ru: 'Дом «Ржичаны»',
      cs: 'Dům Říčany',
      en: 'Říčany House',
    },
    location: {
      ru: 'Ржичаны под Прагой',
      cs: 'Říčany u Prahy',
      en: 'Říčany near Prague',
    },
    description: {
      ru: 'Действующая строительная площадка на этапе коробки (hrubá stavba): утеплённая фундаментная плита, кладка из шлифованного керамического блока, монолитное перекрытие и смонтированная деревянная стропильная система.',
      cs: 'Aktuálně realizovaná stavba ve fázi hrubé stavby: zateplená základová deska, zdivo z broušených cihelných bloků, železobetonový strop a dokončený tesařský krov připravený na krytinu.',
      en: 'Active construction site at the structural shell stage (hrubá stavba): insulated concrete slab, precision clay-block masonry, monolithic ceiling deck, and a completed timber roof truss ready for roofing.',
    },
    energyLabel: {
      ru: 'Коробка (Hrubá)',
      cs: 'Hrubá stavba',
      en: 'Structural Shell',
    },
  },
  {
    id: 'slot-05',
    slotNumber: '05',
    category: 'renovation',
    image: 'assets/projects/project-05.jpg',
    areaM2: 225,
    minBudgetCzk: 4600000,
    maxBudgetCzk: 6400000,
    durationMonths: 8,
    energyClass: 'PENB B',
    year: 2025,
    recommendedSize: '1600 × 1066 px',
    categoryBadge: {
      ru: 'Реновация',
      cs: 'Rekonstrukce',
      en: 'Renovation',
    },
    title: {
      ru: 'Вилла «Винограды»',
      cs: 'Vila Vinohrady',
      en: 'Vinohrady Villa',
    },
    location: {
      ru: 'Прага 2 — Винограды',
      cs: 'Praha 2 — Vinohrady',
      en: 'Prague 2 — Vinohrady',
    },
    description: {
      ru: 'Комплексная реконструкция исторического дома с сохранением архитектурного ритма фасада и современной стеклянной пристройкой в сад. Выполнена полная замена инженерии, утепление ETICS, реставрация столярных изделий и новая кровля.',
      cs: 'Kompletní rekonstrukce historického domu se zachováním původního rázu fasády a novou prosklenou přístavbou do zahrady. Zahrnovala kompletní výměnu rozvodů, zateplení, repasované truhlářské prvky a novou střechu.',
      en: 'Full renovation of a historic residence preserving the original facade character while adding a minimalist glass garden extension. Scope included complete MEP replacement, envelope upgrades, restored joinery, and a new roof.',
    },
    energyLabel: {
      ru: 'PENB B',
      cs: 'PENB B',
      en: 'PENB B',
    },
  },
  {
    id: 'slot-06',
    slotNumber: '06',
    category: 'renovation',
    image: 'assets/projects/project-06.jpg',
    areaM2: 134,
    minBudgetCzk: 2450000,
    maxBudgetCzk: 3650000,
    durationMonths: 5,
    energyClass: 'Interiér na klíč',
    year: 2026,
    recommendedSize: '1600 × 1066 px',
    categoryBadge: {
      ru: 'Реновация',
      cs: 'Rekonstrukce',
      en: 'Renovation',
    },
    title: {
      ru: 'Резиденция «Карлин»',
      cs: 'Rezidence Karlín',
      en: 'Karlín Residence',
    },
    location: {
      ru: 'Прага 8 — Карлин',
      cs: 'Praha 8 — Karlín',
      en: 'Prague 8 — Karlín',
    },
    description: {
      ru: 'Капитальная перепланировка и интерьер под ключ с объединением дневной зоны с помощью стальных прогонов. Натуральный дубовый паркет, скрытые дверные коробки, авторские ванные комнаты и новая электропроводка со smart-управлением.',
      cs: 'Stavební úprava dispozice a interiér na klíč s otevřením obytného prostoru pomocí ocelových překladů. Masivní dubové podlahy, bezobložkové dveře, koupelny na míru a nová elektroinstalace s inteligentním ovládáním.',
      en: 'Turnkey interior rebuild and structural open-plan conversion anchored by concealed steel beams. Wide-plank oak flooring, flush frameless doors, custom stone bathrooms, and smart-ready electrical systems.',
    },
    energyLabel: {
      ru: 'Интерьер под ключ',
      cs: 'Interiér na klíč',
      en: 'Turnkey Interior',
    },
  },
];

const PF_CATEGORY_BADGES = {
  'new-build': {
    ru: 'Новый дом',
    cs: 'Novostavba',
    en: 'New Build',
  },
  renovation: {
    ru: 'Реновация',
    cs: 'Rekonstrukce',
    en: 'Renovation',
  },
  'in-progress': {
    ru: 'В работе',
    cs: 'Ve výstavbě',
    en: 'In Progress',
  },
};

const PF_UI_COPY = {
  ru: {
    slotWord: 'SLOT',
    customBadge: 'Своё фото',
    monthShort: 'мес.',
    viewProject: 'Подробнее',
    uploadPhoto: 'Заменить фото',
    editSlot: 'Редактировать',
    resetPhoto: 'Сбросить',
    dropPrompt: 'Перетащите фото сюда или нажмите для выбора',
    recommendedPrefix: 'Реком.',
    specArea: 'Площадь',
    specBudget: 'Ориентир бюджета',
    specDuration: 'Срок реализации',
    specStandard: 'Стандарт / этап',
    modalRefPrefix: 'Интересует похожий проект:',
    toastSaved: 'Фото сохранено в браузере для слота',
    toastReset: 'Восстановлено исходное фото для слота',
    toastResetAll: 'Все пользовательские фото сброшены.',
    toastBadType: 'Выберите файл изображения (JPG, PNG или WebP).',
    toastStorageErr: 'Не удалось сохранить фото: недостаточно места в LocalStorage.',
    toastMetaSaved: 'Параметры слота сохранены:',
    toastSlotAdded: 'Добавлен новый слот',
    toastExported: 'Файл vertex-renovace-portfolio.json скачан.',
    toastBaSavedBefore: 'Фото «До» сохранено в браузере.',
    toastBaSavedAfter: 'Фото «После» сохранено в браузере.',
    toastBaReset: 'Сравнение «До / После» сброшено к исходным фото.',
    toastEditInvalid: 'Проверьте данные: название, площадь > 0, срок > 0 и бюджет (мин. ≤ макс.).',
    customDefaultTitle: 'Новый проект',
    customDefaultLocation: 'Прага — локация уточняется',
    customDefaultDesc: 'Пользовательский слот портфолио. Загрузите фотографию и отредактируйте параметры проекта: площадь, сроки, категорию и ориентир бюджета.',
  },
  cs: {
    slotWord: 'SLOT',
    customBadge: 'Vlastní foto',
    monthShort: 'měs.',
    viewProject: 'Detail projektu',
    uploadPhoto: 'Nahrát foto',
    editSlot: 'Upravit',
    resetPhoto: 'Obnovit',
    dropPrompt: 'Přetáhněte fotografii sem nebo klikněte pro výběr',
    recommendedPrefix: 'Dop.',
    specArea: 'Užitná plocha',
    specBudget: 'Orientační rozpočet',
    specDuration: 'Doba realizace',
    specStandard: 'Standard / fáze',
    modalRefPrefix: 'Zajímá mě podobný projekt:',
    toastSaved: 'Fotografie uložena v prohlížeči pro slot',
    toastReset: 'Obnovena výchozí fotografie pro slot',
    toastResetAll: 'Všechny nahrané fotografie byly obnoveny.',
    toastBadType: 'Vyberte prosím obrázek (JPG, PNG nebo WebP).',
    toastStorageErr: 'Fotografii nelze uložit: limit úložiště LocalStorage.',
    toastMetaSaved: 'Parametry slotu uloženy:',
    toastSlotAdded: 'Přidán nový slot',
    toastExported: 'Soubor vertex-renovace-portfolio.json byl stažen.',
    toastBaSavedBefore: 'Fotografie „Před“ uložena v prohlížeči.',
    toastBaSavedAfter: 'Fotografie „Po“ uložena v prohlížeči.',
    toastBaReset: 'Srovnání „Před / Po“ bylo obnoveno na výchozí fotky.',
    toastEditInvalid: 'Zkontrolujte pole: název, plocha > 0, doba > 0 a rozpočet (min. ≤ max.).',
    customDefaultTitle: 'Nový projekt',
    customDefaultLocation: 'Praha — lokalita k doplnění',
    customDefaultDesc: 'Vlastní slot portfolia. Nahrajte fotografii a upravte parametry projektu: plochu, termín, kategorii a orientační rozpočet.',
  },
  en: {
    slotWord: 'SLOT',
    customBadge: 'Custom photo',
    monthShort: 'mo',
    viewProject: 'View project',
    uploadPhoto: 'Replace photo',
    editSlot: 'Edit',
    resetPhoto: 'Reset',
    dropPrompt: 'Drop a photo here or click to choose a file',
    recommendedPrefix: 'Rec.',
    specArea: 'Floor area',
    specBudget: 'Estimated budget',
    specDuration: 'Duration',
    specStandard: 'Standard / phase',
    modalRefPrefix: 'Interested in a similar project:',
    toastSaved: 'Photo saved locally for slot',
    toastReset: 'Default photo restored for slot',
    toastResetAll: 'All custom photos have been reset.',
    toastBadType: 'Please select an image file (JPG, PNG, or WebP).',
    toastStorageErr: 'Unable to save photo: browser LocalStorage quota exceeded.',
    toastMetaSaved: 'Slot details saved:',
    toastSlotAdded: 'New slot added',
    toastExported: 'vertex-renovace-portfolio.json downloaded.',
    toastBaSavedBefore: '“Before” photo saved locally.',
    toastBaSavedAfter: '“After” photo saved locally.',
    toastBaReset: 'Before/After comparison reset to default photos.',
    toastEditInvalid: 'Check fields: title required, area > 0, duration > 0, and budget min ≤ max.',
    customDefaultTitle: 'New Project',
    customDefaultLocation: 'Prague — location TBD',
    customDefaultDesc: 'Custom portfolio slot. Upload a photo and edit project details including area, schedule, category, and budget range.',
  },
};

let pf_activeFilter = 'all';
let pf_photoManagerActive = false;
let pf_activeModalSlotId = null;
let pf_editingSlotId = null;
let pf_lastFocusedElement = null;
let pf_editLastFocusedElement = null;
let pf_initialized = false;
let pf_toastTimer = null;

function pf_getLang() {
  return ['ru', 'cs', 'en'].includes(state?.lang) ? state.lang : 'ru';
}

function pf_getUi() {
  return PF_UI_COPY[pf_getLang()] || PF_UI_COPY.ru;
}

function pf_t(key, fallback = '') {
  if (typeof t === 'function') {
    const val = t(key);
    if (val && val !== key) return val;
  }
  return fallback;
}

function pf_getLocalized(field, lang = pf_getLang()) {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.ru || field.cs || field.en || '';
}

function pf_escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function pf_getStorageKey(slotId) {
  return `${PF_STORAGE_PREFIX}${slotId}`;
}

function pf_readStorageItem(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function pf_writeStorageItem(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function pf_removeStorageItem(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors (e.g., private browsing restrictions).
  }
}

function pf_getCustomPhoto(slotId) {
  return pf_readStorageItem(pf_getStorageKey(slotId));
}

function pf_saveCustomPhoto(slotId, dataUrl) {
  return pf_writeStorageItem(pf_getStorageKey(slotId), dataUrl);
}

function pf_removeCustomPhoto(slotId) {
  pf_removeStorageItem(pf_getStorageKey(slotId));
}

function pf_clearAllCustomPhotos() {
  try {
    const keysToRemove = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(PF_STORAGE_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => window.localStorage.removeItem(key));
  } catch {
    // Ignore storage errors.
  }
}

function pf_countCustomPhotos() {
  try {
    let count = 0;
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(PF_STORAGE_PREFIX)) {
        count += 1;
      }
    }
    return count;
  } catch {
    return 0;
  }
}

function pf_loadMetaOverrides() {
  const raw = pf_readStorageItem(PF_META_STORAGE_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function pf_saveMetaOverrides(overrides) {
  return pf_writeStorageItem(PF_META_STORAGE_KEY, JSON.stringify(overrides));
}

function pf_normalizeLocalizedField(value, fallbackObj = { ru: '', cs: '', en: '' }) {
  if (typeof value === 'string') {
    return { ru: value, cs: value, en: value };
  }
  if (value && typeof value === 'object') {
    return {
      ru: typeof value.ru === 'string' ? value.ru : (fallbackObj.ru || ''),
      cs: typeof value.cs === 'string' ? value.cs : (fallbackObj.cs || ''),
      en: typeof value.en === 'string' ? value.en : (fallbackObj.en || ''),
    };
  }
  return { ...fallbackObj };
}

function pf_normalizeCustomSlot(rawSlot, index = 0) {
  const slotNum = String(rawSlot?.slotNumber || String(PROJECT_SLOTS.length + index + 1).padStart(2, '0'));
  const category = PF_VALID_CATEGORIES.includes(rawSlot?.category) ? rawSlot.category : 'new-build';
  const safeImage = typeof rawSlot?.image === 'string' && rawSlot.image && !rawSlot.image.startsWith('data:')
    ? rawSlot.image
    : PF_DEFAULT_SLOT_IMAGE;
  const energyClass = typeof rawSlot?.energyClass === 'string' ? rawSlot.energyClass : 'PENB A';

  return {
    id: typeof rawSlot?.id === 'string' && rawSlot.id ? rawSlot.id : `custom-slot-${slotNum}`,
    slotNumber: slotNum,
    category,
    image: safeImage,
    areaM2: Number.isFinite(Number(rawSlot?.areaM2)) && Number(rawSlot.areaM2) > 0 ? Number(rawSlot.areaM2) : 150,
    minBudgetCzk: Number.isFinite(Number(rawSlot?.minBudgetCzk)) && Number(rawSlot.minBudgetCzk) >= 0 ? Number(rawSlot.minBudgetCzk) : 6300000,
    maxBudgetCzk: Number.isFinite(Number(rawSlot?.maxBudgetCzk)) && Number(rawSlot.maxBudgetCzk) >= 0 ? Number(rawSlot.maxBudgetCzk) : 7800000,
    durationMonths: Number.isFinite(Number(rawSlot?.durationMonths)) && Number(rawSlot.durationMonths) > 0 ? Number(rawSlot.durationMonths) : 12,
    energyClass,
    year: Number.isFinite(Number(rawSlot?.year)) ? Number(rawSlot.year) : 2026,
    recommendedSize: typeof rawSlot?.recommendedSize === 'string' && rawSlot.recommendedSize ? rawSlot.recommendedSize : '1600 × 1066 px',
    isCustomSlot: true,
    categoryBadge: { ...(PF_CATEGORY_BADGES[category] || PF_CATEGORY_BADGES['new-build']) },
    title: pf_normalizeLocalizedField(rawSlot?.title, {
      ru: `${PF_UI_COPY.ru.customDefaultTitle} ${slotNum}`,
      cs: `${PF_UI_COPY.cs.customDefaultTitle} ${slotNum}`,
      en: `${PF_UI_COPY.en.customDefaultTitle} ${slotNum}`,
    }),
    location: pf_normalizeLocalizedField(rawSlot?.location, {
      ru: PF_UI_COPY.ru.customDefaultLocation,
      cs: PF_UI_COPY.cs.customDefaultLocation,
      en: PF_UI_COPY.en.customDefaultLocation,
    }),
    description: pf_normalizeLocalizedField(rawSlot?.description, {
      ru: PF_UI_COPY.ru.customDefaultDesc,
      cs: PF_UI_COPY.cs.customDefaultDesc,
      en: PF_UI_COPY.en.customDefaultDesc,
    }),
    energyLabel: pf_normalizeLocalizedField(rawSlot?.energyLabel, {
      ru: energyClass,
      cs: energyClass,
      en: energyClass,
    }),
  };
}

function pf_loadCustomSlots() {
  const raw = pf_readStorageItem(PF_CUSTOM_SLOTS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item === 'object')
      .map((item, idx) => pf_normalizeCustomSlot(item, idx));
  } catch {
    return [];
  }
}

function pf_saveCustomSlots(slots) {
  const sanitized = slots.map((slot) => ({
    ...slot,
    image: typeof slot.image === 'string' && !slot.image.startsWith('data:')
      ? slot.image
      : PF_DEFAULT_SLOT_IMAGE,
  }));
  return pf_writeStorageItem(PF_CUSTOM_SLOTS_KEY, JSON.stringify(sanitized));
}

function pf_applyMetaOverride(baseSlot, override) {
  if (!override || typeof override !== 'object') return baseSlot;

  const category = PF_VALID_CATEGORIES.includes(override.category)
    ? override.category
    : baseSlot.category;

  const minBudgetCzk = Number.isFinite(Number(override.minBudgetCzk)) && Number(override.minBudgetCzk) >= 0
    ? Number(override.minBudgetCzk)
    : baseSlot.minBudgetCzk;

  const maxBudgetCzk = Number.isFinite(Number(override.maxBudgetCzk)) && Number(override.maxBudgetCzk) >= minBudgetCzk
    ? Number(override.maxBudgetCzk)
    : Math.max(minBudgetCzk, baseSlot.maxBudgetCzk);

  const areaM2 = Number.isFinite(Number(override.areaM2)) && Number(override.areaM2) > 0
    ? Number(override.areaM2)
    : baseSlot.areaM2;

  const durationMonths = Number.isFinite(Number(override.durationMonths)) && Number(override.durationMonths) > 0
    ? Number(override.durationMonths)
    : baseSlot.durationMonths;

  const title = override.title
    ? { ...baseSlot.title, ...pf_normalizeLocalizedField(override.title, baseSlot.title) }
    : baseSlot.title;

  const location = override.location
    ? { ...baseSlot.location, ...pf_normalizeLocalizedField(override.location, baseSlot.location) }
    : baseSlot.location;

  const description = override.description
    ? { ...baseSlot.description, ...pf_normalizeLocalizedField(override.description, baseSlot.description) }
    : baseSlot.description;

  const energyLabel = override.energyLabel
    ? { ...baseSlot.energyLabel, ...pf_normalizeLocalizedField(override.energyLabel, baseSlot.energyLabel) }
    : baseSlot.energyLabel;

  const energyClass = typeof override.energyClass === 'string' && override.energyClass.trim()
    ? override.energyClass.trim()
    : baseSlot.energyClass;

  return {
    ...baseSlot,
    category,
    categoryBadge: { ...(PF_CATEGORY_BADGES[category] || baseSlot.categoryBadge) },
    areaM2,
    durationMonths,
    minBudgetCzk,
    maxBudgetCzk,
    energyClass,
    title,
    location,
    description,
    energyLabel,
  };
}

function pf_getAllSlots() {
  const overrides = pf_loadMetaOverrides();
  const builtIn = PROJECT_SLOTS.map((slot) => pf_applyMetaOverride(slot, overrides[slot.id]));
  const custom = pf_loadCustomSlots().map((slot) => pf_applyMetaOverride(slot, overrides[slot.id]));
  return [...builtIn, ...custom];
}

function pf_getSlotById(slotId) {
  return pf_getAllSlots().find((slot) => slot.id === slotId) || null;
}

function pf_updateResetAllVisibility() {
  const resetAllBtn = document.getElementById('reset-all-photos');
  if (!resetAllBtn) return;
  const hasCustom = pf_countCustomPhotos() > 0;
  resetAllBtn.classList.toggle('hidden', !hasCustom);
}

function pf_updatePhotoManagerControls() {
  const section = document.getElementById('portfolio-section');
  const toggleBtn = document.getElementById('toggle-photo-manager');
  const hint = document.getElementById('photo-manager-hint');
  const addSlotBtn = document.getElementById('add-project-slot');
  const exportBtn = document.getElementById('export-portfolio-json');

  if (section) {
    section.classList.toggle('photo-manager-active', pf_photoManagerActive);
  }
  if (toggleBtn) {
    toggleBtn.classList.toggle('active', pf_photoManagerActive);
    toggleBtn.setAttribute('aria-pressed', String(pf_photoManagerActive));
    const labelKey = pf_photoManagerActive ? 'portfolio_manage_active' : 'portfolio_manage_photos';
    toggleBtn.textContent = pf_t(labelKey, labelKey);
  }
  if (hint) {
    hint.classList.toggle('hidden', !pf_photoManagerActive);
    hint.setAttribute('aria-hidden', String(!pf_photoManagerActive));
  }
  if (addSlotBtn) {
    addSlotBtn.classList.toggle('hidden', !pf_photoManagerActive);
  }
  if (exportBtn) {
    exportBtn.classList.toggle('hidden', !pf_photoManagerActive);
  }
  document.querySelectorAll('.btn-edit-slot').forEach((btn) => {
    btn.classList.toggle('hidden', !pf_photoManagerActive);
  });
  document.querySelectorAll('.project-drop-overlay').forEach((overlay) => {
    overlay.setAttribute('tabindex', pf_photoManagerActive ? '0' : '-1');
    overlay.setAttribute('aria-hidden', String(!pf_photoManagerActive));
  });
}

function pf_showPortfolioToast(message, isError = false) {
  const section = document.getElementById('portfolio-section');
  if (!section) return;

  let toast = document.getElementById('portfolio-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'portfolio-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.style.cssText = [
      'position:fixed',
      'bottom:16px',
      'right:16px',
      'z-index:1200',
      'max-width:min(360px, calc(100vw - 32px))',
      'padding:12px 16px',
      'border-radius:6px',
      'font-family:inherit',
      'font-size:13px',
      'font-weight:500',
      'line-height:1.4',
      'box-shadow:0 12px 32px rgba(22,23,25,0.22)',
      'transition:opacity 0.2s ease, transform 0.2s ease',
      'pointer-events:none',
    ].join(';');
    document.body.appendChild(toast);
  }

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  toast.textContent = message;
  toast.style.background = isError ? '#8B2E1E' : '#161719';
  toast.style.color = '#F6F4EF';
  toast.style.borderLeft = isError ? '3px solid #F3B3A6' : '3px solid #C6A15A';
  toast.style.transition = prefersReduced ? 'none' : 'opacity 0.2s ease, transform 0.2s ease';
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';

  if (pf_toastTimer) window.clearTimeout(pf_toastTimer);
  pf_toastTimer = window.setTimeout(() => {
    if (toast) {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
    }
  }, 3400);
}

function pf_compressImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      reject(new Error('invalid-type'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read-failed'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('decode-failed'));
      img.onload = () => {
        const srcW = img.naturalWidth || img.width;
        const srcH = img.naturalHeight || img.height;
        if (!srcW || !srcH) {
          reject(new Error('invalid-dimensions'));
          return;
        }

        const scale = srcW > PF_MAX_UPLOAD_WIDTH ? PF_MAX_UPLOAD_WIDTH / srcW : 1;
        const targetW = Math.max(1, Math.round(srcW * scale));
        const targetH = Math.max(1, Math.round(srcH * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('canvas-unavailable'));
          return;
        }

        // Fill warm-white base in case an uploaded PNG/WebP contains transparency.
        ctx.fillStyle = '#F6F4EF';
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);

        try {
          const dataUrl = canvas.toDataURL('image/jpeg', PF_JPEG_QUALITY);
          resolve(dataUrl);
        } catch (err) {
          reject(err);
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

async function pf_handleSlotPhotoUpload(slot, file) {
  const ui = pf_getUi();
  if (!file || !file.type || !file.type.startsWith('image/')) {
    pf_showPortfolioToast(ui.toastBadType, true);
    return;
  }

  try {
    const compressedUrl = await pf_compressImageFile(file);
    const saved = pf_saveCustomPhoto(slot.id, compressedUrl);
    if (!saved) {
      pf_showPortfolioToast(ui.toastStorageErr, true);
      return;
    }

    renderPortfolio();
    pf_updateResetAllVisibility();
    if (pf_activeModalSlotId === slot.id) {
      const latest = pf_getSlotById(slot.id) || slot;
      pf_populateModal(latest);
    }
    pf_showPortfolioToast(`${ui.toastSaved} ${slot.slotNumber}.`);
  } catch {
    pf_showPortfolioToast(ui.toastBadType, true);
  }
}

function pf_syncBodyOverflow() {
  const anyModalOpen = pf_activeModalSlotId !== null ||
    pf_editingSlotId !== null ||
    Boolean(document.querySelector('.modal:not(.hidden)'));
  document.body.classList.toggle('modal-open', anyModalOpen);
}

function pf_trapModalFocus(event, modal) {
  if (event.key !== 'Tab' || !modal) return;
  const focusables = Array.from(
    modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  ).filter((el) => el.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function pf_populateModal(slot) {
  const modal = document.getElementById('project-modal');
  if (!modal || !slot) return;

  const lang = pf_getLang();
  const ui = pf_getUi();
  const areaUnit = typeof getAreaUnit === 'function' ? getAreaUnit() : (lang === 'ru' ? 'м²' : 'm²');
  const title = pf_getLocalized(slot.title, lang);
  const location = pf_getLocalized(slot.location, lang);
  const badge = pf_getLocalized(slot.categoryBadge, lang);
  const description = pf_getLocalized(slot.description, lang);
  const energyText = pf_getLocalized(slot.energyLabel, lang) || slot.energyClass;
  const imgSrc = pf_getCustomPhoto(slot.id) || slot.image;
  const budgetText = typeof formatRange === 'function'
    ? formatRange(slot.minBudgetCzk, slot.maxBudgetCzk)
    : `${slot.minBudgetCzk} – ${slot.maxBudgetCzk} Kč`;

  const modalImg = document.getElementById('modal-img');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalLocation = document.getElementById('modal-location');
  const modalSpecs = document.getElementById('modal-specs');
  const modalDesc = document.getElementById('modal-desc');
  const modalCta = document.getElementById('modal-cta');
  const modalClose = document.getElementById('modal-close');

  if (modalImg) {
    modalImg.src = imgSrc;
    modalImg.alt = title;
  }
  if (modalCategory) {
    modalCategory.textContent = `${ui.slotWord} ${slot.slotNumber} · ${badge}`;
  }
  if (modalTitle) {
    modalTitle.textContent = title;
  }
  if (modalLocation) {
    modalLocation.textContent = location ? `${location} · ${slot.year}` : String(slot.year);
  }
  if (modalSpecs) {
    modalSpecs.innerHTML = [
      { label: ui.specArea, value: `${slot.areaM2} ${areaUnit}` },
      { label: ui.specBudget, value: budgetText },
      { label: ui.specDuration, value: `${slot.durationMonths} ${ui.monthShort}` },
      { label: ui.specStandard, value: energyText },
    ]
      .filter((spec) => spec.value)
      .map(
        (spec) => `
          <div class="modal-spec-item">
            <span class="modal-spec-label">${pf_escapeHtml(spec.label)}</span>
            <strong class="modal-spec-value">${pf_escapeHtml(spec.value)}</strong>
          </div>
        `,
      )
      .join('');
  }
  if (modalDesc) {
    modalDesc.textContent = description;
  }
  if (modalCta) {
    modalCta.textContent = pf_t('modal_cta', modalCta.textContent);
  }
  if (modalClose) {
    modalClose.setAttribute('aria-label', pf_t('modal_close_label', 'Close'));
  }
}

function pf_openProjectModal(slotId) {
  const modal = document.getElementById('project-modal');
  const slot = pf_getSlotById(slotId);
  if (!modal || !slot) return;

  if (pf_activeModalSlotId === null) {
    pf_lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }

  pf_activeModalSlotId = slot.id;
  pf_populateModal(slot);

  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  pf_syncBodyOverflow();

  const closeBtn = document.getElementById('modal-close');
  if (closeBtn) closeBtn.focus();
}

function pf_closeProjectModal(restoreFocus = true) {
  const modal = document.getElementById('project-modal');
  if (!modal || pf_activeModalSlotId === null) return;

  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  pf_activeModalSlotId = null;
  pf_syncBodyOverflow();

  if (restoreFocus && pf_lastFocusedElement && pf_lastFocusedElement.isConnected) {
    pf_lastFocusedElement.focus();
  }
  pf_lastFocusedElement = null;
}

function pf_clearSlotEditValidation() {
  const errEl = document.getElementById('slot-edit-error');
  if (errEl) {
    errEl.textContent = '';
    errEl.classList.add('hidden');
  }
  ['edit-slot-title', 'edit-slot-area', 'edit-slot-duration', 'edit-slot-min', 'edit-slot-max'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.removeAttribute('aria-invalid');
      el.removeAttribute('aria-describedby');
    }
  });
}

function pf_openSlotEditModal(slotId) {
  const modal = document.getElementById('slot-edit-modal');
  const slot = pf_getSlotById(slotId);
  if (!modal || !slot) return;

  pf_clearSlotEditValidation();

  const lang = pf_getLang();
  const titleInput = document.getElementById('edit-slot-title');
  const locInput = document.getElementById('edit-slot-location');
  const catSelect = document.getElementById('edit-slot-category');
  const areaInput = document.getElementById('edit-slot-area');
  const durInput = document.getElementById('edit-slot-duration');
  const energyInput = document.getElementById('edit-slot-energy');
  const minInput = document.getElementById('edit-slot-min');
  const maxInput = document.getElementById('edit-slot-max');
  const deleteBtn = document.getElementById('slot-edit-delete');

  if (titleInput) titleInput.value = pf_getLocalized(slot.title, lang);
  if (locInput) locInput.value = pf_getLocalized(slot.location, lang);
  if (catSelect) catSelect.value = PF_VALID_CATEGORIES.includes(slot.category) ? slot.category : 'new-build';
  if (areaInput) areaInput.value = String(slot.areaM2);
  if (durInput) durInput.value = String(slot.durationMonths);
  if (energyInput) energyInput.value = pf_getLocalized(slot.energyLabel, lang) || slot.energyClass || '';
  if (minInput) minInput.value = String(slot.minBudgetCzk);
  if (maxInput) maxInput.value = String(slot.maxBudgetCzk);
  if (deleteBtn) deleteBtn.classList.toggle('hidden', !slot.isCustomSlot);

  pf_editLastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  pf_editingSlotId = slot.id;

  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  pf_syncBodyOverflow();

  if (titleInput) {
    window.requestAnimationFrame(() => titleInput.focus());
  }
}

function pf_closeSlotEditModal(restoreFocus = true) {
  const modal = document.getElementById('slot-edit-modal');
  if (!modal || pf_editingSlotId === null) return;

  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  pf_editingSlotId = null;
  pf_syncBodyOverflow();

  if (restoreFocus && pf_editLastFocusedElement && pf_editLastFocusedElement.isConnected) {
    pf_editLastFocusedElement.focus();
  }
  pf_editLastFocusedElement = null;
}

function pf_createCardHtml(slot) {
  const lang = pf_getLang();
  const ui = pf_getUi();
  const areaUnit = typeof getAreaUnit === 'function' ? getAreaUnit() : (lang === 'ru' ? 'м²' : 'm²');
  const title = pf_getLocalized(slot.title, lang);
  const location = pf_getLocalized(slot.location, lang);
  const badge = pf_getLocalized(slot.categoryBadge, lang);
  const energyText = pf_getLocalized(slot.energyLabel, lang) || slot.energyClass;
  const customPhoto = pf_getCustomPhoto(slot.id);
  const imgSrc = customPhoto || slot.image;
  const budgetText = typeof formatRange === 'function'
    ? formatRange(slot.minBudgetCzk, slot.maxBudgetCzk)
    : `${slot.minBudgetCzk} – ${slot.maxBudgetCzk} Kč`;
  const slotChip = `${ui.slotWord} ${slot.slotNumber}`;
  const editLabel = pf_t('slot_edit_btn', ui.editSlot);
  const editHiddenClass = pf_photoManagerActive ? '' : ' hidden';

  const resetBtnHtml = customPhoto
    ? `<button type="button" class="btn-reset-photo" data-reset-slot="${pf_escapeHtml(slot.id)}">${pf_escapeHtml(ui.resetPhoto)}</button>`
    : '';

  const customBadgeHtml = customPhoto
    ? `<span class="slot-custom-badge">${pf_escapeHtml(ui.customBadge)}</span>`
    : '';

  const energySpecHtml = energyText ? `<span>${pf_escapeHtml(energyText)}</span>` : '';

  const overlayTabIndex = pf_photoManagerActive ? '0' : '-1';
  const overlayAriaHidden = String(!pf_photoManagerActive);

  return `
    <article class="project-card" data-slot-id="${pf_escapeHtml(slot.id)}">
      <div class="project-media">
        <img src="${pf_escapeHtml(imgSrc)}" alt="${pf_escapeHtml(title)}" width="1248" height="832" loading="lazy" decoding="async">
        <div class="project-slot-badges">
          <span class="slot-chip">${pf_escapeHtml(slotChip)}</span>
          <span class="slot-status">${pf_escapeHtml(badge)}</span>
          ${customBadgeHtml}
        </div>
        <div class="project-drop-overlay" role="button" tabindex="${overlayTabIndex}" aria-hidden="${overlayAriaHidden}" aria-label="${pf_escapeHtml(ui.uploadPhoto)} — ${pf_escapeHtml(slotChip)}">
          <div class="drop-overlay-inner">
            <span class="drop-overlay-prompt">${pf_escapeHtml(ui.dropPrompt)}</span>
            <span class="drop-overlay-spec">${pf_escapeHtml(ui.recommendedPrefix)} ${pf_escapeHtml(slot.recommendedSize)}</span>
            <code class="drop-overlay-path">${pf_escapeHtml(slot.image)}</code>
          </div>
        </div>
        <div class="project-photo-actions">
          <input type="file" accept="image/*" class="slot-file-input" data-slot-input="${pf_escapeHtml(slot.id)}" hidden>
          <button type="button" class="btn-upload-photo" data-upload-slot="${pf_escapeHtml(slot.id)}">${pf_escapeHtml(ui.uploadPhoto)}</button>
          <button type="button" class="btn-edit-slot${editHiddenClass}" data-edit-slot="${pf_escapeHtml(slot.id)}">${pf_escapeHtml(editLabel)}</button>
          ${resetBtnHtml}
        </div>
      </div>
      <div class="project-body">
        <div class="project-meta-row">
          <span class="project-location">${pf_escapeHtml(location)}</span>
          <span class="project-year">${pf_escapeHtml(slot.year)}</span>
        </div>
        <h3 class="project-title">${pf_escapeHtml(title)}</h3>
        <div class="project-specs-row">
          <span>${pf_escapeHtml(slot.areaM2)} ${pf_escapeHtml(areaUnit)}</span>
          <span>${pf_escapeHtml(slot.durationMonths)} ${pf_escapeHtml(ui.monthShort)}</span>
          ${energySpecHtml}
        </div>
        <div class="project-footer">
          <div class="project-budget">${pf_escapeHtml(budgetText)}</div>
          <button type="button" class="btn-view-project" data-open-modal="${pf_escapeHtml(slot.id)}">
            ${pf_escapeHtml(ui.viewProject)} <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function pf_attachCardInteractions(card, slot) {
  const media = card.querySelector('.project-media');
  const fileInput = card.querySelector('.slot-file-input');
  const uploadBtn = card.querySelector('.btn-upload-photo');
  const editBtn = card.querySelector('.btn-edit-slot');
  const resetBtn = card.querySelector('.btn-reset-photo');
  const dropOverlay = card.querySelector('.project-drop-overlay');
  const viewBtn = card.querySelector('.btn-view-project');
  const titleEl = card.querySelector('.project-title');

  const triggerFilePicker = (event) => {
    if (event) event.stopPropagation();
    if (fileInput) fileInput.click();
  };

  if (fileInput) {
    fileInput.addEventListener('click', (event) => event.stopPropagation());
    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (file) pf_handleSlotPhotoUpload(slot, file);
      fileInput.value = '';
    });
  }

  if (uploadBtn) {
    uploadBtn.addEventListener('click', triggerFilePicker);
  }

  if (editBtn) {
    editBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      pf_openSlotEditModal(slot.id);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const ui = pf_getUi();
      pf_removeCustomPhoto(slot.id);
      renderPortfolio();
      pf_updateResetAllVisibility();
      if (pf_activeModalSlotId === slot.id) {
        const latest = pf_getSlotById(slot.id) || slot;
        pf_populateModal(latest);
      }
      pf_showPortfolioToast(`${ui.toastReset} ${slot.slotNumber}.`);
    });
  }

  if (dropOverlay) {
    dropOverlay.addEventListener('click', (event) => {
      if (pf_photoManagerActive) {
        triggerFilePicker(event);
      } else {
        event.stopPropagation();
        pf_openProjectModal(slot.id);
      }
    });
    dropOverlay.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (pf_photoManagerActive) {
          triggerFilePicker(event);
        } else {
          pf_openProjectModal(slot.id);
        }
      }
    });
  }

  if (viewBtn) {
    viewBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      pf_openProjectModal(slot.id);
    });
  }

  if (titleEl) {
    titleEl.style.cursor = 'pointer';
    titleEl.addEventListener('click', () => pf_openProjectModal(slot.id));
  }

  if (media) {
    media.addEventListener('click', (event) => {
      if (event.target.closest('.project-photo-actions')) return;
      if (pf_photoManagerActive) {
        triggerFilePicker(event);
      } else {
        pf_openProjectModal(slot.id);
      }
    });

    // Track drag nesting depth so entering child overlays doesn't flicker .drag-over off.
    let dragDepth = 0;

    media.addEventListener('dragenter', (event) => {
      event.preventDefault();
      dragDepth += 1;
      media.classList.add('drag-over');
    });

    media.addEventListener('dragover', (event) => {
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
      media.classList.add('drag-over');
    });

    media.addEventListener('dragleave', () => {
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) {
        media.classList.remove('drag-over');
      }
    });

    media.addEventListener('drop', (event) => {
      event.preventDefault();
      event.stopPropagation();
      dragDepth = 0;
      media.classList.remove('drag-over');

      const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      pf_handleSlotPhotoUpload(slot, file);
    });
  }
}

function renderPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  if (!grid) return;

  const allSlots = pf_getAllSlots();
  const filtered = pf_activeFilter === 'all'
    ? allSlots
    : allSlots.filter((slot) => slot.category === pf_activeFilter);

  if (!filtered.length) {
    const emptyMsg = pf_t('portfolio_empty_title', 'No projects in this category yet.');
    const resetLabel = pf_t('portfolio_empty_reset', 'Show all projects');
    grid.innerHTML = `
      <div class="portfolio-empty-state">
        <p>${pf_escapeHtml(emptyMsg)}</p>
        <button type="button" class="btn-outline btn-sm" data-reset-filter="all">${pf_escapeHtml(resetLabel)}</button>
      </div>
    `;
    const resetBtn = grid.querySelector('[data-reset-filter="all"]');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        pf_setActiveFilter('all');
        renderPortfolio();
      });
    }
    return;
  }

  grid.innerHTML = filtered.map((slot) => pf_createCardHtml(slot)).join('');

  grid.querySelectorAll('.project-card').forEach((card) => {
    const slotId = card.getAttribute('data-slot-id');
    const slot = allSlots.find((item) => item.id === slotId) || null;
    if (slot) pf_attachCardInteractions(card, slot);
  });
}

function pf_setActiveFilter(nextFilter) {
  pf_activeFilter = nextFilter;
  const filterWrap = document.getElementById('portfolio-filters');
  if (filterWrap) {
    filterWrap.querySelectorAll('[data-filter]').forEach((item) => {
      const isActive = (item.getAttribute('data-filter') || 'all') === nextFilter;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-selected', String(isActive));
    });
  }
}

function pf_wireFilters() {
  const filterWrap = document.getElementById('portfolio-filters');
  if (!filterWrap) return;

  const buttons = filterWrap.querySelectorAll('[data-filter]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextFilter = btn.getAttribute('data-filter') || 'all';
      pf_setActiveFilter(nextFilter);
      renderPortfolio();
    });
  });
}

function pf_addNewProjectSlot() {
  const ui = pf_getUi();
  const customSlots = pf_loadCustomSlots();
  const allSlots = pf_getAllSlots();

  let maxNum = PROJECT_SLOTS.length;
  allSlots.forEach((slot) => {
    const parsed = parseInt(String(slot.slotNumber), 10);
    if (Number.isFinite(parsed) && parsed > maxNum) {
      maxNum = parsed;
    }
  });

  const nextNum = maxNum + 1;
  const paddedNum = String(nextNum).padStart(2, '0');
  let newId = `custom-slot-${paddedNum}`;
  let suffix = 1;
  while (allSlots.some((slot) => slot.id === newId)) {
    newId = `custom-slot-${paddedNum}-${suffix}`;
    suffix += 1;
  }

  const newSlot = {
    id: newId,
    slotNumber: paddedNum,
    category: 'new-build',
    image: PF_DEFAULT_SLOT_IMAGE,
    areaM2: 150,
    minBudgetCzk: 6300000,
    maxBudgetCzk: 7800000,
    durationMonths: 12,
    energyClass: 'PENB A',
    year: new Date().getFullYear(),
    recommendedSize: '1600 × 1066 px',
    isCustomSlot: true,
    categoryBadge: { ...PF_CATEGORY_BADGES['new-build'] },
    title: {
      ru: `${PF_UI_COPY.ru.customDefaultTitle} ${paddedNum}`,
      cs: `${PF_UI_COPY.cs.customDefaultTitle} ${paddedNum}`,
      en: `${PF_UI_COPY.en.customDefaultTitle} ${paddedNum}`,
    },
    location: {
      ru: PF_UI_COPY.ru.customDefaultLocation,
      cs: PF_UI_COPY.cs.customDefaultLocation,
      en: PF_UI_COPY.en.customDefaultLocation,
    },
    description: {
      ru: PF_UI_COPY.ru.customDefaultDesc,
      cs: PF_UI_COPY.cs.customDefaultDesc,
      en: PF_UI_COPY.en.customDefaultDesc,
    },
    energyLabel: {
      ru: 'PENB A',
      cs: 'PENB A',
      en: 'PENB A',
    },
  };

  customSlots.push(newSlot);
  if (!pf_saveCustomSlots(customSlots)) {
    pf_showPortfolioToast(ui.toastStorageErr, true);
    return;
  }

  if (pf_activeFilter !== 'all' && pf_activeFilter !== 'new-build') {
    pf_setActiveFilter('all');
  }

  renderPortfolio();
  pf_showPortfolioToast(`${ui.toastSlotAdded} ${paddedNum}.`);
  pf_openSlotEditModal(newSlot.id);
}

function pf_exportPortfolioJson() {
  const ui = pf_getUi();
  const payload = {
    company: 'Vertex Renovace s.r.o.',
    ico: '29549639',
    exportedAt: new Date().toISOString(),
    currencyBase: 'CZK',
    slots: pf_getAllSlots().map((slot) => ({
      id: slot.id,
      slotNumber: slot.slotNumber,
      category: slot.category,
      image: typeof slot.image === 'string' && !slot.image.startsWith('data:')
        ? slot.image
        : `assets/projects/project-${slot.slotNumber}.jpg`,
      hasLocalCustomPhoto: Boolean(pf_getCustomPhoto(slot.id)),
      areaM2: slot.areaM2,
      durationMonths: slot.durationMonths,
      year: slot.year,
      energyClass: slot.energyClass,
      minBudgetCzk: slot.minBudgetCzk,
      maxBudgetCzk: slot.maxBudgetCzk,
      title: slot.title,
      location: slot.location,
      description: slot.description,
      energyLabel: slot.energyLabel,
      isCustomSlot: Boolean(slot.isCustomSlot),
    })),
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'vertex-renovace-portfolio.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);

  pf_showPortfolioToast(ui.toastExported);
}

function pf_wirePhotoManager() {
  const toggleBtn = document.getElementById('toggle-photo-manager');
  const resetAllBtn = document.getElementById('reset-all-photos');
  const addSlotBtn = document.getElementById('add-project-slot');
  const exportBtn = document.getElementById('export-portfolio-json');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      pf_photoManagerActive = !pf_photoManagerActive;
      pf_updatePhotoManagerControls();
    });
  }

  if (resetAllBtn) {
    resetAllBtn.addEventListener('click', () => {
      const ui = pf_getUi();
      pf_clearAllCustomPhotos();
      renderPortfolio();
      pf_updateResetAllVisibility();
      if (pf_activeModalSlotId) {
        const currentSlot = pf_getSlotById(pf_activeModalSlotId);
        if (currentSlot) pf_populateModal(currentSlot);
      }
      pf_showPortfolioToast(ui.toastResetAll);
    });
  }

  if (addSlotBtn) {
    addSlotBtn.addEventListener('click', pf_addNewProjectSlot);
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', pf_exportPortfolioJson);
  }

  pf_updatePhotoManagerControls();
  pf_updateResetAllVisibility();
}

function pf_isDefaultPlaceholder(value, fieldKey, slotNumber) {
  return Object.values(PF_UI_COPY).some((copy) => {
    const base = copy[fieldKey];
    if (!base) return false;
    return value === base || value === `${base} ${slotNumber}`;
  });
}

function pf_wireSlotEditModal() {
  const modal = document.getElementById('slot-edit-modal');
  if (!modal) return;

  const form = document.getElementById('slot-edit-form');
  const closeBtn = document.getElementById('slot-edit-close');
  const cancelBtn = document.getElementById('slot-edit-cancel');
  const deleteBtn = document.getElementById('slot-edit-delete');
  const backdrop = modal.querySelector('.modal-backdrop');

  if (closeBtn) {
    closeBtn.addEventListener('click', () => pf_closeSlotEditModal(true));
  }
  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => pf_closeSlotEditModal(true));
  }
  if (deleteBtn) {
    deleteBtn.addEventListener('click', () => {
      if (!pf_editingSlotId) return;
      const targetSlot = pf_getSlotById(pf_editingSlotId);
      if (!targetSlot || !targetSlot.isCustomSlot) return;

      const lang = pf_getLang();
      const deletedTitle = pf_getLocalized(targetSlot.title, lang);
      const deletedId = targetSlot.id;

      const remaining = pf_loadCustomSlots().filter((item) => item.id !== deletedId);
      pf_saveCustomSlots(remaining);
      pf_removeCustomPhoto(deletedId);

      const overrides = pf_loadMetaOverrides();
      if (Object.prototype.hasOwnProperty.call(overrides, deletedId)) {
        delete overrides[deletedId];
        pf_saveMetaOverrides(overrides);
      }

      pf_closeSlotEditModal(false);
      if (pf_activeModalSlotId === deletedId) {
        pf_closeProjectModal(false);
      }
      renderPortfolio();
      pf_updateResetAllVisibility();
      pf_showPortfolioToast(`${pf_t('slot_deleted_toast', 'Slot deleted:')} ${deletedTitle}`);
    });
  }
  if (backdrop) {
    backdrop.addEventListener('click', () => pf_closeSlotEditModal(true));
  }
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      pf_closeSlotEditModal(true);
    }
  });

  if (form) {
    ['edit-slot-title', 'edit-slot-area', 'edit-slot-duration', 'edit-slot-min', 'edit-slot-max'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => {
          el.removeAttribute('aria-invalid');
          el.removeAttribute('aria-describedby');
          const errEl = document.getElementById('slot-edit-error');
          if (errEl && !errEl.classList.contains('hidden')) {
            errEl.textContent = '';
            errEl.classList.add('hidden');
          }
        });
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!pf_editingSlotId) return;

      pf_clearSlotEditValidation();

      const ui = pf_getUi();
      const lang = pf_getLang();
      const titleInput = document.getElementById('edit-slot-title');
      const locInput = document.getElementById('edit-slot-location');
      const catSelect = document.getElementById('edit-slot-category');
      const areaInput = document.getElementById('edit-slot-area');
      const durInput = document.getElementById('edit-slot-duration');
      const energyInput = document.getElementById('edit-slot-energy');
      const minInput = document.getElementById('edit-slot-min');
      const maxInput = document.getElementById('edit-slot-max');
      const errEl = document.getElementById('slot-edit-error');

      const nextTitle = titleInput ? titleInput.value.trim() : '';
      const nextLocation = locInput ? locInput.value.trim() : '';
      const rawCategory = catSelect ? catSelect.value : 'new-build';
      const nextCategory = PF_VALID_CATEGORIES.includes(rawCategory) ? rawCategory : 'new-build';
      const nextArea = areaInput ? Number(areaInput.value) : NaN;
      const nextDuration = durInput ? Number(durInput.value) : NaN;
      const nextEnergy = energyInput ? energyInput.value.trim() : '';
      const nextMin = minInput ? Number(minInput.value) : NaN;
      const nextMax = maxInput ? Number(maxInput.value) : NaN;

      const invalidInputs = [];
      if (!nextTitle && titleInput) invalidInputs.push(titleInput);
      if ((!Number.isFinite(nextArea) || nextArea <= 0) && areaInput) invalidInputs.push(areaInput);
      if ((!Number.isFinite(nextDuration) || nextDuration <= 0) && durInput) invalidInputs.push(durInput);
      if ((!Number.isFinite(nextMin) || nextMin < 0) && minInput) invalidInputs.push(minInput);
      if ((!Number.isFinite(nextMax) || nextMax < nextMin) && maxInput) invalidInputs.push(maxInput);

      if (invalidInputs.length > 0) {
        invalidInputs.forEach((input) => {
          input.setAttribute('aria-invalid', 'true');
          if (errEl) input.setAttribute('aria-describedby', 'slot-edit-error');
        });
        if (errEl) {
          errEl.textContent = ui.toastEditInvalid;
          errEl.classList.remove('hidden');
        }
        invalidInputs[0].focus();
        pf_showPortfolioToast(ui.toastEditInvalid, true);
        return;
      }

      const customSlots = pf_loadCustomSlots();
      const customIdx = customSlots.findIndex((item) => item.id === pf_editingSlotId);
      const currentSlot = pf_getSlotById(pf_editingSlotId);
      if (!currentSlot) {
        pf_closeSlotEditModal(true);
        return;
      }

      const mergeLocalized = (existingField, nextVal, defaultKey) => {
        const merged = pf_normalizeLocalizedField(existingField);
        merged[lang] = nextVal;
        if (defaultKey) {
          ['ru', 'cs', 'en'].forEach((code) => {
            if (code !== lang && pf_isDefaultPlaceholder(merged[code], defaultKey, currentSlot.slotNumber)) {
              merged[code] = nextVal;
            }
          });
        }
        return merged;
      };

      const savedSlotId = pf_editingSlotId;

      if (customIdx !== -1) {
        const target = customSlots[customIdx];
        customSlots[customIdx] = {
          ...target,
          category: nextCategory,
          categoryBadge: { ...(PF_CATEGORY_BADGES[nextCategory] || target.categoryBadge) },
          areaM2: Math.round(nextArea),
          durationMonths: Math.round(nextDuration),
          minBudgetCzk: Math.round(nextMin),
          maxBudgetCzk: Math.round(nextMax),
          energyClass: nextEnergy || target.energyClass,
          title: mergeLocalized(target.title, nextTitle, 'customDefaultTitle'),
          location: mergeLocalized(target.location, nextLocation, 'customDefaultLocation'),
          energyLabel: mergeLocalized(target.energyLabel, nextEnergy, null),
        };
        if (!pf_saveCustomSlots(customSlots)) {
          pf_showPortfolioToast(ui.toastStorageErr, true);
          return;
        }
      } else {
        const overrides = pf_loadMetaOverrides();
        const prev = overrides[savedSlotId] && typeof overrides[savedSlotId] === 'object' ? overrides[savedSlotId] : {};
        overrides[savedSlotId] = {
          ...prev,
          category: nextCategory,
          areaM2: Math.round(nextArea),
          durationMonths: Math.round(nextDuration),
          minBudgetCzk: Math.round(nextMin),
          maxBudgetCzk: Math.round(nextMax),
          energyClass: nextEnergy || currentSlot.energyClass,
          title: mergeLocalized(prev.title || currentSlot.title, nextTitle, null),
          location: mergeLocalized(prev.location || currentSlot.location, nextLocation, null),
          energyLabel: mergeLocalized(prev.energyLabel || currentSlot.energyLabel, nextEnergy, null),
        };
        if (!pf_saveMetaOverrides(overrides)) {
          pf_showPortfolioToast(ui.toastStorageErr, true);
          return;
        }
      }

      pf_closeSlotEditModal(true);
      renderPortfolio();
      if (pf_activeModalSlotId === savedSlotId) {
        const updatedSlot = pf_getSlotById(savedSlotId);
        if (updatedSlot) pf_populateModal(updatedSlot);
      }
      pf_showPortfolioToast(`${ui.toastMetaSaved} ${nextTitle}`);
    });
  }
}

function pf_syncBaState() {
  const stage = document.getElementById('ba-stage');
  const range = document.getElementById('ba-range');
  const beforeImg = document.getElementById('ba-before-img');
  const afterImg = document.getElementById('ba-after-img');
  const resetBtn = document.getElementById('ba-reset');

  if (stage && range) {
    const val = Math.min(100, Math.max(0, Number(range.value) || 50));
    stage.style.setProperty('--ba-pos', `${val}%`);
  }

  const savedBefore = pf_readStorageItem(PF_BA_BEFORE_KEY);
  const savedAfter = pf_readStorageItem(PF_BA_AFTER_KEY);

  if (beforeImg) {
    beforeImg.src = savedBefore || PF_BA_DEFAULT_BEFORE;
  }
  if (afterImg) {
    afterImg.src = savedAfter || PF_BA_DEFAULT_AFTER;
  }
  if (resetBtn) {
    resetBtn.classList.toggle('hidden', !savedBefore && !savedAfter);
  }
}

function pf_wireBeforeAfter() {
  const block = document.getElementById('ba-compare-block');
  if (!block) return;

  const stage = document.getElementById('ba-stage');
  const range = document.getElementById('ba-range');
  const beforeImg = document.getElementById('ba-before-img');
  const afterImg = document.getElementById('ba-after-img');
  const uploadBeforeBtn = document.getElementById('ba-upload-before');
  const uploadAfterBtn = document.getElementById('ba-upload-after');
  const fileBefore = document.getElementById('ba-file-before');
  const fileAfter = document.getElementById('ba-file-after');
  const resetBtn = document.getElementById('ba-reset');

  if (range && stage) {
    range.addEventListener('input', () => {
      const val = Math.min(100, Math.max(0, Number(range.value)));
      stage.style.setProperty('--ba-pos', `${val}%`);
    });
  }

  const handleBaUpload = async(file, storageKey, targetImg, toastKey) => {
    const ui = pf_getUi();
    if (!file || !file.type || !file.type.startsWith('image/')) {
      pf_showPortfolioToast(ui.toastBadType, true);
      return;
    }
    try {
      const compressed = await pf_compressImageFile(file);
      if (!pf_writeStorageItem(storageKey, compressed)) {
        pf_showPortfolioToast(ui.toastStorageErr, true);
        return;
      }
      if (targetImg) targetImg.src = compressed;
      if (resetBtn) resetBtn.classList.remove('hidden');
      pf_showPortfolioToast(ui[toastKey]);
    } catch {
      pf_showPortfolioToast(ui.toastBadType, true);
    }
  };

  if (uploadBeforeBtn && fileBefore) {
    uploadBeforeBtn.addEventListener('click', () => fileBefore.click());
    fileBefore.addEventListener('change', () => {
      const file = fileBefore.files && fileBefore.files[0];
      if (file) handleBaUpload(file, PF_BA_BEFORE_KEY, beforeImg, 'toastBaSavedBefore');
      fileBefore.value = '';
    });
  }

  if (uploadAfterBtn && fileAfter) {
    uploadAfterBtn.addEventListener('click', () => fileAfter.click());
    fileAfter.addEventListener('change', () => {
      const file = fileAfter.files && fileAfter.files[0];
      if (file) handleBaUpload(file, PF_BA_AFTER_KEY, afterImg, 'toastBaSavedAfter');
      fileAfter.value = '';
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const ui = pf_getUi();
      pf_removeStorageItem(PF_BA_BEFORE_KEY);
      pf_removeStorageItem(PF_BA_AFTER_KEY);
      if (beforeImg) beforeImg.src = PF_BA_DEFAULT_BEFORE;
      if (afterImg) afterImg.src = PF_BA_DEFAULT_AFTER;
      resetBtn.classList.add('hidden');
      pf_showPortfolioToast(ui.toastBaReset);
    });
  }

  pf_syncBaState();
}

function pf_wireModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  const closeBtn = document.getElementById('modal-close');
  const backdrop = modal.querySelector('.modal-backdrop');
  const ctaBtn = document.getElementById('modal-cta');

  if (closeBtn) {
    closeBtn.addEventListener('click', () => pf_closeProjectModal(true));
  }
  if (backdrop) {
    backdrop.addEventListener('click', () => pf_closeProjectModal(true));
  }
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      pf_closeProjectModal(true);
    }
  });

  if (ctaBtn) {
    ctaBtn.addEventListener('click', (event) => {
      event.preventDefault();
      const slot = pf_activeModalSlotId ? pf_getSlotById(pf_activeModalSlotId) : null;
      const lang = pf_getLang();
      const ui = pf_getUi();

      pf_closeProjectModal(false);

      if (slot) {
        const serviceSelect = document.getElementById('contact-service');
        if (serviceSelect) {
          const serviceMap = {
            'new-build': 'turnkey',
            'in-progress': 'shell',
            renovation: 'renovation',
          };
          const mappedValue = serviceMap[slot.category];
          if (mappedValue && serviceSelect.querySelector(`option[value="${mappedValue}"]`)) {
            serviceSelect.value = mappedValue;
          }
        }

        const msgField = document.getElementById('contact-message');
        if (msgField) {
          const unit = typeof getAreaUnit === 'function' ? getAreaUnit() : 'm²';
          const refTitle = `${pf_getLocalized(slot.title, lang)} (${slot.areaM2} ${unit})`;
          const refLine = `${ui.modalRefPrefix} ${refTitle}.`;
          const currentVal = msgField.value.trim();
          const allSlots = pf_getAllSlots();
          const alreadyPrefilledByModal = allSlots.some((item) =>
            Object.values(PF_UI_COPY).some((copy) =>
              currentVal.startsWith(`${copy.modalRefPrefix} ${pf_getLocalized(item.title, lang)}`) ||
              currentVal.startsWith(`${copy.modalRefPrefix} ${item.title?.ru || ''}`) ||
              currentVal.startsWith(`${copy.modalRefPrefix} ${item.title?.cs || ''}`) ||
              currentVal.startsWith(`${copy.modalRefPrefix} ${item.title?.en || ''}`),
            ),
          );
          if (!currentVal || alreadyPrefilledByModal) {
            msgField.value = refLine;
          }
        }
      }

      const contactSection = document.getElementById('contact-section');
      if (contactSection) {
        const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        contactSection.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }
    });
  }
}

function initPortfolio() {
  if (pf_initialized) {
    pf_updatePhotoManagerControls();
    pf_updateResetAllVisibility();
    pf_syncBaState();
    renderPortfolio();
    return;
  }
  pf_initialized = true;

  pf_wireFilters();
  pf_wirePhotoManager();
  pf_wireBeforeAfter();
  pf_wireSlotEditModal();
  pf_wireModal();
  renderPortfolio();

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (pf_editingSlotId !== null) {
        pf_closeSlotEditModal(true);
      } else if (pf_activeModalSlotId !== null) {
        pf_closeProjectModal(true);
      }
    } else if (event.key === 'Tab') {
      if (pf_editingSlotId !== null) {
        pf_trapModalFocus(event, document.getElementById('slot-edit-modal'));
      } else if (pf_activeModalSlotId !== null) {
        pf_trapModalFocus(event, document.getElementById('project-modal'));
      }
    }
  });

  window.addEventListener('vertex:localechange', () => {
    pf_updatePhotoManagerControls();
    renderPortfolio();
    if (pf_activeModalSlotId) {
      const slot = pf_getSlotById(pf_activeModalSlotId);
      if (slot) pf_populateModal(slot);
    }
  });
}

// === js/app.js ===
const APP_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const APP_LEADS_STORAGE_KEY = 'vertex_leads_log';

const APP_CALC_PRESETS = {
  turnkey: { mode: 'new-build', tier: 'standard', plot: 'flat', wall: 'ceramic', addons: [] },
  shell: { mode: 'new-build', tier: 'shell', plot: 'flat', wall: 'ceramic', addons: [] },
  renovation: { mode: 'renovation', tier: 'medium', plot: 'flat', addons: [] },
  facade: { mode: 'renovation', tier: 'medium', plot: 'flat', addons: ['energy'] },
};

const APP_BRIEF_LABELS = {
  ru: {
    heading: 'VERTEX RENOVACE s.r.o. — КОПИЯ ЗАЯВКИ',
    date: 'Дата',
    name: 'Имя',
    phone: 'Телефон',
    email: 'E-mail',
    location: 'Локация объекта',
    channel: 'Предпочитаемый способ связи',
    service: 'Услуга',
    summary: 'Расчёт из калькулятора',
    message: 'Комментарий',
    footer: 'Офис: Jindřicha Plachty 596/8, Smíchov, 150 00 Praha 5 · IČO: 29549639 · info@vertexrenovace.cz',
  },
  cs: {
    heading: 'VERTEX RENOVACE s.r.o. — KOPIE POPTÁVKY',
    date: 'Datum',
    name: 'Jméno',
    phone: 'Telefon',
    email: 'E-mail',
    location: 'Lokalita objektu',
    channel: 'Preferovaný způsob kontaktu',
    service: 'Služba',
    summary: 'Odhad z kalkulačky',
    message: 'Poznámka',
    footer: 'Kancelář: Jindřicha Plachty 596/8, Smíchov, 150 00 Praha 5 · IČO: 29549639 · info@vertexrenovace.cz',
  },
  en: {
    heading: 'VERTEX RENOVACE s.r.o. — INQUIRY BRIEF',
    date: 'Date',
    name: 'Name',
    phone: 'Phone',
    email: 'Email',
    location: 'Project location',
    channel: 'Preferred contact channel',
    service: 'Service',
    summary: 'Calculator estimate',
    message: 'Notes',
    footer: 'Office: Jindřicha Plachty 596/8, Smíchov, 150 00 Praha 5 · IČO: 29549639 · info@vertexrenovace.cz',
  },
};

let app_lastSubmittedBrief = '';
let app_lastSubmittedService = '';

function app_prefersReducedMotion() {
  return Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
}

function app_wireLanguageAndCurrency() {
  const langBindings = [
    ['lang-ru', 'ru'],
    ['lang-cs', 'cs'],
    ['lang-en', 'en'],
  ];
  langBindings.forEach(([id, lang]) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => setLanguage(lang));
    }
  });

  const currBindings = [
    ['curr-czk', 'CZK'],
    ['curr-eur', 'EUR'],
  ];
  currBindings.forEach(([id, curr]) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => setCurrency(curr));
    }
  });
}

function app_wireTablistKeyboard(containerSelector, tabSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  container.addEventListener('keydown', (event) => {
    const tabs = Array.from(container.querySelectorAll(tabSelector));
    if (!tabs.length) return;
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex === -1) return;

    let nextIndex = -1;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      tabs[nextIndex].focus();
      tabs[nextIndex].click();
    }
  });
}

function app_wirePricingTabs() {
  const tabBindings = [
    ['tab-new-build', 'newBuild'],
    ['tab-renovation', 'renovation'],
    ['tab-stages', 'stages'],
    ['tab-trades', 'trades'],
  ];
  tabBindings.forEach(([id, tabKey]) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => setPricingTab(tabKey));
    }
  });
}

function app_wireMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (!menuBtn || !mobileNav) return;

  const syncMenuLabel = (isOpen) => {
    menuBtn.setAttribute('aria-label', t(isOpen ? 'menu_close' : 'menu_open'));
  };

  const setOpen = (isOpen) => {
    mobileNav.classList.toggle('open', isOpen);
    menuBtn.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) mobileNav.removeAttribute('inert');
    else mobileNav.setAttribute('inert', '');
    document.body.classList.toggle('nav-open', isOpen);
    syncMenuLabel(isOpen);
  };

  setOpen(false);

  menuBtn.addEventListener('click', () => {
    const nextOpen = !mobileNav.classList.contains('open');
    setOpen(nextOpen);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileNav.classList.contains('open')) {
      setOpen(false);
      menuBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1320 && mobileNav.classList.contains('open')) {
      setOpen(false);
    }
  });

  window.addEventListener('vertex:localechange', () => {
    syncMenuLabel(mobileNav.classList.contains('open'));
  });
}

function app_wireScrollChrome() {
  const header = document.getElementById('site-header');
  const links = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));
  const sections = [];
  const seen = new Set();
  links.forEach((link) => {
    const id = (link.getAttribute('href') || '').replace('#', '');
    if (!id || seen.has(id)) return;
    const section = document.getElementById(id);
    if (!section) return;
    seen.add(id);
    sections.push(section);
  });

  const mark = (id) => {
    links.forEach((link) => {
      const on = id !== '' && link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-current', on);
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  let lastCurrent = null;
  let lastScrolled = null;
  let lastProgress = '';

  const updateChrome = () => {
    // Batch all DOM reads before writes to prevent forced synchronous reflows on scroll.
    const scrollY = window.scrollY;
    const line = scrollY + 140;
    let current = '';
    sections.forEach((section) => {
      if (section.offsetTop <= line) current = section.id;
    });

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll)).toFixed(4);
    const isScrolled = scrollY > 24;

    if (current !== lastCurrent) {
      lastCurrent = current;
      mark(current);
    }
    if (header) {
      if (isScrolled !== lastScrolled) {
        lastScrolled = isScrolled;
        header.classList.toggle('scrolled', isScrolled);
      }
      if (progress !== lastProgress) {
        lastProgress = progress;
        header.style.setProperty('--scroll-progress', progress);
      }
    }
  };

  let frame = 0;
  const onScroll = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      updateChrome();
    });
  };

  updateChrome();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function app_wireProcessBudgetHighlight() {
  const stageEls = Array.from(document.querySelectorAll('[data-budget-stage]'));
  if (!stageEls.length) return;

  const setActiveStage = (stageId) => {
    stageEls.forEach((el) => {
      el.classList.toggle('is-linked', stageId !== '' && el.getAttribute('data-budget-stage') === stageId);
    });
  };

  stageEls.forEach((el) => {
    const stageId = el.getAttribute('data-budget-stage') || '';
    if (!stageId) return;
    el.addEventListener('mouseenter', () => setActiveStage(stageId));
    el.addEventListener('mouseleave', () => setActiveStage(''));
    el.addEventListener('focus', () => setActiveStage(stageId));
    el.addEventListener('blur', () => setActiveStage(''));
    if (el.classList.contains('budget-seg') || el.classList.contains('budget-legend-item')) {
      el.addEventListener('click', () => {
        const card = document.querySelector(`.process-step[data-budget-stage="${stageId}"]`);
        if (card) {
          card.scrollIntoView({
            behavior: app_prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'nearest',
          });
          setActiveStage(stageId);
        }
      });
    }
  });
}

function app_wireFaqAccordion() {
  const items = Array.from(document.querySelectorAll('.faq-item'));
  if (!items.length) return;

  items.forEach((item, index) => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    const isDefaultOpen = index === 0;
    item.classList.toggle('open', isDefaultOpen);
    questionBtn.setAttribute('aria-expanded', String(isDefaultOpen));

    questionBtn.addEventListener('click', () => {
      const nextOpen = !item.classList.contains('open');
      items.forEach((other) => {
        const open = other === item && nextOpen;
        const button = other.querySelector('.faq-question');
        other.classList.toggle('open', open);
        if (button) button.setAttribute('aria-expanded', String(open));
      });
    });
  });
}

function app_wireTradeInquiries() {
  const select = document.getElementById('contact-service');
  if (!select) return;

  document.querySelectorAll('[data-inquiry-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const value = link.getAttribute('data-inquiry-service');
      if (!value) return;
      const hasOption = Array.from(select.options).some((option) => option.value === value);
      if (!hasOption) return;
      select.value = value;
      select.classList.remove('is-picked');
      void select.offsetWidth;
      select.classList.add('is-picked');
    });
  });
}

function app_wireCalcPresets() {
  document.querySelectorAll('[data-calc-preset]').forEach((el) => {
    el.addEventListener('click', (event) => {
      const key = el.getAttribute('data-calc-preset');
      const preset = key ? APP_CALC_PRESETS[key] : null;
      if (!preset) return;

      event.preventDefault();
      if (typeof applyPresetConfig === 'function') {
        applyPresetConfig({
          mode: preset.mode,
          tier: preset.tier,
          plot: preset.plot,
          wall: preset.wall,
          addons: [...preset.addons],
        });
      }
    });
  });
}

function app_wireSmoothAnchors() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    // Modal CTA and service calculator preset links manage their own actions & scrolling.
    if (link.id === 'modal-cta' || link.hasAttribute('data-calc-preset')) return;

    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const targetId = href.slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: app_prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });

      if (window.history && typeof window.history.pushState === 'function') {
        window.history.pushState(null, '', href);
      }
    });
  });
}

function app_wireScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window) || app_prefersReducedMotion()) {
    elements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    },
  );

  elements.forEach((el) => observer.observe(el));
}

function app_appendLeadRecord(record) {
  try {
    const raw = window.localStorage.getItem(APP_LEADS_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const nextList = Array.isArray(list) ? list : [];
    nextList.push(record);
    const capped = nextList.length > 50 ? nextList.slice(-50) : nextList;
    window.localStorage.setItem(APP_LEADS_STORAGE_KEY, JSON.stringify(capped));
  } catch {
    // Ignore storage quota or private-mode errors.
  }
}

function app_buildBriefText(record, channelLabel) {
  const docLang = document.documentElement.lang;
  const labels = APP_BRIEF_LABELS[docLang] || APP_BRIEF_LABELS.ru;
  const lines = [
    labels.heading,
    '========================================',
    `${labels.date}: ${record.timestamp}`,
    `${labels.name}: ${record.name}`,
    `${labels.phone}: ${record.phone}`,
    `${labels.email}: ${record.email}`,
  ];

  if (record.location) lines.push(`${labels.location}: ${record.location}`);
  if (channelLabel || record.channel) lines.push(`${labels.channel}: ${channelLabel || record.channel}`);
  if (record.service) lines.push(`${labels.service}: ${record.service}`);
  if (record.summary) lines.push(`${labels.summary}: ${record.summary}`);
  if (record.message) {
    lines.push('');
    lines.push(`${labels.message}:`);
    lines.push(record.message);
  }

  lines.push('');
  lines.push('----------------------------------------');
  lines.push(labels.footer);
  return lines.join('\n');
}

function app_wireDownloadBrief() {
  const downloadBtn = document.getElementById('download-brief-btn');
  if (!downloadBtn) return;

  downloadBtn.addEventListener('click', () => {
    if (!app_lastSubmittedBrief) return;
    const blob = new Blob([app_lastSubmittedBrief], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'vertex-renovace-request.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

function app_fallbackCopyText(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return Boolean(ok);
  } catch {
    return false;
  }
}

function app_wireCopyBrief() {
  const copyBtn = document.getElementById('copy-brief-btn');
  if (!copyBtn) return;

  let copyTimer = null;
  const showDone = () => {
    copyBtn.textContent = t('form_copied_brief');
    if (copyTimer) window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copyTimer = null;
      copyBtn.textContent = t('form_copy_brief');
    }, 2000);
  };

  copyBtn.addEventListener('click', () => {
    if (!app_lastSubmittedBrief) return;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard
        .writeText(app_lastSubmittedBrief)
        .then(showDone)
        .catch(() => {
          if (app_fallbackCopyText(app_lastSubmittedBrief)) showDone();
        });
    } else if (app_fallbackCopyText(app_lastSubmittedBrief)) {
      showDone();
    }
  });

  window.addEventListener('vertex:localechange', () => {
    if (!copyTimer) {
      copyBtn.textContent = t('form_copy_brief');
    }
  });
}

function app_wireOpenMail() {
  const mailBtn = document.getElementById('open-mail-btn');
  if (!mailBtn) return;

  mailBtn.addEventListener('click', () => {
    if (!app_lastSubmittedBrief) return;
    const serviceLabel = app_lastSubmittedService || 'poptávka';
    const subject = `Vertex Renovace — ${serviceLabel}`;
    const href = `mailto:info@vertexrenovace.cz?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(app_lastSubmittedBrief)}`;
    window.location.href = href;
  });
}

function app_wireContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const phoneInput = document.getElementById('contact-phone');
  const emailInput = document.getElementById('contact-email');
  const locationInput = document.getElementById('contact-location');
  const channelSelect = document.getElementById('contact-channel');
  const serviceSelect = document.getElementById('contact-service');
  const messageInput = document.getElementById('contact-message');
  const calcSummaryEl = document.getElementById('contact-calc-summary');
  const errorEl = document.getElementById('contact-error');
  const successEl = document.getElementById('contact-success');
  const successDetailEl = document.getElementById('contact-success-detail');

  const requiredFields = [nameInput, phoneInput, emailInput].filter(Boolean);

  const clearFieldInvalid = (input) => {
    if (!input) return;
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  };

  const markFieldInvalid = (input) => {
    if (!input) return;
    input.setAttribute('aria-invalid', 'true');
    if (errorEl) input.setAttribute('aria-describedby', 'contact-error');
  };

  const hideError = () => {
    if (!errorEl) return;
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
  };

  const showError = (message) => {
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
    if (successEl) successEl.classList.add('hidden');
  };

  requiredFields.forEach((input) => {
    input.addEventListener('input', () => {
      clearFieldInvalid(input);
      if (errorEl && !errorEl.classList.contains('hidden')) {
        hideError();
      }
    });
  });

  app_wireDownloadBrief();
  app_wireCopyBrief();
  app_wireOpenMail();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    requiredFields.forEach(clearFieldInvalid);

    const name = nameInput ? nameInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const location = locationInput ? locationInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    if (!name || !phone || !email) {
      const emptyInputs = [
        [name, nameInput],
        [phone, phoneInput],
        [email, emailInput],
      ]
        .filter(([val, el]) => !val && el)
        .map(([, el]) => el);
      emptyInputs.forEach(markFieldInvalid);
      showError(t('form_err_required'));
      if (emptyInputs[0]) emptyInputs[0].focus();
      return;
    }

    if (!APP_EMAIL_PATTERN.test(email)) {
      markFieldInvalid(emailInput);
      showError(t('form_err_email'));
      if (emailInput) emailInput.focus();
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 9) {
      markFieldInvalid(phoneInput);
      showError(t('form_err_phone'));
      if (phoneInput) phoneInput.focus();
      return;
    }

    hideError();

    const channel = channelSelect ? channelSelect.value : '';
    const channelLabel = channelSelect && channelSelect.selectedIndex >= 0
      ? channelSelect.options[channelSelect.selectedIndex].textContent.trim()
      : '';

    const selectedService = serviceSelect && serviceSelect.selectedIndex >= 0
      ? serviceSelect.options[serviceSelect.selectedIndex].textContent.trim()
      : '';

    const summaryText = calcSummaryEl && !calcSummaryEl.classList.contains('hidden')
      ? calcSummaryEl.textContent.trim()
      : '';

    const leadRecord = {
      timestamp: new Date().toISOString(),
      name,
      phone,
      email,
      location,
      channel,
      service: selectedService,
      message,
      summary: summaryText,
    };

    app_appendLeadRecord(leadRecord);
    app_lastSubmittedBrief = app_buildBriefText(leadRecord, channelLabel);
    app_lastSubmittedService = selectedService;

    if (successDetailEl) {
      const parts = [name];
      if (location) parts.push(location);
      if (channelLabel) parts.push(channelLabel);
      if (selectedService) parts.push(selectedService);
      if (summaryText) parts.push(summaryText);
      successDetailEl.textContent = parts.join(' · ');
    }

    if (successEl) {
      successEl.classList.remove('hidden');
      successEl.scrollIntoView({
        behavior: app_prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }

    form.reset();

    if (calcSummaryEl) {
      calcSummaryEl.textContent = '';
      calcSummaryEl.classList.add('hidden');
    }
  });
}

function app_bootstrap() {
  initI18n();
  initCalculator();
  initCatalog();
  initPortfolio();

  app_wireLanguageAndCurrency();
  app_wirePricingTabs();
  app_wireTablistKeyboard('.pricing-tabs', '.tab-btn');
  app_wireTablistKeyboard('#portfolio-filters', '.filter-btn');
  app_wireMobileMenu();
  app_wireScrollChrome();
  app_wireProcessBudgetHighlight();
  app_wireFaqAccordion();
  app_wireCalcPresets();
  app_wireTradeInquiries();
  app_wireSmoothAnchors();
  app_wireScrollReveal();
  app_wireContactForm();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', app_bootstrap);
} else {
  app_bootstrap();
}

})();
