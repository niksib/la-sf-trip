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
    { id: 'hotel-sm', name: 'Santa Monica Hotel', area: 'la', lat: 34.0151, lng: -118.4806, address: '302 Colorado Ave, Santa Monica', nights: '21–25 июня' },
    { id: 'hotel-fresno', name: 'Courtyard by Marriott Fresno', area: 'fresno', lat: 36.8088, lng: -119.7905, address: '140 E Shaw Ave, Fresno', nights: '25–28 июня' },
    { id: 'hotel-sfo', name: 'Отель у аэропорта SFO', area: 'sf', lat: 37.5996, lng: -122.3866, address: 'Millbrae / Burlingame', nights: '28–29 июня' },
  ],

  days: [
    { n: 1, date: '20.06', dow: 'сб', title: 'Сан-Франциско', subtitle: 'Прилёт в 12:00 · город без машины — BART/Uber. Викторианские домики, набережная и закат над Golden Gate.', areas: ['sf'], hotelId: 'hotel-sf', drive: null },
    { n: 2, date: '21.06', dow: 'вс', title: 'Биг-Сур', subtitle: 'Забираем авто в 8:00 → Кремниевая долина → Трасса №1 → ночной перегон в ЛА. Самый длинный день за рулём.', areas: ['bigsur', 'sf'], hotelId: 'hotel-sm', drive: '~720 км' },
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
    { id: 'pass', text: 'Купить America the Beautiful Pass ($80) на первом въезде в Секвойю — покроет и Секвойю, и Йосемити' },
    { id: 'offline-maps', text: 'Скачать офлайн-карты в Google Maps: Йосемити, Секвойя, Биг-Сур (связи там нет)' },
    { id: 'caltrans', text: 'Проверить статус Highway 1 (Биг-Сур) на quickmap.dot.ca.gov за 2 дня до старта' },
    { id: 'yosemite-res', text: 'Проверить, нужна ли бронь на въезд в Йосемити (recreation.gov) — летом действуют ограничения по часам' },
    { id: 'car-booking', text: 'Подтвердить бронь авто: забор 21.06 в СФ (не в аэропорту!), сдача 29.06 в SFO' },
    { id: 'water', text: 'Во Фресно закупить воду и снеки в Walmart/Target перед парками' },
  ],

  // Заполняется генератором из ресерча:
  pois: [],
  zones: [],
  segment_notes: [],
  general_warnings: [],
};
