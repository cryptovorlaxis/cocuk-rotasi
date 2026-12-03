# Çocuk Rotası — Resmi Marka Web Sitesi (`cocukrotasi.com.tr`)

**Çocuk Rotası** ("0–6 Yaş Bebek ve Çocuk Gelişim Rehberi") için marka renk paletine, `Poppins` tipografisine ve mevcut marka illüstrasyonlarına birebir sadık kalarak geliştirilen çok sayfalı, responsive ve SEO uyumlu dijital marka web sitesi.

---

## 1. Mimari ve Teknoloji Tercihi

Proje ortamında Node.js kurulu olmadığı ve ilk aşamanın sıfır sunucu bağımlılığıyla hızla Vercel'de yayına alınması hedeflendiği için **Modüler Statik Çok Sayfalı Mimari (Semantik HTML5 + Modüler CSS Tasarım Sistemi + Modüler Vanilla JS + Vercel Clean URLs)** tercih edilmiştir:

- **Sıfır build hatası:** Vercel'e GitHub üzerinden bağlandığında ekstra derleme adımı gerekmeden saniyeler içinde yayınlanır.
- **Temiz URL yapısı:** `vercel.json` içindeki `cleanUrls: true` sayesinde `/hakkimizda`, `/iletisim`, `/gizlilik-politikasi`, `/cerez-politikasi`, `/kvkk-aydinlatma-metni`, `/kullanim-kosullari` adresleri `.html` uzantısı olmadan açılır.
- **Büyümeye hazır yapı:** Tasarım tokenları (`styles/tokens.css`), merkezi yapılandırma, 0–6 yaş / 8 gelişim alanı taksonomisi ve özellik bayrakları (`config/site-config.js`) ile sayfa slug'ları ileride Next.js + TypeScript + CMS tabanlı içerik platformuna (ay ay bebek gelişimi, yaşa göre çocuk gelişimi, kilometre taşları, makaleler, YouTube arşivi, PDF rehberler) birebir taşınabilecek şekilde ayrılmıştır.

### Klasör Yapısı

```text
cocuk-rotasi-web/
├── index.html                  # Ana Sayfa (0–6 yaş 6 dönem + 8 gelişim alanı)
├── hakkimizda.html             # Hakkımızda (6 maddelik dengeli yayın yaklaşımı)
├── tibbi-sorumluluk-reddi.html # Tıbbi Sorumluluk Reddi
├── iletisim.html               # İletişim (e-posta & sosyal medya merkezi)
├── gizlilik-politikasi.html    # Gizlilik Politikası
├── cerez-politikasi.html       # Çerez Politikası + canlı tercih yöneticisi
├── kvkk-aydinlatma-metni.html  # KVKK Aydınlatma Metni
├── kullanim-kosullari.html     # Kullanım Koşulları
├── 404.html                    # Özel 404 Sayfası
├── config/
│   └── site-config.js          # Tüm sosyal medya, form ve yasal değişkenler
├── styles/
│   ├── tokens.css              # Marka renkleri, tipografi ve ölçü değişkenleri
│   ├── base.css                # Reset, erişilebilirlik ve ızgara temelleri
│   └── components.css          # Header, Hero, Kartlar, Form, Yasal, Footer
├── scripts/
│   └── main.js                 # Yapılandırma bağlama, mobil menü, çerez yöneticisi
├── assets/
│   ├── logo.png                # Resmi Çocuk Rotası logosu
│   ├── aile-karakterleri.jpg   # Marka kiti aile illüstrasyonu
│   ├── favicon.png             # 64x64 favicon
│   └── apple-touch-icon.png    # 180x180 dokunmatik ikon
├── sitemap.xml                 # XML site haritası
├── robots.txt                  # Arama motoru tarama kuralları
└── vercel.json                 # Vercel temiz URL ve güvenlik başlıkları
```

---

## 2. Yerel Olarak Çalıştırma

Herhangi bir kurulum gerekmez. Klasör içinden iki yöntemle önizleme yapabilirsiniz:

1. **Python yerleşik sunucu ile (önerilen):**
   ```bash
   cd /Users/fevzican/Desktop/cocuk-rotasi-web
   python3 -m http.server 8000
   ```
   Tarayıcıda `http://localhost:8000` adresini açın.
2. **Doğrudan dosya açarak:** `index.html` dosyasına çift tıklayıp tarayıcıda görüntüleyebilirsiniz.

---

## 3. Yayına Almadan Önce Düzenlenmesi Gereken Yer Tutucular

Tüm değişkenler **`config/site-config.js`** dosyasından tek merkezden yönetilir:

| Alan | Mevcut Değer | Açıklama |
| --- | --- | --- |
| `social.instagram` | `@cocukrotasi.tr` (`https://instagram.com/cocukrotasi.tr`) | Resmi Instagram hesabı |
| `social.youtube` | `@cocukrotasi_tr` (`https://www.youtube.com/@cocukrotasi_tr`) | Resmi YouTube kanalı |
| `social.facebook` | `facebook.com/cocukrotasi` (`https://www.facebook.com/cocukrotasi/`) | Resmi Facebook sayfası |
| `legal.contactEmail` | `cocukrotasi.iletisim@gmail.com` | Resmi iletişim e-posta adresi |

> **Önemli Hukuki Not:** Yasal sayfalardaki metinler (Gizlilik, Çerez, KVKK, Kullanım Koşulları) başlangıç taslağıdır. Yayına alınmadan önce işletmenizin gerçek süreçlerine göre bir hukukçu tarafından kontrol edilmelidir.

---

## 4. GitHub + Vercel ile Yayına Alma Rehberi

1. Bu klasörü GitHub'da yeni bir depoya (repository) yükleyin.
2. [vercel.com](https://vercel.com) panelinden **Add New → Project** seçip GitHub deponuzu içe aktarın.
3. **Framework Preset:** `Other` olarak bırakın (Build Command ve Output Directory boş kalmalıdır) ve **Deploy** butonuna tıklayın.
4. Deploy tamamlandığında **Settings → Domains** bölümünden `cocukrotasi.com.tr` ve `www.cocukrotasi.com.tr` alan adlarını ekleyin.
5. Domain sağlayıcınızın DNS panelinde Vercel'in gösterdiği `A` (`@`) ve `CNAME` (`www`) kayıtlarını tanımlayın.
6. Yayına alındıktan sonra Google Search Console'a `https://cocukrotasi.com.tr/sitemap.xml` haritasını gönderin.
