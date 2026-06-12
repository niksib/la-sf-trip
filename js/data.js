// ============================================================
// Данные поездки. pois и zones генерируются из ресерча.
// ============================================================
window.TRIP = {
  meta: {
    title: "Калифорния '26",
    start: '2026-06-20',
    end: '2026-06-29',
  },

  hotels: [
    { id: 'hotel-sf', name: 'Galleria Park Hotel', area: 'sf', lat: 37.7902, lng: -122.4034, address: '191 Sutter St, San Francisco', nights: '20–21 июня' },
    { id: 'hotel-sm', name: 'Santa Monica Hotel', area: 'la', lat: 34.0139, lng: -118.4932, address: '302 Colorado Ave, Santa Monica', nights: '21–25 июня' },
    { id: 'hotel-fresno', name: 'Courtyard by Marriott Fresno', area: 'fresno', lat: 36.8088, lng: -119.7905, address: '140 E Shaw Ave, Fresno', nights: '25–28 июня' },
    { id: 'hotel-sfo', name: 'Отель у аэропорта SFO', area: 'sf', lat: 37.5996, lng: -122.3866, address: 'Millbrae / Burlingame', nights: '28–29 июня' },
  ],

  days: [
    { n: 1, date: '20.06', dow: 'сб', title: 'Сан-Франциско', subtitle: 'Прилёт в 12:00 · город без машины — BART/Uber. Викторианские домики, набережная и закат над Golden Gate.', areas: ['sf'], hotelId: 'hotel-sf', drive: null },
    { n: 2, date: '21.06', dow: 'вс', title: 'Биг-Сур', subtitle: 'Забираем авто → Кремниевая долина (Apple Park в вс открывается в 11:00!) → Трасса №1 → ночной перегон в ЛА. Самый длинный день за рулём.', areas: ['bigsur', 'sf'], hotelId: 'hotel-sm', drive: '~720 км' },
    { n: 3, date: '22.06', dow: 'пн', title: 'Санта-Моника и Венис', subtitle: 'День без авто: высыпаемся, пирс, набережная пешком или на самокате до Venice Beach, закат в скейтпарке.', areas: ['la'], hotelId: 'hotel-sm', drive: 'пешком / самокат' },
    { n: 4, date: '23.06', dow: 'вт', title: 'Голливудские холмы', subtitle: 'Знак HOLLYWOOD с поляны Lake Hollywood Park, вечер и огни города — у обсерватории Гриффита.', areas: ['la'], hotelId: 'hotel-sm', drive: '~60 км' },
    { n: 5, date: '24.06', dow: 'ср', title: 'Малибу', subtitle: 'Без спешки: дикий пляж El Matador — скалы, пещеры, волны. Отдых перед горами.', areas: ['malibu', 'la'], hotelId: 'hotel-sm', drive: '~80 км' },
    { n: 6, date: '25.06', dow: 'чт', title: 'Секвойя', subtitle: 'Ранний выезд из Санта-Моники. Самое большое дерево планеты и гранитный купол Moro Rock. Ночёвка во Фресно.', areas: ['sequoia', 'fresno'], hotelId: 'hotel-fresno', drive: '~390 км' },
    { n: 7, date: '26.06', dow: 'пт', title: 'Йосемити: долина', subtitle: 'Tunnel View, водопады и отвесный El Capitan. Въезжаем рано — и из-за брони, и из-за парковок.', areas: ['yosemite', 'fresno'], hotelId: 'hotel-fresno', drive: '~300 км' },
    { n: 8, date: '27.06', dow: 'сб', title: 'Йосемити: край обрыва', subtitle: 'Верхняя дорога: вся долина с Glacier Point и эпичный обрыв Taft Point на закате.', areas: ['yosemite', 'fresno'], hotelId: 'hotel-fresno', drive: '~330 км' },
    { n: 9, date: '28.06', dow: 'вс', title: 'Дорога в залив', subtitle: 'Спокойный переезд Фресно → Саусалито. Прощальный ужин с видом на вечерний СФ через залив.', areas: ['sausalito', 'fresno'], hotelId: 'hotel-sfo', drive: '~330 км' },
    { n: 10, date: '29.06', dow: 'пн', title: 'Вылет домой', subtitle: 'Заправка у аэропорта, сдача авто, рейс в 13:25. Пока, Калифорния!', areas: ['sf'], hotelId: null, drive: '~10 км' },
  ],

  checklist: [
    { id: 'pass', text: 'Парки, важно: пасс America the Beautiful ($80) с 2026 продают только резидентам США, а для иностранцев ввели сбор $100/чел сверх $35/машина. Выгоднее Non-Resident Annual Pass за $250 (recreation.gov → Entrance Passes) — покрывает и Секвойю, и Йосемити' },
    { id: 'offline-maps', text: 'Скачать офлайн-карты в Google Maps: Йосемити, Секвойя, Биг-Сур (связи там нет)' },
    { id: 'caltrans', text: 'Hwy 1 через Биг-Сур открыта (Regent’s Slide открыли 14.01.2026), но перепроверить на roads.dot.ca.gov за 2 дня до старта' },
    { id: 'yosemite-res', text: 'Бронь на въезд в Йосемити НЕ нужна — систему резерваций на лето 2026 отменили (перепроверить на nps.gov перед вылетом)' },
    { id: 'car-booking', text: 'Подтвердить бронь авто: забор 21.06 в СФ (не в аэропорту!), сдача 29.06 в SFO' },
    { id: 'water', text: 'Во Фресно закупить воду и снеки в Walmart/Target перед парками' },
  ],

  // Заполняется генератором из ресерча:
  pois: [
    {
      "id": "galleria-park-hotel",
      "name": "Galleria Park Hotel",
      "category": "stop",
      "area": "sf",
      "lat": 37.7897,
      "lng": -122.4035,
      "priority": "must",
      "day": 1,
      "order": 1,
      "description_ru": "Бутик-отель 1911 года на 191 Sutter St — якорная точка первого дня. Юнион-сквер в двух кварталах, ворота Чайнатауна — в трёх минутах, станция BART/Muni Montgomery St — в пяти. Весь даунтаун-маршрут дня строится пешком отсюда, дальние точки — на Uber.",
      "tips_ru": "Машина в этот день не нужна: до Alamo Square и Crissy Field — Uber, всё остальное в радиусе 15 минут пешком. Спросите на ресепшен про вечерний wine hour в лобби и карту окрестностей. Залог сил на вечер: закат на Battery Spencer в ~20:35, выходить из центра нужно к 19:00.",
      "hours": "24/7",
      "price": null,
      "walk_minutes_from_hotel": 0,
      "reviews": [],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Galleria_Park_Hotel_San_Francisco.jpg/960px-Galleria_Park_Hotel_San_Francisco.jpg"
    },
    {
      "id": "alamo-square-painted-ladies",
      "name": "Alamo Square / Painted Ladies",
      "category": "viewpoint",
      "area": "sf",
      "lat": 37.7763,
      "lng": -122.4336,
      "priority": "must",
      "day": 1,
      "order": 2,
      "description_ru": "Тот самый открыточный кадр Сан-Франциско: ряд викторианских домов «Painted Ladies» (710–720 Steiner St) на фоне небоскрёбов даунтауна. Снимать нужно с травянистого восточного склона парка Alamo Square — дома и скайлайн ложатся в один кадр. Сам парк — приятный холм с туалетами и видами на город.",
      "tips_ru": "Uber от отеля ~15 мин ($12–15) — парковки в жилом районе почти нет, так что без машины тут даже проще. Утром свет падает на фасады и народу мало — идеально заехать первым пунктом. На осмотр и фото достаточно 30–40 минут.",
      "hours": "ежедневно 05:00–24:00",
      "price": "free",
      "walk_minutes_from_hotel": null,
      "reviews": [
        {
          "source": "Tripadvisor «Painted Ladies are worth it!»",
          "quote_ru": "Лучший кадр — с травянистого склона прямо напротив домов: викторианские фасады и за ними небоскрёбы. Приходите рано утром — свет лучше и нет толпы."
        },
        {
          "source": "Tripadvisor форум (Parking at Painted Ladies)",
          "quote_ru": "Это жилой квартал, уличная парковка — лотерея. На Uber или Muni сюда добираться сильно проще, чем на машине."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Painted_Ladies_San_Francisco_January_2013_panorama_2.jpg/960px-Painted_Ladies_San_Francisco_January_2013_panorama_2.jpg"
    },
    {
      "id": "crissy-field-promenade",
      "name": "Crissy Field (Golden Gate Promenade)",
      "category": "sight",
      "area": "sf",
      "lat": 37.8039,
      "lng": -122.4661,
      "priority": "must",
      "day": 1,
      "order": 3,
      "description_ru": "Плоский променад вдоль залива с открытым видом на мост Золотые Ворота — многие считают его лучшим ракурсом моста с городской стороны. Бывший военный аэродром превращён в парк с пляжем East Beach, болотным заповедником и пирсом Torpedo Wharf у самой воды. Пешая часть от East Beach до Warming Hut — около 2 км в одну сторону.",
      "tips_ru": "Uber от Alamo Square ~15 мин. Идите по променаду на запад: чем ближе к мосту, тем мощнее кадры; лучшая точка — пирс Torpedo Wharf у кафе Warming Hut (кофе, сэндвичи, туалеты). После полудня поднимается ветер и может наползти туман — куртка обязательна даже в июне.",
      "hours": "круглосуточно",
      "price": "free",
      "walk_minutes_from_hotel": null,
      "reviews": [
        {
          "source": "Tripadvisor «Great walk between Golden Gate Bridge and Palace of the Fine Arts!»",
          "quote_ru": "Лёгкая ровная прогулка от Palace of Fine Arts до самого моста — виды на Золотые Ворота лучшие в городе, и всё это бесплатно."
        },
        {
          "source": "блог Roving Vails",
          "quote_ru": "К середине дня ветер заметно усиливается — берите ветровку. За фото моста идите на Torpedo Wharf: с пирса он встаёт во весь кадр."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Crissy_Field_beach_and_Golden_Gate_Bridge.jpg/960px-Crissy_Field_beach_and_Golden_Gate_Bridge.jpg"
    },
    {
      "id": "battery-spencer",
      "name": "Battery Spencer",
      "category": "viewpoint",
      "area": "sf",
      "lat": 37.8277,
      "lng": -122.4819,
      "priority": "must",
      "day": 1,
      "order": 4,
      "description_ru": "Старая артиллерийская батарея на высоте ~150 м в Marin Headlands, по ту сторону моста. Северная башня Золотых Ворот оказывается прямо на уровне глаз, а за ней — весь Сан-Франциско: самый драматичный вид на мост, особенно на закате. 20 июня закат в ~20:35 — мост подсвечивается тёплым светом, потом загораются огни города.",
      "tips_ru": "Только Uber/такси: от Crissy Field ~20 мин, $20–25; своей машины нет — и хорошо, парковка там всего на ~16 мест. Приезжайте за 40–60 минут до заката. КРИТИЧНО про обратный путь: сотовая связь на месте нестабильна — если Uber не вызывается, спуститесь пешком вниз к Golden Gate Bridge Vista Point (~15 мин) и вызывайте оттуда, туда машине подъехать проще. Вечером машин в Headlands мало: закладывайте 10–15 мин ожидания и $35–45 до Union Square. Ветер и +12–14°C — тёплая куртка обязательна.",
      "hours": "круглосуточно",
      "price": "free",
      "walk_minutes_from_hotel": null,
      "reviews": [
        {
          "source": "Tripadvisor «Stunning view of the Golden Gate Bridge»",
          "quote_ru": "Башня моста прямо на уровне глаз, город за ней — лучший вид на Золотые Ворота из всех. Но ветрено там 95% времени, без куртки делать нечего."
        },
        {
          "source": "Tripadvisor форум (Uber to Battery Spencer)",
          "quote_ru": "Сигнал у батареи то есть, то нет. Если не ловит — идите вниз к видовой площадке у моста и вызывайте машину оттуда; GPS водителей саму батарею часто не находит."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Battery_Spencer%2C_Golden_Gate_National_Recreation_Area_-_51166417690.jpg/960px-Battery_Spencer%2C_Golden_Gate_National_Recreation_Area_-_51166417690.jpg"
    },
    {
      "id": "dragon-gate-chinatown",
      "name": "Dragon Gate (Chinatown)",
      "category": "sight",
      "area": "sf",
      "lat": 37.7907,
      "lng": -122.4056,
      "priority": "nice",
      "day": 1,
      "order": null,
      "description_ru": "Парадные ворота старейшего Чайнатауна Северной Америки — подарок Тайваня 1970 года, с драконами и львами-стражами. Сами ворота — фотостоп на 5–10 минут, но за ними начинается Grant Avenue с красными фонарями, лавками и пагодными фасадами. От отеля — буквально за углом.",
      "tips_ru": "3 минуты пешком от отеля: по Sutter до Grant и налево. Удобно заглянуть утром перед выездом на Alamo Square или вечером. Пройдите хотя бы 2–3 квартала вверх по Grant Ave — на пересечении с California St проезжает канатный трамвай, классический кадр.",
      "hours": "круглосуточно",
      "price": "free",
      "walk_minutes_from_hotel": 3,
      "reviews": [
        {
          "source": "Lucky Tuk Tuk / обзоры гидов",
          "quote_ru": "Большинство задерживается у ворот на 5–10 минут — это быстрый фотостоп, а настоящий Чайнатаун начинается дальше по Grant Avenue."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/San_Francisco_Dragon_Gate_to_Chinatown.jpg/960px-San_Francisco_Dragon_Gate_to_Chinatown.jpg"
    },
    {
      "id": "california-street-cable-car",
      "name": "California Street Cable Car (board at California & Drumm)",
      "category": "sight",
      "area": "sf",
      "lat": 37.7933,
      "lng": -122.3964,
      "priority": "nice",
      "day": 1,
      "order": null,
      "description_ru": "Прокатиться на историческом канатном трамвае 1873 года — обязательный опыт СФ, но не в очереди на Powell. Линия California — «местная»: те же деревянные вагоны, подножки и звонки, но почти без туристов. Маршрут идёт от Ferry Building круто в гору через Чайнатаун и Nob Hill мимо отеля Fairmont и собора Grace.",
      "tips_ru": "Садитесь на конечной California & Drumm (рядом с Ferry Building, 12 мин пешком от отеля) — очередь минимальная и можно занять место на подножке. На линиях Powell у поворотного круга стоят по 40–60 минут — не тратьте время. Билет $8 в одну сторону: приложение MuniMobile или наличные кондуктору без сдачи. Линия проходит в одном квартале от отеля (California & Kearny) — выйти можно прямо там.",
      "hours": "ежедневно ~07:00–22:30",
      "price": "$8",
      "walk_minutes_from_hotel": 12,
      "reviews": [
        {
          "source": "блог A Modern Mother",
          "quote_ru": "Не стойте в очереди на конечной Powell — идите на линию California или садитесь по пути на промежуточной остановке: если есть место, вас возьмут."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/San_Francisco_Cable_Car_No._57_on_California_Street-6669.jpg/960px-San_Francisco_Cable_Car_No._57_on_California_Street-6669.jpg"
    },
    {
      "id": "ferry-building",
      "name": "Ferry Building Marketplace",
      "category": "food",
      "area": "sf",
      "lat": 37.7955,
      "lng": -122.3935,
      "priority": "nice",
      "day": 1,
      "order": null,
      "description_ru": "Историческое здание паромного вокзала 1898 года с часовой башней — главный гастрономический рынок города. Внутри устричный бар Hog Island, легендарная пекарня Acme Bread, шоколад Dandelion, сыры Cowgirl Creamery. 20 июня — суббота: утром перед зданием разворачивается самый большой фермерский рынок недели.",
      "tips_ru": "15 минут пешком от отеля по Sutter/Market. Если успеете утром в субботу — фермерский рынок работает 08:00–14:00, местные шефы закупаются именно здесь. Дюжина устриц в Hog Island ~$45 — недёшево, но это одни из лучших устриц на побережье. Удобно совместить с посадкой на канатный трамвай California (конечная в квартале).",
      "hours": "лавки ~08:00–20:00; фермерский рынок сб 08:00–14:00",
      "price": "$$",
      "walk_minutes_from_hotel": 15,
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Туристично и недёшево, но очень атмосферно — под одной крышей лучшие продуктовые лавки города."
        },
        {
          "source": "Eater SF",
          "quote_ru": "Устрицы Hog Island каждое утро привозят с их собственной фермы в Tomales Bay — берите сырыми, это звезда меню."
        },
        {
          "source": "Foodnut.com",
          "quote_ru": "Устрицы чуть дороже среднего, но свежесть того стоит; хлеб Acme к ним — лучший в городе."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/San_Francisco_Ferry_Building_%28cropped%29.jpg/960px-San_Francisco_Ferry_Building_%28cropped%29.jpg"
    },
    {
      "id": "salesforce-park",
      "name": "Salesforce Park",
      "category": "sight",
      "area": "sf",
      "lat": 37.7898,
      "lng": -122.3966,
      "priority": "nice",
      "day": 1,
      "order": null,
      "description_ru": "Парк площадью 2,2 га на крыше транзитного центра, на высоте 21 м над улицей: 600 деревьев, сады по климатическим зонам, фонтан, реагирующий на проезжающие внизу автобусы, и вид на Salesforce Tower прямо над головой. Туристы сюда почти не доходят — это «секретный» зелёный этаж даунтауна.",
      "tips_ru": "10 минут пешком от отеля. Подняться можно на бесплатной мини-гондоле с угла Mission St и Fremont St (работает с 08:00) или на эскалаторах/лифтах из транзитного центра. Логично связать в одну прогулку с Ferry Building — между ними 7 минут пешком.",
      "hours": "ежедневно 06:00–21:00 (летом)",
      "price": "free",
      "walk_minutes_from_hotel": 10,
      "reviews": [
        {
          "source": "Tripadvisor «Stunning rooftop garden»",
          "quote_ru": "Потрясающий сад на крыше автовокзала: сошёл с шумной улицы, поднялся на эскалаторе — и ты в парке среди небоскрёбов, почти без людей."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Salesforce_Park%2C_San_Francisco_2023-07-18.jpg/960px-Salesforce_Park%2C_San_Francisco_2023-07-18.jpg"
    },
    {
      "id": "lombard-street",
      "name": "Lombard Street (crooked block)",
      "category": "sight",
      "area": "sf",
      "lat": 37.8019,
      "lng": -122.4195,
      "priority": "nice",
      "day": 1,
      "order": null,
      "description_ru": "«Самая извилистая улица мира»: восемь крутых поворотов на одном квартале между Hyde и Leavenworth, засаженных гортензиями. Сверху открывается вид на залив, остров Алькатрас и башню Coit Tower. Зрелище на 15–20 минут — забавно смотреть, как машины ползут вниз по серпантину.",
      "tips_ru": "Лучшие фото — снизу, от пересечения с Leavenworth St, когда весь серпантин в кадре. Пешком от отеля далеко (35 мин в горку) — удобнее Uber ~10 мин или канатный Powell-Hyde, который останавливается прямо у верха улицы. Меньше всего народу рано утром и после 18:00. Помните: это жилая улица — не позируйте на подъездных дорожках.",
      "hours": "круглосуточно",
      "price": "free",
      "walk_minutes_from_hotel": 35,
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Красивая улица, но хайп преувеличен: днём толпы туристов и вереница машин. Рано утром — совсем другое дело."
        },
        {
          "source": "Tripadvisor «A Few Tips About Lombard St.»",
          "quote_ru": "Спуститесь пешком по боковым лестницам и снимайте снизу — сверху сам серпантин почти не видно."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/San_Francisco_%28CA%2C_USA%29%2C_Lombard_Street%2C_Blick_auf_Alcatraz_--_2022_--_3080.jpg/960px-San_Francisco_%28CA%2C_USA%29%2C_Lombard_Street%2C_Blick_auf_Alcatraz_--_2022_--_3080.jpg"
    },
    {
      "id": "pier-39-sea-lions",
      "name": "Pier 39 Sea Lions (K-Dock)",
      "category": "sight",
      "area": "sf",
      "lat": 37.8098,
      "lng": -122.4104,
      "priority": "nice",
      "day": 1,
      "order": null,
      "description_ru": "Знаменитая колония калифорнийских морских львов, оккупировавшая док K у пирса 39 после землетрясения 1989 года. Важная честная оговорка: в конце июня большинство животных уплывает на брачный сезон к островам Чаннел, на доке остаётся лишь несколько штук. Сам Pier 39 — шумный туристический аттракцион с сувенирами и уличной едой.",
      "tips_ru": "Заходите, только если всё равно гуляете по Embarcadero (например, после Lombard Street — 10 мин пешком). Смотровая площадка у K-Dock бесплатная, слева от входа на пирс. Не стройте на это отдельный маршрут в июне — морских львов может быть всего 2–3.",
      "hours": "док — круглосуточно; магазины пирса 10:00–21:00",
      "price": "free",
      "walk_minutes_from_hotel": 38,
      "reviews": [
        {
          "source": "Tripadvisor «Sea Lions are not around much in June/July»",
          "quote_ru": "Больше всего ждали морских львов, а в июне их почти нет — уходят на острова Чаннел на размножение. За два захода видели всего пару."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Sea_lions_at_Pier_39_2.jpg/960px-Sea_lions_at_Pier_39_2.jpg"
    },
    {
      "id": "palace-of-fine-arts",
      "name": "Palace of Fine Arts",
      "category": "sight",
      "area": "sf",
      "lat": 37.8029,
      "lng": -122.4484,
      "priority": "nice",
      "day": 1,
      "order": null,
      "description_ru": "Грандиозная римская ротонда с колоннадой у лагуны — единственное сохранившееся сооружение Панамо-Тихоокеанской выставки 1915 года. Отражение в воде с лебедями делает её самым фотогеничным местом города. Идеально ложится в маршрут: ротонда стоит в 15 минутах пешком от начала променада Crissy Field.",
      "tips_ru": "Лайфхак дня: по дороге из Alamo Square попросите Uber высадить вас у Palace of Fine Arts, осмотрите ротонду (20–30 минут достаточно) и дойдите пешком до Crissy Field — сэкономите одну поездку. Вход свободный, красивее всего при низком вечернем или утреннем солнце.",
      "hours": "парк — круглосуточно",
      "price": "free",
      "walk_minutes_from_hotel": null,
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Ротонда у тихой лагуны выглядит как из другой эпохи, отражение в воде — невероятно фотогенично. Обойти всё и прочитать историю можно за 30 минут."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Palace_of_Fine_Arts_%2816794p%29.jpg/960px-Palace_of_Fine_Arts_%2816794p%29.jpg"
    },
    {
      "id": "the-coffee-movement",
      "name": "The Coffee Movement",
      "category": "coffee",
      "area": "sf",
      "lat": 37.7948,
      "lng": -122.4103,
      "priority": "nice",
      "day": 1,
      "order": null,
      "description_ru": "Крошечная спешелти-кофейня на границе Чайнатауна и Nob Hill, которую в городских рейтингах регулярно называют лучшим кофе Сан-Франциско (4,8 на Yelp при 700+ отзывах). Фирменные вещи — кофейные флайты-дегустации и сезонные латте вроде orange vanilla. Внутри мест нет — пьёшь на лавочке, пока мимо громыхают канатные трамваи.",
      "tips_ru": "12–15 минут от отеля в горку через Чайнатаун — удобно совместить с прогулкой по Grant Avenue. Очередь по утрам бывает, но движется быстро. Берите флайт из трёх подач или orange vanilla latte (~$6).",
      "hours": "ежедневно ~07:00–16:00",
      "price": "$5-8",
      "walk_minutes_from_hotel": 14,
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "Orange vanilla latte — как жидкий апельсиновый шоколад. Один из лучших кофейных опытов в городе."
        },
        {
          "source": "Yelp / Wanderlog",
          "quote_ru": "Сидячих мест внутри нет — берите с собой и садитесь снаружи: мимо проезжают канатные трамваи, лучшие декорации для кофе в СФ."
        }
      ],
      "image_url": null
    },
    {
      "id": "tadich-grill",
      "name": "Tadich Grill",
      "category": "food",
      "area": "sf",
      "lat": 37.7934,
      "lng": -122.3995,
      "priority": "must",
      "day": 1,
      "order": null,
      "description_ru": "Старейший ресторан Калифорнии — работает с 1849 года, со времён золотой лихорадки. Деревянная барная стойка, официанты в белых кителях, отдельные кабинки — олдскул в лучшем виде. Фирменное блюдо — чоппино (сан-францисская похлёбка из краба и морепродуктов в томатном бульоне) и местная рыба sand dabs.",
      "tips_ru": "6 минут пешком от отеля — идеален на ланч в день прилёта. Броней не принимают вообще: приходите к открытию в 11:30 (сб) или садитесь за барную стойку — там очередь движется быстрее. ВАЖНО: по воскресеньям закрыт; в субботу 20 июня работает до 21:00.",
      "hours": "пн–пт 11:00–21:00, сб 11:30–21:00, вс закрыт",
      "price": "$$$ (~$30-50 на человека)",
      "walk_minutes_from_hotel": 6,
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Отличная еда, коктейли и сервис: клэм-чаудер и краб Луи держат планку, как и десятилетия назад."
        },
        {
          "source": "TripAdvisor",
          "quote_ru": "Краб Дандженесс с креветками à la Monza — «выбрал бы это блюдо для последнего ужина в жизни». Всё как 44 года назад, когда я был тут впервые."
        },
        {
          "source": "Yelp",
          "quote_ru": "Берите рыбу и чиоппино, а не стейки — рибай тонкий и не стоит денег. Сюда ходят за классикой и атмосферой, не за модной кухней."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Tadich_Grill%2C_San_Francisco%2C_California_-_Stierch.jpg/960px-Tadich_Grill%2C_San_Francisco%2C_California_-_Stierch.jpg"
    },
    {
      "id": "sotto-mare",
      "name": "Sotto Mare",
      "category": "food",
      "area": "sf",
      "lat": 37.7997,
      "lng": -122.4083,
      "priority": "nice",
      "day": 1,
      "order": null,
      "description_ru": "Итальянско-сицилийская рыбная траттория в North Beach, знаменитая блюдом с нескромным названием «The Best Damn Crab Cioppino» — гигантской кастрюлей чоппино с крабом, которую спокойно делят на двоих. Шумно, тесно, по-домашнему — классика итальянского квартала.",
      "tips_ru": "Хорошо встраивается между Lombard Street и Pier 39 (всё в North Beach, 15–18 мин пешком от отеля). Онлайн-броней нет — приходите до 18:00 или будьте готовы подождать у входа. Чоппино на двоих (~$55) + бокал домашнего вина — оптимальный заказ.",
      "hours": "ежедневно ~11:30–21:30",
      "price": "$$$ (чоппино ~$55 на двоих)",
      "walk_minutes_from_hotel": 17,
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "«Best Damn Crab Cioppino» — ароматный, переполнен моллюсками и крабом, порция огромная: вдвоём еле осилили."
        },
        {
          "source": "Yelp",
          "quote_ru": "Бульон в чоппино показался чуть недосоленным, но количество морепродуктов всё компенсирует. Броней нет — к 18:30 уже очередь на улице."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/SF_Cioppino_09of9_%288735185963%29.jpg/960px-SF_Cioppino_09of9_%288735185963%29.jpg"
    },
    {
      "id": "apple-park-visitor-center",
      "name": "Apple Park Visitor Center",
      "category": "sight",
      "area": "sf",
      "lat": 37.3328,
      "lng": -122.0054,
      "priority": "must",
      "day": 2,
      "order": 1,
      "description_ru": "Единственное место, откуда обычному человеку можно взглянуть на «космический корабль» Apple: терраса на крыше с видом на кольцо штаб-квартиры, AR-макет кампуса, кафе с фирменным кофе и магазин с сувенирами, которых нет в обычных Apple Store (футболки, кружки с логотипом). Сам кампус закрыт — видно только часть кольца за деревьями.",
      "tips_ru": "ВАЖНО: 21 июня — воскресенье, центр открывается только в 11:00! Если хотите крышу и кофе — выезжайте из SF около 10:00 и будьте к открытию, 30-40 минут достаточно. Бесплатная парковка у входа (N Tantau Ave). Если приедете раньше — кольцо чуть видно снаружи, но смысл именно в террасе.",
      "hours": "вс 11:00-18:00, пн-сб 10:00-19:00",
      "price": "free",
      "walk_minutes_from_hotel": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Apple_Park_Visitor_Center_3_2018-01-24.jpg/960px-Apple_Park_Visitor_Center_3_2018-01-24.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "С террасы видно лишь небольшой кусок кольца главного здания — по сути это большой Apple Store, не стройте вокруг него полдня."
        },
        {
          "source": "TripAdvisor",
          "quote_ru": "Провели около часа и не пожалели: AR-макет кампуса впечатляет, а сувениры здесь эксклюзивные — как «новинка по пути» остановка стоит того даже не для фаната Apple."
        }
      ]
    },
    {
      "id": "old-fishermans-wharf-monterey",
      "name": "Old Fisherman's Wharf (Old Fisherman's Grotto)",
      "category": "food",
      "area": "bigsur",
      "lat": 36.6037,
      "lng": -121.8932,
      "priority": "nice",
      "day": 2,
      "order": 2,
      "description_ru": "Старый рыбацкий пирс Монтерея — лучшая точка для быстрого обеда на маршруте: знаменитый монтерейский клэм-чаудер в хлебной тарелке из сардо. Old Fisherman's Grotto 12 лет подряд брал «лучший чаудер округа Монтерей». По пирсу гуляют сивучи и пеликаны.",
      "tips_ru": "Это самый реалистичный обед дня (~13:00) — Big Sur Bakery сгорела и закрыта, а Nepenthe будет слишком поздно для ланча. Почти все рестораны на пирсе раздают бесплатные пробники чаудера — продегустируйте и выбирайте. Если хотите быстрее: чаудер навынос в Grotto Fish Market за ~15 минут. Парковка на муниципальной стоянке у пирса (~$2-3/час). Закладывайте 45-60 минут.",
      "hours": "примерно 11:00-20:00 (Grotto)",
      "price": "$15-25",
      "walk_minutes_from_hotel": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Old_Fisherman%27s_Wharf%2C_Monterey%2C_California_LCCN2013630517.tif/lossy-page1-960px-Old_Fisherman%27s_Wharf%2C_Monterey%2C_California_LCCN2013630517.tif.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Лучший клэм-чаудер в Монтерее: густой, сливочный, в поджаренной хлебной тарелке, смазанной чесночным маслом."
        },
        {
          "source": "TripAdvisor",
          "quote_ru": "На пирсе раздают бесплатные пробники чаудера — пройдитесь, попробуйте у нескольких и садитесь там, где вкуснее. Само по себе развлечение."
        },
        {
          "source": "California Through My Lens (блог)",
          "quote_ru": "Выглядит как туристическая ловушка на пирсе, но кормят на удивление отлично; а вот не-морские блюда заметно слабее — берите именно чаудер."
        }
      ]
    },
    {
      "id": "carmel-crossroads-gas",
      "name": "Gas stop: Crossroads Shopping Center, Carmel (Hwy 1 x Rio Rd)",
      "category": "stop",
      "area": "bigsur",
      "lat": 36.5384,
      "lng": -121.909,
      "priority": "must",
      "day": 2,
      "order": 3,
      "description_ru": "Последняя «нормальная» заправка перед Биг-Суром: заправки у торгового центра Crossroads на выезде из Кармела (Chevron/Shell). Дальше на 100+ км только одна-две заправки в самом Биг-Суре по $7+ за галлон — на ~$2 дороже, чем здесь.",
      "tips_ru": "Залейте ПОЛНЫЙ бак — его с запасом хватит на весь Биг-Сур до Камбрии/Сан-Луис-Обиспо. Заодно туалет и вода в супермаркете Safeway. Здесь же удобно скачать офлайн-карты: дальше в Биг-Суре сотовой связи почти нет.",
      "hours": null,
      "price": null,
      "walk_minutes_from_hotel": null,
      "image_url": null,
      "reviews": [
        {
          "source": "TripAdvisor (форум Big Sur)",
          "quote_ru": "Бензин в Кармеле примерно на $2/галлон дешевле, чем в Биг-Суре в 20 милях южнее; в самом Биг-Суре видели $7.20 за regular."
        }
      ]
    },
    {
      "id": "point-lobos",
      "name": "Point Lobos State Natural Reserve",
      "category": "sight",
      "area": "bigsur",
      "lat": 36.516,
      "lng": -121.9371,
      "priority": "nice",
      "day": 2,
      "order": 4,
      "description_ru": "«Корона» прибрежных парков Калифорнии: бирюзовые бухты, кипарисовые рощи, морские львы, выдры и тюлени с смотровых точек в 5 минутах от парковки. Если выбирать между Point Lobos и 17-Mile Drive — почти все голосуют за Point Lobos: дикая природа вместо особняков и гольф-полей.",
      "tips_ru": "При вашем графике — только короткая версия: парковка Sea Lion Point, петля 30-40 минут (Sea Lion Point Trail или Cypress Grove). Полный осмотр — 3-4 часа, столько у вас нет. В летние выходные въезд парковки внутри заполняются к полудню — возможно, придётся парковаться на обочине Hwy 1 (бесплатно) и заходить пешком.",
      "hours": "8:00 — 30 мин после заката",
      "price": "$10/машина",
      "walk_minutes_from_hotel": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Point_Lobos_3.jpg/960px-Point_Lobos_3.jpg",
      "reviews": [
        {
          "source": "TripAdvisor (форум Monterey)",
          "quote_ru": "Если время есть только на одно — Point Lobos: 17-Mile Drive это в основном особняки и гольф-поля, а здесь настоящая дикая природа, тропы и морские львы."
        }
      ]
    },
    {
      "id": "seventeen-mile-drive-lone-cypress",
      "name": "17-Mile Drive (Lone Cypress)",
      "category": "viewpoint",
      "area": "bigsur",
      "lat": 36.5686,
      "lng": -121.965,
      "priority": "nice",
      "day": 2,
      "order": 5,
      "description_ru": "Платная частная дорога через Pebble Beach с открыточным видом на Одинокий Кипарис (Lone Cypress) — символ побережья, которому ~250 лет. Виды красивые, но честный вердикт при ограниченном времени: пропускайте — полный круг занимает 2-3 часа, а половина маршрута — это особняки и гольф-поля.",
      "tips_ru": "ВЕРДИКТ: при вашем плотном дне — скорее пропустить в пользу Point Lobos (дешевле, дичее, быстрее). Если всё же едете: въезд через Pacific Grove Gate, не выходите из машины дольше чем на фото у Lone Cypress и Bird Rock, и плата $12.25 возвращается чеком от $35 в ресторанах Pebble Beach.",
      "hours": "с рассвета до заката",
      "price": "$12.25/машина",
      "walk_minutes_from_hotel": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Lone_Cypress_17-Mile_Drive_2013.jpg/960px-Lone_Cypress_17-Mile_Drive_2013.jpg",
      "reviews": [
        {
          "source": "Senta & Eric Somewhere (тревел-блог)",
          "quote_ru": "Большая часть маршрута показалась однообразной — за те же эмоции Point Lobos или бесплатный Carmel Beach рядом дают больше."
        },
        {
          "source": "TripAdvisor",
          "quote_ru": "Виды стоят $12, но закладывайте 2-3 часа — быстро «пробежать» не получится, на каждой остановке хочется выйти."
        }
      ]
    },
    {
      "id": "garrapata-soberanes-point",
      "name": "Garrapata State Park (Soberanes Point)",
      "category": "viewpoint",
      "area": "bigsur",
      "lat": 36.4492,
      "lng": -121.9292,
      "priority": "nice",
      "day": 2,
      "order": 6,
      "description_ru": "Первый «настоящий Биг-Сур» после Кармела — бесплатный и почти без туристов. Короткая тропа от обочины к мысу Соберанес: обрывы, прибой, весной-летом цветы. Виды уровня платных парков за 15-20 минут.",
      "tips_ru": "Парковка — грунтовые карманы вдоль Hwy 1 у ворот Gate 8-10 (никаких знаков-указателей — ориентируйтесь по координатам). Идеальная разминка ног на 15-20 минут без потери темпа. Если успели в Point Lobos и время поджимает — можно пропустить без угрызений.",
      "hours": "рассвет — закат",
      "price": "free",
      "walk_minutes_from_hotel": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/USA_-_California_-_Garrapata_State_Park_-_Vista_Point.jpg/960px-USA_-_California_-_Garrapata_State_Park_-_Vista_Point.jpg",
      "reviews": [
        {
          "source": "Sea to Sequoia (тревел-блог)",
          "quote_ru": "Один из лучших вьюпойнтов Биг-Сура — бесплатно и без толп: короткая тропа на мыс с видами не хуже, чем в платных парках по соседству."
        }
      ]
    },
    {
      "id": "bixby-creek-bridge",
      "name": "Bixby Creek Bridge (Castle Rock Viewpoint)",
      "category": "viewpoint",
      "area": "bigsur",
      "lat": 36.3724,
      "lng": -121.9029,
      "priority": "must",
      "day": 2,
      "order": 7,
      "description_ru": "Самый знаменитый мост западного побережья (1932, высота 85 м) — открыточный кадр Биг-Сура и заставка сериала Big Little Lies. Лучший ракурс — со смотровой Castle Rock Viewpoint на северной стороне моста: арка моста на фоне обрыва и океана.",
      "tips_ru": "Парковка у Castle Rock Viewpoint маленькая и в летний воскресный день забита — наберитесь терпения, оборот машин быстрый (все стоят 10-15 минут). Не ходите по мосту и не слезайте с тропы — обрывы реальные. Альтернативный ракурс без толпы — Hurricane Point в миле южнее. 15-20 минут достаточно.",
      "hours": null,
      "price": "free",
      "walk_minutes_from_hotel": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Bixby_Creek_Bridge%2C_California%2C_USA_-_May_2013.jpg/960px-Bixby_Creek_Bridge%2C_California%2C_USA_-_May_2013.jpg",
      "reviews": [
        {
          "source": "Roadtripping California (блог)",
          "quote_ru": "Одно из самых людных мест всего Биг-Сура: в выходные в хорошую погоду место на парковке найти трудно или невозможно — приезжайте не в пик или будьте готовы покружить."
        },
        {
          "source": "TripAdvisor",
          "quote_ru": "Фото не передают масштаб — вживую мост и 80-метровый обрыв под ним впечатляют сильнее любой картинки."
        }
      ]
    },
    {
      "id": "pfeiffer-beach",
      "name": "Pfeiffer Beach",
      "category": "beach",
      "area": "bigsur",
      "lat": 36.2394,
      "lng": -121.8176,
      "priority": "nice",
      "day": 2,
      "order": 8,
      "description_ru": "Единственный в Калифорнии пляж с фиолетовым песком (марганцевый гранат, вымываемый с холмов) и скала Keyhole Rock с природной аркой, через которую на закате бьёт луч света. Дикий, ветреный, совершенно некупальный — но очень фотогеничный.",
      "tips_ru": "Честно: при вашем графике это опция «если идёте с опережением» — заезд съедает ~1 час. Съезд Sycamore Canyon Rd не подписан, дорога 3,2 км однополосная и узкая (разъезд по карманам). Оплата $15 НАЛИЧНЫМИ — будка не всегда принимает карты. Важно: фиолетовый песок ярче всего после зимних дождей, в июне его может быть почти не видно — не ждите фото из интернета.",
      "hours": "9:00-20:00",
      "price": "$15/машина (наличные)",
      "walk_minutes_from_hotel": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Pfeiffer_Beach_at_Dusk_%28Unsplash%29.jpg/960px-Pfeiffer_Beach_at_Dusk_%28Unsplash%29.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Определённо стоит $15: виды потрясающие, а арка Keyhole Rock уникальна. Дорога узкая и нервная, но результат того стоит."
        },
        {
          "source": "Be My Travel Muse (блог)",
          "quote_ru": "Фиолетовые разводы на песке надо искать у подножия холмов и после дождя — летом многие уезжают разочарованными, что «пляж не фиолетовый»."
        }
      ]
    },
    {
      "id": "nepenthe",
      "name": "Nepenthe",
      "category": "food",
      "area": "bigsur",
      "lat": 36.2218,
      "lng": -121.7597,
      "priority": "nice",
      "day": 2,
      "order": 9,
      "description_ru": "Легендарный ресторан 1949 года на скале 250 м над океаном — возможно, лучшая ресторанная терраса Калифорнии. Фирменное блюдо — Ambrosia Burger. Сюда едут не за едой, а за видом и атмосферой: терраса, камин, кондоры над головой.",
      "tips_ru": "Так как Big Sur Bakery сгорела, это главный «красивый» перекус в Биг-Суре — но честный консенсус: еда средняя и дорогая, вид — десять из десяти. Оптимально: не полноценный обед, а напиток/десерт на террасе 30-40 минут (~17:00-17:30 по вашему графику). В пик сезона ожидание столика 30-60 минут, бронь не принимают. Ниже этажом — Café Kevah (проще и дешевле, работает днём).",
      "hours": "11:30-22:00",
      "price": "$$$ (бургер ~$26)",
      "walk_minutes_from_hotel": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/NEPENTHE_-_BIG_SUR_COAST_OF_CALIFORNIA.jpg/960px-NEPENTHE_-_BIG_SUR_COAST_OF_CALIFORNIA.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Переоценено и дорого: Ambrosia Burger суховат, а «фирменный соус» — почти как в Биг-Маке. Платите вы за вид."
        },
        {
          "source": "TripAdvisor (форум Big Sur)",
          "quote_ru": "Еда обычная, но сидеть на террасе над океаном — опыт, ради которого сюда и едут. Берите напитки и закат, а не ужин."
        },
        {
          "source": "Foursquare",
          "quote_ru": "Ambrosia Burger совершенен — поспорьте, что это не топ-3 бургеров в вашей жизни. Мнения о нём полярные, но терраса мирит всех."
        }
      ]
    },
    {
      "id": "mcway-falls",
      "name": "McWay Falls",
      "category": "viewpoint",
      "area": "bigsur",
      "lat": 36.1578,
      "lng": -121.6724,
      "priority": "must",
      "day": 2,
      "order": 10,
      "description_ru": "Визитная карточка Биг-Сура: 24-метровый водопад, падающий прямо на нетронутый песчаный пляж бирюзовой бухты (один из двух «tidefall» в США). Сам пляж закрыт для спуска — поэтому он и выглядит первозданно.",
      "tips_ru": "ВАЖНО: тропа Overlook Trail закрыта на долгий ремонт подпорной стены (с апреля 2025, ремонт продолжается в 2026) — водопад смотрят со смотровой площадки прямо у обочины Hwy 1. Это бесплатно и быстро: парковка в карманах вдоль шоссе, 10-15 минут на всё. Заезжать на платную парковку парка ($10) смысла сейчас нет. Лучший свет — ближе к закату, бухта смотрит на юго-запад.",
      "hours": "8:00 — закат",
      "price": "free (с обочины)",
      "walk_minutes_from_hotel": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/McWay_Falls_Big_Sur_September_2012_001.jpg/960px-McWay_Falls_Big_Sur_September_2012_001.jpg",
      "reviews": [
        {
          "source": "AllTrails",
          "quote_ru": "Тропа к обзорной точке закрыта на ремонт — но вид со стороны шоссе всё равно открыточный, 10 минут остановки достаточно."
        },
        {
          "source": "TripAdvisor",
          "quote_ru": "Самое фотографируемое место Биг-Сура: водопад на пляж, куда нельзя спуститься — поэтому он и выглядит как с другой планеты."
        }
      ]
    },
    {
      "id": "ragged-point",
      "name": "Ragged Point Inn viewpoint",
      "category": "viewpoint",
      "area": "bigsur",
      "lat": 35.7807,
      "lng": -121.3308,
      "priority": "nice",
      "day": 2,
      "order": 11,
      "description_ru": "«Ворота Биг-Сура» с юга: сад на краю 120-метрового обрыва с панорамой всего изрезанного побережья на север. При отеле — кафе с кофе и снэками, туалеты, заправка. Отличная точка встретить закат (21 июня ~20:28).",
      "tips_ru": "Бесплатно, парковка большая, 15-25 минут. По вашему таймингу это идеальное закатное место перед финальным перегоном. Бензин здесь ~$7/галлон — только если совсем критично, лучше дотянуть до Камбрии/SLO. Кафе к вечеру может уже закрыться — кофе не гарантирован.",
      "hours": null,
      "price": "free",
      "walk_minutes_from_hotel": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Ragged_Point_%2819334367714%29.jpg/960px-Ragged_Point_%2819334367714%29.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "«Мини-Биг-Сур» в одной остановке: сад, обрыв, панорама побережья — идеально размять ноги, выпить кофе и заправиться (дорого)."
        }
      ]
    },
    {
      "id": "piedras-blancas-elephant-seals",
      "name": "Elephant Seal Vista Point (Piedras Blancas)",
      "category": "sight",
      "area": "bigsur",
      "lat": 35.6629,
      "lng": -121.2572,
      "priority": "must",
      "day": 2,
      "order": 12,
      "description_ru": "Единственное в мире лежбище морских слонов прямо у дороги — бесплатно, без билетов, 365 дней в году. Сотни туш до 2,5 тонн в нескольких метрах от деревянного настила: храпят, кидаются песком, толкаются. В июне как раз линька — подходят взрослые самцы и подростки.",
      "tips_ru": "Большая парковка прямо у Hwy 1, настил вдоль обрыва — 15-25 минут достаточно. Июнь — линька: тюлени гарантированно на пляже. Постарайтесь успеть до темноты (закат 20:28) — освещения нет. Животных видно и слышно (и слегка пахнет) с любой точки настила, бинокль не нужен.",
      "hours": "круглосуточно, смотровая открыта всегда",
      "price": "free",
      "walk_minutes_from_hotel": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Seals_at_Piedras_Blancas_elephant_seal_rookery_2013_03.jpg/960px-Seals_at_Piedras_Blancas_elephant_seal_rookery_2013_03.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Шумно, немного воняет и совершенно потрясающе — как живой выпуск канала о природе: одни кидаются песком, другие бодаются за место."
        },
        {
          "source": "Friends of the Elephant Seal",
          "quote_ru": "Единственное легкодоступное лежбище морских слонов в мире — бесплатно, открыто каждый день, бронировать ничего не надо."
        }
      ]
    },
    {
      "id": "madonna-inn",
      "name": "Madonna Inn",
      "category": "stop",
      "area": "bigsur",
      "lat": 35.267,
      "lng": -120.6752,
      "priority": "nice",
      "day": 2,
      "order": 13,
      "description_ru": "Легендарный китч-отель 1958 года в Сан-Луис-Обиспо: розовый интерьер, 110 тематических номеров и главная достопримечательность — мужской туалет с писсуаром-водопадом из камня (Top-10 туалетов США по версии Travel Channel). Плюс знаменитый розовый торт Pink Champagne Cake в круглосуточно розовой пекарне.",
      "tips_ru": "Идеальная техническая остановка на ночном перегоне (~21:30-22:00 по вашему графику): туалет-достопримечательность, кофе и кусок Pink Champagne Cake в дорогу из Copper Café/пекарни (работают до ~22:00, уточните на месте). Вход свободный, парковка бесплатная, 20-30 минут. Съезд Madonna Rd прямо с US-101.",
      "hours": "пекарня/кафе до ~22:00",
      "price": "free (торт $8-10)",
      "walk_minutes_from_hotel": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Madonna_Inn_-_September_2023_-_Sarah_Stierch_04.jpg/960px-Madonna_Inn_-_September_2023_-_Sarah_Stierch_04.jpg",
      "reviews": [
        {
          "source": "California Through My Lens (блог)",
          "quote_ru": "Писсуар-водопад включается датчиком движения — и почти каждый раз в мужской туалет заглядывают женщины с камерами: это официальная причина остановки половины гостей."
        },
        {
          "source": "TripAdvisor",
          "quote_ru": "Розовый китч, который надо увидеть раз в жизни: 20 минут на туалет, лобби и кусок Pink Champagne Cake — лучшая остановка на 101-м шоссе."
        }
      ]
    },
    {
      "id": "google-visitor-experience",
      "name": "Google Visitor Experience и статуи Android",
      "category": "sight",
      "area": "sf",
      "day": 2,
      "order": null,
      "lat": 37.4231,
      "lng": -122.0775,
      "priority": "nice",
      "description_ru": "Кампус Google в Маунтин-Вью: единственный в мире официальный магазин Google-мерча, кафе и площадь со знаменитыми статуями Android-версий (Jelly Bean, KitKat и др.). Быстрая фан-остановка на 20–30 минут — селфи с зелёным роботом обязательно.",
      "tips_ru": "В воскресенье открыто с 10:00 — удобно заехать ПЕРЕД Apple Park (он в вс с 11:00): Шорлайн-бульвар съезд с US-101, бесплатная парковка Lot C (1 Amphitheatre Pkwy). Дальше 15 минут до Купертино.",
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "Бесплатно и без брони: магазин с эксклюзивным мерчем, кофе и статуи Android на площади — больше получаса тут делать нечего, но фото классные."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Android_Lawn_Statues_%2812758285644%29.jpg/960px-Android_Lawn_Statues_%2812758285644%29.jpg",
      "hours": "пн–сб 9:00–18:00, вс 10:00–17:00",
      "price": "free",
      "walk_minutes_from_hotel": null
    },
    {
      "id": "stanford-main-quad",
      "name": "Stanford University — Main Quad",
      "category": "sight",
      "area": "sf",
      "day": 2,
      "order": null,
      "lat": 37.4274,
      "lng": -122.1697,
      "priority": "nice",
      "description_ru": "Самый красивый кампус Америки: песчаниковые аркады Main Quad в романо-миссионерском стиле, мозаики Memorial Church и пальмовая аллея Palm Drive. Если интересны университеты — это полчаса-час чистого «вау».",
      "tips_ru": "По выходным парковка на кампусе бесплатная. Палало-Альто — первый съезд с US-101 по пути из СФ, логично заехать до Маунтин-Вью. Если время жмёт — хотя бы проехать по Palm Drive до Овала.",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Аркады и резьба по песчанику — мастерская работа, внутренний двор как оазис; Memorial Church с витражами — главная жемчужина."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Stanford_University_Main_Quad_May_2011_005.jpg/960px-Stanford_University_Main_Quad_May_2011_005.jpg",
      "hours": "двор открыт всегда",
      "price": "free",
      "walk_minutes_from_hotel": null
    },
    {
      "id": "hp-garage",
      "name": "HP Garage — «родина Кремниевой долины»",
      "category": "sight",
      "area": "sf",
      "day": 2,
      "order": null,
      "lat": 37.4436,
      "lng": -122.1542,
      "priority": "nice",
      "description_ru": "Гараж 12×18 футов на 367 Addison Ave, где в 1939-м Хьюлетт и Паккард основали HP, — официально объявлен «Birthplace of Silicon Valley». Внутрь не пускают, но табличка и сам гараж отлично видны с тротуара.",
      "tips_ru": "5 минут от Стэнфорда на машине, тихий жилой квартал — фото только с тротуара, соседей не беспокоить. Остановка на 10 минут, паломничество для айтишника.",
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "Это просто гараж за забором в жилом квартале — но стоя у таблички понимаешь, что отсюда выросла вся долина. 10 минут, и они того стоят."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/The_HP_garage_in_Palo_Alto%2C_California%2C_April_2009.jpg/960px-The_HP_garage_in_Palo_Alto%2C_California%2C_April_2009.jpg",
      "hours": "смотровая с улицы — всегда",
      "price": "free",
      "walk_minutes_from_hotel": null
    },
    {
      "id": "steve-jobs-garage",
      "name": "Гараж Стива Джобса (2066 Crist Dr)",
      "category": "sight",
      "area": "sf",
      "day": 2,
      "order": null,
      "lat": 37.3789,
      "lng": -122.0981,
      "priority": "nice",
      "description_ru": "Дом детства Стива Джобса в Лос-Альтос, где в 1976-м Джобс и Возняк собирали первые платы Apple I. Обычный одноэтажный дом в тихом квартале — но именно отсюда началась Apple. Смотреть можно только с улицы.",
      "tips_ru": "Лежит ровно по пути между Маунтин-Вью и Купертино — крюк 5 минут. Тротуара нет, дом частный: фото с дороги, во двор не заходить. Идеальная связка: Google → гараж Джобса → Apple Park.",
      "reviews": [
        {
          "source": "Visit San Jose",
          "quote_ru": "Дом можно сфотографировать только с улицы, внутрь нельзя — но для фаната Apple постоять у гаража, где собирали Apple I, дорогого стоит."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Apple_Garage.jpg/960px-Apple_Garage.jpg",
      "hours": "смотровая с улицы — всегда",
      "price": "free",
      "walk_minutes_from_hotel": null
    },
    {
      "id": "santa-monica-pier",
      "name": "Santa Monica Pier",
      "category": "sight",
      "area": "la",
      "lat": 34.0094,
      "lng": -118.4973,
      "priority": "must",
      "day": 3,
      "order": 1,
      "description_ru": "Легендарный пирс с парком аттракционов Pacific Park, колесом обозрения на солнечных батареях и табличкой «конец Route 66». В 2 кварталах от отеля — отсюда логично начать пешеходный день. Утром народу мало, идеально для фото без толпы.",
      "tips_ru": "Идите пешком от отеля (5 минут). Вход на пирс бесплатный, платные только аттракционы. Утром до 11:00 — пусто. Дойдите до самого конца пирса: оттуда вид на весь залив и Малибу. Вечером пирс красиво подсвечен — можно вернуться после Вениса.",
      "walk_minutes_from_hotel": 5,
      "hours": "Пирс — круглосуточно; Pacific Park ~11:00–23:00 летом",
      "price": "вход free, колесо обозрения $17",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Aerial_Photo_of_Santa_Monica_Pier.jpg/960px-Aerial_Photo_of_Santa_Monica_Pier.jpg",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Колесо обозрения за $17 — дороговато, но катались вдвоём в отдельной кабинке, и виды на пляжи в обе стороны того стоили. Вечером с подсветкой особенно красиво."
        },
        {
          "source": "Reddit r/LosAngeles",
          "quote_ru": "Сам пирс — по сути туристическая ловушка с дорогими аттракционами, но пройтись до конца и посмотреть на океан — обязательная программа. На рейды можно не тратиться."
        }
      ]
    },
    {
      "id": "muscle-beach-venice",
      "name": "Muscle Beach Venice",
      "category": "sight",
      "area": "la",
      "lat": 33.9889,
      "lng": -118.4736,
      "priority": "must",
      "day": 3,
      "order": 2,
      "description_ru": "Уличный тренажёрный зал под открытым небом, где начинал Арнольд Шварценеггер. Качки тренируются прямо на пляже за невысоким забором — смотреть можно бесплатно, это часть шоу Венис-Бич. От пирса сюда ~40 минут пешком по пляжной дорожке или 15 минут на самокате.",
      "tips_ru": "Смотреть бесплатно, тренироваться — $10 за дневной абонемент (касса на месте). Больше всего «актёров» днём и ближе к вечеру. По дороге от Санта-Моники идите по велодорожке Marvin Braude вдоль океана — это и есть прогулка Ocean Front Walk.",
      "walk_minutes_from_hotel": 40,
      "hours": "зал ~8:00–19:00, смотреть можно всегда",
      "price": "смотреть free, тренировка $10/день",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Muscle_Beach_Venice_Outdoor_Gym.jpg/960px-Muscle_Beach_Venice_Outdoor_Gym.jpg",
      "reviews": [
        {
          "source": "Google Reviews",
          "quote_ru": "Бесплатное шоу: местные жмут штанги и крутят сальто на кольцах, туристы стоят вокруг с камерами. Атмосфера старого Венис-Бич сохранилась именно здесь."
        }
      ]
    },
    {
      "id": "venice-beach-boardwalk",
      "name": "Venice Beach Boardwalk (Ocean Front Walk)",
      "category": "sight",
      "area": "la",
      "lat": 33.9871,
      "lng": -118.4737,
      "priority": "must",
      "day": 3,
      "order": 3,
      "description_ru": "Самая колоритная набережная Калифорнии: уличные музыканты, художники, лавки с сувенирами, баскетбольные площадки из «Белые люди не умеют прыгать» и знаменитая надпись VENICE на Windward Ave. Хаотично, шумно, местами маргинально — но это и есть настоящий Венис.",
      "tips_ru": "Знак VENICE для фото — на пересечении Windward Ave и Pacific Ave. Держите телефон и кошелёк при себе, после заката по бордвоку лучше не гулять. Важно: на самих досках бордвока кататься на электросамокатах запрещено (штрафуют) — самокаты оставляйте на велодорожке у пляжа.",
      "walk_minutes_from_hotel": 45,
      "hours": "круглосуточно, торговцы ~10:00–19:00",
      "price": "free",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Venice_Beach_Boardwalk_Los_Angeles_2019.jpg/960px-Venice_Beach_Boardwalk_Los_Angeles_2019.jpg",
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "Атмосфера дикая и грязноватая, много бездомных — но именно за этим сюда и едут. Музыканты, скейтеры, художники: два часа пролетают незаметно."
        },
        {
          "source": "Reddit r/LosAngeles",
          "quote_ru": "Венис днём — отличное шоу, Венис ночью — совсем другое место. Приходите до заката и уходите с толпой."
        }
      ]
    },
    {
      "id": "venice-canals",
      "name": "Venice Canals (Venice Canal Historic District)",
      "category": "sight",
      "area": "la",
      "lat": 33.9829,
      "lng": -118.4661,
      "priority": "must",
      "day": 3,
      "order": 4,
      "description_ru": "Настоящие каналы 1905 года, построенные как «американская Венеция»: тихие водные улочки, белые мостики, утки и дома на миллионы долларов с лодками у причалов. Полный контраст с хаосом бордвока, хотя идти всего 10 минут.",
      "tips_ru": "Вход с Dell Ave или с South Venice Blvd. На полный круг по каналам хватает 30–40 минут. Это жилой район — гуляйте тихо. Лучший свет для фото — ближе к вечеру, когда дома отражаются в воде.",
      "walk_minutes_from_hotel": 55,
      "hours": "круглосуточно",
      "price": "free",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Venice_Canal_California_July_4_2019.jpg/960px-Venice_Canal_California_July_4_2019.jpg",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Скрытая жемчужина в пяти минутах от безумия Венис-Бич: тишина, мостики, цветущие сады. Не верится, что это тот же район."
        }
      ]
    },
    {
      "id": "abbot-kinney-blvd",
      "name": "Abbot Kinney Boulevard",
      "category": "stop",
      "area": "la",
      "lat": 33.9904,
      "lng": -118.4651,
      "priority": "nice",
      "day": 3,
      "order": 5,
      "description_ru": "GQ назвал её «самым крутым кварталом Америки»: миля дизайнерских бутиков, галерей, кофеен и ресторанов в духе калифорнийского бохо. Идеальное место для позднего обеда или кофе после каналов, прежде чем возвращаться к пляжу на закат.",
      "tips_ru": "Кофе — Blue Bottle или Intelligentsia, пончики — Blue Star Donuts, обед — Gjelina (популярна, может быть очередь). Основная движуха — между Venice Blvd и Westminster Ave. Отсюда до скейтпарка 15 минут пешком на закат.",
      "walk_minutes_from_hotel": 50,
      "hours": "магазины ~10:00–19:00, рестораны дольше",
      "price": "$$-$$$",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Looking_down_Abbot_Kinney.jpg/960px-Looking_down_Abbot_Kinney.jpg",
      "reviews": [
        {
          "source": "Timeout Los Angeles",
          "quote_ru": "Самые модные бутики и кофейни города на одной улице. В первую пятницу месяца — фуд-траки и живая музыка до 22:00."
        }
      ]
    },
    {
      "id": "venice-skatepark",
      "name": "Venice Beach Skatepark",
      "category": "sight",
      "area": "la",
      "lat": 33.9857,
      "lng": -118.4732,
      "priority": "must",
      "day": 3,
      "order": 6,
      "description_ru": "Культовый бетонный скейтпарк прямо на песке у океана. На закате скейтеры летают над чашами на фоне оранжевого неба и пальм — одни из самых известных «открыточных» кадров Лос-Анджелеса снимают именно здесь.",
      "tips_ru": "Приходите за 40–60 минут до заката (в конце июня закат ~20:05) и займите место у западного края чаши — солнце будет садиться прямо за скейтерами. Вокруг будет толпа фотографов, это нормально. После заката — на самокате обратно в Санта-Монику по велодорожке (~20 минут).",
      "walk_minutes_from_hotel": 45,
      "hours": "от рассвета до заката",
      "price": "free",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Venice_Beach_Skatepark_%28Unsplash%29.jpg/960px-Venice_Beach_Skatepark_%28Unsplash%29.jpg",
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "Иконическое место: скейтеры всех уровней, закат над океаном, идеальный свет за час до захода солнца. Для фото без толпы приходите рано утром, для атмосферы — вечером."
        }
      ]
    },
    {
      "id": "hollywood-walk-of-fame",
      "name": "Hollywood Walk of Fame (TCL Chinese Theatre)",
      "category": "stop",
      "area": "la",
      "lat": 34.1022,
      "lng": -118.341,
      "priority": "nice",
      "day": 4,
      "order": 1,
      "description_ru": "Звёзды на тротуаре вдоль Hollywood Blvd и отпечатки рук звёзд у Китайского театра TCL. Честно: место грязноватое, полно зазывал и людей в костюмах супергероев, требующих деньги за фото. Но «поставить галочку» за 20–30 минут по пути к знаку Голливуда — вполне разумно.",
      "tips_ru": "Не закладывайте больше 30 минут. Самая концентрация — квартал у TCL Chinese Theatre и Dolby Theatre (где вручают Оскар). Парковка: Hollywood & Highland (Ovation) ~$15-20 или паркоматы на боковых улицах. Не покупайте ничего у уличных «промоутеров».",
      "hours": "круглосуточно",
      "price": "free",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Los_Angeles_%28California%2C_USA%29%2C_Hollywood_Boulevard%2C_The_Doors_--_2012_--_5040.jpg/960px-Los_Angeles_%28California%2C_USA%29%2C_Hollywood_Boulevard%2C_The_Doors_--_2012_--_5040.jpg",
      "reviews": [
        {
          "source": "Google Reviews",
          "quote_ru": "Грязный тротуар, толпы и навязчивые персонажи в костюмах. 15–20 минут более чем достаточно: фото у театра, пара звёзд — и дальше."
        },
        {
          "source": "Klook Travel Blog",
          "quote_ru": "Это «просто тротуар», но если воспринимать его как прогулку через историю кино, а не как достопримечательность — впечатление лучше. Идти лучше поздним утром."
        }
      ]
    },
    {
      "id": "lake-hollywood-park",
      "name": "Lake Hollywood Park",
      "category": "viewpoint",
      "area": "la",
      "lat": 34.126,
      "lng": -118.3293,
      "priority": "must",
      "day": 4,
      "order": 2,
      "description_ru": "Зелёная лужайка у подножия горы Ли с самым близким и чистым видом на знак HOLLYWOOD — без многочасового похода. Знак отсюда виден целиком и крупно, днём он отлично освещён солнцем (смотрит на юго-запад).",
      "tips_ru": "Парковка вдоль Canyon Lake Dr: внимательно читайте знаки — на одной стороне улицы лимит 15 минут, парковаться нужно на другой. После 20:00 парковка запрещена, эвакуируют. Красные бордюры — нельзя. Навигатор ведите именно на «Lake Hollywood Park», дороги в районе узкие и петляют.",
      "hours": "~5:00–20:30, парковка запрещена 20:00–6:00",
      "price": "free",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Hollywood_Sign_from_Park_on_Canyon_Lake_Drive_-_panoramio.jpg/960px-Hollywood_Sign_from_Park_on_Canyon_Lake_Drive_-_panoramio.jpg",
      "reviews": [
        {
          "source": "Tripadvisor Forum",
          "quote_ru": "Лучший вид на знак без похода в гору. Но с парковкой строго: одна сторона улицы — 15 минут максимум, и следите за табличками о эвакуации."
        },
        {
          "source": "AllTrails",
          "quote_ru": "Знак отсюда видно ближе и чётче, чем с Griffith Observatory. Приезжайте в будний день — в выходные у газона не протолкнуться от фотосессий."
        }
      ]
    },
    {
      "id": "griffith-observatory",
      "name": "Griffith Observatory",
      "category": "viewpoint",
      "area": "la",
      "lat": 34.1185,
      "lng": -118.3004,
      "priority": "must",
      "day": 4,
      "order": 3,
      "description_ru": "Обсерватория из «Ла-Ла Ленда» с бесплатным входом и лучшей смотровой площадкой города: на закате с террас видно весь Лос-Анджелес, океан и знак Голливуда. Внутри — телескопы, маятник Фуко и планетарий.",
      "tips_ru": "Парковка — главная проблема на закате. Верхний лот у обсерватории $10/час и забит уже к 17:00. Лайфхак: бесплатная парковка у Greek Theatre (2700 N Vermont Ave) + 15–20 минут пешком в гору по тропе — часто быстрее, чем караулить место наверху. Внимание: в вечера концертов в Greek Theatre там нельзя парковаться после 13:00 — проверьте афишу. Приезжайте за 1,5 часа до заката, после заката задержитесь на огни города.",
      "hours": "вт–пт 12:00–22:00, сб–вс 10:00–22:00, пн закрыто",
      "price": "вход free, планетарий ~$10, парковка $10/час",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Griffith_Observatory_2012_01.jpg/960px-Griffith_Observatory_2012_01.jpg",
      "reviews": [
        {
          "source": "Reddit r/LosAngeles",
          "quote_ru": "На закате парковку наверху можно искать по 40 минут. Оставьте машину бесплатно у Greek Theatre и поднимитесь пешком — 15 минут в гору, и вы на месте без нервов."
        },
        {
          "source": "Google Reviews",
          "quote_ru": "Вход бесплатный, а вид на закат и зажигающиеся огни города — лучший в Лос-Анджелесе. В выходные вечером внутрь бывает очередь на вход 5–15 минут."
        }
      ]
    },
    {
      "id": "lacma-urban-light",
      "name": "Urban Light (LACMA)",
      "category": "sight",
      "area": "la",
      "lat": 34.0637,
      "lng": -118.359,
      "priority": "nice",
      "day": 4,
      "order": 4,
      "description_ru": "Инсталляция Криса Бёрдена из 202 отреставрированных уличных фонарей 1920-х годов перед музеем LACMA. Вечером, когда фонари зажигаются, — одно из самых кинематографичных фото-мест города. Идеально по пути назад в Санта-Монику после Гриффита.",
      "tips_ru": "Фонари включаются в сумерках. Доступ свободный круглосуточно — в музей заходить не нужно. Вечером много людей: чистый кадр без посторонних реально только ближе к 22:00. Парковка — платный лот LACMA на Wilshire или паркоматы вдоль улицы (после 20:00 многие бесплатны). От Гриффита ехать ~25 минут, дальше по Wilshire или I-10 до Санта-Моники ~30 минут.",
      "hours": "круглосуточно, подсветка от заката",
      "price": "free",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/She_Is_Enchanted_Within_Urban_Lights%5E_In_Explore_May_31-22_-_Flickr_-_Joey_Z1.jpg/960px-She_Is_Enchanted_Within_Urban_Lights%5E_In_Explore_May_31-22_-_Flickr_-_Joey_Z1.jpg",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Ночью — чистая магия: романтично и кинематографично. Но будьте готовы к толпе — без людей в кадре снять почти невозможно, разве что после 22:00."
        }
      ]
    },
    {
      "id": "getty-villa",
      "name": "Getty Villa Museum",
      "category": "sight",
      "area": "malibu",
      "lat": 34.0455,
      "lng": -118.5649,
      "priority": "nice",
      "day": 5,
      "order": 1,
      "description_ru": "Точная копия римской виллы Папирусов из Геркуланума с античной коллекцией Гетти: греческие и римские статуи, сады с колоннадами и бассейном, как в Помпеях. По пути из Санта-Моники в Малибу — логичная первая остановка дня.",
      "tips_ru": "Вход бесплатный, но НУЖЕН бесплатный билет на время — бронируйте заранее на getty.edu (на среду в июне обычно можно за несколько дней, но лучше за 1–2 недели). Парковка $25 за машину (после 15:00 — $15), припарковаться на улице нельзя — только на территории. Закрыто по вторникам. На осмотр 1,5–2 часа.",
      "hours": "ср–пн 10:00–17:00, вт закрыто",
      "price": "вход free (по брони), парковка $25",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Getty_Villa_-_Outer_Peristyle_Garden_-_Pacific_Palisades.jpg/960px-Getty_Villa_-_Outer_Peristyle_Garden_-_Pacific_Palisades.jpg",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Будто перенеслись в Древний Рим: сады, фонтаны, колоннады и потрясающая античная коллекция. Бесплатно, но без забронированного слота не пустят — на парковке проверяют."
        }
      ]
    },
    {
      "id": "malibu-pier",
      "name": "Malibu Pier",
      "category": "sight",
      "area": "malibu",
      "lat": 34.0367,
      "lng": -118.6764,
      "priority": "nice",
      "day": 5,
      "order": 2,
      "description_ru": "Исторический пирс 1905 года с видом на сёрферов знаменитого Surfrider Beach — одной из лучших длинных волн Калифорнии. В конце пирса — фермерский ресторан Malibu Farm: обед с видом на океан и горы Малибу.",
      "tips_ru": "Удобная остановка на обед между Getty Villa и Point Dume. В Malibu Farm берите шведские блинчики или рыбные тако — дороговато, но свежо и с лучшим видом. Парковка вдоль PCH бесплатная, но места разбирают — либо платный лот ~$10. В будний день проще.",
      "hours": "пирс 6:30–до заката; Malibu Farm ~9:00–20:00",
      "price": "пирс free, обед $$-$$$",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Malibu_Pier_02.jpg/960px-Malibu_Pier_02.jpg",
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "Malibu Farm — ферма-на-стол прямо над океаном: лёгкие шведские блинчики и свежайшие салаты. Цены высокие, но вид с конца пирса всё оправдывает."
        },
        {
          "source": "Tripadvisor",
          "quote_ru": "В выходные парковка — боль и в ресторане не хватает персонала. В будний день — совсем другое дело: тихо, сёрферы на волне, столик у перил."
        }
      ]
    },
    {
      "id": "point-dume",
      "name": "Point Dume Nature Preserve",
      "category": "viewpoint",
      "area": "malibu",
      "lat": 34.0017,
      "lng": -118.8065,
      "priority": "nice",
      "day": 5,
      "order": 3,
      "description_ru": "Скалистый мыс с круговым обзором: побережье Малибу, залив Санта-Моники и остров Каталина. Лёгкая тропа-петля ~1,5 км с деревянными настилами; со смотровых часто видно морских львов и дельфинов прямо под скалой.",
      "tips_ru": "Бесплатная парковка на Cliffside Dr у входа в заповедник — мест мало, в выходные занимают быстро; запасной вариант — платный лот Westward Beach ($8-14) и подъём пешком. На круг хватит 40–60 минут. При отливе со стороны бухты Дюм открываются приливные бассейны с морскими звёздами (спуск по крутой лестнице).",
      "hours": "от рассвета до заката",
      "price": "free (улица) / лот Westward Beach $8-14",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Point_Dume_Malibu_scattered_clouds.jpg/960px-Point_Dume_Malibu_scattered_clouds.jpg",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Со смотровой видели морских львов на камнях, осьминога в приливном бассейне и даже кита! Тропа лёгкая, минут 30–40, а виды — на все 360 градусов."
        }
      ]
    },
    {
      "id": "el-matador-beach",
      "name": "El Matador State Beach",
      "category": "beach",
      "area": "malibu",
      "lat": 34.0381,
      "lng": -118.8744,
      "priority": "must",
      "day": 5,
      "order": 4,
      "description_ru": "Самый фотогеничный пляж Малибу: гигантские скалы-останцы, арки и небольшие пещеры прямо в полосе прибоя. Главная точка дня — оставьте её на золотой час и закат, когда скалы загораются оранжевым.",
      "tips_ru": "КРИТИЧНО: проверьте таблицу приливов (tides4fishing/NOAA, точка Malibu) — к аркам и пещерам можно пройти только при низкой воде. Парковка — маленький грунтовый лот наверху (~$10-12 через автомат, карта); вдоль PCH парковаться можно, но строго читайте знаки — штрафуют. Спуск — крутая тропа + лестницы, в шлёпках неудобно. Идите от лестницы направо (на север) — там арки и меньше людей. Туалетов внизу нет, еды нет — берите воду. После заката сразу подниматься: темнеет быстро, тропа не освещена.",
      "hours": "8:00–до заката",
      "price": "парковка ~$10-12",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/El_Matador_State_Beach_%2836964379752%29.jpg/960px-El_Matador_State_Beach_%2836964379752%29.jpg",
      "reviews": [
        {
          "source": "California Through My Lens",
          "quote_ru": "Главная фишка — огромная скала с серией арок: через одни можно пройти в полный рост, под другие — только проползти. При высоком приливе к ним вообще не подойти, сверяйтесь с таблицей приливов."
        },
        {
          "source": "Reddit r/LosAngeles",
          "quote_ru": "Лучший закат в округе Лос-Анджелес, но парковка крошечная — на закате в выходные приезжайте за час-полтора, иначе будете кружить по PCH."
        }
      ]
    },
    {
      "id": "sierra-subs-three-rivers",
      "name": "Sierra Subs and Salads",
      "category": "food",
      "area": "sequoia",
      "lat": 36.4384,
      "lng": -118.9053,
      "priority": "must",
      "day": 6,
      "order": 1,
      "price": "$12-18",
      "hours": "вт-пт 10:30-17:00, сб 10:30-15:00, вс-пн закрыто",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Three_Rivers_CA.JPG",
      "walk_minutes_from_hotel": null,
      "description_ru": "Легендарная сэндвичная в Three Rivers, последний нормальный пункт еды перед въездом в Секвойю — Yelp поставил её на 2-е место среди всех сэндвич-шопов США. Всё на хлебе пекарни Max's Artisan Bread из Фресно, есть террасы над рекой Кавеа. Берите сэндвичи с собой наверх — внутри парка еды практически нет.",
      "tips_ru": "Открываются в 10:30 — как раз к вашему приезду из Санта-Моники. Заказывайте фирменные Alta Peak или Muffuletta, попросите завернуть to-go и уберите в кулер. Парковка прямо у входа, 15 минут до входа в парк Ash Mountain.",
      "reviews": [
        {
          "source": "Yelp Top 100",
          "quote_ru": "Yelp официально назвал это место сэндвич-шопом №2 во всей Америке — и это в деревне на 2000 жителей у входа в парк."
        },
        {
          "source": "Tripadvisor",
          "quote_ru": "Выдающаяся сэндвичная: свежайшие ингредиенты, дружелюбные хозяева, быстро, чисто и цены адекватные — местные жители сами тут едят."
        }
      ]
    },
    {
      "id": "moro-rock",
      "name": "Moro Rock",
      "category": "viewpoint",
      "area": "sequoia",
      "lat": 36.5441,
      "lng": -118.7651,
      "priority": "must",
      "day": 6,
      "order": 2,
      "price": "free",
      "hours": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Stairs_on_Moro_Rock_with_People_2013.jpg/960px-Stairs_on_Moro_Rock_with_People_2013.jpg",
      "walk_minutes_from_hotel": null,
      "description_ru": "Гранитный купол с лестницей 1937 года: 350 ступеней, вырубленных прямо в скале, выводят на гребень на высоте 2050 м. Сверху — панорама хребта Great Western Divide и каньона реки Кавеа в километре под ногами. Главный адреналин Секвойи.",
      "tips_ru": "В четверг 25 июня дорога Moro Rock/Crescent Meadow Rd открыта для машин (в выходные — только шаттл от Giant Forest Museum). Парковка у подножия маленькая — до 10:30 или после 16:00 свободнее. На узких участках лестницы пропускайте встречных, перила есть всю дорогу. При грозе не подниматься.",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Страшновато только у вершины, где проход сужается до метра, но вид на Сьерру стоит каждой из 350 ступеней."
        },
        {
          "source": "Average Wild Experience (блог)",
          "quote_ru": "На высоте за 2000 метров подъём реально выматывает — дышишь как паровоз, закладывайте время на передышки."
        }
      ]
    },
    {
      "id": "tunnel-log",
      "name": "Tunnel Log",
      "category": "stop",
      "area": "sequoia",
      "lat": 36.5525,
      "lng": -118.7614,
      "priority": "nice",
      "day": 6,
      "order": 3,
      "price": "free",
      "hours": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Sequoia_N.P._-_Tunnel_Log_-_panoramio.jpg/960px-Sequoia_N.P._-_Tunnel_Log_-_panoramio.jpg",
      "walk_minutes_from_hotel": null,
      "description_ru": "Секвойя высотой 84 м, упавшая поперёк дороги в 1937 году — вместо распила рабочие CCC прорубили в стволе тоннель 5,2×2,4 м. Единственное «дерево, сквозь которое можно проехать на машине» в этих парках, культовое фото для любого роуд-трипа.",
      "tips_ru": "В 800 м после поворота на Moro Rock по пути к Crescent Meadow. Лучшее фото — один выходит и снимает машину в проёме спереди. В пик дня очередь из машин минут на 5-10; для высоких машин есть объезд рядом.",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Безумная узкая дорожка, но проехать сквозь живое когда-то дерево — ради такого фото и едут в Секвойю."
        }
      ]
    },
    {
      "id": "crescent-meadow",
      "name": "Crescent Meadow",
      "category": "sight",
      "area": "sequoia",
      "lat": 36.5562,
      "lng": -118.7479,
      "priority": "nice",
      "day": 6,
      "order": 4,
      "price": "free",
      "hours": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Sequoia_from_Crescent_Meadow_%2819747514991%29.jpg/960px-Sequoia_from_Crescent_Meadow_%2819747514991%29.jpg",
      "walk_minutes_from_hotel": null,
      "description_ru": "Луг, который Джон Мьюр называл «жемчужиной Сьерры»: изумрудная поляна в кольце гигантских секвой в самом конце Crescent Meadow Road. Петля 2,5 км проходит мимо Tharp's Log — хижины пастуха XIX века, устроенной внутри поваленной секвойи. Одно из лучших мест парка, чтобы увидеть чёрного медведя.",
      "tips_ru": "Если время поджимает — просто пройдите 10 минут вдоль луга и обратно. Медведи пасутся на лугу чаще утром и ближе к вечеру: держите 50 м дистанции, еду не доставать. Туалеты и bear box на парковке.",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Видели медведицу с медвежонком прямо на лугу — малыш скакал по траве догоняя мать. Лёгкая тропа, а живности больше, чем где-либо в парке."
        }
      ]
    },
    {
      "id": "general-sherman-tree",
      "name": "General Sherman Tree",
      "category": "sight",
      "area": "sequoia",
      "lat": 36.5817,
      "lng": -118.7514,
      "priority": "must",
      "day": 6,
      "order": 5,
      "price": "free",
      "hours": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/General_Sherman_Tree_in_Sequoia_National_Park_-_June_2022.jpg/960px-General_Sherman_Tree_in_Sequoia_National_Park_-_June_2022.jpg",
      "walk_minutes_from_hotel": null,
      "description_ru": "Самое большое дерево планеты: объём ствола 1487 м³, высота 84 м, возраст около 2200 лет. От главной парковки к дереву ведёт асфальтовая тропа 800 м вниз с парой смотровых, у подножия — табличка и вечная очередь на фото. Масштаб не передаёт ни одна фотография — стоять под ним надо лично.",
      "tips_ru": "Главная парковка Sherman Tree Main Parking — съезд с Wolverton Road, в сезон бывает забита: тогда вдоль дороги. Помните: обратно те же 800 м, но в гору на высоте 2100 м — идите медленно. Ближе к вечеру толпа спадает и свет красиво пробивается между стволами. После — выезжайте на север по Generals Hwy на CA-180 во Фресно (~2 ч).",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Пришлось парковаться почти за милю — настолько всё забито. Сама прогулка вниз лёгкая, но обратный подъём на такой высоте даётся тяжело."
        },
        {
          "source": "Tripadvisor",
          "quote_ru": "Тропа заасфальтирована и огорожена как в Диснейленде, очередь на фото с табличкой — но когда стоишь под самым большим живым существом Земли, всё это прощаешь."
        }
      ]
    },
    {
      "id": "tunnel-view",
      "name": "Tunnel View",
      "category": "viewpoint",
      "area": "yosemite",
      "lat": 37.7156,
      "lng": -119.6769,
      "priority": "must",
      "day": 7,
      "order": 1,
      "price": "free",
      "hours": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Tunnel_View%2C_Yosemite_Valley%2C_Yosemite_NP_-_Diliff.jpg/960px-Tunnel_View%2C_Yosemite_Valley%2C_Yosemite_NP_-_Diliff.jpg",
      "walk_minutes_from_hotel": null,
      "description_ru": "Та самая открыточная панорама Йосемити, которая открывается сразу на выезде из тоннеля Wawona по дороге из Фресно: El Capitan слева, водопад Bridalveil справа, Half Dome в глубине долины. Идеальная первая остановка дня — дальше вы спускаетесь прямо в этот пейзаж.",
      "tips_ru": "Две бесплатные парковки по обе стороны дороги прямо у смотровой. Приезжайте к 7:30-8:00: и людей мало, и утренняя дымка в долине красивая. Вид на восток — утром снимаете против света, это даёт драматичные силуэты.",
      "reviews": [
        {
          "source": "Trip.com отзывы",
          "quote_ru": "Вид буквально перехватывает дыхание — масштаб долины такой, что толпу туристов вокруг перестаёшь замечать."
        },
        {
          "source": "A Tour to USA (блог)",
          "quote_ru": "Сразу после рассвета долина лежит в мягком тумане, первые лучи золотят El Capitan — и народу в разы меньше, чем на закате."
        }
      ]
    },
    {
      "id": "bridalveil-fall",
      "name": "Bridalveil Fall",
      "category": "sight",
      "area": "yosemite",
      "lat": 37.7168,
      "lng": -119.6468,
      "priority": "must",
      "day": 7,
      "order": 2,
      "price": "free",
      "hours": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Yosemite_National_Park%2C_Bridalveil_Fall%2C_2024-07_CN-01.jpg/960px-Yosemite_National_Park%2C_Bridalveil_Fall%2C_2024-07_CN-01.jpg",
      "walk_minutes_from_hotel": null,
      "description_ru": "«Фата невесты» — водопад 189 м, струю которого ветер раскачивает и распыляет, отсюда и название. В конце июня ещё вполне полноводный. Тропа от парковки всего 800 м туда-обратно, полностью реконструирована в 2023 году.",
      "tips_ru": "Парковка Bridalveil Fall — съезд с Wawona Road через пару минут после Tunnel View, логично заехать сразу. На финальной смотровой мокро от брызг — прячьте телефон и не лезьте на скользкие камни за ограждением.",
      "reviews": [
        {
          "source": "Google Reviews",
          "quote_ru": "Десять минут от парковки — и ты весь в водяной пыли: в начале лета поток мощный, брызги долетают до самой смотровой площадки."
        }
      ]
    },
    {
      "id": "swinging-bridge",
      "name": "Swinging Bridge",
      "category": "viewpoint",
      "area": "yosemite",
      "lat": 37.737,
      "lng": -119.6003,
      "priority": "nice",
      "day": 7,
      "order": 3,
      "price": "free",
      "hours": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Yosemite_from_Swinging_Bridge_with_People_2013.jpg/960px-Yosemite_from_Swinging_Bridge_with_People_2013.jpg",
      "walk_minutes_from_hotel": null,
      "description_ru": "Пешеходный мостик через реку Мерсед с одним из лучших видов на Yosemite Falls во всей долине — в безветрие водопад отражается в реке целиком. Рядом столы для пикника, мангалы и спокойный песчаный заход в реку.",
      "tips_ru": "Крошечный карман-парковка на Southside Drive — если занят, вставайте у Sentinel Beach чуть раньше. Утром свет на водопад лучший. Вопреки названию мост не качается — старый подвесной снесло наводнением 1964 года.",
      "reviews": [
        {
          "source": "HappyWanders (блог)",
          "quote_ru": "Возможно, лучший ракурс на Yosemite Falls во всей долине: водопад целиком плюс его отражение в Мерсед — и почти никого, потому что все толпятся у нижней тропы."
        }
      ]
    },
    {
      "id": "lower-yosemite-fall",
      "name": "Lower Yosemite Fall Trail",
      "category": "sight",
      "area": "yosemite",
      "lat": 37.7514,
      "lng": -119.5971,
      "priority": "must",
      "day": 7,
      "order": 4,
      "price": "free",
      "hours": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Yosemite_National_Park_%28CA%2C_USA%29%2C_Yosemite_Valley%2C_Lower_Yosemite_Falls_--_2022_--_2850.jpg/960px-Yosemite_National_Park_%28CA%2C_USA%29%2C_Yosemite_Valley%2C_Lower_Yosemite_Falls_--_2022_--_2850.jpg",
      "walk_minutes_from_hotel": null,
      "description_ru": "Нижний каскад Йосемитского водопада — самого высокого в Северной Америке (739 м всеми ступенями). Плоская тенистая петля 1,8 км выводит к мосту прямо под 98-метровой стеной воды; в конце июня водопад ещё гремит талыми водами.",
      "tips_ru": "К этому моменту машину лучше оставить на дневной парковке у Yosemite Village и ходить пешком/на бесплатном шаттле (остановка №6 у трейлхеда). У моста — облако брызг: накиньте ветровку. До полудня в брызгах висят радуги.",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "В июне водопад в полную силу — даже в нескольких метрах от моста промокаешь и мёрзнешь, берите дождевик."
        },
        {
          "source": "Tripadvisor",
          "quote_ru": "Плоская тропа в тени, осилит кто угодно, 20-30 минут неспешным шагом — но будьте готовы к толпе, это самое популярное место долины."
        }
      ]
    },
    {
      "id": "degnans-kitchen",
      "name": "Degnan's Kitchen",
      "category": "food",
      "area": "yosemite",
      "lat": 37.748,
      "lng": -119.5855,
      "priority": "nice",
      "day": 7,
      "order": 5,
      "price": "$10-16",
      "hours": "ежедневно, обычно 7:00-17:00 (проверьте на travelyosemite.com)",
      "image_url": null,
      "walk_minutes_from_hotel": null,
      "description_ru": "Дели-столовая в Yosemite Village: сэндвичи на свежем хлебе, супы, выпечка и приличный кофе. Самый адекватный обед в долине, если вы не привезли кулер с собой — и удобно, что в двух шагах от парковки и нижнего водопада.",
      "tips_ru": "Берите именно сэндвичи и ешьте на улице. В обеденный пик очередь — заходите до 11:30 или после 14:00. Рядом Village Store — докупить воду и снеки на остаток дня.",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Лучшее место для сэндвича в долине: большие, свежие, около десятки — после тропы заходит идеально."
        },
        {
          "source": "Yelp",
          "quote_ru": "Сэндвичи отличные, а вот пиццу не берите — ждали 45 минут, и она того не стоила."
        }
      ]
    },
    {
      "id": "el-capitan-meadow",
      "name": "El Capitan Meadow",
      "category": "sight",
      "area": "yosemite",
      "lat": 37.7227,
      "lng": -119.636,
      "priority": "nice",
      "day": 7,
      "order": 6,
      "price": "free",
      "hours": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Capitan_Meadows%2C_Yosemite_National_Park.jpg/960px-Capitan_Meadows%2C_Yosemite_National_Park.jpg",
      "walk_minutes_from_hotel": null,
      "description_ru": "Луг прямо под километровой отвесной стеной El Capitan — самой знаменитой скалой мирового альпинизма. Главное развлечение: лечь в траву и выискивать на стене крошечные точки-фигурки альпинистов, ползущих по маршруту The Nose по несколько дней.",
      "tips_ru": "Остановки вдоль Northside Drive (она односторонняя на запад — заезжайте во второй половине дня по пути на выезд из долины). Бинокль 8×42 или зум камеры обязательны — без них альпинистов не разглядеть. После обеда стена красиво подсвечена солнцем.",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Пролежали на лугу три часа с биноклем, прилипшим к лицу: на стене альпинисты как муравьи, и оторваться невозможно."
        }
      ]
    },
    {
      "id": "valley-view",
      "name": "Valley View",
      "category": "viewpoint",
      "area": "yosemite",
      "lat": 37.7173,
      "lng": -119.6619,
      "priority": "nice",
      "day": 7,
      "order": 7,
      "price": "free",
      "hours": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Valley_View_Yosemite_August_2013_002.jpg/960px-Valley_View_Yosemite_August_2013_002.jpg",
      "walk_minutes_from_hotel": null,
      "description_ru": "Прощальный вид на долину с берега Мерсед: El Capitan и водопад Bridalveil отражаются в воде у самых ног. Классическая точка Анселя Адамса и идеальная финальная остановка дня — она прямо по пути на выезд в сторону Фресно.",
      "tips_ru": "Маленький карман-парковка на Northside Drive, отмечен табличкой V11 — легко проскочить, сбавьте скорость заранее. Лучший свет за 1-2 часа до заката; в безветрие отражение в реке зеркальное.",
      "reviews": [
        {
          "source": "Gary Hart Photography (блог)",
          "quote_ru": "Любимая точка фотографов: при спокойной воде El Capitan и Bridalveil отражаются в Мерсед целиком — и всё это в пяти метрах от машины."
        }
      ]
    },
    {
      "id": "glacier-point",
      "name": "Glacier Point",
      "category": "viewpoint",
      "area": "yosemite",
      "lat": 37.7307,
      "lng": -119.5737,
      "priority": "must",
      "day": 8,
      "order": 1,
      "price": "free",
      "hours": "пока открыта Glacier Point Road (в 2026 — с 9 мая)",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Half_Dome_from_Glacier_Point%2C_Yosemite_NP_-_Diliff.jpg/960px-Half_Dome_from_Glacier_Point%2C_Yosemite_NP_-_Diliff.jpg",
      "walk_minutes_from_hotel": null,
      "description_ru": "Терраса на краю стены в 970 м над долиной: Half Dome кажется на расстоянии вытянутой руки, ниже — водопады Vernal и Nevada, а на дне долины видно машинки размером с песчинку. Считается лучшей обзорной точкой всего Йосемити, и туда можно просто доехать на машине.",
      "tips_ru": "В субботу приезжайте к 8:30-9:00 — позже парковка переполнена и машины разворачивают. От парковки до перил 5-10 минут пешком. Питьевой воды на месте нет — берите с собой. Пройдите 100 м к Geology Hut — тот же вид без толпы.",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Лучшая точка во всём Йосемити: Half Dome как на ладони, а машины на дне долины в километре под тобой видны так же чётко."
        },
        {
          "source": "Tripadvisor",
          "quote_ru": "Закат здесь — отдельное событие: Half Dome в золотом свете, фотографы занимают места у перил за час."
        }
      ]
    },
    {
      "id": "taft-point",
      "name": "Taft Point",
      "category": "viewpoint",
      "area": "yosemite",
      "lat": 37.7131,
      "lng": -119.6046,
      "priority": "must",
      "day": 8,
      "order": 2,
      "price": "free",
      "hours": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Highlining_at_Taft_Point%2C_Yosemite_National_Park_%2815554008495%29.jpg/960px-Highlining_at_Taft_Point%2C_Yosemite_National_Park_%2815554008495%29.jpg",
      "walk_minutes_from_hotel": null,
      "description_ru": "Карниз в километре над дном долины почти без ограждений — напротив, через пропасть, во всю мощь стоит El Capitan. По пути — знаменитые fissures: глубокие расщелины в граните, уходящие прямо в бездну в шаге от тропы. Лёгкая тропа 2,9 км туда-обратно (1,8 мили) с небольшим перепадом.",
      "tips_ru": "Парковка Sentinel Dome / Taft Point Trailhead на Glacier Point Road — в субботу заполняется к полудню, приезжайте сразу после Glacier Point. Перила только у одной маленькой площадки: к краю не подходить, детей держать за руку, на ветру — куртка. Если останетесь на закат — обязательно фонарик на обратную дорогу.",
      "reviews": [
        {
          "source": "yosemitehikes.com (отзывы хайкеров)",
          "quote_ru": "Захватывающе красиво и ровно настолько же страшно: расщелины прямо у тропы, а обрыв — без всяких ограждений. Вид вниз через перила — ощущение, которое ни с чем не спутать."
        },
        {
          "source": "yosemitehikes.com (отзывы хайкеров)",
          "quote_ru": "Встретили здесь закат — невероятно, но возвращаться по лесу в темноте без фонаря было страшновато."
        }
      ]
    },
    {
      "id": "sentinel-dome",
      "name": "Sentinel Dome",
      "category": "viewpoint",
      "area": "yosemite",
      "lat": 37.723,
      "lng": -119.5843,
      "priority": "nice",
      "day": 8,
      "order": 3,
      "price": "free",
      "hours": null,
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Sentinel_Dome_Panorama.jpg/960px-Sentinel_Dome_Panorama.jpg",
      "walk_minutes_from_hotel": null,
      "description_ru": "Гранитный купол 2477 м с обзором на полные 360°: одновременно видно Half Dome, El Capitan, Yosemite Falls и хребты Высокой Сьерры до горизонта. Стартует с той же парковки, что и Taft Point — если есть силы, обе тропы связываются в петлю ~8 км.",
      "tips_ru": "3,5 км туда-обратно, набор ~140 м; финальный участок — прямо по гладкому гранату купола, кроссовки с цепкой подошвой. Наверху всегда ветрено. Если после Taft Point устали — спокойно пропускайте: виды частично дублируют Glacier Point.",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Лучшее соотношение «награда к усилиям» в парке: меньше часа ходьбы — и круговая панорама всей долины, которую с Glacier Point не получить."
        }
      ]
    },
    {
      "id": "casa-de-fruta-pacheco-pass",
      "name": "Casa de Fruta",
      "category": "stop",
      "area": "sausalito",
      "lat": 36.9905,
      "lng": -121.3808,
      "priority": "nice",
      "day": 9,
      "order": 1,
      "description_ru": "Классическая придорожная остановка в духе Route 66 на перевале Pacheco Pass (CA-152) — ровно на полпути из Фресно в район залива. Фруктовый рынок работает с 1908 года: в конце июня сезон черешни, абрикосов и персиков из долины, плюс сухофрукты, орехи и местное вино. Есть кафе, мороженое, карусель и мини-поезд — за 20-30 минут разомнёте ноги и запасётесь фруктами.",
      "tips_ru": "Примерно 2 часа от Фресно — идеальная точка для туалета, кофе и заправки (есть Chevron). Цены завышены — берите только сезонные фрукты и черешню, они отличные. Gilroy Premium Outlets в 30 минутах дальше пропускайте: обычный аутлет-молл, жалко времени в день с Саусалито.",
      "walk_minutes_from_hotel": null,
      "hours": "ежедневно, примерно 8:00-19:00",
      "price": "$",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Casa_de_Fruta_2013.jpg/960px-Casa_de_Fruta_2013.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Стоит остановиться размять ноги — занятный осколок старых придорожных Америк; черешня и клубника отличные, но цены на всё остальное кусаются."
        }
      ]
    },
    {
      "id": "lapperts-ice-cream-sausalito",
      "name": "Lappert's Ice Cream",
      "category": "food",
      "area": "sausalito",
      "lat": 37.8557,
      "lng": -122.4796,
      "priority": "must",
      "day": 9,
      "order": 2,
      "description_ru": "Знаменитое гавайское мороженое на главной улице Bridgeway — обязательный ритуал Саусалито: взять рожок и гулять по набережной, глядя на Сан-Франциско за заливом. Делают его больше 40 лет, фирменные тропические вкусы — Kauai Pie (кофе, кокос, шоколад) и макадамия. Очередь на улицу — норма, и это знак качества.",
      "tips_ru": "Сразу после парковки — берите мороженое и идите гулять по набережной на юг к парому. Очередь выглядит страшно, но движется быстро. Дорого (~$7 за шарик) — это Саусалито. Наличные не обязательны, карты принимают.",
      "walk_minutes_from_hotel": null,
      "hours": "ежедневно, примерно до 21:00",
      "price": "$7-9",
      "image_url": null,
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Очередь за дверь, но движется быстро, а в конце — сливочное, очень насыщенное мороженое: ожидание окупается полностью."
        },
        {
          "source": "Yelp",
          "quote_ru": "$7 за один шарик — дорого, но качество за 40 лет отточено идеально; тропические вкусы нигде больше не найдёшь."
        }
      ]
    },
    {
      "id": "gabrielson-park-viewpoint",
      "name": "Gabrielson Park & Bridgeway Promenade",
      "category": "viewpoint",
      "area": "sausalito",
      "lat": 37.8572,
      "lng": -122.479,
      "priority": "must",
      "day": 9,
      "order": 3,
      "description_ru": "Зелёный сквер у паромного причала и набережная вдоль Bridgeway — главная видовая точка Саусалито: через залив открывается панорама даунтауна Сан-Франциско, острова Angel Island и Алькатраса. В золотой час город на той стороне подсвечивается низким солнцем, а яхты в гавани догорают в тёплом свете — лучшие кадры всей поездки по заливу. Вдоль парапета набережной — скамейки и «слоновьи» фонтаны 1930-х годов.",
      "tips_ru": "Закат 28 июня ~20:35, золотой час с ~19:45 — спланируйте ужин так, чтобы выйти к парапету за 30-40 минут до заката. Вечером с воды дует холодный ветер +13-15°C — берите куртки, даже если днём было жарко. Если наполз туман и города не видно — всё равно красиво: Карл-туман переливается через холмы Марина.",
      "walk_minutes_from_hotel": null,
      "hours": "круглосуточно",
      "price": "free",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Sausalito_Waterfront_with_SF_Background.jpg/960px-Sausalito_Waterfront_with_SF_Background.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Скамейка у воды, скульптура морского льва и весь Сан-Франциско на ладони через залив — лучшее бесплатное развлечение Саусалито."
        }
      ]
    },
    {
      "id": "barrel-house-tavern-sausalito",
      "name": "Barrel House Tavern",
      "category": "food",
      "area": "sausalito",
      "lat": 37.8552,
      "lng": -122.479,
      "priority": "must",
      "day": 9,
      "order": 4,
      "description_ru": "Лучшее сочетание «еда + вид» в Саусалито: калифорнийская кухня (свежие морепродукты, крафтовые коктейли) в здании старого паромного вокзала с задней террасой прямо над водой залива Richardson Bay. Из каждого зала видно воду, Angel Island и огни Bay Area. После закрытия легендарного Trident именно сюда местные отправляют гостей за «ужином с открытки».",
      "tips_ru": "Бронируйте на OpenTable заранее и в заметке просите столик на back deck — терраса над водой разлетается первой, без брони в воскресный июньский вечер шансов мало. Берите устрицы и краба по сезону. Ужин на ~19:00 оставит время на золотой час у набережной (2 минуты пешком).",
      "walk_minutes_from_hotel": null,
      "hours": "вс 11:00-21:00",
      "price": "$25-45 за основное",
      "image_url": null,
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Хорошая еда, хорошее вино, отличный сервис И умопомрачительный вид — редкое сочетание для туристического городка."
        },
        {
          "source": "Yelp",
          "quote_ru": "Задняя терраса висит прямо над водой — просите её при брони, в зале вид тоже есть, но терраса — это магия."
        },
        {
          "source": "valerievalise.com (тревел-блог)",
          "quote_ru": "Отзывы о еде встречаются разные, но вид со второго этажа на Richardson Bay и Angel Island — невозможно прекрасный."
        }
      ]
    },
    {
      "id": "scomas-sausalito",
      "name": "Scoma's of Sausalito",
      "category": "food",
      "area": "sausalito",
      "lat": 37.854,
      "lng": -122.4787,
      "priority": "nice",
      "day": 9,
      "order": 5,
      "description_ru": "Ресторан №1 по морепродуктам в Саусалито (по TripAdvisor) в викторианском доме, буквально стоящем на сваях над заливом — панорама воды, Тибурона и силуэта Сан-Франциско из окон. Фирменные блюда: чоппино (томатная похлёбка с крабом — изобретение рыбаков СФ), лобстер-ризотто и дандженесс-краб целиком. Дороже Barrel House, но и вид «из воды» — буквальный.",
      "tips_ru": "Внимание: в воскресенье работает только до 20:30 — садитесь не позже 19:00, бронь через их сайт или OpenTable обязательна. Просите столик у окна на южной стороне — оттуда виден Сан-Франциско. Это запасной/альтернативный вариант к Barrel House — выбирайте один из двух.",
      "walk_minutes_from_hotel": null,
      "hours": "вс 11:30-20:30",
      "price": "$35-60 за основное",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Sausalito_Waterfront_with_SF_Background.jpg/960px-Sausalito_Waterfront_with_SF_Background.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Рыба и паста приготовлены идеально, вкусы яркие и свежие; дорого, но для прощального ужина поездки — то, что надо."
        },
        {
          "source": "Yelp",
          "quote_ru": "Ресторан буквально парит над заливом — неограниченный вид на Angel Island и город; чоппино и краб — обязательны."
        }
      ]
    },
    {
      "id": "hawk-hill-marin-headlands",
      "name": "Hawk Hill (Conzelman Road)",
      "category": "viewpoint",
      "area": "sausalito",
      "lat": 37.8254,
      "lng": -122.4996,
      "priority": "nice",
      "day": 9,
      "order": 6,
      "description_ru": "Смотровая на высоте 280 м в Marin Headlands с самым знаменитым ракурсом Калифорнии: мост Золотые Ворота целиком, а за ним — весь даунтаун Сан-Франциско. На закате мост горит оранжевым на фоне темнеющего города — фотографы съезжаются именно сюда. От Саусалито 10-15 минут, и это практически по пути на юг к отелю у SFO.",
      "tips_ru": "ТОЛЬКО если нет тумана: в конце июня морской слой к вечеру часто съедает мост целиком — перед подъёмом гляньте веб-камеру Golden Gate или просто видно ли мост из Саусалито. Дорога Conzelman Rd закрывается через час после заката, парковка маленькая, наверху ледяной ветер — куртки обязательны. Если туман плотный — пропускайте без сожалений и езжайте к отелю.",
      "walk_minutes_from_hotel": null,
      "hours": "до часа после заката",
      "price": "free",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Golden_Gate_Bridge_and_San_Francisco_skyline_from_Hawk_Hill_at_Blue_Hour_dllu_%28cropped%29.jpg/960px-Golden_Gate_Bridge_and_San_Francisco_skyline_from_Hawk_Hill_at_Blue_Hour_dllu_%28cropped%29.jpg",
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "Эпичные виды на мост, скайлайн и океан с десятка точек; ветер сбивает с ног — без куртки наверху делать нечего."
        },
        {
          "source": "justchasingsunsets.com (тревел-блог)",
          "quote_ru": "Лучший вид на Golden Gate на закате: мост вспыхивает оранжевым, пока город темнеет — но туман может всё отменить за 20 минут."
        }
      ]
    },
    {
      "id": "gas-before-sfo",
      "name": "Заправка перед сдачей авто (Chevron Millbrae)",
      "category": "stop",
      "area": "sf",
      "day": 10,
      "order": 1,
      "lat": 37.5996,
      "lng": -122.3935,
      "priority": "must",
      "description_ru": "Прокат почти всегда требует вернуть машину с полным баком — иначе доливают по $10+/галлон. Заправьтесь в Миллбрэй/Бёрлингейме в 10 минутах от аэропорта и сохраните чек.",
      "tips_ru": "Любая заправка по пути: Chevron/Shell вдоль El Camino Real. До сдачи авто после заправки — не больше 15 км, тогда вопросов не будет.",
      "reviews": [],
      "image_url": null,
      "hours": "24/7",
      "price": null,
      "walk_minutes_from_hotel": null
    },
    {
      "id": "sfo-rental-return",
      "name": "SFO Rental Car Center — сдача авто",
      "category": "stop",
      "area": "sf",
      "day": 10,
      "order": 2,
      "lat": 37.6294,
      "lng": -122.4,
      "priority": "must",
      "description_ru": "Все прокатные конторы SFO сидят в одном здании Rental Car Center. После сдачи — бесплатный поезд AirTrain Blue Line до терминалов, идёт каждые несколько минут, ехать ~10 минут.",
      "tips_ru": "Закладывайте время: сдача + AirTrain + очередь на регистрацию = быть у стойки за 3 часа до рейса 13:25, то есть сдать машину к ~10:00. Сфотографируйте одометр и бак при сдаче.",
      "reviews": [],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Rental_Car_Center_station%2C_July_2018.JPG/960px-Rental_Car_Center_station%2C_July_2018.JPG",
      "hours": "24/7",
      "price": null,
      "walk_minutes_from_hotel": null
    },
    {
      "id": "sears-fine-food",
      "name": "Sears Fine Food",
      "category": "food",
      "area": "sf",
      "lat": 37.7889,
      "lng": -122.4085,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Легендарная ретро-закусочная 1938 года в двух кварталах от отеля — та самая классика Юнион-сквер с шахматным полом и фотографиями старого Сан-Франциско. Фирменное блюдо — 18 крошечных шведских блинчиков по семейному рецепту, с маслом, кленовым сиропом и брусничным вареньем. Открывается в 7:00 — идеально для первого утра с джетлагом.",
      "walk_minutes_from_hotel": 8,
      "hours": "Ежедневно 7:00–15:00 и 17:00–21:00",
      "price": "$15–25",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/San_Francisco_%28CA%2C_USA%29%2C_Powell_Street_--_2022_--_2910.jpg/960px-San_Francisco_%28CA%2C_USA%29%2C_Powell_Street_--_2022_--_2910.jpg",
      "reviews": [
        {
          "source": "Google Reviews",
          "quote_ru": "Шведские блинчики — лёгкие и воздушные, порция из 18 тонких блинчиков размером с серебряный доллар. Ради них сюда и идут с 1938 года."
        },
        {
          "source": "Yelp",
          "quote_ru": "Уютная винтажная атмосфера с антиквариатом и тихим джазом, сервис быстрый и дружелюбный — завтрак приносят почти мгновенно."
        }
      ],
      "tips_ru": "Заказывать: Swedish pancakes (18 шт.) с лингонберри. Приходите к открытию в 7:00 — в выходные к 9 утра собирается очередь из туристов. От отеля идти по Sutter St до Powell — заодно увидите канатную дорогу."
    },
    {
      "id": "cafe-de-la-presse",
      "name": "Café de la Presse",
      "category": "food",
      "area": "sf",
      "lat": 37.7905,
      "lng": -122.4054,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Французское кафе-бистро с газетным киоском прямо напротив ворот Чайнатауна, в 3 минутах от отеля. Завтрак по-парижски: круассаны, омлеты, французские тосты и кофе с видом на улицу. Отличный запасной вариант на утро, когда не хочется далеко идти.",
      "walk_minutes_from_hotel": 3,
      "hours": "Ежедневно с 8:00; завтрак 8:00–11:00",
      "price": "$18–30",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Caf%C3%A9_de_la_Presse_San_Francisco.jpg/960px-Caf%C3%A9_de_la_Presse_San_Francisco.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Французские тосты нежные и приготовлены блестяще, а картофель к завтраку — идеальный. Кофе, правда, средненький."
        },
        {
          "source": "TripAdvisor",
          "quote_ru": "Атмосфера настоящего парижского кафе: газеты, столики у окна, отличное место наблюдать за прохожими. Персонал очень внимательный."
        }
      ],
      "tips_ru": "Заказывать: омлет или french toast, croque monsieur после 11:00. Столики у окна — лучшие. Сразу за дверью — Dragon Gate, парадный вход в Чайнатаун: удобно совместить с утренней прогулкой."
    },
    {
      "id": "blue-bottle-sansome",
      "name": "Blue Bottle Coffee (115 Sansome St)",
      "category": "coffee",
      "area": "sf",
      "lat": 37.7911,
      "lng": -122.401,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Флагман культового сан-францисского обжарщика — именно Blue Bottle во многом запустил третью волну кофе в США. Кафе занимает просторный зал бывшего банковского здания с высоченными потолками. В 4 минутах от отеля, в будни открывается в 6:30 — спасение при джетлаге.",
      "walk_minutes_from_hotel": 4,
      "hours": "Пн–Пт 6:30–19:00, Сб–Вс 8:00–14:00",
      "price": "$6–9",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Blue_Bottle_Coffee_%2814827224817%29.jpg/960px-Blue_Bottle_Coffee_%2814827224817%29.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "В этой точке на Sansome много места и сидячих мест — не чувствуешь себя зажатым, как в других Blue Bottle."
        },
        {
          "source": "TripAdvisor",
          "quote_ru": "Пуровер готовят минут десять — просто расслабьтесь и подождите в красивом интерьере, оно того стоит."
        }
      ],
      "tips_ru": "Заказывать: New Orleans iced coffee (холодный кофе с цикорием и молоком — фирменная вещь) или пуровер single origin. В выходные закрывается уже в 14:00 — планируйте на утро."
    },
    {
      "id": "reveille-coffee-columbus",
      "name": "Réveille Coffee Co. (200 Columbus Ave)",
      "category": "coffee",
      "area": "sf",
      "lat": 37.7967,
      "lng": -122.4047,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Локальный обжарщик в эффектном остром угловом здании на стыке Чайнатауна, North Beach и Jackson Square. Из одних окон видно книжный City Lights, из других — медно-зелёную башню Sentinel Building Фрэнсиса Копполы. Есть полноценная кухня: брекфест-буррито, тосты, выпечка.",
      "walk_minutes_from_hotel": 12,
      "hours": "Ежедневно 7:30–16:00",
      "price": "$5–9",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/R%C3%A9veille_Coffee_Co%2C_200_Columbus_Ave.jpg/960px-R%C3%A9veille_Coffee_Co%2C_200_Columbus_Ave.jpg",
      "reviews": [
        {
          "source": "Coffee Insurrection",
          "quote_ru": "Собственная обжарка, чистый калифорнийский модернизм в интерьере и команда, для которой каждый гость — событие, а не транзакция."
        },
        {
          "source": "Yelp",
          "quote_ru": "Отличный флэт-уайт и брекфест-буррито; места и внутри, и снаружи — идеальная остановка по дороге из даунтауна в North Beach."
        }
      ],
      "tips_ru": "Заказывать: flat white и breakfast burrito. Удобно зайти по пути от отеля к North Beach/Coit Tower — прямо по Kearny St. Закрывается в 16:00, на ужин не рассчитывайте."
    },
    {
      "id": "andytown-salesforce-park",
      "name": "Andytown Coffee Roasters (Salesforce Park)",
      "category": "coffee",
      "area": "sf",
      "lat": 37.7897,
      "lng": -122.3947,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Маленький независимый обжарщик из Sunset, прославившийся напитком Snowy Plover: двойной эспрессо с газированной водой Pellegrino, коричневым сахаром и домашними взбитыми сливками. Киоск стоит у подножия висячего парка Salesforce Park — ботанического сада на крыше транзитного центра на высоте 21 метр. Кофе + бесплатная прогулка по одному из самых необычных парков города.",
      "walk_minutes_from_hotel": 13,
      "hours": "Пн–Пт 8:00–17:00, Сб–Вс 9:00–15:00",
      "price": "$5–8",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Salesforce_Park%2C_San_Francisco_2023-07-18.jpg/960px-Salesforce_Park%2C_San_Francisco_2023-07-18.jpg",
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "Snowy Plover звучит странно — эспрессо с газировкой и сливками, — но в тёплый день освежает лучше любого айс-латте. Местная жемчужина."
        },
        {
          "source": "Google Reviews",
          "quote_ru": "Кофе по-настоящему хороший, хотя Plover на любителя — кто-то от него в восторге, кто-то не понимает хайпа."
        }
      ],
      "tips_ru": "Заказывать: Snowy Plover и ирландский содовый хлеб (soda bread) — вторая фирменная вещь. Поднимитесь в сам Salesforce Park на гондоле-фуникулёре или эскалатором — вид на небоскрёбы среди пальм и секвой бесплатный."
    },
    {
      "id": "la-taqueria-mission",
      "name": "La Taqueria",
      "category": "food",
      "area": "sf",
      "lat": 37.7509,
      "lng": -122.4181,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Та самая такерия в Миссии, ради которой стоит взять Uber: работает с 1973 года, премия James Beard «America's Classics». Здесь придумали свой канон буррито — без риса, только мясо, бобы, сальса и сыр, поэтому вкус мяса не теряется. Карнитас и карне асада считаются эталонными во всём городе.",
      "walk_minutes_from_hotel": null,
      "hours": "Ср–Чт 11:00–20:45, Пт–Сб 11:00–20:15, Вс 11:00–19:15, Пн–Вт закрыто",
      "price": "$13–17 за буррито",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/La_Taqueria_Storefront_%284999906403%29.jpg/960px-La_Taqueria_Storefront_%284999906403%29.jpg",
      "reviews": [
        {
          "source": "Google Reviews",
          "quote_ru": "Буррито с карне асада берите «дорадо-стайл»: без риса, только сочное мясо, бобы, сальса и сыр в поджаренной до хруста золотистой тортилье. Маст."
        },
        {
          "source": "Restaurantji",
          "quote_ru": "Лучшие буррито в городе, а возможно и в мире. Очередь движется быстро, и теперь принимают карты — раньше был только нал."
        }
      ],
      "tips_ru": "От отеля 15–20 минут на Uber (~$15–20) — это и есть тот «легендарный буррито, ради которого едут». Заказывать: carnitas burrito dorado-style (попросите «dorado» — тортилью обжарят до хруста). Закрыт в понедельник и вторник. Рядом Mission Dolores и муралы Balmy Alley, можно совместить."
    },
    {
      "id": "warming-hut-crissy-field",
      "name": "The Warming Hut (Crissy Field)",
      "category": "food",
      "area": "sf",
      "lat": 37.8065,
      "lng": -122.4655,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Кафе-магазинчик национального парка прямо у воды на западном конце Crissy Field, у пирса Torpedo Wharf — с одним из лучших ближних видов на мост Золотые Ворота. Кофе, горячий шоколад, сэндвичи и выпечка плюс хороший выбор книг и сувениров о парке. Логичная точка перекуса во время прогулки к мосту.",
      "walk_minutes_from_hotel": null,
      "hours": "Ежедневно 9:00–17:00 (Пт–Вс до 18:00)",
      "price": "$5–12",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/The_Presidio_-_Warming_Hut_-_March_2018_%280240%29.jpg/960px-The_Presidio_-_Warming_Hut_-_March_2018_%280240%29.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Летом в обед очень людно, но очередь движется быстро. Горячий шоколад после ветреной прогулки вдоль залива — то, что нужно."
        },
        {
          "source": "TripAdvisor",
          "quote_ru": "Моё любимое место взять чай и перекусить у моста; заодно отличный выбор книг и сувениров про Golden Gate."
        }
      ],
      "tips_ru": "До отеля не пешком — это часть маршрута к Golden Gate Bridge (парковка рядом, у Torpedo Wharf). Заказывать: горячий шоколад или кофе + сэндвич. Столики снаружи с видом на мост; ветрено — берите куртку даже в июне. С пирса рядом — лучший ракурс моста с уровня воды."
    },
    {
      "id": "causwells-marina",
      "name": "Causwells",
      "category": "food",
      "area": "sf",
      "lat": 37.8006,
      "lng": -122.4413,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Американское бистро на Chestnut St в районе Марина, в 10 минутах на машине от Crissy Field. Знаменито бургером Americana — двойным смэш-бургером с фирменным соусом, который регулярно называют лучшим в Сан-Франциско. Удобный ужин/поздний обед после прогулки у моста.",
      "walk_minutes_from_hotel": null,
      "hours": "Вт–Ср 11:00–21:00, Чт–Пт 11:00–22:00+, Сб 10:00–22:30, Вс 10:00–21:00, Пн закрыто",
      "price": "$$, бургер ~$19",
      "image_url": null,
      "reviews": [
        {
          "source": "The Infatuation",
          "quote_ru": "Americana — двойной смэш-бургер, истекающий фирменным соусом, с тончайшими хрустящими луковыми стрингами. Если вы пришли в Causwells — вы заказываете бургер."
        },
        {
          "source": "Yelp",
          "quote_ru": "Кто-то называет этот бургер лучшим в стране, и это недалеко от истины. Остальное меню вторично — приходите именно за ним."
        }
      ],
      "tips_ru": "От Crissy Field 5–10 минут на машине или 25 пешком через Марину. Заказывать: Americana burger + картофель фри, больше ничего не нужно. Закрыт по понедельникам. Вокруг на Chestnut St много баров и кафе — живая «неттуристическая» улица."
    },
    {
      "id": "arsicault-bakery-arguello",
      "name": "Arsicault Bakery",
      "category": "food",
      "area": "sf",
      "lat": 37.7832,
      "lng": -122.4593,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Крошечная семейная пекарня, которую Bon Appétit назвал лучшей новой пекарней Америки, — и локалы на Reddit стабильно ставят её круассаны выше Tartine. Невероятно слоёные, маслянистые круассаны и кунь-аман, за которыми с утра выстраивается очередь. Находится у въезда в Президио — идеально по пути к Crissy Field и мосту.",
      "walk_minutes_from_hotel": null,
      "hours": "Пн–Пт 8:00–15:00, Сб–Вс 8:00–15:30",
      "price": "$5–8 за выпечку",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Arsicault_Bakery_croissants_%2824690473276%29.jpg/960px-Arsicault_Bakery_croissants_%2824690473276%29.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Круассаны идеально слоёные и восхитительные. Очередь была, но двигалась быстро."
        },
        {
          "source": "Yelp",
          "quote_ru": "Когда объявили, что кунь-аман закончился, вся очередь хором застонала. Приходите утром, к полудню лучшее разбирают."
        }
      ],
      "tips_ru": "Не пешком от отеля — 15 минут на машине, но прямо по дороге к Crissy Field/мосту: заезжайте утром в день прогулки к Golden Gate. Заказывать: классический круассан, ham & cheese croissant и kouign amann. Мест почти нет — берите с собой и ешьте в Президио."
    },
    {
      "id": "getty-center",
      "name": "The Getty Center",
      "category": "sight",
      "area": "la",
      "lat": 34.078,
      "lng": -118.4745,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Белоснежный музейный комплекс Ричарда Мейера на вершине холма: Ван Гог («Ирисы»), Рембрандт, Моне, футуристические сады и панорама всего Лос-Анджелеса до океана. Бесплатный фуникулёр-трамвай на гору — отдельное удовольствие. Запасной вариант, если останется полдня (например, утром Дня 4).",
      "tips_ru": "Вход бесплатный, бронь не нужна (в отличие от Виллы), платите только за парковку $25. Закладывайте минимум 3 часа: сады + смотровые + пара галерей. Закрыто по понедельникам. Не путайте с Getty Villa — это два разных места в 20 минутах друг от друга.",
      "hours": "вт–вс 10:00–17:30 (сб до 20:00), пн закрыто",
      "price": "вход free, парковка $25",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Panorama_of_The_Getty_Center_-_Los_Angeles_-_California_-_USA_-_01_%2832229479587%29.jpg/960px-Panorama_of_The_Getty_Center_-_Los_Angeles_-_California_-_USA_-_01_%2832229479587%29.jpg",
      "reviews": [
        {
          "source": "Reddit r/LosAngeles",
          "quote_ru": "Лучшее бесплатное место города: сады стоят поездки сами по себе, а трамвайчик на гору — честно, одна из самых крутых частей визита. Вид на ЛА лучше, чем где-либо."
        }
      ]
    },
    {
      "id": "grand-central-market",
      "name": "Grand Central Market",
      "category": "food",
      "area": "la",
      "lat": 34.0508,
      "lng": -118.2486,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Легендарный фуд-холл 1917 года в даунтауне: 30+ прилавков от тако и пупус до рамена. Главная звезда — Eggslut с культовыми яичными сэндвичами. Имеет смысл, только если занесёт в даунтаун — от Санта-Моники ехать 40–60 минут.",
      "tips_ru": "Eggslut работает 8:00–14:00 — берите фирменный Fairfax или «The Slut» (яйцо на картофельном пюре в банке). Очередь к Eggslut стабильная весь день, спадает после 13:00. Рядом — Angels Flight (старинный фуникулёр, $1) и The Last Bookstore. Парковка валидируется при покупке от $15.",
      "hours": "ежедневно 8:00–21:00",
      "price": "$10-20 за приём пищи",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Grand_Central_Market%2C_Los_Angeles.jpg/960px-Grand_Central_Market%2C_Los_Angeles.jpg",
      "reviews": [
        {
          "source": "Tripadvisor",
          "quote_ru": "Eggslut — самый запоминающийся завтрак в ЛА: бриошь, мягчайший омлет, сырный соус. Ждали 25 минут в будний день утром — и не пожалели."
        },
        {
          "source": "Honest Cooking",
          "quote_ru": "Это не обычный яичный сэндвич — Eggslut начинал как фуд-трак и до сих пор держит уровень. Очередь движется быстро, после 15:00 почти исчезает."
        }
      ]
    },
    {
      "id": "huckleberry-bakery-cafe",
      "name": "Huckleberry Bakery & Cafe",
      "category": "food",
      "area": "la",
      "lat": 34.0239,
      "lng": -118.4921,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Главная пекарня-кафе Санта-Моники с 2009 года: всё печётся на месте, очередь из местных с утра — верный знак. Берите maple bacon biscuit, блинчики с черникой «Dad's Pancakes» и легендарные cinnamon roll или kouign amann из витрины. Это завтрак, ради которого стоит пройти 15 минут от отеля вглубь города, подальше от туристического променада.",
      "tips_ru": "Пешком ~16 минут от отеля по 10th St / Wilshire. Заказ у стойки, столик ищете сами. В выходные к 10:00 очередь — приходите к открытию в 7:00 или к 8:00. Выпечку из витрины разбирают к полудню.",
      "walk_minutes_from_hotel": 16,
      "hours": "ежедневно 7:00–15:00",
      "price": "$15-25",
      "image_url": null,
      "reviews": [
        {
          "source": "The Infatuation",
          "quote_ru": "Шумно и очередь почти всегда, но место на удивление расслабленное. Cinnamon rolls и kouign amann легендарны не просто так — но и кростата, печенье и кофейный пирог стоят вашего времени."
        },
        {
          "source": "Yelp",
          "quote_ru": "Порции скромные за такую цену, но всё делается прямо здесь, и качество это оправдывает. Выпечка стоит любой очереди."
        }
      ]
    },
    {
      "id": "blue-daisy-cafe",
      "name": "Blue Daisy Cafe",
      "category": "food",
      "area": "la",
      "lat": 34.0168,
      "lng": -118.4915,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Уютная креперия на Broadway в 8 минутах от отеля — то самое «местное» место в двух кварталах от туристического променада. Фирменные сладкие и солёные крепы, запечённые яйца в рататуе и французские тосты из круассана. Любимая точка жителей даунтауна для неспешного бранча.",
      "tips_ru": "Только живая очередь, броней нет — в выходные приходите до 9:30. Есть приятная терраса. Возьмите savory-креп и утренний коктейль, если отпуск официально начался.",
      "walk_minutes_from_hotel": 8,
      "hours": "ежедневно 8:00–15:00",
      "price": "$15-20",
      "image_url": null,
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Крепы на завтрак потрясающие — очень лёгкие и воздушные. Быстрое дружелюбное обслуживание и разнообразное меню."
        },
        {
          "source": "Yelp",
          "quote_ru": "По выходным сюда стекаются толпы в поисках бранча, так что приходите рано. Креп с напитком выйдет около $15 — для Санта-Моники нормально."
        }
      ]
    },
    {
      "id": "goodboybob-coffee",
      "name": "goodboybob coffee roasters",
      "category": "coffee",
      "area": "la",
      "lat": 34.0281,
      "lng": -118.4762,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Лучший спешелти-обжарщик Санта-Моники, выросший из киностудии — отсюда и название в честь пса Боба. Фирменный Brown Butter Latte на домашнем сиропе из карамелизированного масла — главный хит, плюс серьёзный фильтр-кофе из лотов с конкурсных аукционов. Кожаные диваны, индастриал-интерьер и патио — идеальная пауза.",
      "tips_ru": "От отеля пешком далековато (~30 минут по Broadway) — удобнее на самокате Bird/Lime за 10 минут или на машине. Закажите Brown Butter Latte и чапати на завтрак. Зерно в пачках — отличный сувенир домой.",
      "walk_minutes_from_hotel": 30,
      "hours": "ежедневно 7:00–17:00",
      "price": "$5-9",
      "image_url": null,
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "Brown Butter Latte — абсолютный фаворит: эспрессо с домашним сиропом из подрумяненного масла. Матча тоже отличная — землистая, не пересахаренная."
        },
        {
          "source": "The Infatuation",
          "quote_ru": "Мягкие коричневые диваны, индустриальный дизайн и патио с деревянными столами — идеальное место, чтобы засесть с ноутбуком и хорошим флэт-уайтом."
        }
      ]
    },
    {
      "id": "demitasse-santa-monica",
      "name": "Demitasse Santa Monica",
      "category": "coffee",
      "area": "la",
      "lat": 34.0188,
      "lng": -118.4994,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Маленькая локальная LA-сеть собственной обжарки в квартале от променада — спасение от сетевого кофе в самом центре. Известны лавандовыми напитками: лавандовый горячий шоколад и Pistachio Lavender Latte, плюс эффектный Kyoto cold brew капельной заварки. Удобно зайти по пути к пирсу.",
      "tips_ru": "12 минут пешком от отеля, по пути к пирсу и променаду. Берите лавандовый горячий шоколад или oat milk latte. Есть столики внутри и снаружи — хорошее место переждать утреннюю облачность june gloom.",
      "walk_minutes_from_hotel": 12,
      "hours": "ежедневно ~7:00–18:00",
      "price": "$5-8",
      "image_url": null,
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Отличный кофе местной мини-сети: крепкие капучино и фирменный Kyoto cold brew, который подают очень красиво."
        },
        {
          "source": "Yelp",
          "quote_ru": "Лавандовый горячий шоколад очень насыщенный — кому-то даже слишком. Матча-латте исключительная, бариста знают своё дело."
        }
      ]
    },
    {
      "id": "dogtown-coffee",
      "name": "Dogtown Coffee",
      "category": "coffee",
      "area": "la",
      "lat": 34.0071,
      "lng": -118.4885,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Кофейня в здании легендарного сёрф-шопа Zephyr (Jeff Ho Surfboards) — места, где в 70-х родился скейтбординг Z-Boys из фильма «Короли Догтауна». Под потолком висят оригинальные доски Zephyr, у стойки — босые сёрферы после утренней волны. Культовый breakfast burrito и фирменный Sweet 'n Salty Caramel Iced Coffee с морской солью.",
      "tips_ru": "14 минут пешком от отеля по Main St — идеально по пути в Венис в день пешей прогулки (день 3). Здание имеет статус памятника Санта-Моники. Берите breakfast burrito с собой и ешьте на пляже. Закрывается в 14:00.",
      "walk_minutes_from_hotel": 14,
      "hours": "ежедневно 7:00–14:00",
      "price": "$6-15",
      "image_url": null,
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Чувак, это же старый сёрф-шоп Zephyr! Для любого, кто вырос на «Королях Догтауна», зайти сюда — отдельное удовольствие, и кофе при этом достойный."
        },
        {
          "source": "Big on Los Angeles (блог)",
          "quote_ru": "Кофе крепкий, breakfast burrito культового уровня, а вайб — та самая смесь песка, граффити и солнца, за которой едут в Санта-Монику."
        }
      ]
    },
    {
      "id": "elephante-santa-monica",
      "name": "Élephante",
      "category": "food",
      "area": "la",
      "lat": 34.0154,
      "lng": -118.4979,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Руфтоп-ресторан в средиземноморском стиле с лучшим закатным видом на океан и пирс в даунтауне Санта-Моники — тот самый «один красивый ужин» поездки. Южно-итальянские небольшие блюда: взбитый баклажан с фокаччей, пицца из дровяной печи, паста. Атмосфера Амальфи с калифорнийским золотым часом.",
      "tips_ru": "9 минут пешком от отеля. Бронируйте Sunset Room на Resy за 2–3 недели; в конце июня закат ~20:05 — берите столик на 19:00–19:30. Дресс-код smart casual. Если столиков нет — приходите к открытию к бару.",
      "walk_minutes_from_hotel": 9,
      "hours": "ежедневно с 17:00, сб-вс бранч с ~11:30",
      "price": "$$$",
      "image_url": null,
      "reviews": [
        {
          "source": "The Infatuation",
          "quote_ru": "Самая тусовочная крыша даунтауна Санта-Моники: люди-наблюдение премиум-класса, приличные пицца и паста. Еда тут — вторичный вопрос, приходят за сценой и видом."
        },
        {
          "source": "TripAdvisor",
          "quote_ru": "Еда переоценена — ты платишь за вид. Поэтому не приходите затемно, иначе не увидите ничего: вид из Sunset Room на закате непобедим."
        },
        {
          "source": "Yelp",
          "quote_ru": "Взбитый баклажан со свежей фокаччей — обязательный заказ. Шумно и тесновато, но атмосфера на закате того стоит."
        }
      ],
      "dressy": true
    },
    {
      "id": "tacos-por-favor",
      "name": "Tacos Por Favor",
      "category": "food",
      "area": "la",
      "lat": 34.0197,
      "lng": -118.4803,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Семейная таверна-такерия, кормящая Вестсайд с конца 90-х — та самая «казуальная легенда» без декора, зато с очередью из местных каждый обед. Тако с carne asada по ~$3-4, фирменный California burrito с картошкой фри внутри и сальса-бар. Настоящая мексиканская классика Лос-Анджелеса в 20 минутах от отеля.",
      "tips_ru": "22 минуты пешком или 5 минут на машине (есть своя парковка). Заказ у стойки, наличные приветствуются. Берите тако carne asada или al pastor + California burrito на двоих. Идеальный недорогой ужин после дня на пляже.",
      "walk_minutes_from_hotel": 22,
      "hours": "ежедневно ~9:00–20:00",
      "price": "$3-14",
      "image_url": null,
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "Лучшие тако на Вестсайде: супер-расслабленная атмосфера и отличные цены. Очередь в дверь в обед каждый день — и не зря."
        },
        {
          "source": "Yelp",
          "quote_ru": "Переехал в Bay Area и до сих пор не нашёл мексиканской еды, которая сравнится по вкусу, разнообразию и цене."
        },
        {
          "source": "The Infatuation",
          "quote_ru": "Интерьер просится под покраску, но это go-to место Санта-Моники за буррито — California burrito с фри внутри выдающийся."
        }
      ]
    },
    {
      "id": "gjelina-venice",
      "name": "Gjelina",
      "category": "food",
      "area": "la",
      "lat": 33.9905,
      "lng": -118.465,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Главный ресторан Эббот-Кинни и один из самых влиятельных в Лос-Анджелесе с 2008 года: сезонные овощи и тонкие подгоревшие по краям пиццы из дровяной печи (тесто ферментируют 27 часов). Берите пиццу с анчоусами, грибы на гриле с тархунным маслом и орекьетте с болоньезе из говяжьих щёк. Тёмный, заросший зеленью патио — квинтэссенция Венис.",
      "tips_ru": "Идеально на обед или ужин в день пешей прогулки по Венис (день 3) — от отеля ~50 минут пешком вдоль пляжа. Бронируйте OpenTable заранее, без брони реально попасть на обед в будни. К счёту добавляют 20% сервисный сбор. Блюда не модифицируют — не просите «без лука».",
      "walk_minutes_from_hotel": 50,
      "hours": "ежедневно 8:00–23:00",
      "price": "$$$",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Guanciale%2C_burrata%2C_olives.jpg/960px-Guanciale%2C_burrata%2C_olives.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Овощные блюда изобретательные, пиццы потрясающие — тонкие, с обугленным краем. Всё было совершенством, сервис и атмосфера на уровне."
        },
        {
          "source": "Yelp",
          "quote_ru": "Спустя 15+ лет всё ещё держит планку: пицца с анчоусами и грибы на гриле — обязательны. Патио сзади — лучшие места."
        }
      ]
    },
    {
      "id": "butchers-daughter-venice",
      "name": "The Butcher's Daughter",
      "category": "food",
      "area": "la",
      "lat": 33.9916,
      "lng": -118.4692,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Светлое богемное вегетарианское кафе-джусерия на Эббот-Кинни, называющее себя «овощной бойней». Бранч с лимонно-лавандовыми вафлями, «кальмарами» из грибов и свежевыжатыми соками — очень инстаграмная остановка посреди прогулки по бутикам. Даже убеждённые мясоеды уходят довольными.",
      "tips_ru": "Удобная пауза на кофе/сок во время прогулки по Эббот-Кинни в день 3 (~45 минут пешком от отеля). На уикенд-бранч лучше бронь, в будни можно без неё. Хорошие смузи навынос, если не хотите садиться.",
      "walk_minutes_from_hotel": 45,
      "hours": "ежедневно ~8:00–21:00",
      "price": "$$",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Restaurant_at_1205_Abbot_Kinney_Blv%2C_Venice%2C_CA_%2824217937682%29.jpg/960px-Restaurant_at_1205_Abbot_Kinney_Blv%2C_Venice%2C_CA_%2824217937682%29.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Лучший бранч на Эббот-Кинни: потрясающая веганская еда, красивое пространство и отличный сервис. «Кальмары» из грибов — хит."
        },
        {
          "source": "Lemon8 (фуд-блог)",
          "quote_ru": "Идеальное место, если вы веган или без глютена: лимонно-лавандовая вафля и Country Breakfast с растительной колбасой реально вкусные, а не «для галочки»."
        }
      ]
    },
    {
      "id": "neptunes-net-malibu",
      "name": "Neptune's Net",
      "category": "food",
      "area": "malibu",
      "lat": 34.0533,
      "lng": -118.9626,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Легендарная придорожная рыбная забегаловка 1958 года на самом краю Малибу, напротив сёрф-спота County Line — место из «На гребне волны» и «Форсажа». Две стойки: жареное (креветки, кальмары, fish & chips) и свежие морепродукты с разливным пивом. Байкеры, сёрферы и вид на океан прямо через шоссе PCH.",
      "tips_ru": "От El Matador 15 минут на северо-запад по PCH (~11 миль) — красивая дорога вдоль океана. В выходные парковка забита байкерами и не протолкнуться — в будний день June 25 будет свободнее. Берите жареные креветки, кальмары и clam chowder. Заказ у стойки, столы на улице.",
      "walk_minutes_from_hotel": null,
      "hours": "будни 10:30–19:00, сб-вс 10:00–20:00",
      "price": "$20-35",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Neptune%27s_Net_-_panoramio.jpg/960px-Neptune%27s_Net_-_panoramio.jpg",
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Сёрферы, байкеры и морепродукты — атмосфера расслабленная: волны и рёв моторов по PCH на фоне. В воскресенье не найти ни столика, ни парковки — езжайте в будни."
        },
        {
          "source": "Roadfood",
          "quote_ru": "Из всего фритюра лучшие — креветки-бабочки и кальмары: креветки сочные в хрустящей корочке, кляр у кальмаров лёгкий, как темпура."
        }
      ]
    },
    {
      "id": "malibu-farm-pier-cafe",
      "name": "Malibu Farm Pier Cafe",
      "category": "food",
      "area": "malibu",
      "lat": 34.0367,
      "lng": -118.6762,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Кафе формата farm-to-table на самом конце пирса Малибу — еда с местных ферм и вид на океан и побережье на 360 градусов. Главные хиты: шведские мини-блинчики (основательница — шведка) и Malibu blue nachos. Вариант «приличного» обеда после пляжа El Matador по пути обратно в Санта-Монику.",
      "tips_ru": "От El Matador 15 минут на юго-восток по PCH — логично заехать на обратном пути. На пирсе два заведения Malibu Farm: Restaurant у входа и Cafe в конце пирса — кафе проще и с лучшим видом. В пик обеда очередь; парковка вдоль PCH или платная у пирса.",
      "walk_minutes_from_hotel": null,
      "hours": "ежедневно ~9:00–17:00",
      "price": "$$",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Malibu_Pier_02.jpg/960px-Malibu_Pier_02.jpg",
      "reviews": [
        {
          "source": "The Infatuation",
          "quote_ru": "Еда сама по себе не сразит наповал — сюда идут за квинтэссенцией южной Калифорнии: свежие продукты, океан под ногами и вид с конца пирса."
        },
        {
          "source": "Yelp",
          "quote_ru": "Шведские блинчики — самая популярная позиция, и заслуженно. Цены высокие и в пик ждёшь долго, но виды окупают всё."
        }
      ]
    },
    {
      "id": "in-n-out-marina-del-rey",
      "name": "In-N-Out Burger (Marina del Rey)",
      "category": "food",
      "area": "la",
      "lat": 33.9917,
      "lng": -118.4463,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Обязательный пункт первой поездки в США: культовая калифорнийская сеть бургеров, которую местные любят больше любого фастфуда — свежее мясо, картошка из цельного картофеля, цены ~$10 за полноценный обед. Это ближайший к отелю In-N-Out (15 минут на машине, сразу за Венис). Не уезжайте из Калифорнии, не попробовав Double-Double.",
      "tips_ru": "Берите Double-Double Animal Style (соус, жареный лук — позиция из «секретного меню»), Animal Fries и молочный шейк Neapolitan. Удобно совместить с возвращением из Венис или заехать по пути в Малибу. Drive-thru вечером с очередью — внутри быстрее.",
      "walk_minutes_from_hotel": null,
      "hours": "ежедневно 10:30–1:00 (пт-сб до 1:30)",
      "price": "$8-12",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/In-N-Out_Burger_Double_Double_in_Fresno%2C_California.jpg/960px-In-N-Out_Burger_Double_Double_in_Fresno%2C_California.jpg",
      "reviews": [
        {
          "source": "Reddit r/LosAngeles",
          "quote_ru": "Это первое, куда едут калифорнийцы, прилетев домой из отпуска. Не самый «крафтовый» бургер города, но за свои деньги — вне конкуренции."
        },
        {
          "source": "Google Reviews",
          "quote_ru": "Заказывайте Animal Style — официанты сами подскажут, если растеряетесь. Всё готовят при тебе, картошку режут из свежего картофеля прямо за стойкой."
        }
      ]
    },
    {
      "id": "dutch-bros-shaw-fresno",
      "name": "Dutch Bros Coffee (1768 W Shaw Ave)",
      "category": "coffee",
      "area": "fresno",
      "lat": 36.8087,
      "lng": -119.8257,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Круглосуточный драйв-тру кофейни Dutch Bros — орегонская сеть, которую калифорнийцы любят больше Старбакса за скорость и сладкие фирменные напитки. Единственный надёжный кофе во Фресно в 6 утра перед выездом в Сьеквойю или Йосемити. Берите Golden Eagle (карамель + ваниль) или обычный американо и Rebel-энергетик в дорогу.",
      "tips_ru": "Работает 24/7 — идеально при выезде в 6:00. Это драйв-тру: из машины не выходите, очередь даже утром двигается быстро. 7-8 минут езды от отеля на запад по Shaw Ave; по пути в Йосемити (CA-41) крюк ~10 минут, в 6 утра дороги пустые.",
      "walk_minutes_from_hotel": null,
      "hours": "24/7",
      "price": "$5-7",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Dutch_Bros._Coffee_Bakersfield_-_March_2022_-_Sarah_Stierch.jpg/960px-Dutch_Bros._Coffee_Bakersfield_-_March_2022_-_Sarah_Stierch.jpg",
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "Очередь машин кажется длинной, но двигается очень быстро, бариста сверхдружелюбные и всегда предложат что-то под настроение."
        }
      ]
    },
    {
      "id": "train-depot-fresno",
      "name": "The Train Depot",
      "category": "food",
      "area": "fresno",
      "lat": 36.7942,
      "lng": -119.7733,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Любимый завтрачный дом Фресно в здании, стилизованном под железнодорожное депо, с игрушечными поездами под потолком. Огромные порции бисквитов с подливкой (biscuits & gravy), знаменитые тёплые булочки с корицей и классический американский завтрак. Один из немногих достойных завтраков города, открывающийся ровно в 6:00.",
      "tips_ru": "Открывается в 6:00 ежедневно — единственный нормальный сидячий завтрак при выезде в парки. 10 минут езды от отеля (Ashlan/Cedar), примерно по пути к шоссе CA-180 на Сьеквойю. В будни в 6 утра свободно, в выходные после 8:00 ждать ~20 минут. Возьмите cinnamon roll с собой в дорогу.",
      "walk_minutes_from_hotel": null,
      "hours": "ежедневно 6:00-14:00",
      "price": "$12-18",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/2009-0725-CA-FresnoSantaFeStation.jpg/960px-2009-0725-CA-FresnoSantaFeStation.jpg",
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "Лучшие biscuits and gravy и булочки с корицей в городе, порции гигантские, цены честные."
        },
        {
          "source": "Restaurantji",
          "quote_ru": "По выходным ожидание около 20 минут, но еда и атмосфера семейного кафе того стоят."
        }
      ]
    },
    {
      "id": "dog-house-grill-fresno",
      "name": "Dog House Grill",
      "category": "food",
      "area": "fresno",
      "lat": 36.8082,
      "lng": -119.7366,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Главная гастрономическая достопримечательность Фресно — спорт-бар напротив университета Fresno State, куда едут ради сэндвича с три-типом (tri-tip, говядина на дубовых углях по центрально-калифорнийской традиции Santa Maria BBQ). Толстые сочные ломти мяса на чесночном хлебе с барбекю-соусом — местные считают его лучшим в Долине. Идеально на ужин после Сьеквойи: это прямо на Shaw Ave, 8 минут от отеля.",
      "tips_ru": "Заказ у стойки, столы найти реально даже в час пик. Берите tri-tip sandwich + garlic fries. Часы: вс-ср до 21:00, чт-сб до 22:00 — в четверг (день Сьеквойи) и субботу успеете даже при позднем возвращении. Парковка у ресторана маленькая — есть места на соседних улицах.",
      "walk_minutes_from_hotel": null,
      "hours": "вс-ср 11:00-21:00, чт-сб 11:00-22:00",
      "price": "$10-15",
      "image_url": null,
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Лучший три-тип: гора мяса, отличный соус, идеальный хлеб — и всё это меньше чем за десятку. Просто даром."
        },
        {
          "source": "Yelp",
          "quote_ru": "Классический спорт-бар: шумно, многолюдно, холодное пиво и самый нежный и сочный BBQ-сэндвич, который я ел."
        }
      ]
    },
    {
      "id": "taqueria-don-pepe-fresno",
      "name": "Taqueria Don Pepe",
      "category": "food",
      "area": "fresno",
      "lat": 36.8008,
      "lng": -119.7901,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Легендарная семейная такерия на Blackstone Ave, кормит Фресно с 1980-х — настоящая мексиканская еда Центральной долины, а не сетевой текс-мекс. Фирменные вещи: тако с рыбой (огромное нежное филе), буррито аль пастор и кесадильи. Это «дыра в стене» в лучшем смысле: быстро, дёшево, всегда полно местных.",
      "tips_ru": "15 минут пешком или 4 минуты на машине от отеля по Blackstone. Открыто до 21:00 — для ужина после парков впритык, успевайте к 20:30. Заказ у стойки, есть большая парковка. Берите fish taco ($6) и horchata.",
      "walk_minutes_from_hotel": 16,
      "hours": "ежедневно 9:00-21:00",
      "price": "$8-14",
      "image_url": null,
      "reviews": [
        {
          "source": "TripAdvisor",
          "quote_ru": "Местная «дыра в стене» с постоянным потоком людей — еду выносят моментально, рыбное тако с огромным нежным филе за $6 — лучшее, что я ел во Фресно."
        },
        {
          "source": "Yelp",
          "quote_ru": "Буррито аль пастор великолепны, всегда битком и на месте, и навынос — это о чём-то говорит."
        }
      ]
    },
    {
      "id": "target-blackstone-fresno",
      "name": "Target (5740 N Blackstone Ave)",
      "category": "stop",
      "area": "fresno",
      "lat": 36.8217,
      "lng": -119.7879,
      "priority": "must",
      "day": null,
      "order": null,
      "description_ru": "Ближайший к отелю большой супермаркет — 4 минуты на машине на север по Blackstone. Здесь закупаетесь на оба парковых дня: вода упаковками, снеки, фрукты, сэндвичи, солнцезащитный крем, лёд для сумки-холодильника. В самих парках еда дорогая и выбор минимальный.",
      "tips_ru": "Заезжайте вечером в день приезда (25 июня) — открыто до 22:00. На Сьеквойю берите минимум 3-4 литра воды на человека: подъём к Moro Rock в жару выматывает. В этом же Target есть Starbucks-стойка и CVS-аптека. Рядом (5376 N Blackstone) есть Trader Joe's до 21:00 — за хорошими снеками и готовой едой.",
      "walk_minutes_from_hotel": 17,
      "hours": "ежедневно 8:00-22:00",
      "price": null,
      "image_url": null,
      "reviews": []
    },
    {
      "id": "in-n-out-blackstone-fresno",
      "name": "In-N-Out Burger (4302 N Blackstone Ave)",
      "category": "food",
      "area": "fresno",
      "lat": 36.7961,
      "lng": -119.7899,
      "priority": "nice",
      "day": null,
      "order": null,
      "description_ru": "Ближайший к отелю In-N-Out — 5 минут на машине вниз по Blackstone (у Ashlan Ave). Культовая калифорнийская бургерная: Double-Double, animal style fries и шейки. Главный козырь для вашего графика — открыто до часа ночи, это спасение, если вернётесь из Йосемити после 21:00, когда весь Фресно уже закрыт.",
      "tips_ru": "Если все рестораны уже закрыты — драйв-тру работает до 1:00 (пт-сб до 1:30). Просите «animal style» (бургер и картошку) — это секретное меню. Очередь машин вечером большая, но движется быстро; внутри зал обычно свободнее.",
      "walk_minutes_from_hotel": 23,
      "hours": "10:30-1:00 (пт-сб до 1:30)",
      "price": "$8-12",
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Exterior_image_of_the_In-N-Out_Burger_location_nearest_Los_Angeles_Internation_Airport_%28LAX%29.jpg/960px-Exterior_image_of_the_In-N-Out_Burger_location_nearest_Los_Angeles_Internation_Airport_%28LAX%29.jpg",
      "reviews": [
        {
          "source": "Yelp",
          "quote_ru": "Стабильный In-N-Out: свежие бургеры за смешные деньги, очередь в драйв-тру длинная, но летит быстро."
        }
      ]
    },
    {
      "id": "nobu-malibu",
      "name": "Nobu Malibu",
      "category": "food",
      "area": "malibu",
      "day": null,
      "order": null,
      "lat": 34.039,
      "lng": -118.6696,
      "priority": "nice",
      "dressy": true,
      "description_ru": "Самый знаменитый ресторан Малибу: японская кухня Нобу Мацухисы в открытом зале прямо над океаном — закат за ужином тут выглядит как кино. Место, куда надевают лучшее: смарт-кэжуал и выше, вокруг регулярно сидят знаменитости.",
      "tips_ru": "Бронь открывается ровно за месяц — ставь напоминание (для конца июня — конец мая). Отмена позже чем за день — $50/чел. Только valet-парковка (~$8). Идеально совместить с днём 5 (El Matador в 20 минутах). Бюджет $150–200/чел. Брать: black cod miso, yellowtail jalapeño.",
      "reviews": [
        {
          "source": "LMents of Style",
          "quote_ru": "Из всех Nobu именно Малибу — отдельный опыт: зал открыт к океану, на закате — магия. С коктейлями и горячим выходит $150–200 на человека, и оно того стоит."
        },
        {
          "source": "Yelp",
          "quote_ru": "3500+ отзывов: дресс-код формально нет, но публика наряжается; зал у воды продувается вечером — берите слой сверху."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Nobu_Malibu_-_2023.jpg/960px-Nobu_Malibu_-_2023.jpg",
      "hours": "ежедневно ~12:00–22:00",
      "price": "$$$$ ($150–200/чел)",
      "walk_minutes_from_hotel": null
    },
    {
      "id": "giorgio-baldi",
      "name": "Giorgio Baldi",
      "category": "food",
      "area": "la",
      "day": null,
      "order": null,
      "lat": 34.0357,
      "lng": -118.5135,
      "priority": "nice",
      "dressy": true,
      "description_ru": "Крошечный итальянский ресторан в Санта-Моника-каньон, культовый у голливудских звёзд (сюда десятилетиями ходит Рианна). Интимный арт-деко-зал, домашняя паста и знаменитые равиоли с кукурузой в трюфельном масле. Это «нарядный» ужин без пафоса дресс-кода.",
      "tips_ru": "7–10 минут на машине от отеля вдоль PCH. Бронируйте заранее (resy/телефон), столы маленькие и их мало. Брать: corn ravioli, лингвини с лобстером. Бюджет $100–150/чел.",
      "reviews": [
        {
          "source": "The Infatuation",
          "quote_ru": "Шикарное интимное арт-деко-пространство; смелые блюда вроде телячьих бонбонов в соусе песто и каре ягнёнка в травяной корочке."
        },
        {
          "source": "Google Reviews",
          "quote_ru": "Равиоли с кукурузой — то, ради чего сюда едут через весь город; вечером есть шанс поужинать рядом со знаменитостью."
        }
      ],
      "image_url": null,
      "hours": "вт–вс ужин с 17:30, пн закрыт",
      "price": "$$$$ ($100–150/чел)",
      "walk_minutes_from_hotel": null
    },
    {
      "id": "felix-trattoria",
      "name": "Felix Trattoria",
      "category": "food",
      "area": "la",
      "day": null,
      "order": null,
      "lat": 33.9922,
      "lng": -118.4719,
      "priority": "nice",
      "dressy": true,
      "description_ru": "Лучшая итальянская траттория Лос-Анджелеса по версии большинства гидов — на Abbot Kinney в Венисе. Паста ручной работы (cacio e pepe, rigatoni alla norma) в красивом мид-сенчури зале с верандой. Нарядный, но расслабленный вечер — очень в духе Вениса.",
      "tips_ru": "Удобно после дня 3 (Венис) — 25 минут пешком или 7 на машине от отеля. Бронь на Resy разбирают за несколько дней. Бюджет $70–110/чел. Брать: фокачча с мортаделлой, cacio e pepe.",
      "reviews": [
        {
          "source": "The Infatuation",
          "quote_ru": "Уверенный, праздничный ресторан, где паста отправляет в лёгкий транс; безупречный мид-сенчури-дизайн и выдающийся сервис."
        },
        {
          "source": "Tripadvisor",
          "quote_ru": "Рейтинг 4.1 и место в топе итальянцев города: ручная паста и хлебная программа — главная причина прийти."
        }
      ],
      "image_url": null,
      "hours": "ужин ежедневно ~17:00–22:00",
      "price": "$$$ ($70–110/чел)",
      "walk_minutes_from_hotel": null
    },
    {
      "id": "penthouse-huntley",
      "name": "The Penthouse (Huntley Hotel)",
      "category": "food",
      "area": "la",
      "day": null,
      "order": null,
      "lat": 34.0187,
      "lng": -118.5012,
      "priority": "nice",
      "dressy": true,
      "description_ru": "Ресторан на 18-м этаже отеля Huntley: панорама океана, пирса и огней ЛА из окон в пол. Сырая барная карта, стейки и коктейли на закате — самый «нарядный» вид Санта-Моники, при этом в 10 минутах пешком от твоего отеля.",
      "tips_ru": "Ближайший к отелю вариант красивого ужина — пешком, без машины и парковки. Бронируйте столик у западных окон к закату (~20:00 в июне). Бюджет $80–130/чел. После ужина — коктейль у окна на восточной стороне с огнями города.",
      "reviews": [
        {
          "source": "GAYOT",
          "quote_ru": "Днём — пляж и пальмы с западной стороны, вечером — сверкающие огни города с восточной; начните с raw bar и трюфельного цезаря."
        },
        {
          "source": "Tripadvisor",
          "quote_ru": "Вид — главное блюдо: панорама на 180° с 18-го этажа; еда хорошая, но платишь прежде всего за закат над океаном."
        }
      ],
      "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Santa_Monica%2C_California_%E2%80%93_from_top_of_Huntley_hotel_01.jpg/960px-Santa_Monica%2C_California_%E2%80%93_from_top_of_Huntley_hotel_01.jpg",
      "hours": "ежедневно 7:00–22:00",
      "price": "$$$$ ($80–130/чел)",
      "walk_minutes_from_hotel": 10
    }
  ],

  zones: [
    {
      "id": "sf-tenderloin-core",
      "name": "Tenderloin (ядро района)",
      "city": "sf",
      "level": "danger",
      "polygon": [
        [
          37.7859,
          -122.4121
        ],
        [
          37.785,
          -122.4178
        ],
        [
          37.7803,
          -122.4168
        ],
        [
          37.7811,
          -122.4127
        ],
        [
          37.7822,
          -122.41
        ],
        [
          37.7834,
          -122.4101
        ]
      ],
      "description_ru": "Главная открытая наркосцена города: фентанил и мет употребляют и продают прямо на тротуарах, люди лежат на асфальте, палатки, скупка краденого. Худшие точки — перекрёсток Turk/Taylor, Golden Gate/Jones и квартал Hyde St между Eddy и Ellis, который New York Times называла «самым грязным кварталом Сан-Франциско». Несмотря на полицейские зачистки мэра Лури в 2025–2026 (город даже судится с магазинами на Eddy, Hyde и Leavenworth, торговавшими метом из-под прилавка — SFist, май 2026), сцена возвращается, как только полиция уезжает (Beyond Chron, SF Standard). Днём здесь тяжело и некомфортно, ночью — реально опасно: именно тут концентрируются грабежи и нападения. Это не «бедный район», а зона активного наркорынка — разница принципиальная.",
      "advice_ru": "Ваш отель в 4–5 кварталах, граница проходит по Taylor St — туда просто не заходить, ни днём, ни ночью. Гуляя от Union Square на запад, держитесь Sutter, Post или Geary. К мэрии/Asian Art Museum идите по Market St или берите Uber — не срезайте через Eddy, Turk или Golden Gate Ave. Если случайно зашли — не доставайте телефон, не фотографируйте людей, спокойно выходите на восток к Powell."
    },
    {
      "id": "sf-tenderloin-fringe",
      "name": "Кромка Tenderloin / Theatre District и нижний Powell",
      "city": "sf",
      "level": "warning",
      "polygon": [
        [
          37.7868,
          -122.4114
        ],
        [
          37.7836,
          -122.4084
        ],
        [
          37.7822,
          -122.41
        ],
        [
          37.7834,
          -122.4101
        ],
        [
          37.7859,
          -122.4121
        ],
        [
          37.785,
          -122.4178
        ],
        [
          37.7862,
          -122.4184
        ]
      ],
      "description_ru": "Буферная полоса между Union Square и ядром Tenderloin: театры (Curran, ACT), отель Hilton, Mason St и нижние кварталы Powell у Market. Днём это обычный туристический даунтаун — толпы, очередь на канатный трамвай. Вечером появляются люди в изменённом состоянии и агрессивные попрошайки; местные на r/AskSF формулируют это так: «Union Square безопасен, но каждый квартал западнее Powell заметно хуже — Mason ещё нормально, Taylor уже граница». На Market между 5th и 6th (бывший Westfield) после закрытия магазинов грязно и пустынно.",
      "advice_ru": "Днём ходить спокойно, телефон и кошелёк — в передний карман (у разворота канатного трамвая Powell/Market работают карманники). Вечером в театр — Uber до дверей или пешком строго по Geary. После 21:00 не углубляться западнее Mason St и не гулять по Market западнее 5th St."
    },
    {
      "id": "sf-midmarket-unplaza",
      "name": "Mid-Market / UN Plaza / Civic Center",
      "city": "sf",
      "level": "warning",
      "polygon": [
        [
          37.7822,
          -122.41
        ],
        [
          37.7811,
          -122.4127
        ],
        [
          37.7803,
          -122.4168
        ],
        [
          37.7804,
          -122.419
        ],
        [
          37.7786,
          -122.4187
        ],
        [
          37.7782,
          -122.4141
        ],
        [
          37.7769,
          -122.4123
        ],
        [
          37.7809,
          -122.4082
        ]
      ],
      "description_ru": "Market St между 6th и 8th, площадь UN Plaza и окрестности станции Civic Center BART. Здесь огромная разница между днём и ночью. Город вложился в это место: на UN Plaza построили скейт-парк, по средам и воскресеньям работает фермерский рынок Heart of the City, дневные нарко-инциденты упали на ~70% (данные мэрии, SF Examiner). Днём транзитом пройти можно. Но после заката, по словам местного жителя в репортаже ABC7, площадь превращается в «zombieland» — наркосцена возвращается, у 7th/Market и входов BART идёт торговля. Выходы Civic Center BART вечером — самое неприятное место на всей линии.",
      "advice_ru": "Днём по Market St идите быстрым шагом, телефон не доставать у выходов BART. К City Hall и симфонии после заката — только Uber до дверей. Вечером Market между 5th и 8th пустеет после закрытия офисов — возвращайтесь в отель по Sutter/Post или на такси."
    },
    {
      "id": "sf-sixth-street",
      "name": "Коридор 6th Street (SoMa)",
      "city": "sf",
      "level": "danger",
      "polygon": [
        [
          37.7829,
          -122.4091
        ],
        [
          37.7795,
          -122.4043
        ],
        [
          37.7781,
          -122.4061
        ],
        [
          37.7815,
          -122.4109
        ]
      ],
      "description_ru": "Три квартала 6th St от Market до Folsom — самый концентрированный наркорынок города: только за первые три недели января 2025 полиция произвела здесь 110 арестов за наркотики, больше, чем где-либо в SF (SF Standard). Дешёвые SRO-гостиницы, поножовщина, скупка краденого. Днём после зачисток бывает обманчиво тихо, но рынок просто сместился по времени: SF Standard писал в 2025, что ночью торговля фентанилом возвращается на угол 6th и Stevenson St. Худший участок — между Market и Howard.",
      "advice_ru": "Сюда нет ни одной туристической причины заходить — не сворачивайте на 6th St вообще. В SoMa (SFMOMA, Yerba Buena Gardens) идите по 3rd или 4th St. На арендованной машине не вставайте на 6th у светофора с открытыми окнами и вещами на сиденье."
    },
    {
      "id": "sf-mission-16th-bart",
      "name": "16th St Mission BART и кварталы вокруг",
      "city": "sf",
      "level": "warning",
      "polygon": [
        [
          37.7668,
          -122.4209
        ],
        [
          37.7667,
          -122.4183
        ],
        [
          37.7633,
          -122.4181
        ],
        [
          37.7632,
          -122.4207
        ]
      ],
      "description_ru": "Площадь у станции BART 16th St/Mission и прилегающие кварталы Mission St и Capp St. После зачисток Tenderloin часть сцены переехала сюда — SF Standard в 2025 вышел с заголовком «Mission — новый Tenderloin»: вечером репортёры насчитали около 50 человек, употреблявших и торговавших прямо у станции; переулок Wiese St перекрывали баррикадами. Mission Local (декабрь 2025) пишет, что днём у площади дежурит полиция и стало спокойнее, но «всё решают ночи» — после 21:00 сцена возвращается. При этом днём это просто шумный латиноамериканский район с лучшими тако в городе — ходить можно совершенно спокойно.",
      "advice_ru": "За тако (La Taqueria, El Farolito) — ездите днём, без проблем. Вечером в Mission держитесь Valencia St — параллельная улица в одном квартале, оживлённая и безопасная, — а не Mission St. Если едете на BART вечером, выходите на 24th St Mission, она спокойнее, или берите Uber."
    },
    {
      "id": "skid-row",
      "name": "Skid Row (DTLA)",
      "city": "la",
      "level": "danger",
      "polygon": [
        [
          34.0492,
          -118.2461
        ],
        [
          34.0455,
          -118.2381
        ],
        [
          34.035,
          -118.2386
        ],
        [
          34.0439,
          -118.2514
        ]
      ],
      "description_ru": "Официальные границы: 3rd St с севера, 7th St с юга, Main St с запада, Alameda St с востока — ~50 кварталов с крупнейшей в США концентрацией бездомных, тысячи человек живут в палатках прямо на тротуарах (ядро — San Pedro St, San Julian St, 5th и 6th St). Днём это шокирующее, но по большей части не агрессивное зрелище; ночью — открытое употребление наркотиков, люди в психозе, реальный риск ограбления. Важно: Grand Central Market находится всего в 2 кварталах ЗАПАДНЕЕ границы — сама западная сторона Broadway/Hill безопасна днём.",
      "advice_ru": "Пешком сюда не заходить ни днём, ни ночью — туристу там нечего делать. От Grand Central Market не уходите восточнее Main St. На машине проезжать можно (двери заблокированы, окна закрыты, на светофорах телефон не в руке), но не паркуйтесь и не выходите. Навигатор из DTLA на I-10 иногда ведёт по 5th/6th/7th St через самое ядро — перестройте маршрут через Grand Ave или Figueroa St."
    },
    {
      "id": "westlake-macarthur-park",
      "name": "Westlake / MacArthur Park",
      "city": "la",
      "level": "danger",
      "polygon": [
        [
          34.0648,
          -118.2772
        ],
        [
          34.063,
          -118.2727
        ],
        [
          34.0609,
          -118.2679
        ],
        [
          34.0492,
          -118.2742
        ],
        [
          34.0517,
          -118.2799
        ],
        [
          34.0535,
          -118.2845
        ]
      ],
      "description_ru": "Район вокруг парка MacArthur (коридор Alvarado St между 3rd St и Olympic Blvd) — многолетний открытый наркорынок и территория банды 18th Street. В 2025 LAPD провела операцию «Free MacArthur Park» против лидеров банды и дилеров, город вложил $27 млн в очистку — преступность по официальным данным снизилась, но грабежи и нападения по ночам в плохо освещённых местах у парка продолжаются, наркосцена никуда не делась. Днём это просто очень хаотичный, неопрятный район, через который едут тысячи машин.",
      "advice_ru": "Если поедете из Санта-Моники в DTLA по Wilshire Blvd — проедете прямо через зону: это нормально, не останавливайтесь и не паркуйтесь. Гулять пешком не стоит ни днём, ни ночью; станция метро Westlake/MacArthur Park — избегать. Вечером на красном светофоре держите двери заблокированными."
    },
    {
      "id": "dtla-historic-core-night",
      "name": "DTLA Historic Core ночью (Broadway/Spring/Main)",
      "city": "la",
      "level": "warning",
      "polygon": [
        [
          34.0513,
          -118.2496
        ],
        [
          34.0492,
          -118.2461
        ],
        [
          34.0424,
          -118.2527
        ],
        [
          34.0447,
          -118.2562
        ]
      ],
      "description_ru": "Кварталы Broadway, Spring и Main между 3rd и 8th St — здесь Grand Central Market, Bradbury Building, The Last Bookstore, Pershing Square. Днём оживлённо и для туриста нормально. Но после ~19:00, когда рынок и офисы закрываются, улицы резко пустеют и сюда перетекают люди со Skid Row, который начинается в одном квартале восточнее. Вечером много людей в неадекватном состоянии, агрессивное попрошайничество.",
      "advice_ru": "Grand Central Market — строго к обеду (многие лавки сворачиваются к 17-18 ч). Машину — в официальный гараж рынка (заезд с Hill St) или гараж у Walt Disney Concert Hall, не на улицу, в салоне ничего не оставлять. После заката не гулять — поели, посмотрели Bradbury напротив и уехали."
    },
    {
      "id": "hollywood-blvd-corridor",
      "name": "Hollywood Blvd / Аллея славы",
      "city": "la",
      "level": "warning",
      "polygon": [
        [
          34.1034,
          -118.3443
        ],
        [
          34.103,
          -118.3084
        ],
        [
          34.0996,
          -118.3082
        ],
        [
          34.1,
          -118.3442
        ]
      ],
      "description_ru": "Аллея славы от La Brea до Western. Днём (10:00-22:00) безопасно, но грязновато и навязчиво: персонажи в костюмах (сфотографируешься — потом требуют $10-20), «рэперы» суют CD в руки и требуют денег, попрошайки. После 22:00 публика меняется: больше бездомных и людей под веществами, особенно восточнее Vine St и у станции Hollywood/Western. Туристический «безопасный максимум» — отрезок Highland—Vine, где патрули и толпа.",
      "advice_ru": "Вам сюда по плану Дня 4 — приезжайте днём: парковка в гараже Ovation (Hollywood & Highland) с валидацией, Китайский театр и звёзды — в пределах Highland—Vine. Ничего не берите из протянутых рук, цену за фото с «супергероями» оговаривайте до съёмки. Вечером после Griffith Observatory гулять сюда не возвращайтесь."
    },
    {
      "id": "venice-boardwalk-night",
      "name": "Venice Boardwalk после заката",
      "city": "la",
      "level": "warning",
      "polygon": [
        [
          33.9968,
          -118.4823
        ],
        [
          33.9959,
          -118.4798
        ],
        [
          33.9876,
          -118.4716
        ],
        [
          33.9806,
          -118.4668
        ],
        [
          33.9797,
          -118.4694
        ],
        [
          33.9874,
          -118.4754
        ]
      ],
      "description_ru": "Днём бордвок (Ocean Front Walk от Navy St до Venice Blvd) — главное шоу: уличные артисты, Muscle Beach, скейтпарк, толпы людей — безопасно. С заходом солнца торговцы сворачиваются за полчаса, остаются бездомные лагеря и нетрезвые компании; сам пляж ночью официально закрыт и используется для ночёвки. Консенсус локалов и отзывов (Tripadvisor: «stay away at night»): после заката там делать нечего.",
      "advice_ru": "В День 3 вы идёте сюда пешком из Санта-Моники — идеально: дойдите днём, к закату (в конце июня ~20:05) уже выходите в сторону Abbot Kinney Blvd (кафе и магазины, вечером безопасно) или обратно к пирсу по освещённой Ocean Ave/велодорожке. Не задерживайтесь на песке в сумерках, телефон не держите у края дорожки — выхватывают с велосипедов."
    },
    {
      "id": "venice-oakwood",
      "name": "Oakwood (Venice, жилые кварталы)",
      "city": "la",
      "level": "warning",
      "polygon": [
        [
          33.9955,
          -118.4787
        ],
        [
          34.0019,
          -118.4677
        ],
        [
          33.9985,
          -118.4609
        ],
        [
          33.9908,
          -118.466
        ],
        [
          33.989,
          -118.4685
        ]
      ],
      "description_ru": "Жилой квартал в глубине Venice между Rose Ave, Lincoln Blvd, California Ave и Electric Ave — исторический район с остаточной активностью банд (Venice Shoreline Crips, V13). По CrimeGrade преступность ~66% выше средней по США, в основном нападения; на одной улице соседствуют дома за миллионы и неблагополучные участки. Днём выглядит как обычный джентрифицированный район, ночью пешком ходить не стоит — местные на форумах прямо пишут: «идти домой из бара в час ночи здесь не надо».",
      "advice_ru": "Смотреть тут нечего — просто не стройте пеший маршрут из Venice в сторону Lincoln Blvd через жилые улицы (Brooks Ave, Indiana Ave, 4th-7th Ave), особенно в сумерках. Держитесь бордвока, Abbot Kinney Blvd и Main St — они вне зоны."
    },
    {
      "id": "santa-monica-downtown-night",
      "name": "Downtown Santa Monica ночью (вокруг вашего отеля)",
      "city": "la",
      "level": "warning",
      "polygon": [
        [
          34.0186,
          -118.5006
        ],
        [
          34.0238,
          -118.4942
        ],
        [
          34.017,
          -118.4888
        ],
        [
          34.011,
          -118.4948
        ]
      ],
      "description_ru": "Ваш отель (302 Colorado Ave) стоит в центре туристической зоны — и одновременно в точке, которую сам город называет «эпицентром кризиса бездомности». Реальная картина: днём и вечером до ~22:00 на 3rd St Promenade и у Santa Monica Place многолюдно, ходят патрули и «амбассадоры» — спокойно. Ночью улицы пустеют, в дверных проёмах и на лавочках спят люди, утром до открытия магазинов бездомные собираются на Promenade, к полудню расходятся. Хорошая новость: в мае 2026 SMPD открыла подстанцию прямо в Santa Monica Place — в соседнем здании от вашего отеля — с усиленными пешими патрулями. Отдельная точка — Reed Park (Wilshire/Lincoln), его ночью обходить.",
      "advice_ru": "Вечером от отеля до пирса, Promenade и ресторанов ходите спокойно — это нормально и людно. После 23:00 не гуляйте в одиночку по тёмным поперечным улицам (4th/5th St, Arizona Ave) и по Palisades Park; спящих людей не фотографируйте, на выкрики не реагируйте. Машину — только в крытый паркинг (городские Structure 1-8 по ~$5-10/ночь или паркинг отеля), в салоне ничего не оставлять даже на 10 минут."
    }
  ],

  segment_notes: [
    {
      "area": "sf",
      "title": "Сан-Франциско",
      "text": "День 1 — суббота, 20 июня 2026, без машины: всё в центре пешком, дальние точки на Uber (BART/Muni — станция Montgomery St в 5 мин от отеля). Оптимальный каркас дня: утром пешая петля по даунтауну (Чайнатаун → канатный трамвай California с конечной у Drumm St → Ferry Building с субботним фермерским рынком 08:00–14:00 → Salesforce Park), днём Uber на Alamo Square (~$12–15), оттуда Uber к Palace of Fine Arts/Crissy Field (~$15–18), к закату Uber на Battery Spencer (~$20–25 от Crissy Field). Закат 20 июня ~20:35 — на Battery Spencer быть к 19:45. Главный риск дня: обратный Uber с Battery Spencer — связь там нестабильна, машин вечером мало; если приложение не грузится, спуститься пешком к Golden Gate Bridge Vista Point и вызывать оттуда ($35–45 и 10–15 мин ожидания до Union Square). Одежда слоями обязательна: июньский вечер у Golden Gate — это ветер, туман и +12–14°C. Канатный трамвай $8 (MuniMobile), очередь на Powell не стоять — садиться на линию California. Морских львов на Pier 39 в конце июня почти нет (брачная миграция) — не делать на них ставку. Tadich Grill по воскресеньям закрыт — если хочется, идти именно в субботу; броней там и в Sotto Mare нет, приходить пораньше."
    },
    {
      "area": "sf",
      "title": "Еда и кофе в СФ",
      "text": "Важно для логистики: день 1 в SF — суббота 20 июня. В выходные у даунтаунских мест сокращённые часы: Blue Bottle на Sansome в Сб–Вс работает только до ~14:00, Tadich Grill в субботу открывается в 16:00 и полностью закрыт в воскресенье — бронируйте на OpenTable или приходите к 16:00 и садитесь за барную стойку. Sotto Mare брони не принимает — приходить до 17:30. La Taqueria закрыта по понедельникам и вторникам (в субботу открыта до 20:15), нужен Uber в Миссию (~15–20 мин, $15–20). Arsicault и Warming Hut логично объединить с поездкой к Crissy Field/Golden Gate: пекарня утром по пути, Warming Hut — перекус у моста. Для джетлага: Sears открывается в 7:00, Blue Bottle в будни с 6:30, обе пекарни/кафе у отеля — с 8:00. Картой платят везде, включая La Taqueria."
    },
    {
      "area": "bigsur",
      "title": "Трасса №1 и Биг-Сур",
      "text": "ДОРОГА — ГЛАВНОЕ: Hwy 1 через Биг-Сур ПОЛНОСТЬЮ ОТКРЫТА. Regent's Slide (участок у Лусии, закрытый с февраля 2024) открыли 14 января 2026 — на 2,5 месяца раньше плана, объезд через US-101 НЕ нужен, едете по побережью до конца. Единственное ограничение по Caltrans (проверено 09-10.06.2026): реверсивное одностороннее движение со светофором на участке 5,3-6,3 мили севернее Биг-Сура, круглосуточно до 31.07.2026 — закладывайте +10-15 минут. Накануне вечером проверьте roads.dot.ca.gov (Route 1) — после штормов бывают краткие закрытия, но в июне риск минимален.\n\nВОСКРЕСЕНЬЕ 21 ИЮНЯ: Apple Park Visitor Center открывается только в 11:00 (вс) — раннего старта с крышей и кофе не получится. Реалистичный план: выезд из SF ~10:00, Apple Park 11:00-11:40, Монтерей (обед, чаудер) ~13:00, заправка Кармел ~14:15, далее Биг-Сур. Закат 20:28 — встречайте у Ragged Point или у морских слонов, затем ночной перегон Камбрия -> Санта-Моника по CA-46 + US-101 (~3 ч 45 м), прибытие ~00:30-01:00. Бронирований на этот день не нужно нигде.\n\nЧТО РЕЗАТЬ ПРИ НЕХВАТКЕ ВРЕМЕНИ: 17-Mile Drive — пропускайте (2-3 часа, половина — гольф-поля; Point Lobos лучше и быстрее). Pfeiffer Beach — только при опережении графика (+1 час, $15 наличными, в июне фиолетовый песок малозаметен). Point Lobos и Garrapata — выберите одно из двух.\n\nЕДА: Big Sur Bakery СГОРЕЛА в мае 2024 и в 2026 всё ещё закрыта (тяжба владельца с арендодателем, дата открытия не объявлена) — не закладывайте её в план. Обед — Монтерей (Old Fisherman's Wharf, чаудер). Nepenthe — напиток/десерт на террасе, не полноценный ужин (еда средняя, дорого, ожидание 30-60 мин). Поздний перекус — пекарня Madonna Inn в SLO.\n\nБЕНЗИН: полный бак в Кармеле (Crossroads, Hwy 1 x Rio Rd) — дальше в Биг-Суре $7+/галлон (на ~$2 дороже). Дозаправка на ночной перегон — Камбрия или Сан-Луис-Обиспо (норм. цены). СВЯЗЬ: в Биг-Суре сотовой связи почти нет — офлайн-карты скачайте до Кармела. McWay Falls: тропа Overlook закрыта на ремонт (до конца 2026) — смотрите бесплатно с обочины Hwy 1, на парковку парка ($10) не заезжайте."
    },
    {
      "area": "la",
      "title": "Лос-Анджелес",
      "text": "КЛЮЧЕВОЕ ПО ДНЯМ 3-5 (база — Santa Monica Hotel, 302 Colorado Ave). День 3 (пешком/самокат): маршрут-петля ~8 км: пирс → пляжная дорожка на юг → Muscle Beach → бордвок → каналы → Abbot Kinney (обед/кофе) → скейтпарк на закат (~20:05) → назад на самокате по велодорожке. Самокаты Bird/Lime запрещены на самом бордвоке Вениса — катайтесь по бетонной велодорожке у песка. Утром в июне бывает «June Gloom» (низкая облачность) — обычно рассеивается к полудню, закаты чаще ясные. День 4 (вторник, машина): Walk of Fame (20-30 мин) → Lake Hollywood Park (днём, знак освещён; парковка на Canyon Lake Dr — следите за стороной с лимитом 15 минут, после 20:00 запрещено) → Griffith Observatory на закат (открыто вт 12:00-22:00; верхний лот $10/час забит — паркуйтесь бесплатно у Greek Theatre + 15-20 мин в гору, НО проверьте афишу Greek Theatre: в концертные вечера там не встать после 13:00) → Urban Light после темноты по пути домой. День 5 (среда): СНАЧАЛА забронируйте бесплатный timed-билет в Getty Villa на getty.edu (закрыта по вторникам — среда подходит; парковка $25, после 15:00 — $15) → обед на Malibu Pier → Point Dume → El Matador на золотой час. Для El Matador заранее проверьте таблицу приливов (NOAA, станция Santa Monica/Malibu): пещеры и арки доступны только при отливе; парковка-грунтовка ~$10-12, мест мало. Обратно в Санта-Монику по PCH ~40 минут после заката — пробок уже нет. Резерв: Getty Center (бесплатно, без брони, пн закрыт) — хорошо встаёт утром Дня 4; Grand Central Market — только если поедете в даунтаун."
    },
    {
      "area": "la",
      "title": "Еда и кофе в Санта-Монике",
      "text": "Почти все завтраки в Санта-Монике закрываются в 14:00–15:00 — идите утром. Élephante: столик в Sunset Room бронируйте на Resy за 2–3 недели на 19:00–19:30 (закат в конце июня ~20:05). Gjelina лучше бронировать на OpenTable даже на обед. В Малибу после El Matador: Neptune's Net — 15 минут на северо-запад по PCH, Malibu Farm — 15 минут на юго-восток (по пути домой в Санта-Монику); по выходным у Neptune's Net толпа байкеров и забитая парковка. In-N-Out удобнее всего заехать на машине после прогулки по Венис или по дороге в Малибу/Секвойю."
    },
    {
      "area": "yosemite",
      "title": "Секвойя и Йосемити",
      "text": "ВАЖНО — БИЛЕТЫ 2026: Йосемити ОТМЕНИЛ систему резерваций на лето 2026 — бронь на въезд не нужна, едете свободно. НО с 1 января 2026 для иностранцев действует новый сбор: $100/чел (16+) сверх $35 за машину — и в Yosemite, и в Sequoia/Kings Canyon (оба в списке 11 парков). Обычный пасс America the Beautiful за $80 теперь продаётся только резидентам США (проверяют американский ID). Для вас выгоднее всего Non-Resident Annual Pass за $250: покрывает владельца + 3 взрослых, оба парка и все повторные въезды. Считайте: двое без пасса = $35+$200 за Секвойю + $35+$200 за Йосемити = $470; пасс = $250. Купить заранее на recreation.gov (раздел Entrance Passes) или на въезде. Билет в Йосемити действует 7 дней — въезды 26 и 27 июня по одному билету. ДОРОГИ: Generals Highway открыт полностью (июнь 2026) от входа Ash Mountain до выезда на CA-180, местами реверсивное движение из-за ремонта — закладывайте +20-30 мин. Moro Rock/Crescent Meadow Road: в будни открыта для личных машин — ваш четверг 25 июня подходит; в выходные/праздники (пока ходит шаттл, 22 мая–7 сентября) — только бесплатный шаттл от Giant Forest Museum. Glacier Point Road открыта с 9 мая 2026. ТАЙМИНГ: День 6 — выезд из Санта-Моники до 7:00 (до Three Rivers ~290 км, 3:45-4:15); от входа Ash Mountain до Giant Forest всего 26 км, но крутой серпантин — около часа (набор с 500 до 2100 м, кондиционер может перегревать мотор — следите за температурой, вниз — на пониженной передаче). Выезд вечером на север: Giant Forest → Фресно через CA-180 ~135 км, ~2 часа. День 7 — от отеля до Yosemite Valley по CA-41 через Oakhurst ~150 км, 2:15-2:30. В конце июня входите в долину ДО 8:00 (выезд из Фресно в 5:30-6:00): после 9 на въезде очередь до часа, парковки в долине забиты к 10-11. Оставьте машину на Yosemite Falls Parking / Village day-use lot и дальше пешком или на бесплатном шаттле. День 8 — суббота: на Glacier Point к 8:30-9:00 (от отеля ~2:30), позже парковка переполнена. ЕДА/БЕНЗИН: в обоих парках еды почти нет — соберите кулер во Фресно (Trader Joe's, 5376 N Blackstone Ave, 5 минут от отеля; вода 4-6 л на день). В Sequoia NP заправок нет вообще (последняя — Three Rivers), в Yosemite Valley тоже нет (есть в Wawona по пути) — выезжайте с полным баком, его хватает на день туда-обратно. МЕДВЕДИ: ничего съедобного и пахнущего не оставлять в машине на ночь и на трейлхедах — используйте металлические bear box на парковках, штрафы реальные."
    },
    {
      "area": "sequoia",
      "title": "Секвойя и Йосемити",
      "text": "ВАЖНО — БИЛЕТЫ 2026: Йосемити ОТМЕНИЛ систему резерваций на лето 2026 — бронь на въезд не нужна, едете свободно. НО с 1 января 2026 для иностранцев действует новый сбор: $100/чел (16+) сверх $35 за машину — и в Yosemite, и в Sequoia/Kings Canyon (оба в списке 11 парков). Обычный пасс America the Beautiful за $80 теперь продаётся только резидентам США (проверяют американский ID). Для вас выгоднее всего Non-Resident Annual Pass за $250: покрывает владельца + 3 взрослых, оба парка и все повторные въезды. Считайте: двое без пасса = $35+$200 за Секвойю + $35+$200 за Йосемити = $470; пасс = $250. Купить заранее на recreation.gov (раздел Entrance Passes) или на въезде. Билет в Йосемити действует 7 дней — въезды 26 и 27 июня по одному билету. ДОРОГИ: Generals Highway открыт полностью (июнь 2026) от входа Ash Mountain до выезда на CA-180, местами реверсивное движение из-за ремонта — закладывайте +20-30 мин. Moro Rock/Crescent Meadow Road: в будни открыта для личных машин — ваш четверг 25 июня подходит; в выходные/праздники (пока ходит шаттл, 22 мая–7 сентября) — только бесплатный шаттл от Giant Forest Museum. Glacier Point Road открыта с 9 мая 2026. ТАЙМИНГ: День 6 — выезд из Санта-Моники до 7:00 (до Three Rivers ~290 км, 3:45-4:15); от входа Ash Mountain до Giant Forest всего 26 км, но крутой серпантин — около часа (набор с 500 до 2100 м, кондиционер может перегревать мотор — следите за температурой, вниз — на пониженной передаче). Выезд вечером на север: Giant Forest → Фресно через CA-180 ~135 км, ~2 часа. День 7 — от отеля до Yosemite Valley по CA-41 через Oakhurst ~150 км, 2:15-2:30. В конце июня входите в долину ДО 8:00 (выезд из Фресно в 5:30-6:00): после 9 на въезде очередь до часа, парковки в долине забиты к 10-11. Оставьте машину на Yosemite Falls Parking / Village day-use lot и дальше пешком или на бесплатном шаттле. День 8 — суббота: на Glacier Point к 8:30-9:00 (от отеля ~2:30), позже парковка переполнена. ЕДА/БЕНЗИН: в обоих парках еды почти нет — соберите кулер во Фресно (Trader Joe's, 5376 N Blackstone Ave, 5 минут от отеля; вода 4-6 л на день). В Sequoia NP заправок нет вообще (последняя — Three Rivers), в Yosemite Valley тоже нет (есть в Wawona по пути) — выезжайте с полным баком, его хватает на день туда-обратно. МЕДВЕДИ: ничего съедобного и пахнущего не оставлять в машине на ночь и на трейлхедах — используйте металлические bear box на парковках, штрафы реальные."
    },
    {
      "area": "sausalito",
      "title": "Фресно и день 9",
      "text": "ФРЕСНО (3 ночи, 25-28 июня, Courtyard by Marriott, 140 E Shaw Ave): выезжая в 6-7 утра в парки, учтите — почти все «сидячие» завтраки во Фресно открываются с 7:00. В 6:00 реально работают только Dutch Bros (24/7, драйв-тру на W Shaw) и The Train Depot (с 6:00). Лучшая стратегия: накануне вечером закупить воду (минимум 3-4 л на человека в день — в Сьеквойе жара), снеки и фрукты в Target на Blackstone (до 22:00) и взять выпечку на утро. Рестораны во Фресно закрываются рано: Dog House Grill до 22:00 только чт-сб (вс-ср до 21:00), Don Pepe до 21:00 — если возвращаетесь из Йосемити позже, запасной вариант In-N-Out (до 1:00 ночи). Бензин: заправляйтесь полным баком во Фресно перед каждым выездом — в Сьеквойе заправок нет, по дороге в Йосемити последняя дешёвая в Оакхерсте. Йосемити летом 2026: проверьте на nps.gov/recreation.gov, нужен ли timed-entry пропуск — в прошлые годы въезд до ~6:00 утра освобождал от брони, ранний выезд решает и эту проблему, и проблему парковки в долине. ДЕНЬ 9 (вс, 28 июня): Фресно -> CA-152 через Pacheco Pass -> US-101 -> Саусалито (~4 ч без остановок). ВАЖНО: The Trident — легендарный ресторан с видом — закрылся НАВСЕГДА 31.12.2025 (не верьте старым путеводителям). Salito's Crab House — огромная терраса, но отзывы о еде смешанные («туристическая ловушка»), лучше Barrel House или Scoma's, СТОЛИК БРОНИРУЙТЕ ЗАРАНЕЕ через OpenTable — воскресный вечер в июне забит. Парковка в Саусалито — реальная проблема: муниципальный Lot 5 (Locust St / Bridgeway, 5 кварталов севернее парома) даёт 3 часа БЕСПЛАТНО; остальные лоты и улица платные через приложение ParkMobile, штрафы дорогие и ловят активно. Совет города: парковаться вдоль Bridgeway севернее Napa St и идти пешком. Туман: конец июня — сезон «June Gloom»/Карла-тумана, вечером морской слой часто накрывает Golden Gate; Hawk Hill имеет смысл только если мост виден (проверьте веб-камеры моста перед подъёмом, дорога Conzelman закрывается через час после заката). ЗАПРАВКА ПЕРЕД СДАЧЕЙ МАШИНЫ У SFO: Valero, 300 S Airport Blvd, South San Francisco (24 часа, ближайшая к Rental Car Center, ~5 мин) или Shell, 248 S Airport Blvd. При рейсе в 13:25 сдавайте машину к 10:30-11:00, заправьтесь утром по пути — чек с ближней заправки избавит от споров о «полном баке»."
    }
  ],

  general_warnings: [
    "Машина: НИКОГДА не оставляйте в салоне ничего видимого — ни сумку, ни кабель, ни пустой пакет (его примут за прикрытие ценностей). «Bipping» — разбитое стекло за 10 секунд — главное преступление против туристов в SF. Да, взломы упали до минимума за 22 года (−44% в 2025, данные SFPD/SFist), но туристические парковки — Alamo Square, Twin Peaks, Lombard St, Palace of Fine Arts — всё ещё обрабатываются. Багаж перекладывайте в багажник ДО выезда, а не на парковке у достопримечательности.",
    "В день приезда и день отъезда (когда в машине чемоданы) в SF паркуйтесь только в крытом гараже с персоналом или у valet отеля. Машина с чемоданами на улице на ночь — почти гарантированное стекло.",
    "Телефон: не стойте у края тротуара с телефоном в руках — на Market St и у выходов BART их вырывают на ходу с электровелосипедов и самокатов. Снимаете — встаньте спиной к стене; в толпе и в очереди на канатный трамвай Powell/Market телефон и кошелёк только в передний/внутренний карман.",
    "Люди в психозе и агрессивные попрошайки: не вступайте в разговор, не отвечайте, не фотографируйте людей на улице — просто перейдите на другую сторону. Подавляющее большинство не опасны, но дистанция обязательна.",
    "После ~21:00 правило простое: западнее Powell St и южнее Market St пешком не ходить — берите Uber/Lyft даже на 5 кварталов (это $8–10). В SF одна параллельная улица меняет всё: по Geary идти можно, по Eddy в двух кварталах — нет.",
    "От вашего отеля (191 Sutter St) на восток и север — Union Square, Chinatown, North Beach, Ferry Building — спокойно гулять и вечером. Все проблемные зоны начинаются в 3–4 кварталах к западу (за Mason St) и юго-западу (Market за 5th St) — просто не ходите в ту сторону после заката.",
    "Правило №1 в Калифорнии: в салоне машины не должно быть видно НИЧЕГО — ни сумки, ни куртки, ни зарядного кабеля. Стекло разбивают за 10 секунд (smash-and-grab). Все вещи перекладывайте в багажник ДО приезда на парковку, а не уже на ней — воры наблюдают за приехавшими.",
    "Парковки Griffith Observatory и Greek Theatre — рекордсмены по взломам машин: LAPD фиксировала 121 вскрытие за сезон, организованные группы целенаправленно ищут арендные машины (их видно по номерам и наклейкам прокатов). На смотровую к знаку Голливуда и в обсерваторию берите с собой только телефон и воду, остальное оставьте в отеле.",
    "Та же история на пляжной парковке El Matador в Малибу и на трейлхедах Sequoia/Yosemite — машины туристов вскрывают, пока вы час гуляете. Паспорта и ноутбуки в машине не оставлять вообще никогда; лучше возить документы с собой в маленьком рюкзаке.",
    "На Hollywood Blvd и бордвоке Venice не берите ничего из протянутых рук (CD, «микстейпы», браслеты) — потом агрессивно требуют $10-20. С персонажами в костюмах и за «трюки» уличных артистов цену оговаривайте ДО фото/шоу.",
    "Электросамокаты (Bird/Lime): в Санта-Монике запрещено ездить по 3rd St Promenade, по пляжному бордвоку Ocean Front Walk и по тротуарам — реально штрафуют; один человек на самокат, парковать не поперёк тротуара. На пляжной велодорожке (Marvin Braude Trail) самокаты разрешены не на всех участках — следите за знаками.",
    "Бездомные в подавляющем большинстве безобидны. Не снимайте их на камеру, не вступайте в разговор с человеком в психозе — просто перейдите на другую сторону улицы. 911 — только при реальной угрозе.",
    "Ночью в DTLA и Hollywood паркуйтесь в гаражах со шлагбаумом, не на улице. В машине на светофорах в сомнительных районах держите двери заблокированными, телефон не на виду у открытого окна — выхватывают и с пешеходов, и из машин."
  ],
};
