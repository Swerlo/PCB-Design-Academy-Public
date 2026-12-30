# PCB Tasarım Akademisi

**Engineering Workbench** — Türkçe, mobil öncelikli PCB mühendisliği eğitim platformu.

PCB temellerinden KiCad, stack-up, kontrollü empedans, sinyal bütünlüğü (SI), güç bütünlüğü (PI), EMC/EMI, kablo ve konnektörler ile RF/mikrodalga tasarımına uzanan uygulamalı bir öğrenme programı.

## Eğitim içeriği

- **18 ders modülü:** 12 temel + 6 ileri seviye
- **11 laboratuvar:** şematik/ERC, footprint doğrulama, routing, stack-up, SI/PI, EMC, RF ve bring-up
- **Bitirme projesi (capstone):** modüler gömülü kontrol ve arayüz kartı
- Öğrenme yol haritası ve teknik sözlük

İçerik: [docs](docs/), [labs](labs/), [capstone](capstone/).

## Yerel geliştirme

Gereksinim: Node.js 22 veya üzeri.

```bash
npm install
npm run dev
```

Üretim derlemesi ve önizleme:

```bash
npm run build
npm run preview
```

Kontroller:

```bash
npm run typecheck
npm run test:e2e
```

## Mühendislik notu

Bitirme projesi eğitim amaçlı bir ön tasarımdır. 9–16 V DC giriş, 3.3 V rayı, STM32G0B1RBT6, ESP32-C3-MINI-1U, THVD1450 ve TPS54202 ön adaylardır. Dört katmanlı stack-up varsayımı üretici verisiyle doğrulanmalıdır. Henüz tamamlanmış KiCad şematiği, PCB layout, ERC/DRC kanıtı, Gerber veya üretime hazır paket bulunduğu iddia edilmez.

## Mühendislik ilkeleri

1. Tasarım kararlarını gereksinim, datasheet revizyonu, hesap veya test kanıtına bağla.
2. Varsayımları, riskleri ve açık maddeleri görünür tut.
3. Simülasyon, ölçüm ve üretici onayını birbirinden ayır.
4. Ölçülmemiş sonuçları doğrulanmış gibi sunma.
5. Uygulanabilir standartların sürümünü ve kapsamını proje gereksinimlerine göre belirle.

Eğitim materyali; gerçek ürün için bağımsız tasarım incelemesi, güvenlik analizi, üretici DFM/CAM onayı ve uygun çevresel/EMC testlerinin yerini almaz.

## Güvenlik

Güvenlik açığı bildirimleri için [SECURITY.md](SECURITY.md) dosyasına bakın. Gerçek erişim belirteçleri, parolalar, özel anahtarlar veya kişisel veriler hiçbir zaman kaynak koduna eklenmemelidir.
