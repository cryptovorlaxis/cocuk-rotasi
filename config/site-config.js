/**
 * ============================================================================
 * ÇOCUK ROTASI — MERKEZİ SİTE YAPILANDIRMASI (0–6 YAŞ STRATEJİSİ)
 * ============================================================================
 * Tüm sosyal medya bağlantıları, iletişim bilgileri, yasal metin alanları
 * ve gelecek içerik platformu taksonomisi bu dosyadan tek merkezden yönetilir.
 */
window.COCUK_ROTASI_CONFIG = {
  brand: {
    name: "Çocuk Rotası",
    slogan: "0–6 Yaş Bebek ve Çocuk Gelişim Rehberi",
    heroSlogan: "Minik Adımlar, Büyük Keşifler.",
    subSlogan: "Bebeklikten okul öncesi döneme uzanan gelişim yolculuğu.",
    ageRange: "0–6 Yaş",
    domain: "cocukrotasi.com.tr",
    siteUrl: "https://cocukrotasi.com.tr",
    locale: "tr-TR",
  },

  /**
   * Resmi Sosyal Medya Kanalları
   */
  social: {
    instagram: {
      handle: "@cocukrotasi.tr",
      url: "https://instagram.com/cocukrotasi.tr",
      isConfigured: true,
    },
    youtube: {
      handle: "@cocukrotasi_tr",
      url: "https://www.youtube.com/@cocukrotasi_tr",
      isConfigured: true,
    },
    facebook: {
      handle: "facebook.com/cocukrotasi",
      url: "https://www.facebook.com/cocukrotasi/",
      isConfigured: true,
    },
  },

  /**
   * İletişim ve Yasal Bilgilendirme Alanları
   */
  legal: {
    companyName: "Çocuk Rotası",
    contactEmail: "cocukrotasi.iletisim@gmail.com",
    dataController: "Çocuk Rotası Dijital Yayın Platformu Yönetimi",
    lastUpdated: "2026",
  },

  /**
   * 0–6 Yaş İçerik Mimarisi (Gelecek İçerik Kütüphanesi Slug Yapısı)
   */
  taxonomy: {
    ageGroups: [
      { id: "0-12-ay", range: "0–12 Ay", title: "Bebeklik Dönemi", stage: "bebeklik", status: "coming-soon" },
      { id: "12-24-ay", range: "12–24 Ay", title: "İlk Keşifler", stage: "bebeklik", status: "coming-soon" },
      { id: "24-36-ay", range: "24–36 Ay", title: "Erken Çocukluk", stage: "erken-cocukluk", status: "coming-soon" },
      { id: "3-4-yas", range: "3–4 Yaş", title: "Sosyal Keşif", stage: "okul-oncesi", status: "coming-soon" },
      { id: "4-5-yas", range: "4–5 Yaş", title: "Öğrenme ve Gelişim", stage: "okul-oncesi", status: "coming-soon" },
      { id: "5-6-yas", range: "5–6 Yaş", title: "Okula Hazırlık", stage: "okul-oncesi", status: "coming-soon" },
    ],
    developmentAreas: [
      { id: "fiziksel-motor-gelisim", title: "Fiziksel ve Motor Gelişim", status: "coming-soon" },
      { id: "bilissel-gelisim", title: "Bilişsel Gelişim", status: "coming-soon" },
      { id: "dil-ve-konusma-gelisimi", title: "Dil ve Konuşma Gelişimi", status: "coming-soon" },
      { id: "sosyal-ve-duygusal-gelisim", title: "Sosyal ve Duygusal Gelişim", status: "coming-soon" },
      { id: "uyku-ve-davranis", title: "Uyku ve Davranış", status: "coming-soon" },
      { id: "oyun-ve-ogrenme", title: "Oyun ve Öğrenme", status: "coming-soon" },
      { id: "oz-bakim-becerileri", title: "Öz Bakım Becerileri", status: "coming-soon" },
      { id: "okul-oncesi-gelisim", title: "Okul Öncesi Gelişim", status: "coming-soon" },
    ],
  },

  /**
   * Gelecek Platform Modülleri
   */
  features: {
    monthByMonthBabyGuide: false,
    ageBasedChildGuide: false,
    developmentalMilestones: false,
    topicArticles: false,
    youtubeArchive: false,
    animatedEducation: false,
    parentGuides: false,
    pdfDownloads: false,
  },
};
