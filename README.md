# Şarkıyı Bil · canlı oyun

Kahoot tarzı müzik yarışması. TV'de şarkı çalar, salondakiler telefondan renkli şıkka dokunur.
Hesap, uygulama ya da sunucu kurmak gerekmez.

| Sayfa | Kim açar | Adres |
|---|---|---|
| `tv.html` | Sunucu, TV'ye bağlı bilgisayarda | `https://tunahankkaya.github.io/sarkiyi-bil/tv.html` |
| `index.html` | Oyuncular, telefonda (QR kodla) | `https://tunahankkaya.github.io/sarkiyi-bil/` |

## GitHub Pages'e yükleme (bir kez)
1. github.com → **New repository** → ad: `sarkiyi-bil`, **Public** → Create.
2. **Add file → Upload files** → bu klasördeki her şeyi (`lib` klasörü dahil) sürükle → Commit.
3. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save.
4. 1–2 dakika sonra `https://tunahankkaya.github.io/sarkiyi-bil/tv.html` açılır.

## Oyun gecesi
- **Reklam olmasın:** TV bilgisayarındaki tarayıcıda YouTube Premium hesabıyla youtube.com'a giriş yap.
  Premium yoksa YouTube şarkılardan önce reklam gösterir; reklam sessiz geçer ama şarkı 30 sn'ye kadar gecikebilir.
- TV bilgisayarında `tv.html` aç, **F** ile tam ekran yap, **Ses testi**'ne bas.
- Oyuncular QR'ı okutur ve takım adını yazar. Adlar ekranda belirir. Bir ada tıklarsan o oyuncu çıkarılır.
- **Başla**'ya bas, gerisi otomatik: herkes cevaplayınca ya da süre dolunca sıralama çıkar,
  3 sn sonra sıradaki şarkı başlar, en sonda kazananlar. Moderatörün bir şey yapması gerekmez.
- Acil durum tuşları: **P** duraklat/devam · **Boşluk** hemen ilerle · **R** şarkıyı baştan çal ·
  **+ / −** sonraki şarkının süresi · **Esc** lobiye dön.
- Puan: doğru cevap 500–1000 arası, ne kadar hızlı o kadar çok puan.
- Sayfa yenilense de oyun kaldığı yerden devam eder.

## Şarkıları değiştirmek
`sarkilar.js` dosyasında: `bas` = şarkının çalmaya başladığı saniye. Nakarata denk gelmiyorsa değiştir.

## Teknik not
TV ile telefonlar ücretsiz, herkese açık MQTT sunucuları üzerinden haberleşir
(HiveMQ, olmazsa EMQX). Salonda telefonlarda internet (Wi-Fi ya da mobil veri) olmalı.
