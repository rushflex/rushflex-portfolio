<div align="center">

# ⚡ RushFlex Portfolio

**Neon cyberpunk kişisel portfolyo sitesi — saf HTML, CSS ve JavaScript. Sıfır bağımlılık.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/tr/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/tr/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/tr/docs/Web/JavaScript)
[![Bağımlılık](https://img.shields.io/badge/bağımlılık-0-00F0FF?style=for-the-badge&labelColor=0D1117)](#)
[![Lisans](https://img.shields.io/badge/lisans-MIT-FF2BD6?style=for-the-badge&labelColor=0D1117)](LICENSE)

[🌐 Canlı Demo](https://rushflex.github.io/rushflex-portfolio/) · [🐙 GitHub](https://github.com/rushflex/rushflex-portfolio) · [👤 Profil](https://github.com/rushflex)

<img src="ekran-goruntusu.png" alt="RushFlex Portfolio ekran görüntüsü" width="100%" />

</div>

## ✨ Neler var?

- **Neon cyberpunk tasarım** — koyu uzay arka planı, cam efektli kartlar, cyan / magenta / mor vurgular
- **Animasyonlu hero** — daktilo efekti, sırayla değişen terminal komutları, nabız gibi atan rozet
- **Kod kartı** — JavaScript renklendirmeli, hafif eğik cam kod penceresi
- **Hakkımda & bilgi kartları** — rol, odak, durum ve yakıt bilgileri
- **Teknoloji cephaneliği** — Frontend, Backend & Araçlar, Tasarım & Ekstra olmak üzere üç grup
- **Filtreli proje ızgarası** — Tümü / Web / Kütüphane / Minecraft / Masaüstü; 13 gerçek proje
- **Kart üzerinde neon ışık takibi** — imleci takip eden yumuşak parlama efekti
- **Scroll animasyonları** — görünüme giren bölümler yumuşakça yükselir
- **Mobil uyumlu** — hamburger menü, tek sütun düzenler, dokunmatik dostu butonlar
- **Erişilebilirlik** — anlamsal HTML, `aria` etiketleri, klavye odak halkaları, "içeriğe geç" bağlantısı
- **Hareket azaltma desteği** — `prefers-reduced-motion` açıkken animasyonlar durur
- **Bağımlılık yok** — build aracı, framework ya da paket yöneticisi gerekmez

## 🚀 Canlıda

**https://rushflex.github.io/rushflex-portfolio/**

GitHub Pages üzerinde barındırılır. Her `main` push'unda otomatik yayınlanır.

## 🖥️ Yerelde çalıştırma

Kurulum gerekmez. `index.html` dosyasına çift tıkla ya da basit bir sunucu başlat:

```bash
# Python 3
python -m http.server 8080

# Node.js (npx)
npx serve .
```

Ardından `http://localhost:8080` adresini aç.

## 🗂️ Dosya yapısı

```
rushflex-portfolio/
├── index.html              # Ana sayfa (hero, hakkımda, yetenekler, projeler, iletişim)
├── assets/
│   ├── css/style.css       # Tüm tema, bileşenler ve responsive kurallar
│   ├── js/main.js          # Daktilo, filtreler, menü, reveal, ışık takibi
│   └── img/                # Favicon ve sosyal önizleme görseli
├── ekran-goruntusu.png     # README için ekran görüntüsü
├── LICENSE                 # MIT
└── README.md
```

## 🛠️ Özelleştirme

### Bilgilerini değiştirme

- **Hero, hakkımda, iletişim:** `index.html` içindeki ilgili metinler.
- **Daktilo cümleleri:** `assets/js/main.js` → `phrases` dizisi.
- **Terminal komutları:** `assets/js/main.js` → `commands` dizisi.
- **Projeler:** `index.html` → `#project-grid` içindeki `<article class="project" data-category="...">` kartları.
- **Filtreler:** `data-filter` değerleri kartlardaki `data-category` ile aynı olmalı (`web`, `kutuphane`, `minecraft`, `masaustu`).

### Renkler

Tüm renkler `assets/css/style.css` başındaki `:root` değişkenlerinden yönetilir:

```css
:root {
  --bg: #070a12;
  --cyan: #00f0ff;
  --pink: #ff2bd6;
  --violet: #7c3aed;
  --text: #e6edf3;
  --muted: #93a1b8;
}
```

Bir değeri değiştirdiğinde arka plan ışıkları, butonlar, kart kapakları ve rozetler dahil tüm sayfa uyum sağlar.

### Yeni proje kartı ekleme

```html
<article class="project glow-card reveal" data-category="web">
  <div class="project__cover cover--portfolio" aria-hidden="true">
    <span class="project__glyph">&lt;/&gt;</span>
    <span class="project__cat">Web</span>
  </div>
  <div class="project__body">
    <h3 class="project__title">Proje Adı</h3>
    <p class="project__desc">Kısa açıklama.</p>
    <ul class="project__tags"><li>HTML</li><li>CSS</li><li>JS</li></ul>
    <div class="project__links">
      <a href="https://demo-adresi" target="_blank" rel="noopener">Canlı Demo <span aria-hidden="true">↗</span></a>
      <a href="https://github.com/rushflex/proje" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>
    </div>
  </div>
</article>
```

Yeni bir kapak gradyanı için `style.css` içine `.cover--yeni { background-image: linear-gradient(...); }` ekle. Proje sayısı otomatik güncellenir.

## 🧪 Teknik notlar

- Harici bağımlılık yalnızca Google Fonts (Chakra Petch, Inter, JetBrains Mono). İnternet yoksa sistem yazı tiplerine düşer.
- JavaScript tamamen `defer` ile yüklenir; JS kapalıyken de içerik görünür kalır (`.js` sınıfı ile reveal gizlenir).
- Tüm dış bağlantılarda `target="_blank" rel="noopener"` kullanılır.
- `file://` üzerinden de sorunsuz açılır; GitHub Pages ve herhangi bir statik sunucuyla uyumludur.

## 📄 Lisans

[MIT](LICENSE) © 2026 [Rush Flex](https://github.com/rushflex)
