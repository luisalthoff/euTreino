// ============================================================================
// STATE & SUPABASE DATA SYNC
// ============================================================================

function getCssVar(name)
{
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function getCssSelectedColor()
{
  return getComputedStyle(document.documentElement)
    .getPropertyValue('--card-color')
    .trim();
}

function setCssSelectedColor(color)
{
  document.documentElement.style.setProperty('--card-color', color);
  state.selectedColor = color;
}

const DEFAULT_COLORS =
{
  cor1: getCssVar('--cor1'),
  cor2: getCssVar('--cor2'),
  cor3: getCssVar('--cor3')
};

const today = new Date();
const state =
{
  settings: {
    trainer_name: 'Bea Meinhardt Cazula',
    trainer_subtitle: 'FITNESS & PERSONAL TRAINER',
    default_price: 150,
    class_duration: 60,
    show_weekends: false,
    fechamento_msg: 'Obrigada! ☺️🙏 Bora pra mais um mês!!',
    birthday_msg: 'Feliz aniversário! 🎉🎂 Tudo de bom hoje e sempre!',
    ...DEFAULT_COLORS
  },
  clients: [],
  attendanceLogs: [],
  singleClasses: [],
  payments: [],
  selectedDate: today,
  viewYear: today.getFullYear(),
  viewMonth: today.getMonth(),
  isCalendarCollapsed: false,
  editingClientId: null,
  selectedColor: getCssSelectedColor(),
  fechamentoMode: 'mes', // 'mes' | 'ano' | 'datas'
  fechamentoMonth: today.getMonth(),
  fechamentoYear: today.getFullYear(),
  expandedFechamentoKeys: new Set(),
  selectedCountry: COUNTRIES[0],
  activeMsgKey: null
};

async function loadAllData()
{
  try {
    const [setRes, cliRes, logRes, sinRes, payRes] = await Promise.all([
      sb.from('trainer_settings').select('*').eq('id', 1).single(),
      sb.from('clients').select('*').order('created_at', { ascending: true }),
      sb.from('attendance_logs').select('*'),
      sb.from('single_classes').select('*'),
      sb.from('payments').select('*')
    ]);

    if (setRes.data) state.settings = { ...state.settings, ...setRes.data };
    if (cliRes.data) state.clients = cliRes.data;
    if (logRes.data) state.attendanceLogs = logRes.data;
    if (sinRes.data) state.singleClasses = sinRes.data;
    if (payRes.data) state.payments = payRes.data;
  } catch (err) {
    console.warn('Supabase sync note (verify URL/Keys):', err.message);
  }
}

async function saveSettings(partial)
{
  state.settings = { ...state.settings, ...partial };
  await sb.from('trainer_settings').upsert({ id: 1, ...state.settings });
}
