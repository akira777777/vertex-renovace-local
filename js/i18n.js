export const EXCHANGE_RATE_EUR = 25.2;

const I18N_SUPPORTED_LANGS = ['ru', 'cs', 'en'];
const I18N_SUPPORTED_CURRENCIES = ['CZK', 'EUR'];
const I18N_SUPPORTED_TABS = ['newBuild', 'renovation', 'stages', 'trades'];

const I18N_STORAGE_KEYS = {
  lang: 'vertex_lang',
  currency: 'vertex_currency',
  theme: 'vertex_theme',
};

export const state = {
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

export const TRANSLATIONS = {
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

export const PRICING_DATA = {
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

export function getAreaUnit() {
  return state.lang === 'ru' ? 'м²' : 'm²';
}

export function t(key) {
  const currentPack = TRANSLATIONS[state.lang] || TRANSLATIONS.ru;
  if (Object.prototype.hasOwnProperty.call(currentPack, key)) {
    return currentPack[key];
  }
  if (Object.prototype.hasOwnProperty.call(TRANSLATIONS.ru, key)) {
    return TRANSLATIONS.ru[key];
  }
  return key;
}

export function formatMoney(czkAmount) {
  const converted = Math.round(i18n_convertFromCzk(czkAmount));
  return `${i18n_formatNumber(converted)}\u00a0${i18n_getCurrencySymbol()}`;
}

export function formatRange(minCzk, maxCzk, unitSuffix = '') {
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
      telephone: '+420777578294',
      email: 'mozharovich99@gmail.com',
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

export function renderPricingTable() {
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

export function setLanguage(lang) {
  if (!I18N_SUPPORTED_LANGS.includes(lang) || state.lang === lang) return;
  state.lang = lang;
  i18n_writeStorage(I18N_STORAGE_KEYS.lang, lang);
  i18n_updateToggleStates();
  i18n_applyTranslations();
  i18n_updatePriceBadges();
  renderPricingTable();
  i18n_dispatchLocaleChange();
}

export function setCurrency(curr) {
  if (!I18N_SUPPORTED_CURRENCIES.includes(curr) || state.currency === curr) return;
  state.currency = curr;
  i18n_writeStorage(I18N_STORAGE_KEYS.currency, curr);
  i18n_updateToggleStates();
  i18n_updatePriceBadges();
  renderPricingTable();
  i18n_dispatchLocaleChange();
}

export function setPricingTab(tabKey) {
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

export function setTheme(theme) {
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

export function initI18n() {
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
