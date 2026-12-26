const MODELS = [
  { id: 0, name: 'LADA Granta', sub: 'Седан / Лифтбек · 3400 б.', ok: true, seats: 5, bus: false, ev: false, pts: 3400, price: 1050000 },
  { id: 1, name: 'LADA Iskra', sub: 'Седан / SW · 3250 б.', ok: true, seats: 5, bus: false, ev: false, pts: 3250, price: 1350000 },
  { id: 2, name: 'LADA Vesta / CNG', sub: 'Седан / Cross · 3500 б.', ok: true, seats: 5, bus: false, ev: false, pts: 3500, price: 1690000 },
  { id: 3, name: 'LADA Niva Travel', sub: 'Внедорожник · 3450 б.', ok: true, seats: 5, bus: false, ev: false, pts: 3450, price: 1390000 },
  { id: 4, name: 'LADA Largus (7 мест)', sub: 'Семейный · 3300 б.', ok: true, seats: 7, bus: false, ev: false, pts: 3300, price: 1920000 },
  { id: 5, name: 'Минивэн SKM / ГАЗ Соболь', sub: 'Микроавтобус · 3250 б.', ok: true, seats: 8, bus: true, ev: false, pts: 3250, price: 2950000 },
  { id: 6, name: 'УАЗ Патриот / Пикап', sub: 'Рамный 4×4 · 3400 б.', ok: true, seats: 5, bus: false, ev: false, pts: 3400, price: 1850000 },
  { id: 7, name: 'Evolute / Москвич 3е / Voyah', sub: 'Электро / Гибрид · 2600 б.', ok: true, seats: 5, bus: false, ev: true, pts: 2600, price: 2850000 },
  { id: 8, name: 'Haval Jolion', sub: 'Исключён с 01.12.2026 (2100 б.)', ok: false, seats: 5, bus: false, ev: false, pts: 2100, price: 2050000, alt: 'LADA Vesta Cross, LADA Iskra SW или УАЗ Патриот' },
  { id: 9, name: 'Москвич 3 (ДВС)', sub: 'Исключён с 01.12.2026 (2000 б.)', ok: false, seats: 5, bus: false, ev: false, pts: 2000, price: 1790000, alt: 'LADA Vesta или LADA Iskra' },
  { id: 10, name: 'Solaris HS / HC / KRX', sub: 'Исключён с 01.12.2026 (2200 б.)', ok: false, seats: 5, bus: false, ev: false, pts: 2200, price: 1980000, alt: 'LADA Vesta или LADA Iskra' }
];
const SUBCATS = {
  med_edu: [{ val: 'med_edu', label: 'Госмедицина или образование — 20%' }],
  family: [{ val: 'family2', label: '2 детей — 10% (до 2,0 млн)' }, { val: 'family3', label: '3+ детей — 20% (7 мест, 2,3 млн)' }, { val: 'family5', label: '5+ детей — 20% (автобус, 4,5 млн)' }],
  svo: [{ val: 'svo', label: 'Участник СВО или семья — 20%' }, { val: 'svo_hand', label: 'СВО с ранением (ручное упр.) — 40%' }],
  invalid: [{ val: 'invalid', label: 'Инвалидность (МСЭ / ИПРА) — 20%' }],
  dfo_main: [{ val: 'dfo25', label: 'Прописка в ДФО (от 1 ребёнка) — 25%' }],
  ev_all: [{ val: 'ev35', label: 'От 2500 б. — 35% (до 925 тыс.)' }, { val: 'ev10', label: 'От 1200 б. — 10% (до 500 тыс.)' }]
};
const DOCS = {
  med_edu: 'Паспорт РФ, права, справка из госучреждения медицины/образования + копия трудовой.',
  family2: 'Паспорт РФ, права, свидетельства о рождении 2 детей младше 18 лет.',
  family3: 'Паспорт РФ, права, свидетельства о рождении 3+ детей до 18 лет, удостоверение многодетных.',
  family5: 'Паспорт РФ, права, свидетельства о рождении 5+ детей до 18 лет, удостоверение многодетных.',
  svo: 'Паспорт РФ, права, справка военкомата / Минобороны РФ (для семьи — документ о родстве).',
  svo_hand: 'Паспорт РФ, справка МСЭ / документ о ранении в СВО, подтверждение ручного управления.',
  invalid: 'Паспорт РФ, справка МСЭ об инвалидности и ИПРА.',
  dfo25: 'Паспорт РФ с постоянной регистрацией в ДФО, права, свидетельство о рождении ребёнка.',
  ev35: 'Паспорт РФ и водительское удостоверение (спецстатус не требуется).',
  ev10: 'Паспорт РФ и водительское удостоверение (спецстатус не требуется).'
};


let ST = { step: 1, grp: 'med_edu', grpName: 'Медики и педагоги', sub: 'med_edu', region: 'rf', modelId: 2, price: 1690000 };
function fmt(n) { return Math.round(n).toLocaleString('ru-RU') + ' ₽'; }

function goStep(n) {
  ST.step = n;
  [1, 2, 3].forEach(i => {
    document.getElementById('stepPane' + i).style.display = i === n ? 'block' : 'none';
    const tab = document.getElementById('tabStep' + i);
    tab.className = 'st-tab' + (i === n ? ' active' : (i < n ? ' done' : ''));
  });
  if (n === 3) renderModelTiles();
  recalc();
}

function pickGroup(grp, title, el) {
  ST.grp = grp; ST.grpName = title;
  document.querySelectorAll('#grpTiles .tile').forEach(t => t.classList.remove('selected'));
  if (el) el.classList.add('selected');
  const box = document.getElementById('subPills'); box.innerHTML = ''; box.style.display = (SUBCATS[grp] && SUBCATS[grp].length > 1) ? 'flex' : 'none';
  const list = SUBCATS[grp] || []; ST.sub = list[0].val;
  list.forEach((item, idx) => {
    const b = document.createElement('button'); b.type = 'button';
    b.className = 's-pill' + (idx === 0 ? ' active' : ''); b.textContent = item.label;
    b.onclick = () => {
      ST.sub = item.val;
      document.querySelectorAll('#subPills .s-pill').forEach(p => p.classList.remove('active'));
      b.classList.add('active');
      if (ST.sub === 'family5') { ST.modelId = 5; ST.price = MODELS[5].price; }
      else if (ST.sub === 'family3') { ST.modelId = 4; ST.price = MODELS[4].price; }
      else if (grp === 'ev_all') { ST.modelId = 7; ST.price = MODELS[7].price; }
      else if (ST.modelId === 7) { ST.modelId = 2; ST.price = MODELS[2].price; }
      renderModelTiles(); recalc();
    };
    box.appendChild(b);
  });
  if (grp === 'ev_all') { ST.modelId = 7; ST.price = MODELS[7].price; }
  else if (ST.modelId === 7) { ST.modelId = 2; ST.price = MODELS[2].price; }
  document.getElementById('chkRowGov').style.display = grp === 'med_edu' ? 'flex' : 'none';
  document.getElementById('chkRowKids').style.display = grp === 'family' ? 'flex' : 'none';
  renderModelTiles(); recalc();
}

function pickRegion(reg, el) {
  ST.region = reg;
  document.querySelectorAll('#regTiles .tile').forEach(t => t.classList.remove('selected'));
  if (el) el.classList.add('selected');
  recalc();
}

function renderModelTiles() {
  const grid = document.getElementById('modelTiles'); grid.innerHTML = '';
  MODELS.forEach(m => {
    if (ST.sub === 'family5' && !m.bus) return;
    if (ST.sub === 'family3' && m.seats < 7) return;
    if (ST.grp === 'ev_all' && !m.ev) return;
    const d = document.createElement('div');
    d.className = 'tile' + (m.id === ST.modelId ? ' selected' : ''); d.style.minHeight = '98px';
    d.innerHTML = '<div class="tile-chk">✓</div><b>' + m.name + '</b><span style="color:' + (m.ok ? '#15803d' : '#dc2626') + ';font-weight:700">' + m.sub + '</span>';
    d.onclick = () => { ST.modelId = m.id; ST.price = m.price; document.getElementById('inpPrice').value = m.price; renderModelTiles(); recalc(); };
    grid.appendChild(d);
  });
  document.getElementById('inpPrice').value = ST.price;
}


function recalc() {
  const m = MODELS[ST.modelId] || MODELS[2];
  const priceEl = document.getElementById('inpPrice');
  if (priceEl && document.activeElement === priceEl) ST.price = Math.max(500000, Number(priceEl.value) || m.price);
  document.getElementById('sumCat').textContent = ST.grpName;
  document.getElementById('sumReg').textContent = ST.region === 'dfo' ? 'Дальний Восток (ДФО)' : 'Регионы РФ';
  document.getElementById('sumModel').textContent = m.name;
  document.getElementById('sumPrice').textContent = fmt(ST.price);

  const res = document.getElementById('sumResult');
  let err = '';
  if (document.getElementById('chkLoan').checked) err = 'Отказ по ПП № 364: у заёмщика были другие автокредиты в 2025–2027 гг.';
  else if (!document.getElementById('chkEpts').checked) err = 'ТС не подходит: нужен новый автомобиль 2026 г.в. или с ЭПТС от 01.12.2025.';
  else if (ST.grp === 'med_edu' && !document.getElementById('chkGov').checked) err = 'Скидка 20% действует только для сотрудников государственных и муниципальных организаций.';
  else if (ST.grp === 'family' && !document.getElementById('chkKids').checked) err = 'Все учитываемые дети должны быть младше 18 лет на дату сделки.';
  else if (!m.ok) err = 'Модель исключена с 01.12.2026 (< 3000 б.). Альтернативы: ' + m.alt + '.';
  else if (ST.grp !== 'ev_all' && m.ev) err = 'Для электрокара выберите в Шаге 1 категорию «Электромобили РФ».';

  let pct = 0, maxP = 2000000, maxS = 9999999;
  if (!err) {
    if (ST.sub === 'family2') pct = ST.region === 'dfo' ? 25 : 10;
    else if (ST.sub === 'family3') { pct = ST.region === 'dfo' ? 25 : 20; maxP = 2300000; }
    else if (ST.sub === 'family5') { pct = 20; maxP = 4500000; }
    else if (ST.sub === 'svo_hand') { pct = 40; maxP = 99000000; }
    else if (ST.sub === 'ev35') { pct = 35; maxP = 99000000; maxS = 925000; }
    else if (ST.sub === 'ev10') { pct = 10; maxP = 99000000; maxS = 500000; }
    else if (ST.sub === 'dfo25') pct = 25;
    else pct = ST.region === 'dfo' ? 25 : 20;
    if (ST.price > maxP) err = 'Цена ' + fmt(ST.price) + ' выше потолка ' + fmt(maxP) + '. Уберите допы или выберите другую модель.';
  }

  if (err) {
    res.className = 'res-box err'; const cb = document.getElementById('mainCtaBtn'); if (cb) cb.textContent = 'Подобрать автокредит без госпрограммы →';
    res.innerHTML = '<div style="font-size:11.5px;font-weight:800;color:#b91c1c;text-transform:uppercase">Субсидия не применяется</div><div class="res-big" style="margin-top:6px">' + err + '</div>';
    return;
  }

  const sub = Math.min(maxS, Math.round(ST.price * pct / 100));
  const fin = ST.price - sub;
  const kasko = Math.round(ST.price * 0.045);
  res.className = 'res-box'; const cb = document.getElementById('mainCtaBtn'); if (cb) cb.textContent = 'Онлайн-заявка в банки на покупку авто →';
  res.innerHTML =
    '<div style="font-size:11.5px;font-weight:800;color:#15803d;text-transform:uppercase">Госсубсидия ' + pct + '% одобряется</div>' +
    '<div class="res-big mono">− ' + fmt(sub) + '</div>' +
    '<div style="font-size:13px;color:#111827;margin-bottom:4px">Цена при возврате КАСКО (353-ФЗ): <b class="mono" style="white-space:nowrap">' + fmt(fin) + '</b></div>' +
    '<div style="font-size:12.5px;color:#4b5563;margin-bottom:8px">Если оставить КАСКО (~' + fmt(kasko) + '): <b class="mono" style="white-space:nowrap">' + fmt(fin + kasko) + '</b><br><a href="https://pampadu.ru" target="_blank" rel="nofollow noopener" style="display:inline-flex;align-items:center;justify-content:center;width:100%;margin:8px 0 4px 0;padding:9px 14px;border-radius:9px;background:#fff7ed;border:1.5px solid #f97316;color:#c2410c;font-weight:700;font-size:13px;text-align:center;line-height:1.35;text-decoration:none;box-shadow:0 1px 3px rgba(249,115,22,0.15);">Сравнить цены на КАСКО в 15 страховых →</a></div>' +
    '<div class="docs-box"><b>📄 Обязательные документы:</b><br>' + DOCS[ST.sub] + '</div>';
}
window.addEventListener('DOMContentLoaded', () => { pickGroup('med_edu', 'Медики и педагоги', document.querySelector('#grpTiles .tile')); renderModelTiles(); });

function openBankModal() {
  const m = document.getElementById('bankModal');
  if (!m) return;
  document.getElementById('bmSummary').textContent = ST.grpName + ' · ' + (MODELS[ST.modelId]?.name || '') + ' · ' + fmt(ST.price);
  m.classList.add('open');
}
function closeBankModal() { const m = document.getElementById('bankModal'); if (m) m.classList.remove('open'); }

;(function(){
  function syncMobBar(){
    var bar = document.getElementById('mobStickyBar');
    if(!bar){
      bar = document.createElement('div');
      bar.id = 'mobStickyBar';
      bar.innerHTML = '<div class="msb-sum"><span>Ваш расчёт</span><b id="msbVal">—</b></div><a href="#sumResult" class="msb-btn">К расчёту и банкам ↓</a>';
      document.body.appendChild(bar);
    }
    var box = document.getElementById('sumResult');
    var valEl = document.getElementById('msbVal');
    if(box && valEl){
      var m = box.innerText.match(/[-−]\s*[\d\s]+\s*₽/);
      valEl.textContent = m ? ('Субсидия ' + m[0].replace(/\s+/g,' ')) : 'Проверьте условия';
    }
  }
  window.addEventListener('DOMContentLoaded', function(){
    syncMobBar();
    var target = document.getElementById('sumResult');
    if(target && window.MutationObserver){
      new MutationObserver(syncMobBar).observe(target, {childList:true, subtree:true, characterData:true});
    }
  });
})();
