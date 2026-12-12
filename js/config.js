// ============================================================================
// 1. SUPABASE CONFIGURATION (Replace with your actual Supabase credentials)
// ============================================================================
const SUPABASE_URL = 'https://rrsrpuinegsugpkpjqjk.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_czOkclUth1KCPz9FFiw2fg_9ghWcbdG';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ============================================================================
// 2. APPLICATION STATE
// ============================================================================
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

function normalizeStatusEmoji(status, fallback = '⚪️') {
  if (!status) return fallback;
  return LEGACY_STATUS_MAP[status] || status;
}

const today = new Date();
const WHEEL_TIMES = [];
for (let h = 6; h <= 22; h++) {
  ['00', '15', '30', '45'].forEach(m => WHEEL_TIMES.push(`${String(h).padStart(2, '0')}:${m}`));
}
WHEEL_TIMES.push('23:00');

const WHEEL_PRICES = Array.from({ length: 61 }, (_, i) => i * 5); // R$ 0 to R$ 300

const dotColors =
{
  attended: '#28a745',
  unexcused: '#dc3545',
  excused: '#007bff',
  avulsa: '#8e44ad'
};
