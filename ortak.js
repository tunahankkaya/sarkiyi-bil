/* TV ile telefonlar arasındaki bağlantı.
   Hesap gerektirmeyen, ücretsiz, herkese açık MQTT sunucuları kullanılır.
   TV hangi sunucuya bağlandıysa QR kodu o sunucuyu (b=0/1) taşır. */
import { connect } from './lib/mqtt.esm.js';

export const SUNUCULAR = [
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://broker.emqx.io:8084/mqtt',
];

/* Herkese açık sunucuda başka oyunlarla karışmasın diye özel bir kök. */
export const KOK = 'sarkiyibil-oyungecesi-26';
export const konu = (pin, ad) => `${KOK}/${pin}/${ad}`;

export function baglan(sunucu, { mesaj, durum }) {
  const c = connect(SUNUCULAR[sunucu] || SUNUCULAR[0], {
    clientId: 'sb_' + Math.random().toString(16).slice(2, 12),
    keepalive: 20,
    reconnectPeriod: 1500,
    connectTimeout: 8000,
    clean: true,
  });
  c.on('connect', () => durum && durum('bagli'));
  c.on('reconnect', () => durum && durum('yeniden'));
  c.on('offline', () => durum && durum('kopuk'));
  c.on('error', () => durum && durum('hata'));
  c.on('message', (t, m) => {
    if (!m || !m.length) return;
    let d;
    try { d = JSON.parse(m.toString()); } catch { return; }
    mesaj && mesaj(t, d);
  });
  return c;
}

/* Şık renkleri ve şekilleri: 0 kırmızı üçgen, 1 mavi elmas, 2 sarı daire, 3 yeşil kare */
export const RENKLER = ['#E21B3C', '#1368CE', '#D89E00', '#26890C'];
export const SEKIL_ADI = ['Kırmızı üçgen', 'Mavi elmas', 'Sarı daire', 'Yeşil kare'];
const YOLLAR = [
  '<path d="M50 10 L92 86 H8 Z"/>',
  '<path d="M50 6 L94 50 L50 94 L6 50 Z"/>',
  '<circle cx="50" cy="50" r="42"/>',
  '<rect x="12" y="12" width="76" height="76" rx="4"/>',
];
export const sekil = (i, cls = '') =>
  `<svg class="sekil ${cls}" viewBox="0 0 100 100" aria-hidden="true" fill="#fff">${YOLLAR[i]}</svg>`;

export const kacis = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
