// Генератор js/data.js из результата ресерч-воркфлоу.
// Использование: node scripts/build-data.mjs /path/to/workflow.output
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputPath = process.argv[2];
if (!outputPath) { console.error('usage: node scripts/build-data.mjs <workflow.output>'); process.exit(1); }

const raw = JSON.parse(fs.readFileSync(outputPath, 'utf8'));
const result = raw.result ?? raw;

const SEGMENT_TITLES = {
  'sf-sights': ['sf', 'Сан-Франциско'],
  'sf-food': ['sf', 'Еда и кофе в СФ'],
  bigsur: ['bigsur', 'Трасса №1 и Биг-Сур'],
  'la-sights': ['la', 'Лос-Анджелес'],
  'la-food': ['la', 'Еда и кофе в Санта-Монике'],
  parks: ['yosemite', 'Секвойя и Йосемити'],
  'fresno-day9': ['sausalito', 'Фресно и день 9'],
};
// parks-заметка важна и для дня Секвойи
const SEGMENT_EXTRA_AREA = { parks: 'sequoia' };

const pois = [];
const seen = new Map();
const problems = [];
const segmentNotes = [];

// id существующих мест, подходящих для «вечернего выхода»
const DRESSY_IDS = new Set(['elephante-santa-monica']);

// точки дня 10, которых нет в ресерче (вылет) + Кремниевая долина (день 2, «если будет время»)
const MANUAL_POIS = [
  {
    id: 'nobu-malibu', name: 'Nobu Malibu',
    category: 'food', area: 'malibu', day: null, order: null, lat: 34.039, lng: -118.6696,
    priority: 'nice', dressy: true,
    description_ru: 'Самый знаменитый ресторан Малибу: японская кухня Нобу Мацухисы в открытом зале прямо над океаном — закат за ужином тут выглядит как кино. Место, куда надевают лучшее: смарт-кэжуал и выше, вокруг регулярно сидят знаменитости.',
    tips_ru: 'Бронь открывается ровно за месяц — ставь напоминание (для конца июня — конец мая). Отмена позже чем за день — $50/чел. Только valet-парковка (~$8). Идеально совместить с днём 5 (El Matador в 20 минутах). Бюджет $150–200/чел. Брать: black cod miso, yellowtail jalapeño.',
    reviews: [
      { source: 'LMents of Style', quote_ru: 'Из всех Nobu именно Малибу — отдельный опыт: зал открыт к океану, на закате — магия. С коктейлями и горячим выходит $150–200 на человека, и оно того стоит.' },
      { source: 'Yelp', quote_ru: '3500+ отзывов: дресс-код формально нет, но публика наряжается; зал у воды продувается вечером — берите слой сверху.' },
    ],
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Nobu_Malibu_-_2023.jpg/960px-Nobu_Malibu_-_2023.jpg',
    hours: 'ежедневно ~12:00–22:00', price: '$$$$ ($150–200/чел)', walk_minutes_from_hotel: null,
  },
  {
    id: 'giorgio-baldi', name: 'Giorgio Baldi',
    category: 'food', area: 'la', day: null, order: null, lat: 34.0357, lng: -118.5135,
    priority: 'nice', dressy: true,
    description_ru: 'Крошечный итальянский ресторан в Санта-Моника-каньон, культовый у голливудских звёзд (сюда десятилетиями ходит Рианна). Интимный арт-деко-зал, домашняя паста и знаменитые равиоли с кукурузой в трюфельном масле. Это «нарядный» ужин без пафоса дресс-кода.',
    tips_ru: '7–10 минут на машине от отеля вдоль PCH. Бронируйте заранее (resy/телефон), столы маленькие и их мало. Брать: corn ravioli, лингвини с лобстером. Бюджет $100–150/чел.',
    reviews: [
      { source: 'The Infatuation', quote_ru: 'Шикарное интимное арт-деко-пространство; смелые блюда вроде телячьих бонбонов в соусе песто и каре ягнёнка в травяной корочке.' },
      { source: 'Google Reviews', quote_ru: 'Равиоли с кукурузой — то, ради чего сюда едут через весь город; вечером есть шанс поужинать рядом со знаменитостью.' },
    ],
    image_url: null,
    hours: 'вт–вс ужин с 17:30, пн закрыт', price: '$$$$ ($100–150/чел)', walk_minutes_from_hotel: null,
  },
  {
    id: 'felix-trattoria', name: 'Felix Trattoria',
    category: 'food', area: 'la', day: null, order: null, lat: 33.9922, lng: -118.4719,
    priority: 'nice', dressy: true,
    description_ru: 'Лучшая итальянская траттория Лос-Анджелеса по версии большинства гидов — на Abbot Kinney в Венисе. Паста ручной работы (cacio e pepe, rigatoni alla norma) в красивом мид-сенчури зале с верандой. Нарядный, но расслабленный вечер — очень в духе Вениса.',
    tips_ru: 'Удобно после дня 3 (Венис) — 25 минут пешком или 7 на машине от отеля. Бронь на Resy разбирают за несколько дней. Бюджет $70–110/чел. Брать: фокачча с мортаделлой, cacio e pepe.',
    reviews: [
      { source: 'The Infatuation', quote_ru: 'Уверенный, праздничный ресторан, где паста отправляет в лёгкий транс; безупречный мид-сенчури-дизайн и выдающийся сервис.' },
      { source: 'Tripadvisor', quote_ru: 'Рейтинг 4.1 и место в топе итальянцев города: ручная паста и хлебная программа — главная причина прийти.' },
    ],
    image_url: null,
    hours: 'ужин ежедневно ~17:00–22:00', price: '$$$ ($70–110/чел)', walk_minutes_from_hotel: null,
  },
  {
    id: 'penthouse-huntley', name: 'The Penthouse (Huntley Hotel)',
    category: 'food', area: 'la', day: null, order: null, lat: 34.0187, lng: -118.5012,
    priority: 'nice', dressy: true,
    description_ru: 'Ресторан на 18-м этаже отеля Huntley: панорама океана, пирса и огней ЛА из окон в пол. Сырая барная карта, стейки и коктейли на закате — самый «нарядный» вид Санта-Моники, при этом в 10 минутах пешком от твоего отеля.',
    tips_ru: 'Ближайший к отелю вариант красивого ужина — пешком, без машины и парковки. Бронируйте столик у западных окон к закату (~20:00 в июне). Бюджет $80–130/чел. После ужина — коктейль у окна на восточной стороне с огнями города.',
    reviews: [
      { source: 'GAYOT', quote_ru: 'Днём — пляж и пальмы с западной стороны, вечером — сверкающие огни города с восточной; начните с raw bar и трюфельного цезаря.' },
      { source: 'Tripadvisor', quote_ru: 'Вид — главное блюдо: панорама на 180° с 18-го этажа; еда хорошая, но платишь прежде всего за закат над океаном.' },
    ],
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Santa_Monica%2C_California_%E2%80%93_from_top_of_Huntley_hotel_01.jpg/960px-Santa_Monica%2C_California_%E2%80%93_from_top_of_Huntley_hotel_01.jpg',
    hours: 'ежедневно 7:00–22:00', price: '$$$$ ($80–130/чел)', walk_minutes_from_hotel: 10,
  },
  {
    id: 'google-visitor-experience', name: 'Google Visitor Experience и статуи Android',
    category: 'sight', area: 'sf', day: 2, order: null, lat: 37.4231, lng: -122.0775,
    priority: 'nice',
    description_ru: 'Кампус Google в Маунтин-Вью: единственный в мире официальный магазин Google-мерча, кафе и площадь со знаменитыми статуями Android-версий (Jelly Bean, KitKat и др.). Быстрая фан-остановка на 20–30 минут — селфи с зелёным роботом обязательно.',
    tips_ru: 'В воскресенье открыто с 10:00 — удобно заехать ПЕРЕД Apple Park (он в вс с 11:00): Шорлайн-бульвар съезд с US-101, бесплатная парковка Lot C (1 Amphitheatre Pkwy). Дальше 15 минут до Купертино.',
    reviews: [
      { source: 'Yelp', quote_ru: 'Бесплатно и без брони: магазин с эксклюзивным мерчем, кофе и статуи Android на площади — больше получаса тут делать нечего, но фото классные.' },
    ],
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Android_Lawn_Statues_%2812758285644%29.jpg/960px-Android_Lawn_Statues_%2812758285644%29.jpg',
    hours: 'пн–сб 9:00–18:00, вс 10:00–17:00', price: 'free', walk_minutes_from_hotel: null,
  },
  {
    id: 'stanford-main-quad', name: 'Stanford University — Main Quad',
    category: 'sight', area: 'sf', day: 2, order: null, lat: 37.4274, lng: -122.1697,
    priority: 'nice',
    description_ru: 'Самый красивый кампус Америки: песчаниковые аркады Main Quad в романо-миссионерском стиле, мозаики Memorial Church и пальмовая аллея Palm Drive. Если интересны университеты — это полчаса-час чистого «вау».',
    tips_ru: 'По выходным парковка на кампусе бесплатная. Палало-Альто — первый съезд с US-101 по пути из СФ, логично заехать до Маунтин-Вью. Если время жмёт — хотя бы проехать по Palm Drive до Овала.',
    reviews: [
      { source: 'Tripadvisor', quote_ru: 'Аркады и резьба по песчанику — мастерская работа, внутренний двор как оазис; Memorial Church с витражами — главная жемчужина.' },
    ],
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Stanford_University_Main_Quad_May_2011_005.jpg/960px-Stanford_University_Main_Quad_May_2011_005.jpg',
    hours: 'двор открыт всегда', price: 'free', walk_minutes_from_hotel: null,
  },
  {
    id: 'hp-garage', name: 'HP Garage — «родина Кремниевой долины»',
    category: 'sight', area: 'sf', day: 2, order: null, lat: 37.4436, lng: -122.1542,
    priority: 'nice',
    description_ru: 'Гараж 12×18 футов на 367 Addison Ave, где в 1939-м Хьюлетт и Паккард основали HP, — официально объявлен «Birthplace of Silicon Valley». Внутрь не пускают, но табличка и сам гараж отлично видны с тротуара.',
    tips_ru: '5 минут от Стэнфорда на машине, тихий жилой квартал — фото только с тротуара, соседей не беспокоить. Остановка на 10 минут, паломничество для айтишника.',
    reviews: [
      { source: 'Yelp', quote_ru: 'Это просто гараж за забором в жилом квартале — но стоя у таблички понимаешь, что отсюда выросла вся долина. 10 минут, и они того стоят.' },
    ],
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/The_HP_garage_in_Palo_Alto%2C_California%2C_April_2009.jpg/960px-The_HP_garage_in_Palo_Alto%2C_California%2C_April_2009.jpg',
    hours: 'смотровая с улицы — всегда', price: 'free', walk_minutes_from_hotel: null,
  },
  {
    id: 'steve-jobs-garage', name: 'Гараж Стива Джобса (2066 Crist Dr)',
    category: 'sight', area: 'sf', day: 2, order: null, lat: 37.3789, lng: -122.0981,
    priority: 'nice',
    description_ru: 'Дом детства Стива Джобса в Лос-Альтос, где в 1976-м Джобс и Возняк собирали первые платы Apple I. Обычный одноэтажный дом в тихом квартале — но именно отсюда началась Apple. Смотреть можно только с улицы.',
    tips_ru: 'Лежит ровно по пути между Маунтин-Вью и Купертино — крюк 5 минут. Тротуара нет, дом частный: фото с дороги, во двор не заходить. Идеальная связка: Google → гараж Джобса → Apple Park.',
    reviews: [
      { source: 'Visit San Jose', quote_ru: 'Дом можно сфотографировать только с улицы, внутрь нельзя — но для фаната Apple постоять у гаража, где собирали Apple I, дорогого стоит.' },
    ],
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Apple_Garage.jpg/960px-Apple_Garage.jpg',
    hours: 'смотровая с улицы — всегда', price: 'free', walk_minutes_from_hotel: null,
  },
  {
    id: 'gas-before-sfo', name: 'Заправка перед сдачей авто (Chevron Millbrae)',
    category: 'stop', area: 'sf', day: 10, order: 1, lat: 37.5996, lng: -122.3935,
    priority: 'must',
    description_ru: 'Прокат почти всегда требует вернуть машину с полным баком — иначе доливают по $10+/галлон. Заправьтесь в Миллбрэй/Бёрлингейме в 10 минутах от аэропорта и сохраните чек.',
    tips_ru: 'Любая заправка по пути: Chevron/Shell вдоль El Camino Real. До сдачи авто после заправки — не больше 15 км, тогда вопросов не будет.',
    reviews: [], image_url: null, hours: '24/7', price: null, walk_minutes_from_hotel: null,
  },
  {
    id: 'sfo-rental-return', name: 'SFO Rental Car Center — сдача авто',
    category: 'stop', area: 'sf', day: 10, order: 2, lat: 37.6294, lng: -122.4,
    priority: 'must',
    description_ru: 'Все прокатные конторы SFO сидят в одном здании Rental Car Center. После сдачи — бесплатный поезд AirTrain Blue Line до терминалов, идёт каждые несколько минут, ехать ~10 минут.',
    tips_ru: 'Закладывайте время: сдача + AirTrain + очередь на регистрацию = быть у стойки за 3 часа до рейса 13:25, то есть сдать машину к ~10:00. Сфотографируйте одометр и бак при сдаче.',
    reviews: [], image_url: null, hours: '24/7', price: null, walk_minutes_from_hotel: null,
  },
];

for (const block of result.pois ?? []) {
  if (!block?.data) { problems.push(`блок ${block?.key}: нет данных`); continue; }
  for (const p of block.data.pois ?? []) {
    if (seen.has(p.id)) {
      // слияние дублей: день/порядок от запланированной записи, недостающие поля — от второй
      const kept = seen.get(p.id);
      if (kept.day == null && p.day != null) { kept.day = p.day; kept.order = p.order; }
      for (const f of ['image_url', 'hours', 'price', 'walk_minutes_from_hotel', 'tips_ru']) {
        if (kept[f] == null && p[f] != null) kept[f] = p[f];
      }
      if ((kept.reviews ?? []).length < (p.reviews ?? []).length) kept.reviews = p.reviews;
      if (p.priority === 'must') kept.priority = 'must';
      problems.push(`дубль id слит: ${p.id}`);
      continue;
    }
    if (typeof p.lat !== 'number' || typeof p.lng !== 'number' ||
        p.lat < 32 || p.lat > 39.8 || p.lng < -124.6 || p.lng > -117) {
      problems.push(`координаты вне Калифорнии: ${p.id} (${p.lat}, ${p.lng})`);
      continue;
    }
    if (p.image_url && !/^https:\/\//.test(p.image_url)) {
      problems.push(`не-https картинка убрана: ${p.id}`);
      p.image_url = null;
    }
    if (p.day != null && (p.day < 1 || p.day > 10)) { problems.push(`странный day у ${p.id}: ${p.day}`); p.day = null; }
    if (DRESSY_IDS.has(p.id)) p.dressy = true;
    seen.set(p.id, p);
    pois.push(p);
  }
  if (block.data.notes_ru) {
    const [area, title] = SEGMENT_TITLES[block.key] ?? ['sf', block.key];
    segmentNotes.push({ area, title, text: block.data.notes_ru });
    if (SEGMENT_EXTRA_AREA[block.key]) {
      segmentNotes.push({ area: SEGMENT_EXTRA_AREA[block.key], title, text: block.data.notes_ru });
    }
  }
}

const zones = [];
const warnings = [];
for (const block of result.safety ?? []) {
  if (!block?.data) { problems.push(`safety-блок ${block?.key}: нет данных`); continue; }
  for (const z of block.data.zones ?? []) {
    if (!Array.isArray(z.polygon) || z.polygon.length < 3) { problems.push(`полигон битый: ${z.id}`); continue; }
    zones.push(z);
  }
  warnings.push(...(block.data.general_warnings_ru ?? []));
}

for (const p of MANUAL_POIS) {
  if (!seen.has(p.id)) { seen.set(p.id, p); pois.push(p); }
}

// необязательный второй аргумент: JSON с найденными фото {"images": {id: url}}
const imagesPath = process.argv[3];
if (imagesPath) {
  const found = JSON.parse(fs.readFileSync(imagesPath, 'utf8')).images ?? {};
  for (const p of pois) {
    if (!p.image_url && found[p.id]) p.image_url = found[p.id];
  }
}

// сортировка: по дню, внутри дня по order
pois.sort((a, b) => (a.day ?? 99) - (b.day ?? 99) || (a.order ?? 99) - (b.order ?? 99));

const dataPath = path.join(root, 'js', 'data.js');
const current = fs.readFileSync(dataPath, 'utf8');
const marker = '  // Заполняется генератором из ресерча:';
const head = current.slice(0, current.indexOf(marker));
if (!head) { console.error('маркер в data.js не найден'); process.exit(1); }

const body =
  `${marker}\n` +
  `  pois: ${JSON.stringify(pois, null, 2).replace(/\n/g, '\n  ')},\n\n` +
  `  zones: ${JSON.stringify(zones, null, 2).replace(/\n/g, '\n  ')},\n\n` +
  `  segment_notes: ${JSON.stringify(segmentNotes, null, 2).replace(/\n/g, '\n  ')},\n\n` +
  `  general_warnings: ${JSON.stringify(warnings, null, 2).replace(/\n/g, '\n  ')},\n};\n`;

fs.writeFileSync(dataPath, head + body);

console.log(`OK: ${pois.length} точек, ${zones.length} зон, ${segmentNotes.length} заметок, ${warnings.length} предупреждений`);
const byDay = {};
for (const p of pois) byDay[p.day ?? '–'] = (byDay[p.day ?? '–'] ?? 0) + 1;
console.log('по дням:', JSON.stringify(byDay));
console.log('без фото:', pois.filter((p) => !p.image_url).map((p) => p.id).join(', ') || 'нет');
if (problems.length) { console.log('\nПРОБЛЕМЫ:'); problems.forEach((p) => console.log(' -', p)); }
