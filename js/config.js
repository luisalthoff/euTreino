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
