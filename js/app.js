// ============================================================
// Калифорния '26 — логика приложения (vanilla JS, без сборки)
// ============================================================
(function () {
  'use strict';

  const TRIP = window.TRIP;

  // ---------- хранилище ----------
  const store = {
    get(key, fallback) {
      try { return JSON.parse(localStorage.getItem('catrip.' + key)) ?? fallback; }
      catch { return fallback; }
    },
    set(key, value) { localStorage.setItem('catrip.' + key, JSON.stringify(value)); },
  };

  const state = {
    tab: store.get('tab', 'plan'),
    day: store.get('day', autoDay()),
    visited: store.get('visited', {}),
    checks: store.get('checks', {}),
    foodFilter: 'all',
    foodCity: 'all',
    mapFilter: store.get('mapFilter', 'd1'),
    zonesOn: true,
  };
  // миграция со старого формата фильтра карты
  if (state.mapFilter === 'day') state.mapFilter = 'd' + state.day;

  function autoDay() {
    const now = new Date();
    const start = new Date(TRIP.meta.start + 'T00:00:00');
    const diff = Math.floor((now - start) / 86400000) + 1;
    return diff >= 1 && diff <= 10 ? diff : 1;
  }

  // ---------- словари ----------
  const CAT = {
    sight:     { emoji: '⭐', label: 'Место',   color: '#ff7847' },
    viewpoint: { emoji: '🌅', label: 'Вид',     color: '#ffc663' },
    beach:     { emoji: '🏖️', label: 'Пляж',    color: '#4fc3f7' },
    food:      { emoji: '🍽️', label: 'Еда',     color: '#8bd450' },
    coffee:    { emoji: '☕', label: 'Кофе',    color: '#c9a27a' },
    bar:       { emoji: '🍸', label: 'Бар',     color: '#c77dff' },
    stop:      { emoji: '📍', label: 'Стоп',    color: '#9aa3b8' },
    hotel:     { emoji: '🏨', label: 'Отель',   color: '#5ad6ff' },
  };

  const AREA_LABEL = {
    sf: 'Сан-Франциско', bigsur: 'Биг-Сур и Трасса №1', la: 'Санта-Моника / ЛА',
    malibu: 'Малибу', sequoia: 'Секвойя', yosemite: 'Йосемити',
    fresno: 'Фресно', sausalito: 'Саусалито',
  };
  const AREA_LABEL_SHORT = {
    sf: 'СФ', bigsur: 'Биг-Сур', la: 'ЛА', malibu: 'Малибу',
    sequoia: 'Секвойя', yosemite: 'Йосемити', fresno: 'Фресно', sausalito: 'Саусалито',
  };

  const FOOD_CATS = ['food', 'coffee', 'bar'];

  // ---------- помощники ----------
  const $ = (sel, root) => (root || document).querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function gmaps(poi) {
    return `https://www.google.com/maps/dir/?api=1&destination=${poi.lat},${poi.lng}`;
  }

  function gmapsDay(day) {
    const pts = dayPois(day.n).filter((p) => p.order != null).sort((a, b) => a.order - b.order);
    if (pts.length < 2) return null;
    const hotel = TRIP.hotels.find((h) => h.id === day.hotelId);
    const dest = pts[pts.length - 1];
    const waypoints = pts.slice(0, -1).slice(0, 9).map((p) => `${p.lat},${p.lng}`).join('|');
    let url = `https://www.google.com/maps/dir/?api=1&destination=${dest.lat},${dest.lng}`;
    if (waypoints) url += `&waypoints=${encodeURIComponent(waypoints)}`;
    if (hotel) url += `&origin=${hotel.lat},${hotel.lng}`;
    return url;
  }

  function dayPois(n) {
    return TRIP.pois.filter((p) => p.day === n);
  }

  function dayFood(day) {
    // еда поблизости от баз дня (без той, что уже стоит в таймлайне дня)
    return TRIP.pois.filter((p) =>
      FOOD_CATS.includes(p.category) && p.day == null && day.areas.includes(p.area)
    );
  }

  function isVisited(id) { return !!state.visited[id]; }

  function toggleVisited(id) {
    if (state.visited[id]) delete state.visited[id];
    else state.visited[id] = Date.now();
    store.set('visited', state.visited);
    render();
    if (map) refreshMapMarkers();
  }

  // ---------- прогресс ----------
  function updateProgress() {
    const total = TRIP.pois.length || 1;
    const done = TRIP.pois.filter((p) => isVisited(p.id)).length;
    const pct = Math.round((done / total) * 100);
    const ring = $('#progress-ring');
    const C = 113;
    ring.style.strokeDashoffset = C - (C * pct) / 100;
    $('#progress-label').textContent = pct + '%';
  }

  // ---------- карточка точки ----------
  function poiCard(poi, opts = {}) {
    const visited = isVisited(poi.id);
    const cat = CAT[poi.category] || CAT.sight;
    const photo = poi.image_url
      ? `<div class="poi-photo">
           <img src="${esc(poi.image_url)}" alt="${esc(poi.name)}" loading="lazy"
                onerror="this.closest('.poi-photo').outerHTML='<div class=&quot;poi-photo-none&quot;>${cat.emoji}</div>'">
         </div>`
      : `<div class="poi-photo-none">${cat.emoji}</div>`;

    const meta = [];
    if (poi.hours) meta.push('🕐 ' + esc(poi.hours));
    if (poi.price) meta.push('💲 ' + esc(poi.price));
    if (poi.walk_minutes_from_hotel != null) meta.push(`🚶 ${poi.walk_minutes_from_hotel} мин от отеля`);
    if (poi.dressy) meta.push('🥂 вечерний выход');

    const reviews = (poi.reviews || []).map((r) =>
      `<div class="review">«${esc(r.quote_ru)}»<b>— ${esc(r.source)}</b></div>`).join('');

    return `
    <article class="poi-card ${visited ? 'visited' : ''}" id="poi-${esc(poi.id)}">
      <div style="position:relative">
        ${photo}
        <div class="poi-badges">
          <span class="badge ${poi.priority === 'must' ? 'badge-must' : 'badge-nice'}">${poi.priority === 'must' ? 'must' : 'если успеем'}</span>
          <span class="badge badge-cat">${cat.emoji} ${cat.label}</span>
        </div>
        ${opts.order && poi.order != null ? `<span class="poi-order">${poi.order}</span>` : ''}
        ${visited ? '<span class="stamp">✓ Посещено</span>' : ''}
      </div>
      <div class="poi-body">
        <h3 class="poi-name">${esc(poi.name)}</h3>
        ${meta.length ? `<div class="poi-meta">${meta.map((m) => `<span>${m}</span>`).join('')}</div>` : ''}
        <p class="poi-desc">${esc(poi.description_ru)}</p>
        ${reviews ? `<div class="poi-reviews">${reviews}</div>` : ''}
        ${poi.tips_ru ? `<details class="poi-tips"><summary>💡 Советы</summary><p>${esc(poi.tips_ru)}</p></details>` : ''}
        <div class="poi-actions">
          <a class="btn-route" href="${gmaps(poi)}" target="_blank" rel="noopener">🧭 Маршрут</a>
          <button class="btn-visited ${visited ? 'on' : ''}" data-action="visit" data-id="${esc(poi.id)}">
            ${visited ? '✓ Был тут' : 'Отметить'}
          </button>
        </div>
      </div>
    </article>`;
  }

  // ---------- таб: ПЛАН ----------
  function renderDayChips() {
    $('#day-chips').innerHTML = TRIP.days.map((d) => {
      const pts = dayPois(d.n);
      const allDone = pts.length > 0 && pts.every((p) => isVisited(p.id));
      return `<button class="day-chip ${state.day === d.n ? 'active' : ''}" data-action="day" data-day="${d.n}">
        <b>${d.date.slice(0, 2)}</b><span>${d.dow}</span>
        ${allDone ? '<span class="chip-done">✓</span>' : ''}
      </button>`;
    }).join('');
    const active = $('.day-chip.active');
    if (active) active.scrollIntoView({ inline: 'center', block: 'nearest' });
  }

  function renderDay() {
    const day = TRIP.days.find((d) => d.n === state.day);
    const pts = dayPois(day.n).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
    const main = pts.filter((p) => p.order != null);
    const extra = pts.filter((p) => p.order == null);
    const food = dayFood(day);
    const hotel = TRIP.hotels.find((h) => h.id === day.hotelId);
    const done = pts.filter((p) => isVisited(p.id)).length;
    const notes = TRIP.segment_notes.filter((n) => day.areas.includes(n.area));
    const routeUrl = gmapsDay(day);

    $('#day-content').innerHTML = `
      <div class="day-hero">
        <div class="day-hero-date">День ${day.n} · ${day.date}, ${day.dow}</div>
        <h2>${esc(day.title)}</h2>
        <p class="day-hero-sub">${esc(day.subtitle)}</p>
        <div class="day-hero-meta">
          ${day.drive ? `<span class="meta-pill">🚗 ${esc(day.drive)}</span>` : ''}
          ${pts.length ? `<span class="meta-pill accent">📍 ${done}/${pts.length} точек</span>` : ''}
          ${hotel ? `<span class="meta-pill">🏨 ${esc(hotel.name)}</span>` : ''}
        </div>
        ${routeUrl ? `<a class="btn-day-route" href="${routeUrl}" target="_blank" rel="noopener">🗺️ Весь маршрут дня в Google Maps</a>` : ''}
      </div>

      ${notes.map((n) => n.text.length > 220
        ? `<details class="day-note"><summary><b>📝 ${esc(n.title)}</b> · развернуть</summary><p>${esc(n.text)}</p></details>`
        : `<div class="day-note"><b>${esc(n.title)}.</b> ${esc(n.text)}</div>`).join('')}

      ${main.length ? `<div class="section-label">Маршрут дня</div>
      <div class="poi-list">${main.map((p) => poiCard(p, { order: true })).join('')}</div>` : ''}

      ${extra.length ? `<div class="section-label">Если будет время</div>
      <div class="poi-list">${extra.map((p) => poiCard(p)).join('')}</div>` : ''}

      ${food.length ? `<div class="section-label">Поесть и кофе рядом</div>
      <div class="food-strip">${food.map(foodMini).join('')}</div>` : ''}

      ${!pts.length && !food.length ? '<p class="empty-hint">Точки этого дня появятся после загрузки данных.</p>' : ''}
    `;
  }

  function foodMini(poi) {
    const cat = CAT[poi.category] || CAT.food;
    return `<div class="food-mini" data-action="open-food" data-id="${esc(poi.id)}">
      <div class="food-mini-photo">${poi.image_url
        ? `<img src="${esc(poi.image_url)}" alt="" loading="lazy" onerror="this.outerHTML='<span>${cat.emoji}</span>'">`
        : `<span>${cat.emoji}</span>`}</div>
      <div class="food-mini-body">
        <div class="food-mini-name">${esc(poi.name)}</div>
        <div class="food-mini-meta">${cat.emoji} ${cat.label}${poi.walk_minutes_from_hotel != null ? ` · 🚶 ${poi.walk_minutes_from_hotel} мин` : ''}${poi.price ? ' · ' + esc(poi.price) : ''}</div>
      </div>
    </div>`;
  }

  // ---------- таб: ЕДА ----------
  function renderFood() {
    const allFood = TRIP.pois.filter((p) => FOOD_CATS.includes(p.category));
    const areaOrder = ['sf', 'bigsur', 'la', 'malibu', 'sequoia', 'yosemite', 'fresno', 'sausalito'];

    const filters = [
      { id: 'all', label: 'Всё' },
      { id: 'coffee', label: '☕ Кофе' },
      { id: 'food', label: '🍽️ Еда' },
      { id: 'dressy', label: '🥂 Вечер' },
      { id: 'bar', label: '🍸 Бары' },
    ];
    const cityChips = [{ id: 'all', label: 'Все города' }]
      .concat(areaOrder.filter((a) => allFood.some((p) => p.area === a))
        .map((a) => ({ id: a, label: AREA_LABEL_SHORT[a] || a })));

    $('#food-filters').innerHTML =
      `<div class="chip-row">` + filters.map((f) =>
        `<button class="mf-chip ${state.foodFilter === f.id ? 'active' : ''}" data-action="food-filter" data-filter="${f.id}">${f.label}</button>`
      ).join('') + `</div>` +
      `<div class="chip-row">` + cityChips.map((c) =>
        `<button class="mf-chip city-chip ${state.foodCity === c.id ? 'active' : ''}" data-action="food-city" data-filter="${c.id}">${c.label}</button>`
      ).join('') + `</div>`;

    const places = allFood.filter((p) =>
      (state.foodFilter === 'all'
        || (state.foodFilter === 'dressy' ? p.dressy : p.category === state.foodFilter))
      && (state.foodCity === 'all' || p.area === state.foodCity)
    );

    const groups = areaOrder
      .map((area) => ({
        area,
        items: places.filter((p) => p.area === area)
          .sort((a, b) => (a.walk_minutes_from_hotel ?? 999) - (b.walk_minutes_from_hotel ?? 999)),
      }))
      .filter((g) => g.items.length);

    $('#food-content').innerHTML = groups.length
      ? groups.map((g) => `
          <div class="section-label">${AREA_LABEL[g.area] || g.area}</div>
          <div class="poi-list">${g.items.map((p) => poiCard(p)).join('')}</div>
        `).join('')
      : '<p class="empty-hint">Под эти фильтры ничего не нашлось — попробуй «Всё» / «Все города».</p>';
  }

  // ---------- таб: ИНФО ----------
  function renderInfo() {
    const total = TRIP.pois.length;
    const done = TRIP.pois.filter((p) => isVisited(p.id)).length;
    const foodTotal = TRIP.pois.filter((p) => FOOD_CATS.includes(p.category));
    const foodDone = foodTotal.filter((p) => isVisited(p.id)).length;
    const daysDone = TRIP.days.filter((d) => {
      const pts = dayPois(d.n);
      return pts.length && pts.every((p) => isVisited(p.id));
    }).length;

    const nav = [
      ['info-progress', '📊 Прогресс'],
      ['info-checklist', '✅ Чек-лист'],
      ['info-safety', '⚠️ Безопасность'],
      ['info-zones', '🚫 Зоны'],
      ['info-notes', '📝 Заметки'],
      ['info-hotels', '🏨 Отели'],
    ];
    $('#info-content').innerHTML = `
      <nav class="info-nav">${nav.map(([id, label]) =>
        `<button class="mf-chip" data-action="info-jump" data-target="${id}">${label}</button>`).join('')}
      </nav>
      <div class="info-card" id="info-progress">
        <h3>📊 Прогресс</h3>
        <div class="stat-grid">
          <div class="stat-cell"><b>${done}/${total}</b><span>точек</span></div>
          <div class="stat-cell"><b>${foodDone}/${foodTotal.length}</b><span>мест еды</span></div>
          <div class="stat-cell"><b>${daysDone}/10</b><span>дней</span></div>
        </div>
      </div>

      <div class="info-card" id="info-checklist">
        <h3>✅ Перед вылетом</h3>
        ${TRIP.checklist.map((c) => `
          <div class="check-item ${state.checks[c.id] ? 'on' : ''}" data-action="check" data-id="${esc(c.id)}">
            <span class="check-box">✓</span><span>${esc(c.text)}</span>
          </div>`).join('')}
      </div>

      ${TRIP.general_warnings.length ? `
      <div class="info-card" id="info-safety">
        <h3>⚠️ Безопасность — главное</h3>
        ${TRIP.general_warnings.map((w) => `<div class="warn-item"><span>⚠️</span><span>${esc(w)}</span></div>`).join('')}
      </div>` : ''}

      ${TRIP.zones.length ? `
      <div class="info-card" id="info-zones">
        <h3>🚫 Опасные зоны <span style="font-weight:400;font-size:12px;color:var(--muted)">(подсвечены на карте)</span></h3>
        ${TRIP.zones.map((z) => `
          <div class="zone-item">
            <div class="zone-head">
              <span class="zone-level ${z.level}">${z.level === 'danger' ? 'опасно' : 'осторожно'}</span>
              ${esc(z.name)}
            </div>
            <p>${esc(z.description_ru)}</p>
            ${z.advice_ru ? `<p class="zone-advice">→ ${esc(z.advice_ru)}</p>` : ''}
          </div>`).join('')}
      </div>` : ''}

      ${TRIP.segment_notes.length ? `
      <div class="info-card" id="info-notes">
        <h3>📝 Заметки по маршруту</h3>
        ${TRIP.segment_notes.map((n) => `<div class="note-block"><b>${esc(n.title)}</b>${esc(n.text)}</div>`).join('')}
      </div>` : ''}

      <div class="info-card" id="info-hotels">
        <h3>🏨 Отели</h3>
        ${TRIP.hotels.map((h) => `
          <div class="zone-item">
            <div class="zone-head">${esc(h.name)}</div>
            <p>${esc(h.address)} · ${esc(h.nights)}</p>
            <p><a href="${gmaps(h)}" target="_blank" rel="noopener" style="color:var(--accent-soft);font-weight:700;text-decoration:none">🧭 Маршрут до отеля →</a></p>
          </div>`).join('')}
      </div>

      <button class="btn-reset" data-action="reset">Сбросить все отметки</button>
    `;
  }

  // ---------- таб: КАРТА ----------
  let map = null;
  let markersLayer = null;
  let zonesLayer = null;
  let routeLayer = null;

  function initMap() {
    if (map) return;
    map = L.map('map', { zoomControl: false, attributionControl: true });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 19,
    }).addTo(map);
    markersLayer = L.layerGroup().addTo(map);
    zonesLayer = L.layerGroup().addTo(map);
    routeLayer = L.layerGroup().addTo(map);
    map.setView([36.5, -120.5], 6);
    refreshMapMarkers();
  }

  function markerIcon(poi, dayMode) {
    const cat = CAT[poi.category] || CAT.sight;
    const visited = isVisited(poi.id) ? 'visited-marker' : '';
    // в режиме дня точки маршрута нумеруются — видно порядок движения;
    // must — звезда, «если будет время» — иконка категории
    let inner, extra = '';
    if (dayMode && poi.order != null) {
      inner = poi.order;
      extra = 'num';
    } else {
      inner = poi.priority === 'must' ? '★' : cat.emoji;
      if (poi.priority === 'must') extra = 'star';
    }
    return L.divIcon({
      className: '',
      html: `<div class="poi-dot ${extra} ${visited}" style="background:${cat.color}">${inner}</div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 28],
      popupAnchor: [0, -26],
    });
  }

  function popupHtml(poi) {
    const visited = isVisited(poi.id);
    const cat = CAT[poi.category] || CAT.sight;
    return `
      ${poi.image_url ? `<img class="popup-photo" src="${esc(poi.image_url)}" alt="" loading="lazy" onerror="this.remove()">` : ''}
      <div class="popup-name">${esc(poi.name)}</div>
      <div class="popup-cat">${poi.priority === 'must' ? '⭐ must · ' : ''}${cat.emoji} ${cat.label}${poi.day ? ` · день ${poi.day}` : ''}${poi.order != null ? ` · точка №${poi.order}` : ''}</div>
      <div class="popup-actions">
        <a class="popup-route" href="${gmaps(poi)}" target="_blank" rel="noopener">🧭 Маршрут</a>
        <button class="popup-check ${visited ? 'on' : ''}" onclick="app.toggleVisited('${poi.id}')">${visited ? '✓ Был' : 'Отметить'}</button>
      </div>`;
  }

  function mapDayN() {
    return /^d\d+$/.test(state.mapFilter) ? Number(state.mapFilter.slice(1)) : null;
  }

  function visiblePois() {
    if (state.mapFilter === 'all') return TRIP.pois;
    if (state.mapFilter === 'food') return TRIP.pois.filter((p) => FOOD_CATS.includes(p.category));
    if (state.mapFilter === 'must') return TRIP.pois.filter((p) => p.priority === 'must');
    const n = mapDayN();
    if (n) {
      const day = TRIP.days.find((d) => d.n === n);
      return TRIP.pois.filter((p) => p.day === n ||
        (p.day == null && day.areas.includes(p.area)));
    }
    return TRIP.pois;
  }

  function refreshMapMarkers() {
    if (!map) return;
    markersLayer.clearLayers();
    routeLayer.clearLayers();
    zonesLayer.clearLayers();

    const dayN = mapDayN();
    const pois = visiblePois();
    pois.forEach((poi) => {
      L.marker([poi.lat, poi.lng], {
        icon: markerIcon(poi, dayN != null),
        zIndexOffset: poi.order != null ? 500 : (poi.priority === 'must' ? 250 : 0),
      })
        .bindPopup(popupHtml(poi), { maxWidth: 250, minWidth: 210 })
        .addTo(markersLayer);
    });

    // отели всегда видны
    TRIP.hotels.forEach((h) => {
      L.marker([h.lat, h.lng], {
        icon: L.divIcon({
          className: '',
          html: `<div class="poi-dot" style="background:${CAT.hotel.color}">🏨</div>`,
          iconSize: [30, 30], iconAnchor: [15, 28], popupAnchor: [0, -26],
        }),
      }).bindPopup(`<div class="popup-name">${esc(h.name)}</div><div class="popup-cat">🏨 ${esc(h.nights)}</div>
        <div class="popup-actions"><a class="popup-route" href="${gmaps(h)}" target="_blank" rel="noopener">🧭 Маршрут</a></div>`)
        .addTo(markersLayer);
    });

    // линия маршрута дня — по порядку точек
    if (dayN != null) {
      const ordered = dayPois(dayN).filter((p) => p.order != null).sort((a, b) => a.order - b.order);
      if (ordered.length > 1) {
        L.polyline(ordered.map((p) => [p.lat, p.lng]), {
          color: '#ff7847', weight: 3, dashArray: '6 8', opacity: .85,
        }).addTo(routeLayer);
      }
    }

    // опасные зоны
    if (state.zonesOn) {
      TRIP.zones.forEach((z) => {
        const color = z.level === 'danger' ? '#ff5d5d' : '#ffb84d';
        L.polygon(z.polygon, { color, weight: 1.5, fillColor: color, fillOpacity: 0.18 })
          .bindPopup(`<div class="popup-zone-name popup-zone-${z.level}">${z.level === 'danger' ? '🔴' : '🟡'} ${esc(z.name)}</div>
            <p style="margin-top:6px">${esc(z.description_ru)}</p>
            ${z.advice_ru ? `<p style="margin-top:6px;color:var(--gold)">→ ${esc(z.advice_ru)}</p>` : ''}`)
          .addTo(zonesLayer);
      });
    }

    if (pois.length) {
      const bounds = L.latLngBounds(pois.map((p) => [p.lat, p.lng]));
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
    }
  }

  function renderMapFilters() {
    const dayChips = TRIP.days
      .filter((d) => TRIP.pois.some((p) => p.day === d.n))
      .map((d) => ({ id: 'd' + d.n, label: `Д${d.n}` }));
    const chips = [
      ...dayChips,
      { id: 'all', label: 'Все' },
      { id: 'must', label: '⭐ Must' },
      { id: 'food', label: '🍽️ Еда' },
    ];
    $('#map-filters').innerHTML = chips.map((c) =>
      `<button class="mf-chip ${state.mapFilter === c.id ? 'active' : ''}" data-action="map-filter" data-filter="${c.id}">${c.label}</button>`
    ).join('') +
    `<button class="mf-chip zones-chip ${state.zonesOn ? 'active' : ''}" data-action="zones-toggle">⚠️ Зоны</button>`;
    const active = $('#map-filters .mf-chip.active');
    if (active) active.scrollIntoView({ inline: 'center', block: 'nearest' });
  }

  // ---------- табы ----------
  function switchTab(tab) {
    state.tab = tab;
    store.set('tab', tab);
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === tab));
    document.querySelectorAll('.view').forEach((v) => { v.hidden = v.id !== 'view-' + tab; });
    if (tab === 'map') {
      initMap();
      renderMapFilters();
      setTimeout(() => { map.invalidateSize(); refreshMapMarkers(); }, 60);
    }
    render();
  }

  // ---------- рендер ----------
  function render() {
    updateProgress();
    if (state.tab === 'plan') { renderDayChips(); renderDay(); }
    if (state.tab === 'food') renderFood();
    if (state.tab === 'info') renderInfo();
    if (state.tab === 'map') renderMapFilters();
  }

  // ---------- события ----------
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (action === 'visit') toggleVisited(el.dataset.id);
    if (action === 'day') {
      state.day = Number(el.dataset.day);
      store.set('day', state.day);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (action === 'food-filter') { state.foodFilter = el.dataset.filter; renderFood(); }
    if (action === 'food-city') { state.foodCity = el.dataset.filter; renderFood(); }
    if (action === 'info-jump') {
      const target = document.getElementById(el.dataset.target);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (action === 'map-filter') {
      state.mapFilter = el.dataset.filter;
      store.set('mapFilter', state.mapFilter);
      renderMapFilters(); refreshMapMarkers();
    }
    if (action === 'zones-toggle') { state.zonesOn = !state.zonesOn; renderMapFilters(); refreshMapMarkers(); }
    if (action === 'check') {
      const id = el.dataset.id;
      state.checks[id] = !state.checks[id];
      store.set('checks', state.checks);
      renderInfo();
    }
    if (action === 'reset') {
      if (confirm('Сбросить все отметки посещений и чек-лист?')) {
        state.visited = {}; state.checks = {};
        store.set('visited', {}); store.set('checks', {});
        render();
        if (map) refreshMapMarkers();
      }
    }
    if (action === 'open-food') {
      switchTab('food');
      setTimeout(() => {
        const card = $('#poi-' + el.dataset.id);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.style.outline = '2px solid var(--accent)';
          setTimeout(() => { card.style.outline = ''; }, 1600);
        }
      }, 80);
    }
  });

  document.querySelectorAll('.tab').forEach((t) =>
    t.addEventListener('click', () => switchTab(t.dataset.tab)));

  $('#btn-locate').addEventListener('click', () => {
    if (!map) return;
    map.locate({ setView: true, maxZoom: 15 });
  });

  // ---------- глобальный API для попапов карты ----------
  window.app = { toggleVisited };

  // ---------- сервис-воркер ----------
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  // ---------- старт ----------
  switchTab(state.tab);
})();
