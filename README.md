# 🌿 CiftcimPlus — Proje Pazarı

**Çok Fonksiyonlu Modern Tarım Uygulaması** projesinin model ve veri seti envanterini gösteren statik web sayfası.

🌐 **Canlı sayfa:** https://hsyntinaztepe.github.io/ciftcimplus-pazar/

## 📊 İçerik

### 🌿 Bitki Tanıma (1.706 tür)
- **EfficientNetV2-M classifier** — Merged Dataset (GBIF + Plantnet + iNetAg)
- Val Top-1: **66.73%**
- Tıklanabilir tam tür listesi (arama destekli)

### 🔬 Hastalık Tespiti (12 bitki)

**🍎 Meyveler:**
| Bitki | Model | mAP@50 |
|---|---|---:|
| Elma | YOLOv8N classifier + UNet | 96.57% (Top-1) |
| Çilek | YOLOv8M | 0.931 |
| Üzüm | YOLOv8N | 0.606 |
| Zeytin | EfficientNet-B4 | 0.973 (F1) |
| Limon & Portakal | YOLOv8M (birleşik) | 0.921 |

**🥬 Sebzeler & Tahıllar:**
| Bitki | Model | mAP@50 |
|---|---|---:|
| Domates | YOLOv8M | **0.978** 🏆 |
| Mısır | YOLOv8M | 0.972 |
| Patates | YOLOv8N | 0.872 |
| Buğday | YOLOv8M | 0.737 |
| Pirinç | YOLOv8M | 0.631 |
| Hardal | YOLOv8L | 0.595 |

## 🛠️ Teknoloji

- **HTML / CSS / Vanilla JavaScript** — Framework yok, hızlı
- **Responsive** — Desktop, tablet, mobil (380px ve üstü)
- **Modal** — 1.706 tür için aranabilir tam liste
- **Font:** Nunito (Google Fonts)

## 📁 Dosyalar

```
ciftcimplus-pazar/
├── index.html              # Ana sayfa
├── style.css               # Stil (yeşil tema #76C588)
├── script.js               # Kart render + modal logic
├── data.js                 # 12 bitki + 1 tanıma modeli verisi
├── species_data.js         # 1.706 bitki türü (ID + Latince + Türkçe)
├── bitki_ceviriler_tam.csv # Kaynak CSV (UTF-8)
└── _build_species_data.py  # CSV → JS dönüştürme script'i
```

## 🚀 Yerel Geliştirme

```bash
# Tarayıcıda direkt aç:
start index.html

# Veya yerel sunucu (CORS sorunları için):
python -m http.server 8080
# http://localhost:8080
```

## 📋 Veri Güncelleme

Yeni bitki türü eklenirse `bitki_ceviriler_tam.csv`'yi güncelle ve:

```bash
python _build_species_data.py
```

## 📄 Lisans

CiftcimPlus projesinin parçası. Veri kaynakları:
- **Roboflow Universe** (CC BY 4.0, MIT)
- **GBIF · Plantnet · iNetAg** — bitki tanıma

---

🌱 Çiftçi dostu tarım teknolojileri — 13 ML modeli, 19 veri seti, 110K+ görüntü
