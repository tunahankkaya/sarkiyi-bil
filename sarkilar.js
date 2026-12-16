/* =====================================================================
   ŞARKI LİSTESİ · YouTube "etkinlik playlist" (33 şarkı)
   https://music.youtube.com/playlist?list=PLdLhlXDQtWAk

   id      : YouTube video kimliği (değiştirmeyin)
   ad      : ekranda ve telefonda görünen şarkı adı
   sanatci : ekranda görünen sanatçı
   bas     : şarkı kaçıncı saniyeden çalmaya başlasın (5 = sessiz girişi atla).
             Bir şarkının girişi uzunsa sadece onunkini büyütün. 0 = en baştan.
   dil     : 'tr' ya da 'en' (yabancı)
   tur     : 'rock', 'pop' ya da 'rap'

   Yanlış şıklar önce AYNI dil + AYNI türden, yetmezse aynı dilden seçilir.
   Böylece "tek Türkçe şık doğrudur" gibi ipuçları oluşmaz.
   Oyunda listedeki şarkıların hepsi çalar.
   ===================================================================== */
window.SARKILAR = [
  { id: 'aOkiG53ituQ', ad: 'This I Love',               sanatci: "Guns N' Roses",       bas: 5, dil: 'en', tur: 'rock' },
  { id: 'Gm5zViOHjIA', ad: 'Ay Karanlık',               sanatci: 'Cem Karaca',          bas: 5, dil: 'tr', tur: 'rock' },
  { id: 's5jdp5AHL58', ad: 'Zombi',                     sanatci: 'Adamlar',             bas: 5, dil: 'tr', tur: 'rock' },
  { id: '1BMXk1Zn3Zs', ad: 'Hoşuna Mı Gidiyor?',        sanatci: 'Ece Seçkin ft. Ozan Doğulu', bas: 5, dil: 'tr', tur: 'pop' },
  { id: 'ZSRzCbpIxZo', ad: 'Snowman',                   sanatci: 'Sia',                 bas: 5, dil: 'en', tur: 'pop' },
  { id: 'GJvGf_ifiKw', ad: 'Last Christmas',            sanatci: 'Wham!',               bas: 5, dil: 'en', tur: 'pop' },
  { id: 'luv7rM994Q4', ad: 'Haydi Gel İçelim',          sanatci: 'Yüksek Sadakat',      bas: 5, dil: 'tr', tur: 'rock' },
  { id: 'JPwmu-eKEkc', ad: 'Mor Yazma',                 sanatci: 'Umut Kaya',           bas: 5, dil: 'tr', tur: 'pop' },
  { id: '6UNL_gKLzk4', ad: 'Aşk Benimle',               sanatci: 'Kasım Şeren',         bas: 5, dil: 'tr', tur: 'pop' },
  { id: 'cw17Yd72HEA', ad: '1453 Freestyle',            sanatci: 'Mass',                bas: 5, dil: 'tr', tur: 'rap' },
  { id: 'XyiTiiXSpZs', ad: 'Hileli',                    sanatci: 'manifest ft. Ajda Pekkan', bas: 5, dil: 'tr', tur: 'pop' },
  { id: 'TpfTu5l5EyY', ad: 'Cambaz',                    sanatci: 'mor ve ötesi',        bas: 5, dil: 'tr', tur: 'rock' },
  { id: 'h1Zn0aHceVM', ad: 'Toz Pembe',                 sanatci: 'manifest',            bas: 5, dil: 'tr', tur: 'pop' },
  { id: 'Slpvba4ZTTs', ad: 'Yıldızların Altında',       sanatci: 'Kargo',               bas: 5, dil: 'tr', tur: 'rock' },
  { id: 'Be-xjqSJLc8', ad: 'Makina',                    sanatci: 'Emir',                bas: 5, dil: 'tr', tur: 'rap' },
  { id: '5qZQEq_C3vc', ad: 'Numb',                      sanatci: 'Linkin Park',         bas: 5, dil: 'en', tur: 'rock' },
  { id: 'zfkzSJHKdhg', ad: 'Dudu',                      sanatci: 'Tarkan',              bas: 5, dil: 'tr', tur: 'pop' },
  { id: '-eGM0IJc70Y', ad: 'Bring Me To Life',          sanatci: 'Evanescence',         bas: 5, dil: 'en', tur: 'rock' },
  { id: 'pTYIf2pkxzQ', ad: 'Nothing Else Matters',      sanatci: 'Metallica',           bas: 5, dil: 'en', tur: 'rock' },
  { id: 't8xAsZQ_DbY', ad: 'Hanımefendi',               sanatci: 'Motive',              bas: 5, dil: 'tr', tur: 'rap' },
  { id: 'NfRvbpu1JNY', ad: 'Sonne',                     sanatci: 'Rammstein',           bas: 5, dil: 'en', tur: 'rock' },
  { id: 'MX7FSAnRPug', ad: 'Loser',                     sanatci: 'Tame Impala',         bas: 5, dil: 'en', tur: 'pop' },
  { id: 'l8u2bq6x5_4', ad: 'Yarasalar',                 sanatci: 'Ati242',              bas: 5, dil: 'tr', tur: 'rap' },
  { id: 'hsCbNUn6Wu4', ad: 'Ait Hissetmiyorum',         sanatci: 'Ati242',              bas: 5, dil: 'tr', tur: 'rap' },
  { id: 'LZnXSIQdvhs', ad: 'Ara Beni Lütfen',           sanatci: 'Kenan Doğulu',        bas: 5, dil: 'tr', tur: 'pop' },
  { id: 'LwU9e4dWgUM', ad: 'En Baba Rüzgarda Yanar Ateş', sanatci: 'Yung Ouzo',         bas: 5, dil: 'tr', tur: 'rap' },
  { id: '-5qqrMu_AZc', ad: "Gangsta's Paradise",        sanatci: 'Coolio ft. L.V.',     bas: 5, dil: 'en', tur: 'rap' },
  { id: 'UP2E-0-cN_U', ad: 'Bak',                       sanatci: 'Pilli Bebek',         bas: 5, dil: 'tr', tur: 'rock' },
  { id: 'GVQON-muEFc', ad: 'Salvatore',                 sanatci: 'Lana Del Rey',        bas: 5, dil: 'en', tur: 'pop' },
  { id: 'mtHecFgQAoM', ad: 'Aynalı Kemer',              sanatci: 'Barış Manço',         bas: 5, dil: 'tr', tur: 'rock' },
  { id: 'Ucmo6hDZRSY', ad: 'Self Control',              sanatci: 'Laura Branigan',      bas: 5, dil: 'en', tur: 'pop' },
  { id: 'olXsENyku-s', ad: 'Hot',                       sanatci: 'INNA',                bas: 5, dil: 'en', tur: 'pop' },
  { id: '702VQC2OlqU', ad: 'Dünyanın Sonuna Doğmuşum',  sanatci: 'maNga',               bas: 5, dil: 'tr', tur: 'rock' },
];
