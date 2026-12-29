# Fethi Şahan Hafriyat web sitesi

Sunucu tarafı yoktur. Klasörü olduğu gibi herhangi bir barındırma hizmetine yükleyin; açılış sayfası `index.html`.

## Bilgisayarınızda çalıştırma

- Windows: `baslat.bat` dosyasına çift tıklayın.
- Terminal: `npm start`

Site http://localhost:5500 adresinde açılır, UI/UX sayfası http://localhost:5500/ui-ux/ adresindedir. Sunucu yalnızca bu bilgisayardan erişilir.

TypeScript üzerinde çalışırken ikinci bir terminalde `npm install` ve `npm run watch` çalıştırın, sonra sayfayı yenileyin.

## Dosyalar

- `index.html`: sayfa içeriği (HTML5)
- `css/style.css`: tasarım (CSS3). Renkler dosyanın başındadır.
- `src/main.ts`: etkileşimlerin kaynağı (TypeScript)
- `js/main.js`: `main.ts` dosyasından derlenen JavaScript. Elle düzenlemeyin.
- `img/`, `fonts/`: görseller ve yazı tipleri. `img/logo.png` zeminsiz büyük logodur.
- `sunucu.mjs`, `baslat.bat`: yalnızca yerel çalıştırma içindir, hosting'e yüklemeyin.
- `ui-ux/index.html`: UI/UX tasarım sayfası. Siteden bağlantısı yoktur, yayına almanız gerekmez.

`main.ts` değişirse: `npm install`, sonra `npm run build`.

Alan adı belli olunca `index.html` içindeki `og:image` adresini tam adrese çevirin (https://alanadiniz/img/paylasim.jpg). Paylaşım önizlemesi için gereklidir.
