const SUPABASE_URL = 'https://rrsrpuinegsugpkpjqjk.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_czOkclUth1KCPz9FFiw2fg_9ghWcbdG';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const COUNTRIES = [
  { flag: '🇧🇷', code: '+55',   name: 'Brasil',          mask: '(##) #####-####' },
  { flag: '🇿🇦', code: '+27',   name: 'África do Sul',   mask: '## ### ####' },
  { flag: '🇩🇪', code: '+49',   name: 'Alemanha',        mask: '#### #######' },
  { flag: '🇦🇷', code: '+54',   name: 'Argentina',       mask: '(##) ####-####' },
  { flag: '🇦🇺', code: '+61',   name: 'Austrália',       mask: '### ### ###' },
  { flag: '🇦🇹', code: '+43',   name: 'Áustria',         mask: '### #######' },
  { flag: '🇧🇪', code: '+32',   name: 'Bélgica',         mask: '### ## ## ##' },
  { flag: '🇧🇴', code: '+591',  name: 'Bolívia',         mask: '# ### ####' },
  { flag: '🇨🇦', code: '+1',    name: 'Canadá',          mask: '(###) ###-####' },
  { flag: '🇨🇱', code: '+56',   name: 'Chile',           mask: '# #### ####' },
  { flag: '🇨🇳', code: '+86',   name: 'China',           mask: '### #### ####' },
  { flag: '🇨🇴', code: '+57',   name: 'Colombia',        mask: '### ### ####' },
  { flag: '🇰🇷', code: '+82',   name: 'Coréia do Sul',   mask: '##-####-####' },
  { flag: '🇨🇷', code: '+506',  name: 'Costa Rica',      mask: '#### ####' },
  { flag: '🇩🇰', code: '+45',   name: 'Dinamarca',       mask: '## ## ## ##' },
  { flag: '🇪🇨', code: '+593',  name: 'Equador',         mask: '## ### ####' },
  { flag: '🇦🇪', code: '+971',  name: 'Emirados Árabes', mask: '## ### ####' },
  { flag: '🇪🇸', code: '+34',   name: 'Espanha',         mask: '### ## ## ##' },
  { flag: '🇺🇸', code: '+1',    name: 'Estados Unidos',  mask: '(###) ###-####' },
  { flag: '🇫🇮', code: '+358',  name: 'Finlandia',       mask: '## ### ####' },
  { flag: '🇫🇷', code: '+33',   name: 'França',          mask: '# ## ## ## ##' },
  { flag: '🇬🇷', code: '+30',   name: 'Grécia',          mask: '### ### ####' },
  { flag: '🇳🇱', code: '+31',   name: 'Holanda',         mask: '# ########' },
  { flag: '🇭🇰', code: '+852',  name: 'Hong Kong',       mask: '#### ####' },
  { flag: '🇭🇺', code: '+36',   name: 'Hungria',         mask: '## ### ####' },
  { flag: '🇮🇳', code: '+91',   name: 'India',           mask: '##### #####' },
  { flag: '🇮🇪', code: '+353',  name: 'Irlanda',         mask: '## ### ####' },
  { flag: '🇮🇱', code: '+972',  name: 'Israel',          mask: '##-###-####' },
  { flag: '🇮🇹', code: '+39',   name: 'Itália',          mask: '### ### ####' },
  { flag: '🇯🇵', code: '+81',   name: 'Japão',           mask: '##-####-####' },
  { flag: '🇱🇧', code: '+961',  name: 'Líbano',          mask: '## ### ###' },
  { flag: '🇱🇺', code: '+352',  name: 'Luxemburgo',      mask: '### ### ###' },
  { flag: '🇲🇽', code: '+52',   name: 'Mexico',          mask: '### ### ####' },
  { flag: '🇲🇨', code: '+377',  name: 'Monaco',          mask: '## ## ## ##' },
  { flag: '🇳🇴', code: '+47',   name: 'Noruega',         mask: '### ## ###' },
  { flag: '🇵🇦', code: '+507',  name: 'Panama',          mask: '####-####' },
  { flag: '🇵🇾', code: '+595',  name: 'Paraguai',        mask: '### ######' },
  { flag: '🇵🇪', code: '+51',   name: 'Peru',            mask: '### ### ###' },
  { flag: '🇵🇱', code: '+48',   name: 'Polônia',         mask: '### ### ###' },
  { flag: '🇵🇷', code: '+1939', name: 'Porto Rico',      mask: '###-####' },
  { flag: '🇵🇹', code: '+351',  name: 'Portugal',        mask: '### ### ###' },
  { flag: '🇶🇦', code: '+974',  name: 'Quatar',          mask: '#### ####' },
  { flag: '🇬🇧', code: '+44',   name: 'Reino Unido',     mask: '#### ######' },
  { flag: '🇷🇺', code: '+7',    name: 'Russia',          mask: '(###) ###-##-##' },
  { flag: '🇸🇬', code: '+65',   name: 'Singapura',       mask: '#### ####' },
  { flag: '🇸🇾', code: '+963',  name: 'Síria',           mask: '### ### ###' },
  { flag: '🇸🇪', code: '+46',   name: 'Suécia',          mask: '##-### ## ##' },
  { flag: '🇨🇭', code: '+41',   name: 'Suíça',           mask: '## ### ## ##' },
  { flag: '🇹🇷', code: '+90',   name: 'Turquia',         mask: '(###) ### ####' },
  { flag: '🇺🇦', code: '+380',  name: 'Ucrânia',         mask: '## ### ## ##' },
  { flag: '🇺🇾', code: '+598',  name: 'Uruguai',         mask: '# ### ## ##' },
  { flag: '🇻🇪', code: '+58',   name: 'Venezuela',       mask: '###-#######' }
];
const DAY_KEYS = [ 'DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB' ];
const MONTH_SHORT = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const STATUS_CYCLE = ['⚪️', '🟢', '🔵', '🔴'];
const AVULSA_STATUS_CYCLE = ['🟣', '🔵', '🔴'];
const today = new Date();
const WHEEL_TIMES = [];
for (let h = 6; h <= 22; h++) {
  ['00', '15', '30', '45'].forEach(m => WHEEL_TIMES.push(`${String(h).padStart(2, '0')}:${m}`));
}
WHEEL_TIMES.push('23:00');

const WHEEL_PRICES = Array.from({ length: 191 }, (_, i) => i * 5);
const WHEEL_ANOS = ["2025", "2026", "2027", "2028", "2029", "2030", "2031", "2032", "2033", "2034", "2035"];
const WHEEL_MESES = ["", "JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];

const EVAL_HEIGHTS = Array.from({ length: 101 }, (_, i) => +(1.30 + i * 0.01).toFixed(2)); // 1.30 -> 2.30 m
const EVAL_WEIGHTS = Array.from({ length: 1701 }, (_, i) => +(30.0 + i * 0.1).toFixed(1)); // 30.0 -> 200.0 kg
const EVAL_MASS    = Array.from({ length: 1501 }, (_, i) => +(1.0 + i * 0.1).toFixed(1));  // 1.0 -> 151.0 kg
const EVAL_PCT     = Array.from({ length: 651 }, (_, i) => +(3.0 + i * 0.1).toFixed(1));   // 3.0 -> 68.0 %
const  root = document.documentElement;
const CORES = ['cor1', 'cor2', 'cor3'];

const state =
{
  settings:
  {
    cor1: "#009999",
    cor2: "#be38f3",
    cor3: "#4e4e4e",    
    trainer_name: 'Bea Meinhardt Cazula',
    trainer_subtitle: 'FITNESS & PERSONAL TRAINER',
    default_price: 150,
    class_duration: 60,
    show_weekends: false,
    fechamento_msg: 'Obrigada! ☺️🙏 Bora pra mais um mês!!',
    birthday_msg: 'Feliz aniversário! 🎉🎂 Tudo de bom hoje e sempre!',
  },
  clients: [],
  pendingClientOptionals: { email: '', birth_date: null, gender: 'Feminino', plan_type: 'Mensal' },
  evaluations: [],
  attendanceLogs: [],
  singleClasses: [],
  payments:[],
  selectedDate: today,
  viewYear: today.getFullYear(),
  viewMonth: today.getMonth(),
  isCalendarCollapsed: false,
  editingClientId: null,
  infoReturnView: 'view-clientes',
  selectedColor: getCardColor(),
  fechamentoMode: 'mes',
  fechamentoMonth: today.getMonth(),
  fechamentoYear: today.getFullYear(),
  expandedFechamentoKeys: new Set(),
  selectedCountry: COUNTRIES[0],
  activeMsgKey: null};


// ============================================================================
// 2. INITIALIZATION & DATA LOADING
// ============================================================================

async function initApp()
{
   populatePriceSelects();
  console.log(window.innerWidth, window.innerHeight);
 
  setupNavigation();
  setupAgendaControls();
  setupAvulsaControls();
  setupAvulsaDeleteModal();
  setupClientInfoControls();
  setupOpcionaisControls();
  setupAvaliacoesControls();
  setupFechamentoControls();
  setupAjustesControls();
  await loadAllData();
  renderAll();
}

async function loadAllData() {
  try {
    const [setRes, cliRes, logRes, sinRes, payRes, evalRes] = await Promise.all([
      sb.from('trainer_settings').select('*').eq('id', 1).single(),
      sb.from('clients').select('*').order('created_at', { ascending: true }),
      sb.from('attendance_logs').select('*'),
      sb.from('single_classes').select('*'),
      sb.from('payments').select('*'),
      sb.from('client_evaluations').select('*').order('eval_date', { ascending: false })
    ]);

    if (setRes.data) state.settings = { ...state.settings, ...setRes.data };
    if (cliRes.data) state.clients = cliRes.data;
    if (logRes.data) state.attendanceLogs = logRes.data;
    if (sinRes.data) state.singleClasses = sinRes.data;
    if (payRes.data) state.payments = payRes.data;
    if (evalRes.data) state.evaluations = evalRes.data;
  } catch (err) {
    console.warn('Supabase sync note (verify URL/Keys):', err.message);
  }
}

function renderAll() {
  syncAjustesUI();
  renderCalendar();
  renderAgendaTimeline();
  renderClientesList();
  renderFechamento();
}

// ============================================================================
// 3. NAVIGATION & HELPERS
// ============================================================================

function getCssVar(name)
{
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

const VIEW_TITLES = {
  'view-agenda': 'Agenda',
  'view-clientes': 'Clientes',
  'view-fechamento': 'Fechamento',
  'view-ajustes': 'Ajustes',
  'view-info': 'Aluno',
  'view-avaliacoes': 'Avaliações',
};


function showView(viewId) {
  const targetView = document.getElementById(viewId);
  const isModal = targetView.classList.contains('modal-view');
  const controlsEl = document.querySelector('.calendar-controls');
  
  if (controlsEl && !isModal) {
    controlsEl.style.display = (viewId === 'view-agenda' && !state.isCalendarCollapsed) ? 'flex' : 'none';
  }
  
  if (isModal) {
    // Close any other open modal, but leave the active main tab visible behind it
    document.querySelectorAll('.modal-view').forEach(m => m.classList.remove('active'));
    targetView.classList.add('active');
  } else {
    // Hide all views & modals, then show the chosen main tab
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    targetView.classList.add('active');
  }

  // Update #app-header buttons & title only when switching main tabs
  const appHeader = document.getElementById('app-header');
  if (appHeader && !isModal) {
    appHeader.querySelectorAll('[data-view]').forEach(btn => {
      btn.hidden = btn.dataset.view !== viewId;
    });

    if (viewId === 'view-agenda') {
      updateAgendaHeader();
    } else {
      const titleEl = appHeader.querySelector('h1');
      if (titleEl) titleEl.textContent = VIEW_TITLES[viewId] || '';
    }
  }
}


function updateAgendaHeader() {
  const titleEl = document.querySelector('#app-header h1');
  const controlsEl = document.querySelector('.calendar-controls');

  if (controlsEl) {
    controlsEl.style.display = state.isCalendarCollapsed ? 'none' : 'flex';
  }

  if (titleEl) {
    if (state.isCalendarCollapsed) {
      const d = state.selectedDate;
      const dd = String(d.getDate()).padStart(2, '0');
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const yy = String(d.getFullYear()).slice(-2);
      titleEl.innerHTML = `Agenda <small style="font-size: 0.85rem; opacity: 0.9;">- ${dd}/${mm}/${yy}</small>`;
    } else {
      titleEl.textContent = 'Agenda';
    }
  }
}

function syncFechamentoDefaults()
{
  const now = new Date();
  const curYear = now.getFullYear();
  const curMonth = now.getMonth();
  const lastDay = new Date(curYear, curMonth + 1, 0);

  state.fechamentoYear = curYear;
  state.fechamentoMonth = curMonth;

  const startInput = document.getElementById('fechamento-start');
  const endInput = document.getElementById('fechamento-end');
  const startISO = formatDateISO(now);
  const endISO = formatDateISO(lastDay);

  startInput.value = startISO;
  startInput.max = endISO;

  endInput.value = endISO;
  endInput.min = startISO;

  const monthCol = document.getElementById('fechamento-month-col');
  const yearCol = document.getElementById('fechamento-year-col');
  
  setWheelValue(monthCol, MONTH_SHORT, MONTH_SHORT[curMonth]);
  setWheelValue(yearCol, WHEEL_ANOS, String(curYear));
  
  highlightCenterWheelItem(monthCol, MONTH_SHORT[curMonth]);
  highlightCenterWheelItem(yearCol, String(curYear));}

function setupNavigation()
{
  document.querySelectorAll('.nav-item').forEach(btn =>
  {
    btn.addEventListener('click', () =>
    {
      document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.target;
      showView(target);
      if (target === 'view-fechamento') 
      {
        requestAnimationFrame(() => {
          syncFechamentoDefaults();
          renderFechamento();
        });
      } else if (target === 'view-ajustes') 
      {
        document.getElementById('ajustes-cores-group')?.classList.remove('is-open');
        document.getElementById('ajustes-cores-details')?.classList.remove('open');
        checkAppVersion();
      }
    });
  });
}

function formatDateISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDateBR(dateStr) {
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}`;
}

function getContrastColor(hex)
{
  if (!hex || !hex.startsWith('#')) return '#111111';
  const clean = hex.replace('#', '');
  const fullHex = clean.length === 3
    ? clean.split('').map(c => c + c).join('')
    : clean;
  const r = parseInt(fullHex.substring(0, 2), 16);
  const g = parseInt(fullHex.substring(2, 4), 16);
  const b = parseInt(fullHex.substring(4, 6), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 175 ? '#111111' : '#ffffff';
}


function populatePriceSelects() {
  const options = [];
  for (let p = 50; p < 1000; p += 5) {
    options.push(`<option value="${p}">${p}</option>`);
  }
  document.getElementById('info-rate').innerHTML = options.join('');
  document.getElementById('set-default-rate').innerHTML = options.join('');
}

// ============================================================================
// 4. AGENDA & COLLAPSIBLE CALENDAR
// ============================================================================

function setupAgendaControls()
{
  document.getElementById('btn-toggle-calendar').addEventListener('click', () =>
  {
    state.isCalendarCollapsed = !state.isCalendarCollapsed;
    document.getElementById('calendar-wrapper').classList.toggle('collapsed', state.isCalendarCollapsed);
    const maskEl = document.getElementById('cal-toggle-mask');
    if (maskEl)
    {
      maskEl.classList.toggle('icon-cal', state.isCalendarCollapsed);
      maskEl.classList.toggle('icon-day', !state.isCalendarCollapsed);
    }
    updateAgendaHeader();
  });

  document.getElementById('btn-prev-month').addEventListener('click', () => {
    state.viewMonth--;
    if (state.viewMonth < 0) { state.viewMonth = 11; state.viewYear--; }
    renderCalendar();
  });

  document.getElementById('btn-next-month').addEventListener('click', () => {
    state.viewMonth++;
    if (state.viewMonth > 11) { state.viewMonth = 0; state.viewYear++; }
    renderCalendar();
  });

  document.getElementById('btn-today').addEventListener('click', () =>
  {
    const today = new Date();
    state.selectedDate = today;
    state.viewYear = today.getFullYear();
    state.viewMonth = today.getMonth();
    renderCalendar();
    renderAgendaTimeline();
    updateAgendaHeader();
  });

  //document.getElementById('btn-help').addEventListener('click', () => {
  //  alert('Legenda de Presença:\n⚪️ Pendente\n🟢 Aula Realizada (Cobrada)\n🔵 Falta com Aviso (R$ 0 - Reposição)\n🔴 Falta sem Aviso (Cobrada)\n🟣 Aula Avulsa');
  //});
}

function renderCalendar() {
  const showWknd = state.settings.show_weekends;
  const weekdaysEl = document.getElementById('calendar-weekdays');
  const gridEl = document.getElementById('calendar-grid');
  const cols = showWknd ? 7 : 5;

  weekdaysEl.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  gridEl.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

  const headers = showWknd
    ? ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB', 'DOM']
    : ['SEG', 'TER', 'QUA', 'QUI', 'SEX']
  weekdaysEl.innerHTML = headers.map(h => `<span>${h}</span>`).join('');

  const monthName = new Date(state.viewYear, state.viewMonth).toLocaleString('en-US', { month: 'long' });
  document.getElementById('month-label').textContent = `${monthName} ${state.viewYear}`;

  gridEl.innerHTML = '';
  const firstDayOfMonth = new Date(state.viewYear, state.viewMonth, 1).getDay();
  const daysInMonth = new Date(state.viewYear, state.viewMonth + 1, 0).getDate();
  const todayStr = formatDateISO(new Date());
  const selectedStr = formatDateISO(state.selectedDate);

  // Leading blank slots
  const offset = showWknd ? firstDayOfMonth : (firstDayOfMonth === 0 ? 0 : (firstDayOfMonth === 6 ? 0 : firstDayOfMonth - 1));
  for (let i = 0; i < offset; i++) {
    gridEl.appendChild(document.createElement('div'));
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateObj = new Date(state.viewYear, state.viewMonth, day);
    const dow = dateObj.getDay();
    if (!showWknd && (dow === 0 || dow === 6)) continue;

    const iso = formatDateISO(dateObj);
    const cell = document.createElement('div');
    cell.className = 'day-cell';
    if (iso === todayStr) cell.classList.add('today');
    if (iso === selectedStr) cell.classList.add('selected');
    cell.textContent = day;

    cell.addEventListener('click', () => {
      state.selectedDate = dateObj;
      renderCalendar();
      renderAgendaTimeline();
      updateAgendaHeader();
    });
    gridEl.appendChild(cell);
  }
}

function renderAgendaTimeline()
{
  const timeline = document.getElementById('agenda-timeline');
  const isoDate = formatDateISO(state.selectedDate);
  const weekdayKey = DAY_KEYS[state.selectedDate.getDay()];
  const durationMin = Number(state.settings.class_duration) || 60; // 45px or 60px (1px = 1min)
  const START_HOUR = 6;
  const END_HOUR = 23;
  const PX_PER_MIN = 1; // 60px per hour
  const sessions = [];

  timeline.innerHTML = '';
  
  state.clients.forEach(client => 
  {
    const schedTime = client.weekly_schedule?.[weekdayKey];
    if (schedTime) 
    {
      const existingLog = state.attendanceLogs.find(l => l.client_id === client.id && l.session_date === isoDate);
      sessions.push(
      {
        type: 'recurring',
        clientId: client.id,
        name: client.name,
        color: client.card_color,
        time: schedTime,
        price: Number(client.hourly_rate),
        status: existingLog ? existingLog.status : '⚪️'
      });
    }
  });

  state.singleClasses.filter(sc => sc.session_date === isoDate).forEach(sc => 
  {
    const matchedClient = state.clients.find(c => c.id === sc.client_id);
    sessions.push({
      type: 'single',
      singleId: sc.id,
      clientId: matchedClient ? matchedClient.id : null,
      name: sc.guest_name,
      color: '#a855f7',
      time: sc.session_time,
      price: Number(sc.price),
      status: sc.status || '🟣'
    });
  });

  // 2. Build the timeline grid canvas (17 hours * 60px = 1020px)
  const canvas = document.createElement('div');
  canvas.className = 'timeline-canvas';
  canvas.style.height = `${(END_HOUR - START_HOUR + 1) * 60}px`;

  for (let h = START_HOUR; h <= END_HOUR; h++) 
  {
    const hourLabel = `${String(h).padStart(2, '0')}:00`;
    const row = document.createElement('div');
    row.className = 'hour-row';
    row.style.top = `${(h - START_HOUR) * 60}px`;
    row.innerHTML = `<div class="hour-label">${hourLabel}</div><div class="hour-line"></div>`;
    canvas.appendChild(row);
  }

  // 3. Group sessions by exact time so simultaneous classes sit side-by-side
  const byTime = {};
  sessions.forEach(sess => {
    if (!byTime[sess.time]) byTime[sess.time] = [];
    byTime[sess.time].push(sess);
  });

  Object.entries(byTime).forEach(([timeStr, group]) => 
  {
    const [hh, mm] = timeStr.split(':').map(Number);
    const topPx = ((hh - START_HOUR) * 60 + mm) * PX_PER_MIN;

    const cluster = document.createElement('div');
    cluster.className = 'session-cluster';
    cluster.style.top = `${topPx}px`;
    cluster.style.height = `${durationMin * PX_PER_MIN}px`;

    group.forEach(sess => 
    {
      const textColor = getContrastColor(sess.color);
      const item = document.createElement('div');
      item.className = 'session-item';
      item.innerHTML = `
        <div class="session-pill" style="background:${sess.color}; color:${textColor};">
          <span class="session-name">${sess.name}</span>
        </div>
        <button type="button" class="status-dot-btn" title="Alterar status">${sess.status}</button>
      `;

      const pillEl = item.querySelector('.session-pill');
     if (pillEl && sess.clientId) {
        pillEl.style.cursor = 'pointer';
        pillEl.addEventListener('click', () => {
          openInfoScreen(sess.clientId, 'view-agenda');
        });
      }

      const dotBtn = item.querySelector('.status-dot-btn');
      let tapTimer = null;

      dotBtn.addEventListener('click', (e) => 
      {
        e.stopPropagation();
        if (sess.type === 'single') {
          if (tapTimer) {
            clearTimeout(tapTimer);
            tapTimer = null;
            promptRemoveSingleClass(sess);
          } else {
            tapTimer = setTimeout(() => {
              tapTimer = null;
              toggleSessionStatus(sess, isoDate);
            }, 260);
          }
        } else {
          toggleSessionStatus(sess, isoDate);
        }
      });

      cluster.appendChild(item);
    });

    canvas.appendChild(cluster);
  });

  timeline.appendChild(canvas);
}

async function toggleSessionStatus(sess, isoDate)
{
  if (sess.type === 'single')
  {
    const currentStatus = sess.status || '🟣';
    const currentIdx = AVULSA_STATUS_CYCLE.indexOf(currentStatus);
    const nextIdx = (currentIdx >= 0 ? currentIdx + 1 : 1) % AVULSA_STATUS_CYCLE.length;
    const newStatus = AVULSA_STATUS_CYCLE[nextIdx];

    const scIdx = state.singleClasses.findIndex(sc => sc.id === sess.singleId);
    if (scIdx >= 0) state.singleClasses[scIdx].status = newStatus;

    renderAgendaTimeline();

    const { error } = await sb
      .from('single_classes')
      .update({ status: newStatus })
      .eq('id', sess.singleId);

    if (error) {
      console.error('Erro ao atualizar status da aula avulsa:', error.message);
    }
    return;
  }

  const currentStatus = sess.status || '⚪️';
  const currentIdx = STATUS_CYCLE.indexOf(currentStatus);
  const nextIdx = (currentIdx >= 0 ? currentIdx + 1 : 1) % STATUS_CYCLE.length;
  const newStatus = STATUS_CYCLE[nextIdx];
  const chargedPrice = (newStatus === '🟢' || newStatus === '🔴') ? sess.price : 0;

  // Optimistic local update
  const existingIdx = state.attendanceLogs.findIndex(
    l => l.client_id === sess.clientId && l.session_date === isoDate
  );
  const record = {
    client_id: sess.clientId,
    session_date: isoDate,
    session_time: sess.time,
    price: chargedPrice,
    status: newStatus
  };

  if (existingIdx >= 0) {
    state.attendanceLogs[existingIdx] = { ...state.attendanceLogs[existingIdx], ...record };
  } else {
    state.attendanceLogs.push(record);
  }

  renderAgendaTimeline();

  // Persist to Supabase (safe update-or-insert even without unique constraint)
  const { data: updated, error: updErr } = await sb
    .from('attendance_logs')
    .update({ status: newStatus, price: chargedPrice, session_time: sess.time })
    .eq('client_id', sess.clientId)
    .eq('session_date', isoDate)
    .select();

  if (updErr || !updated || updated.length === 0) {
    const { data: inserted, error: insErr } = await sb
      .from('attendance_logs')
      .insert(record)
      .select()
      .single();

    if (insErr) {
      console.error('Erro ao salvar presença no Supabase:', insErr.message);
    } else if (inserted) {
      const idx = state.attendanceLogs.findIndex(
        l => l.client_id === sess.clientId && l.session_date === isoDate
      );
      if (idx >= 0) state.attendanceLogs[idx] = inserted;
    }
  }
}

// ============================================================================
// 5. AULA AVULSA (DEMO / MAKE-UP CLASS WITH DUAL WHEELS)
// ============================================================================

function buildWheel(colEl, items, formatter = v => v) {
  colEl.innerHTML = items.map(v => `<div class="wheel-item" data-val="${v}">${formatter(v)}</div>`).join('');
}

function getWheelValue(colEl, items) {
  const itemEls = colEl.querySelectorAll('.wheel-item');
  if (!itemEls.length) return items[0];

  const colRect = colEl.getBoundingClientRect();
  const centerY = colRect.top + colRect.height / 2;

  let closestIdx = 0;
  let minDistance = Infinity;

  itemEls.forEach((el, idx) => {
    const rect = el.getBoundingClientRect();
    const itemCenterY = rect.top + rect.height / 2;
    const dist = Math.abs(centerY - itemCenterY);
    if (dist < minDistance) {
      minDistance = dist;
      closestIdx = idx;
    }
  });

  return items[closestIdx];
}

function setWheelValue(colEl, items, val) {
  const itemEls = colEl.querySelectorAll('.wheel-item');
  const idx = items.indexOf(val);
  if (idx < 0 || !itemEls[idx]) return;

  // Scroll the target item directly into the vertical center of colEl
  const target = itemEls[idx];
  colEl.scrollTop = target.offsetTop - (colEl.clientHeight / 2) + (target.offsetHeight / 2);
}


function setupAvulsaControls()
{
  const nameInput = document.getElementById('avulsa-name-input');
  const clientSelect = document.getElementById('avulsa-client-select');
  const timeCol = document.getElementById('avulsa-time-col');
  const priceCol = document.getElementById('avulsa-price-col');
  buildWheel(timeCol, WHEEL_TIMES);
  buildWheel(priceCol, WHEEL_PRICES, v => `${v}`);

  document.getElementById('btn-open-avulsa').addEventListener('click', () => {
    state.selectedAvulsaClientId = null;
    const d = state.selectedDate;
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yy = String(d.getFullYear()).slice(-2);
    document.getElementById('avulsa-title').textContent = `Aula Avulsa - ${dd}/${mm}/${yy}`;

    // Populate dropdown with existing clients
    const sel = document.getElementById('avulsa-client-select');
    sel.innerHTML = `<option value=""></option>` +
      state.clients.map(c => `<option value="${c.id}">${c.name}</option>`).join('');

    document.getElementById('avulsa-name-input').value = '';
    showView('view-avulsa');
    setWheelValue(timeCol, WHEEL_TIMES, '12:00');
    setWheelValue(priceCol, WHEEL_PRICES, 150);
  });

  clientSelect.addEventListener('change', (e) => {
    const client = state.clients.find(c => c.id === e.target.value);
    if (client) {
      state.selectedAvulsaClientId = client.id;
      nameInput.value = client.name;
      setWheelValue(priceCol, WHEEL_PRICES, 150);
    }
    clientSelect.value = ''; // Keeps the native select empty so it never displays duplicate text
  });

   // Typing manually unlinks any previously selected client ID
  nameInput.addEventListener('input', () =>
  {
    if (state.selectedAvulsaClientId) {
      state.selectedAvulsaClientId = null;
      const defaultAvulsaPrice = Number(state.settings.default_price) || 150;
      setWheelValue(priceCol, WHEEL_PRICES, defaultAvulsaPrice);
    }
  });
  
  timeCol.addEventListener('scroll', () => {
  highlightCenterWheelItem(timeCol, getWheelValue(timeCol, WHEEL_TIMES));
});
priceCol.addEventListener('scroll', () => {
  highlightCenterWheelItem(priceCol, String(getWheelValue(priceCol, WHEEL_PRICES)));
});

  document.getElementById('btn-cancel-avulsa').addEventListener('click', () => showView('view-agenda'));

  document.getElementById('btn-save-avulsa').addEventListener('click', async () =>
  {
    const guestName = document.getElementById('avulsa-name-input').value.trim();
    if (!guestName) return alert('Digite ou selecione um nome.');

    const selectedClientId = state.selectedAvulsaClientId || null;
    const chosenTime = getWheelValue(timeCol, WHEEL_TIMES);
    const chosenPrice = getWheelValue(priceCol, WHEEL_PRICES);
    const tempId = `temp_${crypto.randomUUID()}`;

    const newRecord = {
      client_id: selectedClientId,
      guest_name: guestName,
      session_date: formatDateISO(state.selectedDate),
      session_time: chosenTime,
      price: chosenPrice,
      status: '🟣'
    };

    state.singleClasses.push({ id: tempId, ...newRecord });
    showView('view-agenda');
    renderAgendaTimeline();

    const { data, error } = await sb.from('single_classes').insert(newRecord).select().single();
    if (error) {
      state.singleClasses = state.singleClasses.filter(sc => sc.id !== tempId);
      renderAgendaTimeline();
      alert('Erro ao salvar aula avulsa. Verifique sua conexão.');
    } else if (data) {
      const idx = state.singleClasses.findIndex(sc => sc.id === tempId);
      if (idx >= 0) state.singleClasses[idx] = data;
    }
  });
}

// ============================================================================
// 7. CLIENTES & INFO (ADD / EDIT CLIENT)
// ============================================================================

function applyPhoneMask(rawValue, mask)
{
  const digits = String(rawValue || '').replace(/\D/g, '');
  if (!digits) return '';
  let result = '';
  let dIdx = 0;

  for (let i = 0; i < mask.length && dIdx < digits.length; i++) {
    if (mask[i] === '#') {
      result += digits[dIdx++];
    } else {
      result += mask[i];
    }
  }
  // Append any extra digits if user types past standard length
  if (dIdx < digits.length) {
    result += digits.slice(dIdx);
  }
  return result;
}

function setSelectedCountry(country) {
  state.selectedCountry = country;
  document.getElementById('info-country-code').textContent = country.code;
  document.getElementById('info-flag-emoji').textContent = country.flag;

  const phoneInput = document.getElementById('info-phone');
  phoneInput.placeholder = country.mask.replace(/#/g, '9');
  phoneInput.value = applyPhoneMask(phoneInput.value, country.mask);
}

function renderCountryDropdown() {
  const dropdown = document.getElementById('country-dropdown');
  dropdown.innerHTML = COUNTRIES.map((c, idx) => {
    const isSelected = c.name === state.selectedCountry.name && c.code === state.selectedCountry.code;
    return `
      <button type="button" class="country-option" data-idx="${idx}">
        <span class="country-check">${isSelected ? '✓' : ''}</span>
        <span class="country-flag">${c.flag}</span>
        <span class="country-label">${c.code} &nbsp;${c.name}</span>
      </button>
    `;
  }).join('');

  dropdown.querySelectorAll('.country-option').forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const chosen = COUNTRIES[Number(opt.dataset.idx)];
      setSelectedCountry(chosen);
      dropdown.classList.add('hidden');
    });
  });
}

function renderClientesList()
{
  const container = document.getElementById('clients-list');
  const days = state.settings.show_weekends
    ? ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB', 'DOM']
    : ['SEG', 'TER', 'QUA', 'QUI', 'SEX'];

  container.innerHTML = state.clients.map(client => {
    const colsHtml = days.map(d => `<div> ${d} <span>${client.weekly_schedule?.[d] || ''}</span> </div>`).join('');
    const textColor = getContrastColor(client.card_color);

    return `<div class="client-swipe-container" data-id="${client.id}">
      <button type="button" class="client-delete-action" data-id="${client.id}">Delete</button>
      <div class="client-card-wrap" data-id="${client.id}">
        <div class="client-card" style="background:${client.card_color}; color:${textColor};">
          <div class="card-top-badge" style="background:${client.card_color}"></div>
          <div class="card-main-row">
            <h3>${client.name}</h3>
            <div class="foto-cards" style="background:${textColor};" role="img" aria-label="Client icon">
            </div>
          </div>
          <div class="card-days-row">${colsHtml}</div>
        </div>
        <span class="card-outer-chevron">&gt;</span>
      </div>
    </div>`;
  }).join('');

  let openCard = null;

  container.querySelectorAll('.client-card-wrap').forEach(card => {
    let startX = 0;
    let startY = 0;
    let currentOffset = 0;
    let isSwiping = false;

    card.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      isSwiping = false;
      card.style.transition = 'none';

      // Close any other open card
      if (openCard && openCard !== card) {
        openCard.style.transition = 'transform 0.22s ease';
        openCard.style.transform = 'translateX(0px)';
        openCard.dataset.open = 'false';
        openCard = null;
      }
    }, { passive: true });

    card.addEventListener('touchmove', (e) => {
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;

      // Only trigger horizontal swipe if horizontal movement dominates vertical scroll
      if (!isSwiping && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
        isSwiping = true;
      }
      if (!isSwiping) return;

      const base = card.dataset.open === 'true' ? -88 : 0;
      currentOffset = Math.max(-96, Math.min(0, base + dx));
      card.style.transform = `translateX(${currentOffset}px)`;
    }, { passive: true });

    card.addEventListener('touchend', () => {
      card.style.transition = 'transform 0.22s ease';
      if (isSwiping) {
        if (currentOffset < -44) {
          card.style.transform = 'translateX(-88px)';
          card.dataset.open = 'true';
          openCard = card;
        } else {
          card.style.transform = 'translateX(0px)';
          card.dataset.open = 'false';
          if (openCard === card) openCard = null;
        }
      }
    });

    card.addEventListener('click', () => {
      if (isSwiping) {
        isSwiping = false;
        return;
      }
      // If swiped open, tapping the card slides it closed first
      if (card.dataset.open === 'true') {
        card.style.transform = 'translateX(0px)';
        card.dataset.open = 'false';
        openCard = null;
        return;
      }
      openInfoScreen(card.dataset.id);
    });
  });

  container.querySelectorAll('.client-delete-action').forEach(delBtn =>
  {
    delBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const id = delBtn.dataset.id;
      const previousClients = [...state.clients];

      state.clients = state.clients.filter(c => c.id !== id);
      renderAll();

      const { error } = await sb.from('clients').delete().eq('id', id);
      if (error) {
        state.clients = previousClients;
        renderAll();
        alert('Erro ao excluir aluno. Verifique sua conexão.');
      }
    });
  });
}


async function handleExitClientInfo(targetView = null) {
  const destination = targetView || state.infoReturnView || 'view-clientes';
  const name = document.getElementById('info-name').value.trim();

  // Rule #2: If Name is empty, cancel without saving
  if (!name) {
    state.editingClientId = null;
    showView(destination);
    return;
  }

  // Rule #2: At least 1 character in Name -> save automatically
  const weekly_schedule = {};
  document.querySelectorAll('.schedule-day-row').forEach(row => {
    const btn = row.querySelector('.day-pill-btn');
    if (btn.classList.contains('active')) {
      weekly_schedule[row.dataset.day] = row.dataset.time || '12:00';
    }
  });

  const payload = {
    name,
    country_code: state.selectedCountry.code,
    phone: document.getElementById('info-phone').value.trim(),
    hourly_rate: Number(document.getElementById('info-rate').value),
    card_color: state.selectedColor,
    weekly_schedule,
    email: document.getElementById('opt-email').value.trim() || null,
    birth_date: document.getElementById('opt-dob-input').value || null,
    gender: getSegmentedGroupValue('opt-gender-group', 'Feminino'),
    plan_type: getSegmentedGroupValue('opt-plan-group', 'Mensal')
  };

  const editingId = state.editingClientId;
  const previousClients = structuredClone(state.clients);
  const tempId = `temp_${crypto.randomUUID()}`;

  if (editingId) {
    const idx = state.clients.findIndex(c => c.id === editingId);
    if (idx >= 0) state.clients[idx] = { ...state.clients[idx], ...payload };
  } else {
    state.clients.push({ id: tempId, ...payload });
  }

  state.editingClientId = null;
  showView(destination);
  renderAll();

  if (editingId) {
    const { error } = await sb.from('clients').update(payload).eq('id', editingId);
    if (error) {
      state.clients = previousClients;
      renderAll();
      alert('Erro ao atualizar aluno. Verifique sua conexão.');
    }
  } else {
    const { data, error } = await sb.from('clients').insert(payload).select().single();
    if (error) {
      state.clients = previousClients;
      renderAll();
      alert('Erro ao salvar novo aluno. Verifique sua conexão.');
    } else if (data) {
      const idx = state.clients.findIndex(c => c.id === tempId);
      if (idx >= 0) state.clients[idx] = data;
      renderAll();
    }
  }
}

function formatShortDateBR(isoDate) {
  if (!isoDate) return '01/01/00';
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y.slice(-2)}`;
}

function setSegmentedGroupValue(groupId, val) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.querySelectorAll('.seg-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.val === val);
  });
}

function getSegmentedGroupValue(groupId, fallback) {
  const active = document.querySelector(`#${groupId} .seg-btn.active`);
  return active ? active.dataset.val : fallback;
}

function highlightCenterWheelItem(colEl, activeVal)
{
  colEl.querySelectorAll('.wheel-item').forEach(item => {
    item.classList.toggle('active-slot', item.dataset.val === activeVal);
  });
}

// ============================================================================
// 8. FECHAMENTO & WHATSAPP RECEIPT IMAGE GENERATOR
// ============================================================================

function syncFechamentoDefaults() {
  const now = new Date();
  const curYear = now.getFullYear();
  const curMonth = now.getMonth();
  const lastDay = new Date(curYear, curMonth + 1, 0);

  state.fechamentoYear = curYear;
  state.fechamentoMonth = curMonth;

  const startInput = document.getElementById('range-start');
  const endInput = document.getElementById('range-end');
  const startISO = formatDateISO(now);
  const endISO = formatDateISO(lastDay);

  startInput.value = startISO;
  startInput.max = endISO;

  endInput.value = endISO;
  endInput.min = startISO;

  const monthCol = document.getElementById('fechamento-month-col');
  const yearCol = document.getElementById('fechamento-year-col');
  const defaultMonth = MONTH_SHORT[curMonth];
  const defaultYearStr = String(curYear);

  setWheelValue(monthCol, MONTH_SHORT, defaultMonth);
  setWheelValue(yearCol, WHEEL_ANOS, defaultYearStr);
  highlightCenterWheelItem(monthCol, defaultMonth);
  highlightCenterWheelItem(yearCol, defaultYearStr);
}

function setupFechamentoControls() {
  const monthCol = document.getElementById('fechamento-month-col');
  const yearCol = document.getElementById('fechamento-year-col');
  const startInput = document.getElementById('range-start');
  const endInput = document.getElementById('range-end');
  const years = WHEEL_ANOS;

  buildWheel(monthCol, MONTH_SHORT);
  buildWheel(yearCol, years);

  let monthSettleTimer = null;
  function syncFechamentoMonthWheel() {
    const val = getWheelValue(monthCol, MONTH_SHORT);
    highlightCenterWheelItem(monthCol, val);
    const idx = MONTH_SHORT.indexOf(val);
    if (idx >= 0 && idx !== state.fechamentoMonth) {
      state.fechamentoMonth = idx;
      renderFechamento();
    }
  }

  monthCol.addEventListener('scroll', () => {
    syncFechamentoMonthWheel();
    clearTimeout(monthSettleTimer);
    monthSettleTimer = setTimeout(syncFechamentoMonthWheel, 90);
  });
  monthCol.addEventListener('scrollend', syncFechamentoMonthWheel);

  let yearSettleTimer = null;
  function syncFechamentoYearWheel() {
    const valStr = getWheelValue(yearCol, years);
    const valNum = Number(valStr);
    highlightCenterWheelItem(yearCol, valStr);
    if (valNum && valNum !== state.fechamentoYear) {
      state.fechamentoYear = valNum;
      renderFechamento();
    }
  }

  yearCol.addEventListener('scroll', () => {
    syncFechamentoYearWheel();
    clearTimeout(yearSettleTimer);
    yearSettleTimer = setTimeout(syncFechamentoYearWheel, 90);
  });
  yearCol.addEventListener('scrollend', syncFechamentoYearWheel);

  const fechamentoSegBtns = document.querySelectorAll('#view-fechamento .seg-btn');

  fechamentoSegBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      fechamentoSegBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.fechamentoMode = btn.dataset.mode || 'mes';

      document.querySelectorAll('#view-fechamento .filter-panel').forEach(p => p.classList.remove('active'));
      document.getElementById(`filter-${state.fechamentoMode}`)?.classList.add('active');

      syncFechamentoDefaults();
      renderFechamento();

      requestAnimationFrame(() => {
        const defaultMonth = MONTH_SHORT[state.fechamentoMonth];
        const defaultYearStr = String(state.fechamentoYear);

        setWheelValue(monthCol, MONTH_SHORT, defaultMonth);
        setWheelValue(yearCol, years, defaultYearStr);
        highlightCenterWheelItem(monthCol, defaultMonth);
        highlightCenterWheelItem(yearCol, defaultYearStr);
      });
    });
  });

  startInput.addEventListener('change', () => {
    endInput.min = startInput.value || '';
    renderFechamento();
  });

  endInput.addEventListener('change', () => {
    startInput.max = endInput.value || '';
    renderFechamento();
  });
}



function matchesFilterDate(dateStr)
{
  const [y, m] = dateStr.split('-').map(Number);
  if (state.fechamentoMode === 'mes') {
    return y === state.fechamentoYear && (m - 1) === state.fechamentoMonth;
  }
  if (state.fechamentoMode === 'ano') {
    return y === state.fechamentoYear;
  }
  const start = document.getElementById('range-start').value;
  const end = document.getElementById('range-end').value;
  if (start && dateStr < start) return false;
  if (end && dateStr > end) return false;
  return true;
}

async function toggleClientMonthPayments(clientKey, monthItemsMap, markPaid) {
  const entries = Object.entries(monthItemsMap);
  const nowISO = markPaid ? new Date().toISOString() : null;
  const previousPayments = structuredClone(state.payments); // Snapshot for rollback
  const recordsToUpsert = [];

  for (const [periodKey, amount] of entries) {
    const existingIdx = state.payments.findIndex(
      p => p.client_key === clientKey && p.period_key === periodKey
    );
    const record = {
      client_key: clientKey,
      period_key: periodKey,
      amount,
      paid: markPaid,
      paid_at: nowISO
    };

    if (existingIdx >= 0) {
      state.payments[existingIdx] = { ...state.payments[existingIdx], ...record };
    } else {
      state.payments.push(record);
    }
    recordsToUpsert.push(record);
  }

  renderFechamento(); // Instant UI update

  const { error } = await sb
    .from('payments')
    .upsert(recordsToUpsert, { onConflict: 'client_key,period_key' });

  if (error) {
    console.error('Erro ao salvar pagamento no Supabase:', error.message);
    state.payments = previousPayments; // Rollback on failure
    renderFechamento();
    alert('Não foi possível salvar o pagamento. Verifique sua conexão.');
  }
}

function renderFechamento() {
  const listEl = document.getElementById('fechamento-list');
  const grouped = {};

  // 1. Collect recurring logs (exclude '⚪️')
  state.attendanceLogs
    .filter(l => l.status !== '⚪️' && matchesFilterDate(l.session_date))
    .forEach(l => {
      const client = state.clients.find(c => c.id === l.client_id);
      if (!client) return;
      const key = String(client.id);
      if (!grouped[key]) {
        grouped[key] = { key, name: client.name, countryCode: client.country_code || '+55', phone: client.phone, color: client.card_color, total: 0, items: [], monthTotals: {} };
      }
      const amt = (l.status === '🟢' || l.status === '🔴') ? Number(l.price) : 0;
      const ym = l.session_date.slice(0, 7); // 'YYYY-MM'
      grouped[key].total += amt;
      grouped[key].monthTotals[ym] = (grouped[key].monthTotals[ym] || 0) + amt;
      grouped[key].items.push({ date: l.session_date, status: l.status, amount: amt });
    });

  // 2. Collect single / avulsa classes
  state.singleClasses
    .filter(sc => matchesFilterDate(sc.session_date))
    .forEach(sc => {
      const key = sc.client_id ? String(sc.client_id) : `guest_${sc.guest_name}`;
      const client = state.clients.find(c => c.id === sc.client_id);
      if (!grouped[key]) {
        grouped[key] = {
          key,
          name: client ? client.name : sc.guest_name,
          countryCode: client?.country_code || '+55',
          phone: client?.phone || '',
          color: client ? client.card_color : '#00B2E3',
          total: 0,
          items: [],
          monthTotals: {}
        };
      }
      const scStatus = sc.status || '🟣';
      const amt = scStatus === '🔵' ? 0 : Number(sc.price);
      const ym = sc.session_date.slice(0, 7); // 'YYYY-MM'
      grouped[key].total += amt;
      grouped[key].monthTotals[ym] = (grouped[key].monthTotals[ym] || 0) + amt;
      grouped[key].items.push({ date: sc.session_date, status: scStatus, amount: amt });
    });

  const groups = Object.values(grouped);
  if (!groups.length) {
    listEl.innerHTML = `<p class="p-msg">Nenhuma aula registrada neste período.</p>`;
    return;
  }

  let totalRecebido = 0;
  let totalAReceber = 0;

  groups.forEach(g => 
  {
    const monthsInGroup = Object.keys(g.monthTotals);
    let clientPaid = 0;
    let clientUnpaid = 0;

    monthsInGroup.forEach(ym => {
      const payRec = state.payments.find(p => p.client_key === g.key && p.period_key === ym);
      const isMonthPaid = payRec ? Boolean(payRec.paid) : false;
      if (isMonthPaid) {
        clientPaid += g.monthTotals[ym];
      } else {
        clientUnpaid += g.monthTotals[ym];
      }
    });

    // Paid only if every active month in the filtered view is marked paid
    g.isPaid = monthsInGroup.length > 0 && monthsInGroup.every(ym => {
      const payRec = state.payments.find(p => p.client_key === g.key && p.period_key === ym);
      return payRec ? Boolean(payRec.paid) : false;
    });

    totalRecebido += clientPaid;
    totalAReceber += clientUnpaid;
  });

  let periodoBalanco=getPeriodo();

  const summaryHtml = 
  `
    <div class="summary-card">   
      <p class="summary-label">BALANÇO - ${periodoBalanco}</p>
      <div class="summary-val">
        <span class="pos">R$ ${totalRecebido}</span>
        <span class="neg">R$ -${totalAReceber}</span>
      </div>
    </div>
  `;

  const groupsHtml = groups.map((g, idx) => {
    g.items.sort((a, b) => a.date.localeCompare(b.date));
    const linesHtml = g.items.map(it => `
      <div class="fechamento-line">
        <div class="line-left">
          <span class="mini-dot">${it.status}</span>
          <span>${formatDateBR(it.date)}</span>
        </div>
        <span>${it.amount > 0 ? `R$ ${it.amount}` : '0'}</span>
      </div>`).join('');

    // Find the most recent paid_at date across ALL recorded payments for this client
    let paidAtLabel = '';
    const clientPaidDates = state.payments
      .filter(p => p.client_key === g.key && p.paid && p.paid_at)
      .map(p => p.paid_at)
      .sort((a, b) => new Date(a) - new Date(b));

    const latestPaidAt = clientPaidDates[clientPaidDates.length - 1];
    if (latestPaidAt)
    {
      const dt = new Date(latestPaidAt);
      const dd = String(dt.getDate()).padStart(2, '0');
      const mm = String(dt.getMonth() + 1).padStart(2, '0');
      const yy = String(dt.getFullYear()).slice(-2);
      paidAtLabel = `último pgto: ${dd}/${mm}/${yy}`; // Or keep `pago em ${dd}/${mm}/${yy}`
    }

    const badgeClass = g.isPaid ? 'pay-badge paid' : 'pay-badge unpaid';
    const badgeLabel = g.isPaid ? '✅' : '🟧';
    const textColor = getContrastColor(g.color);
    const isExpanded = state.expandedFechamentoKeys.has(g.key);

    return `<div class="fechamento-row">
      <div class="fechamento-group ${g.isPaid ? 'is-paid' : ''} ${isExpanded ? 'is-open' : ''}">
        <div class="fechamento-bar" style="background:${g.color}; color:${textColor};" data-idx="${idx}">
          <span class="bar-main-text">R$ ${g.total} &nbsp;&nbsp; ${g.name}</span>
          <div class="bar-right-actions">
            <span class="bar-chevron">&gt;</span>
          </div>
        </div>
        <div class="fechamento-details ${isExpanded ? 'open' : ''}" id="f-det-${idx}">
          <div class="details-top-row">
            <button type="button" class="share-whatsapp-btn" data-idx="${idx}" title="Enviar resumo no WhatsApp"><img src='img/share.png' class='share-icon'></button>
            ${paidAtLabel ? `<span class="paid-date-label">${paidAtLabel}</span>` : ''}
          </div>
          ${linesHtml}
        </div>
      </div>
      <button type="button" class="${badgeClass}" data-idx="${idx}" title="Marcar como pago/pendente">${badgeLabel}</button>
    </div>`;
  }).join('');

  listEl.innerHTML = summaryHtml + groupsHtml;

  listEl.querySelectorAll('.pay-badge').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const grp = groups[Number(btn.dataset.idx)];
      toggleClientMonthPayments(grp.key, grp.monthTotals, !grp.isPaid);
    });
  });

  listEl.querySelectorAll('.fechamento-bar').forEach(bar => {
    bar.addEventListener('click', (e) => {
      if (e.target.closest('.pay-badge')) return;
      const idx = Number(bar.dataset.idx);
      const grp = groups[idx];
      const groupEl = bar.closest('.fechamento-group');
      const det = document.getElementById(`f-det-${idx}`);

      if (det && groupEl) {
        const willOpen = !det.classList.contains('open');
        det.classList.toggle('open', willOpen);
        groupEl.classList.toggle('is-open', willOpen);
        if (willOpen) {
          state.expandedFechamentoKeys.add(grp.key);
        } else {
          state.expandedFechamentoKeys.delete(grp.key);
        }
      }
    });
  });

  listEl.querySelectorAll('.share-whatsapp-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      shareReceiptViaWhatsApp(groups[Number(btn.dataset.idx)]);
    });
  });

}

async function shareReceiptViaWhatsApp(group)
{
  const canvas = document.getElementById('receipt-canvas');
  const ctx = canvas.getContext('2d');
  const h = Math.max(760, 560 + group.items.length * 52);
  canvas.height = h;

  // White background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 720, h);

  // Top Trainer Header Banner (Matching Screenshot)
  ctx.fillStyle = '#7c6265';
  ctx.fillRect(0, 0, 720, 175);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(state.settings.trainer_name, 360, 88);
  ctx.font = '18px sans-serif';
  ctx.fillStyle = '#f0e6e7';
  ctx.fillText(state.settings.trainer_subtitle, 360, 125);

  // Period text
  const firstDate = group.items[0] ? formatDateBR(group.items[0].date) : '';
  const lastDate = group.items[group.items.length - 1] ? formatDateBR(group.items[group.items.length - 1].date) : '';
  ctx.fillStyle = '#222222';
  ctx.font = '28px sans-serif';
  ctx.fillText(`Olá ${group.name}, segue resumo das`, 360, 245);
  ctx.fillText(`aulas entre ${firstDate} e ${lastDate}.`, 360, 282);

  // Total Badge
  ctx.fillStyle = '#7c6265';
  ctx.fillRect(145, 315, 430, 64);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText(`Valor total: R$ ${group.total}`, 360, 357);

  // Custom Closing Message from Ajustes
  ctx.fillStyle = '#222222';
  ctx.font = '25px sans-serif';
  const msgLines = state.settings.fechamento_msg.split('\n');
  msgLines.forEach((line, i) => ctx.fillText(line, 360, 430 + i * 34));

  // Itemized Rows
  group.items.forEach((it, idx) => {
    const y = 530 + idx * 50;
    ctx.font = '26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(it.status, 115, y);
    ctx.fillStyle = '#222222';
    ctx.textAlign = 'left';
    ctx.fillText(formatDateBR(it.date), 165, y);
    ctx.textAlign = 'right';
    ctx.fillText(it.amount > 0 ? `R$ ${it.amount}` : '0', 610, y);
  });

  // Share PNG via Web Share API (opens WhatsApp directly on mobile)
  canvas.toBlob(async (blob) =>
  {
    const file = new File([blob], `fechamento-${group.name}.png`, { type: 'image/png' });
    const textSummary = `Olá ${group.name}, segue o fechamento: Valor total R$ ${group.total}. ${state.settings.fechamento_msg}`;
    if (navigator.canShare && navigator.canShare({ files: [ file ] }))
    {
      await navigator.share({ files: [file], text: textSummary });
    }
    else
    {
      const cleanCode = (group.countryCode || '+55').replace(/\D/g, '');
      const cleanPhone = (group.phone || '').replace(/\D/g, '');
      const fullNumber = cleanPhone ? `${cleanCode}${cleanPhone}` : '';
      const waUrl = 'https://wa.me' + fullNumber + '?text=' + encodeURIComponent(textSummary);
      window.open(waUrl, '_blank');
    }
  }, 'image/png');
}

// ============================================================================
// 9. COLORS
// ============================================================================
function getCardColor() {
  return getComputedStyle(document.documentElement)
    .getPropertyValue('--selected-color')
    .trim();
}

function setCardColor(color) {
  document.documentElement.style.setProperty('--selected-color', color);
  state.selectedColor = color;
}

/*
function applyThemeColors()
{
  const root = document.documentElement.style;
  const cor1 = state.settings.cor1 || DEFAULT_COLORS.cor1;
  const cor2 = state.settings.cor2 || DEFAULT_COLORS.cor2;
  const cor3 = state.settings.cor3 || DEFAULT_COLORS.cor3;

  root.setProperty('--cor1', cor1);
  root.setProperty('--cor1-text', getContrastColor(cor1));
  root.setProperty('--cor2', cor2);
  root.setProperty('--cor2-text', getContrastColor(cor2));
  root.setProperty('--cor3', cor3);

  //const metaTheme = document.getElementById('meta-theme-color');
  //if (metaTheme) metaTheme.setAttribute('content', cor1);

  const c1 = document.getElementById('set-cor1');
  const c2 = document.getElementById('set-cor2');
  const c3 = document.getElementById('set-cor3');
  if (c1) c1.value = cor1;
  if (c2) c2.value = cor2;
  if (c3) c3.value = cor3;
}
*/


// ============================================================================
// 10. AJUSTES (SETTINGS)
// ============================================================================
function syncAjustesUI()
{
  document.getElementById('set-default-rate').value = state.settings.default_price;
  document.getElementById('set-duration-btn').textContent = state.settings.class_duration;
  document.getElementById('set-weekends').checked = state.settings.show_weekends;
  document.getElementById('set-trainer-name').value = state.settings.trainer_name;
  //document.getElementById('set-cor1').value = state.settings.cor1;
  //document.getElementById('set-cor2').value = state.settings.cor2;
  //document.getElementById('set-cor3').value = state.settings.cor3;
  syncColorsToCSS();
}

async function saveSettings(partial)
{
  state.settings = { ...state.settings, ...partial };
  await sb.from('trainer_settings').upsert({ id: 1, ...state.settings });
}

function promptRemoveSingleClass(sess) {
  state.pendingDeleteSingleId = sess.singleId;
  document.getElementById('avulsa-delete-modal').classList.remove('hidden');
}

function setupAvulsaDeleteModal() {
  const modal = document.getElementById('avulsa-delete-modal');

  document.getElementById('btn-cancel-del-avulsa').addEventListener('click', () => {
    state.pendingDeleteSingleId = null;
    modal.classList.add('hidden');
  });

  document.getElementById('btn-confirm-del-avulsa').addEventListener('click', async () => {
    const id = state.pendingDeleteSingleId;
    state.pendingDeleteSingleId = null;
    modal.classList.add('hidden');
    if (!id) return;

    const previousSingles = [...state.singleClasses];
    state.singleClasses = state.singleClasses.filter(sc => sc.id !== id);
    renderAgendaTimeline();
    renderFechamento();

    const { error } = await sb.from('single_classes').delete().eq('id', id);
    if (error) {
      state.singleClasses = previousSingles;
      renderAgendaTimeline();
      renderFechamento();
      alert('Erro ao remover aula avulsa. Verifique sua conexão.');
    }
  });
}

function setupAjustesControls()
{
  document.getElementById('btn-toggle-cores')?.addEventListener('click', () => {
  const group = document.getElementById('ajustes-cores-group');
  const details = document.getElementById('ajustes-cores-details');
  const willOpen = !details.classList.contains('open');
  details.classList.toggle('open', willOpen);
  group.classList.toggle('is-open', willOpen);
});


  const forceUpdateBtn = document.getElementById('btn-force-update');
  if (forceUpdateBtn) {
    forceUpdateBtn.addEventListener('click', async () => {
      forceUpdateBtn.textContent = 'Atualizando...';
      forceUpdateBtn.disabled = true;
      try {
        if ('serviceWorker' in navigator) {
          const reg = await navigator.serviceWorker.getRegistration();
          if (reg) await reg.update();
        }
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.filter(k => k.startsWith('euTreino-')).map(k => caches.delete(k)));
        }
      } finally {
        window.location.reload();
      }
    });
  }


  for (const cor of CORES) {
    const input = document.getElementById(`set-${cor}`);
    if (!input) continue;

    input.addEventListener('input', () => {
      state.settings[cor] = input.value;
      document.documentElement.style.setProperty(`--${cor}`, input.value);
      if (cor === 'cor1') {
        applyTopBarSafeArea(input.value);
      }
    });

    input.addEventListener('change', (e) => {
      saveSettings({ [cor]: e.target.value });
    });
  }

  document.getElementById('set-duration-btn').addEventListener('click', (e) => {
    const next = Number(state.settings.class_duration) === 60 ? 45 : 60;
    e.target.textContent = next;
    saveSettings({ class_duration: next });
    renderAgendaTimeline();
  });

  document.getElementById('set-weekends').addEventListener('change', (e) => {
    saveSettings({ show_weekends: e.target.checked });
    renderCalendar();
    renderClientesList();
  });

  document.getElementById('set-trainer-name').addEventListener('change', (e) => {
    saveSettings({ trainer_name: e.target.value.trim() });
  });

  // Message Editors
  const modal = document.getElementById('msg-modal');
  const textarea = document.getElementById('msg-modal-textarea');

  document.getElementById('btn-edit-msg-fechamento').addEventListener('click', () => {
    state.activeMsgKey = 'fechamento_msg';
    document.getElementById('msg-modal-title').textContent = 'Texto Fechamento';
    textarea.value = state.settings.fechamento_msg;
    modal.classList.remove('hidden');
  });

  document.getElementById('btn-edit-msg-aniversario').addEventListener('click', () => {
    state.activeMsgKey = 'birthday_msg';
    document.getElementById('msg-modal-title').textContent = 'Texto Aniversários';
    textarea.value = state.settings.birthday_msg;
    modal.classList.remove('hidden');
  });

  document.getElementById('btn-close-msg-modal').addEventListener('click', () => modal.classList.add('hidden'));

  document.getElementById('btn-save-msg-modal').addEventListener('click', () => {
    if (state.activeMsgKey) saveSettings({ [state.activeMsgKey]: textarea.value });
    modal.classList.add('hidden');
  });

  const resetColorsBtn = document.getElementById('btn-reset-colors');
  if (resetColorsBtn) {
    resetColorsBtn.addEventListener('click', async () => {
      const root = document.documentElement.style;
      ['--cor1', '--cor2', '--cor3'].forEach(prop => {
        root.removeProperty(prop);
      });

    state.settings = { ...state.settings, cor1: "#ff7a01", cor2: "#be38f3", cor3: "#4e4e4e" };
    await saveSettings({cor1: getCssVar('--cor1'), cor2: getCssVar('--cor2'), cor3: getCssVar('--cor3')});
    syncColorsToCSS();
  });
}
}

function applyTopBarSafeArea(hexColor) {
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', hexColor);
  }

  const appHeader = document.getElementById('app-header');
  if (appHeader) {
    appHeader.style.display = 'none';
    void appHeader.offsetHeight;
    appHeader.style.display = '';
  }
}

function syncColorsToCSS() {
  for (const cor of CORES) {
    document.documentElement.style.setProperty(`--${cor}`, state.settings[cor]);
    const input = document.getElementById(`set-${cor}`);
    if (input) input.value = state.settings[cor];
  }
  applyTopBarSafeArea(state.settings.cor1);
}

function getPeriodo() {
  const mode = (state.fechamentoMode || 'mes').toLowerCase();

  if (mode === 'mes') {
    const n = Number(state.fechamentoMonth) + 1;
    return WHEEL_MESES[n] || MONTH_SHORT[state.fechamentoMonth] || '';
  }

  if (mode === 'ano') {
    return String(state.fechamentoYear);
  }

  if (mode === 'range') {
    const start = document.getElementById('range-start').value;
    const end = document.getElementById('range-end').value;

    if (start && end) return `${formatDateBR(start)} - ${formatDateBR(end)}`;
    if (start) return `A partir de ${formatDateBR(start)}`;
    if (end) return `Até ${formatDateBR(end)}`;
  }

  return '';
}



//AVALIACOES
function formatCommaDecimal(num, decimals = 1) {
  return Number(num).toFixed(decimals).replace('.', ',');
}

function renderAvaliacoesHistory() {
  const container = document.getElementById('avaliacoes-list');
  const clientEvals = state.evaluations
    .filter(ev => ev.client_id === state.editingClientId)
    .sort((a, b) => b.eval_date.localeCompare(a.eval_date));

  if (!clientEvals.length) {
    container.innerHTML = `<p style="text-align:center;color:var(--muted);padding:24px 0;">Nenhuma avaliação registrada.</p>`;
    return;
  }

  container.innerHTML = clientEvals.map(ev => `
    <div class="eval-swipe-container" data-id="${ev.id}">
      <button type="button" class="eval-delete-action" data-id="${ev.id}">Delete</button>
      <div class="eval-table-row" data-id="${ev.id}">
        <span>${formatShortDateBR(ev.eval_date)}</span>
        <span>${formatCommaDecimal(ev.height, 2)}</span>
        <span>${formatCommaDecimal(ev.weight, 1)}</span>
        <span>${formatCommaDecimal(ev.lean_mass, 1)}</span>
        <span>${formatCommaDecimal(ev.fat_mass, 1)}</span>
        <span>${formatCommaDecimal(ev.fat_pct, 1)}</span>
      </div>
    </div>
  `).join('');

  let openRow = null;

  container.querySelectorAll('.eval-table-row').forEach(row => {
    let startX = 0;
    let startY = 0;
    let currentOffset = 0;
    let isSwiping = false;

    row.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      isSwiping = false;
      row.style.transition = 'none';

      if (openRow && openRow !== row) {
        openRow.style.transition = 'transform 0.22s ease';
        openRow.style.transform = 'translateX(0px)';
        openRow.dataset.open = 'false';
        openRow = null;
      }
    }, { passive: true });

    row.addEventListener('touchmove', (e) => {
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;

      if (!isSwiping && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
        isSwiping = true;
      }
      if (!isSwiping) return;

      const base = row.dataset.open === 'true' ? -80 : 0;
      currentOffset = Math.max(-88, Math.min(0, base + dx));
      row.style.transform = `translateX(${currentOffset}px)`;
    }, { passive: true });

    row.addEventListener('touchend', () => {
      row.style.transition = 'transform 0.22s ease';
      if (isSwiping) {
        if (currentOffset < -40) {
          row.style.transform = 'translateX(-80px)';
          row.dataset.open = 'true';
          openRow = row;
        } else {
          row.style.transform = 'translateX(0px)';
          row.dataset.open = 'false';
          if (openRow === row) openRow = null;
        }
      }
    });

    row.addEventListener('click', () => {
      if (row.dataset.open === 'true') {
        row.style.transform = 'translateX(0px)';
        row.dataset.open = 'false';
        openRow = null;
      }
    });
  });

  container.querySelectorAll('.eval-delete-action').forEach(delBtn => {
    delBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const id = delBtn.dataset.id;
      const previousEvals = [...state.evaluations];

      state.evaluations = state.evaluations.filter(ev => ev.id !== id);
      renderAvaliacoesHistory();

      // Skip Supabase call if it's still an unsynced temporary ID
      if (String(id).startsWith('temp_')) return;

      const { error } = await sb.from('client_evaluations').delete().eq('id', id);
      if (error) {
        state.evaluations = previousEvals;
        renderAvaliacoesHistory();
        alert('Erro ao excluir avaliação. Verifique sua conexão.');
      }
    });
  });
}

function setupAvaliacoesControls() {
  const colHeight = document.getElementById('eval-col-height');
  const colWeight = document.getElementById('eval-col-weight');
  const colLean   = document.getElementById('eval-col-lean');
  const colFat    = document.getElementById('eval-col-fat');
  const colPct    = document.getElementById('eval-col-pct');

  buildWheel(colHeight, EVAL_HEIGHTS, v => formatCommaDecimal(v, 2));
  buildWheel(colWeight, EVAL_WEIGHTS, v => formatCommaDecimal(v, 1));
  buildWheel(colLean,   EVAL_MASS,    v => formatCommaDecimal(v, 1));
  buildWheel(colFat,    EVAL_MASS,    v => formatCommaDecimal(v, 1));
  buildWheel(colPct,    EVAL_PCT,     v => formatCommaDecimal(v, 1));



  let isAutoSyncingPct = false;
  let autoSyncTimer = null;

  function suggestFatPercentage() {
    const w = getWheelValue(colWeight, EVAL_WEIGHTS);
    const f = getWheelValue(colFat, EVAL_MASS);
    if (!w || w <= 0) return;

    const rawPct = +((f / w) * 100).toFixed(1);
    const clampedPct = Math.min(68.0, Math.max(3.0, rawPct));

    isAutoSyncingPct = true;
    clearTimeout(autoSyncTimer);
    setWheelValue(colPct, EVAL_PCT, clampedPct);
    highlightCenterWheelItem(colPct, String(clampedPct));
    autoSyncTimer = setTimeout(() => {
      isAutoSyncingPct = false;
    }, 120);
  }

  const wheelPairs = [
    [colHeight, EVAL_HEIGHTS, false],
    [colWeight, EVAL_WEIGHTS, true],
    [colLean,   EVAL_MASS,    false],
    [colFat,    EVAL_MASS,    true],
    [colPct,    EVAL_PCT,     false]
  ];

  wheelPairs.forEach(([col, items, triggersPctSuggestion]) => {
    col.addEventListener('scroll', () => {
      const val = getWheelValue(col, items);
      highlightCenterWheelItem(col, String(val));

      if (triggersPctSuggestion && !isAutoSyncingPct) {
        suggestFatPercentage();
      }
    });
  });

  // Date picker pill sync
  const dateInput = document.getElementById('eval-date-input');
  const dateDisplay = document.getElementById('eval-date-display');
  dateInput.addEventListener('change', () => {
    dateDisplay.textContent = formatShortDateBR(dateInput.value);
  });

  document.getElementById('btn-open-avaliacoes').addEventListener('click', async () => {
  const name = document.getElementById('info-name').value.trim();
  if (!state.editingClientId && !name) {
    alert('Digite o nome do aluno primeiro para registrar avaliações.');
    return;
  }

  // If brand-new client with a name, save first so we have a real client_id
  if (!state.editingClientId && name) {
    const payload = buildClientPayload(name);
    const { data, error } = await sb.from('clients').insert(payload).select().single();
    if (error || !data) {
      alert('Erro ao salvar aluno antes de abrir avaliações.');
      return;
    }
    state.clients.push(data);
    state.editingClientId = data.id;
    renderAll();
  }

  renderAvaliacoesHistory();
  showView('view-avaliacoes');
});


  // Back from History to #view-info
  document.getElementById('btn-back-avaliacoes').addEventListener('click', () => {
    showView('view-info');
  });

  // Open 5-column Wheel modal from "+" button
  document.getElementById('btn-new-avaliacao').addEventListener('click', () => {
    const todayISO = formatDateISO(new Date());
    dateInput.value = todayISO;
    dateDisplay.textContent = formatShortDateBR(todayISO);

    // Pre-fill wheels with client's most recent evaluation (or default values)
    const latest = state.evaluations
      .filter(ev => ev.client_id === state.editingClientId)
      .sort((a, b) => b.eval_date.localeCompare(a.eval_date))[0];

    const initH = latest ? Number(latest.height)    : 1.65;
    const initW = latest ? Number(latest.weight)    : 60.0;
    const initL = latest ? Number(latest.lean_mass) : 20.0;
    const initF = latest ? Number(latest.fat_mass)  : 13.0;
    const initP = latest ? Number(latest.fat_pct)   : 20.0;

    showView('view-avaliacao-add');

    isAutoSyncingPct = true;
    clearTimeout(autoSyncTimer);

    requestAnimationFrame(() => {
      setWheelValue(colHeight, EVAL_HEIGHTS, initH);
      setWheelValue(colWeight, EVAL_WEIGHTS, initW);
      setWheelValue(colLean,   EVAL_MASS,    initL);
      setWheelValue(colFat,    EVAL_MASS,    initF);
      setWheelValue(colPct,    EVAL_PCT,     initP);

      highlightCenterWheelItem(colHeight, String(initH));
      highlightCenterWheelItem(colWeight, String(initW));
      highlightCenterWheelItem(colLean,   String(initL));
      highlightCenterWheelItem(colFat,    String(initF));
      highlightCenterWheelItem(colPct,    String(initP));

      autoSyncTimer = setTimeout(() => {
        isAutoSyncingPct = false;
      }, 150);
    });

  });

  // Cancelar returns to History modal
  document.getElementById('btn-cancel-avaliacao').addEventListener('click', () => {
    showView('view-avaliacoes');
  });

  // Salvar inserts record into Supabase and refreshes History modal
  document.getElementById('btn-save-avaliacao').addEventListener('click', async () => {
    const tempId = `temp_${crypto.randomUUID()}`;
    const newEval = {
      client_id: state.editingClientId,
      eval_date: dateInput.value || formatDateISO(new Date()),
      height:    getWheelValue(colHeight, EVAL_HEIGHTS),
      weight:    getWheelValue(colWeight, EVAL_WEIGHTS),
      lean_mass: getWheelValue(colLean,   EVAL_MASS),
      fat_mass:  getWheelValue(colFat,    EVAL_MASS),
      fat_pct:   getWheelValue(colPct,    EVAL_PCT)
    };

    state.evaluations.unshift({ id: tempId, ...newEval });
    renderAvaliacoesHistory();
    showView('view-avaliacoes');

    const { data, error } = await sb
      .from('client_evaluations')
      .insert(newEval)
      .select()
      .single();

    if (error) {
      state.evaluations = state.evaluations.filter(ev => ev.id !== tempId);
      renderAvaliacoesHistory();
      alert('Erro ao salvar avaliação. Verifique sua conexão.');
    } else if (data) {
      const idx = state.evaluations.findIndex(ev => ev.id === tempId);
      if (idx >= 0) state.evaluations[idx] = data;
    }
  });
}

function openInfoScreen(clientId = null, returnView = 'view-clientes') {
  const client = clientId ? state.clients.find(c => c.id === clientId) : null;

  state.infoReturnView = returnView;
  state.editingClientId = clientId;
 
  // Reset Opcionais accordion to collapsed by default
  const optGroup = document.getElementById('info-opcionais-group');
  const optDetails = document.getElementById('info-opcionais-details');
  optGroup?.classList.remove('is-open');
  optDetails?.classList.remove('open');

  // Populate inline Opcionais inputs directly
  const dobInput = document.getElementById('opt-dob-input');
  const dobDisplay = document.getElementById('opt-dob-display');
  document.getElementById('opt-email').value = client?.email || '';
  dobInput.value = client?.birth_date || '';
  dobDisplay.textContent = formatShortDateBR(client?.birth_date || null);
  setSegmentedGroupValue('opt-gender-group', client?.gender || 'Feminino');
  setSegmentedGroupValue('opt-plan-group', client?.plan_type || 'Mensal');

  const foto = document.getElementById('info-foto');
  const matchedCountry = (client && client.country_code)
    ? (COUNTRIES.find(c => c.code === client.country_code) || COUNTRIES[0])
    : COUNTRIES[0];

  setSelectedCountry(matchedCountry);
  document.getElementById('info-name').value = client ? client.name : '';
  document.getElementById('info-phone').value = client ? applyPhoneMask(client.phone || '', matchedCountry.mask) : '';
  document.getElementById('country-dropdown').classList.add('hidden');
  document.getElementById('info-rate').value = client ? client.hourly_rate : state.settings.default_price;
  state.selectedColor = client ? client.card_color : '#00B2E3';
  setCardColor(state.selectedColor);

  const colorInput = document.getElementById('info-color-input');
  const colorBtn = document.getElementById('info-color-btn');
  colorInput.value = state.selectedColor;
  colorBtn.style.background = state.selectedColor;
  foto.style.background = state.selectedColor;

  const days = state.settings.show_weekends
    ? ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB', 'DOM']
    : ['SEG', 'TER', 'QUA', 'QUI', 'SEX'];
  const sched = client?.weekly_schedule || {};
  const box = document.getElementById('info-weekdays-box');

  box.innerHTML = days.map(day => {
    const activeTime = sched[day] || '';
    const displayTime = activeTime || '12:00';
    return `
      <div class="schedule-day-row" data-day="${day}" data-time="${displayTime}">
        <button type="button" class="day-pill-btn ${activeTime ? 'active' : ''}">${day}</button>
        <div class="wheel inline-day-wheel ${activeTime ? '' : 'wheel-inactive'}">
          <div class="wheel-highlight"></div>
          <div class="wheel-col"></div>
        </div>
      </div>
    `;
  }).join('');

  box.querySelectorAll('.schedule-day-row').forEach(row => {
    const dayBtn = row.querySelector('.day-pill-btn');
    const wheelWrap = row.querySelector('.wheel');
    const wheelCol = row.querySelector('.wheel-col');

    buildWheel(wheelCol, WHEEL_TIMES);

    wheelCol.addEventListener('scroll', () => {
      const picked = getWheelValue(wheelCol, WHEEL_TIMES);
      row.dataset.time = picked;
      highlightCenterWheelItem(wheelCol, picked);
    });

    if (!wheelWrap.classList.contains('wheel-inactive')) {
      requestAnimationFrame(() => {
        const initialTime = row.dataset.time || '12:00';
        setWheelValue(wheelCol, WHEEL_TIMES, initialTime);
        highlightCenterWheelItem(wheelCol, initialTime);
      });
    }

    dayBtn.addEventListener('click', () => {
      const isNowActive = dayBtn.classList.toggle('active');
      wheelWrap.classList.toggle('wheel-inactive', !isNowActive);
      if (isNowActive) {
        requestAnimationFrame(() => {
          const currentTime = row.dataset.time || '12:00';
          setWheelValue(wheelCol, WHEEL_TIMES, currentTime);
          highlightCenterWheelItem(wheelCol, currentTime);
        });
      }
    });
  });

  showView('view-info');
}

function buildClientPayload(name) {
  const weekly_schedule = {};
  document.querySelectorAll('.schedule-day-row').forEach(row => {
    const btn = row.querySelector('.day-pill-btn');
    if (btn.classList.contains('active')) {
      weekly_schedule[row.dataset.day] = row.dataset.time || '12:00';
    }
  });

  return {
    name,
    country_code: state.selectedCountry.code,
    phone: document.getElementById('info-phone').value.trim(),
    hourly_rate: Number(document.getElementById('info-rate').value),
    card_color: state.selectedColor,
    weekly_schedule,
    email: document.getElementById('opt-email').value.trim() || null,
    birth_date: document.getElementById('opt-dob-input').value || null,
    gender: getSegmentedGroupValue('opt-gender-group', 'Feminino'),
    plan_type: getSegmentedGroupValue('opt-plan-group', 'Mensal')
  };
}

function setupClientInfoControls() 
{

  document.getElementById('btn-add-client').addEventListener('click', () => openInfoScreen(null));
  document.getElementById('btn-back-info').addEventListener('click', () => {
    handleExitClientInfo();
  });

  document.getElementById('btn-toggle-opcionais').addEventListener('click', () => {
    const group = document.getElementById('info-opcionais-group');
    const details = document.getElementById('info-opcionais-details');
    const willOpen = !details.classList.contains('open');
    details.classList.toggle('open', willOpen);
    group.classList.toggle('is-open', willOpen);
  });

  const foto = document.getElementById('info-foto');
  const colorInput = document.getElementById('info-color-input');
  const colorBtn = document.getElementById('info-color-btn');
  colorInput.addEventListener('input', (e) => {
    state.selectedColor = e.target.value;
    colorBtn.style.background = state.selectedColor;
    foto.style.background = state.selectedColor;
  });

  const phoneInput = document.getElementById('info-phone');
  const flagBtn = document.getElementById('info-flag-btn');
  const countryDropdown = document.getElementById('country-dropdown');

  phoneInput.addEventListener('input', () => {
    phoneInput.value = applyPhoneMask(phoneInput.value, state.selectedCountry.mask);
  });

  flagBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    renderCountryDropdown();
    countryDropdown.classList.toggle('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.phone-row-wrap')) {
      countryDropdown.classList.add('hidden');
    }
  });
}

function setupOpcionaisControls() {
  const dobInput = document.getElementById('opt-dob-input');
  const dobDisplay = document.getElementById('opt-dob-display');

  dobInput?.addEventListener('change', () => {
    dobDisplay.textContent = formatShortDateBR(dobInput.value);
  });

  document.querySelectorAll('.opt-seg-group').forEach(group => {
    group.querySelectorAll('.seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  });
}
async function checkAppVersion() {
  const label = document.getElementById('app-version-label');
  const updateBtn = document.getElementById('btn-force-update');
  if (!label || !updateBtn) return;

  // Hide button initially on each check
  updateBtn.classList.add('hidden');

  // 1. Read the currently installed version from local Cache Storage
  let localVer = '';
  if ('caches' in window) {
    const keys = await caches.keys();
    const currentCache = keys.find(k => k.startsWith('euTreino-'));
    if (currentCache) localVer = currentCache.replace('euTreino-', '');
  }

  label.textContent = localVer || '—';

  // 2. Fetch the deployed sw.js (bypasses browser & SW cache) to check latest version
  try {
    const res = await fetch(`./sw.js?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const swText = await res.text();
    const match = swText.match(/CACHE_NAME\s*=\s*['"]euTreino-([^'"]+)['"]/);

    if (match && match[1]) {
      const remoteVer = match[1];
      if (localVer && remoteVer !== localVer) {
        label.innerHTML = `${localVer} <span style="color:var(--cor2);font-weight:600;">→ ${remoteVer}</span>`;
        updateBtn.classList.remove('hidden'); // Reveal button only when an update exists
      } else {
        label.textContent = `${remoteVer} ✓`;
      }
    }
  } catch (err) {
    console.warn('Version check skipped:', err.message);
  }
}


// Start App
initApp();

// Register Service Worker for automatic PWA updates & offline support
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        reg.update();
      }
    });

    reg.addEventListener('updatefound', () => {
      const newWorker = reg.installing;
      newWorker?.addEventListener('statechange', () => {
        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
          window.location.reload();
        }
      });
    });
  }).catch((err) => {
    console.warn('Service Worker registration failed:', err);
  });
}
