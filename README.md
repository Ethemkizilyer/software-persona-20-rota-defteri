# Rota Defteri

Gezilecek yerleri kaydetmek ve ziyaret durumunu takip etmek için geliştirilmiş tek sayfalı web uygulaması. Yer adı, şehir ve kısa not ile kayıt oluşturabilir; kayıtları düzenleyebilir, silebilir, arayabilir ve ziyaret edildi olarak işaretleyebilirsiniz.

**Kaynak kod:** https://github.com/Ethemkizilyer/software-persona-20-rota-defteri  
**Canlı yayın:** Netlify veya muadili yayına alındıktan sonra eklenecek.

## Çalıştırma

```bash
npm ci
npm run dev
```

Üretim çıktısı `npm run build` ile `dist/` klasörüne alınır; yerel önizleme `npm run preview` ile açılır. Uygulama verileri tarayıcı LocalStorage alanında saklanır.

## Teknik yapı

- React ve Vite
- Responsive arayüz ve saf CSS
- `src/Pages`: sayfa düzeni ve uygulama durumu
- `src/Components`: tekrar kullanılabilir form ve yer kartı
- `src/interfaces`: kayıt modeli ve LocalStorage yardımcıları

Hesap, sunucu veya harita servisi kullanılmaz. Bu tercih uygulamanın kurulum gerektirmeden çalışmasını ve örnek verilerin tarayıcıda kalmasını sağlar.
