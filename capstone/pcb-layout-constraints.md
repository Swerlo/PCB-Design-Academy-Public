# PCB Yerleşim, Stack-up ve Routing Kuralları

**Önerilen başlangıç:** 4 katman. Nihai stack-up, PCB üreticisinin gerçek prepreg/core, bakır kalınlığı, dielektrik sabiti ve empedans kontrol kabiliyetine göre belirlenir.

## 1. Katman önerisi

| Katman | İşlev | Kural |
|---|---|---|
| L1 | Komponentler ve kritik sinyaller | Kısa bağlantılar; RF/clock kritik |
| L2 | Kesintisiz GND referans düzlemi | Kritik sinyaller altında bölünme/yarık yok |
| L3 | Güç dağıtımı ve düşük hızlı sinyaller | +3V3 dağıtımı; geri dönüş yolları korunur |
| L4 | Düşük hızlı sinyaller ve yardımcı routing | GND stitching ve dönüş yolu kontrolü |

Bu tablo bir başlangıç önerisidir, empedans stack-up tarifi değildir. 50 Ω hat genişliği/boşluğu; gerçek üretici stack-up'ı, bakır kalınlığı, solder mask ve hedef empedansa göre field solver/üretici hesabıyla belirlenmelidir.

## 2. Yerleşim bölgeleri

1. Giriş koruma ve buck güç bölgesi: giriş konnektörüne yakın.
2. MCU/dijital kontrol bölgesi: güç anahtarlama düğümünden ve RF anten bölgesinden ayrılmış.
3. RS-485 saha arayüzü: kart kenarına ve saha konnektörüne yakın; koruma elemanları konnektör girişinde.
4. RF modül: U.FL çıkışı ve anten kablosu mekanik olarak erişilebilir; üretici keep-out koşulları korunur.
5. Debug/test: kart üzerinde prob/konnektör erişimi kolay.

## 3. Buck regülatör kritik döngüleri

- VIN bypass kapasitörü, IC VIN/GND pinlerine en yakın yerleşir.
- BOOT kapasitörü BOOT-SW pinlerine yakın.
- SW bakır alanı gereksiz büyütülmez; hassas sinyallerin altından geçirilmez.
- Endüktör ve çıkış kapasitörleri üretici önerisine göre konumlanır.
- FB hattı SW düğümünden ve endüktörden uzak tutulur; kısa ve sessiz referanslıdır.
- Güç akım döngülerinin GND dönüşleri kontrol edilir.
- Termal pad/ground copper ve via sayısı üretici paket/layout önerisine göre uygulanır.

## 4. RF / 2.4 GHz

- ESP32-C3-MINI-1U modülünün U.FL portu, uygun 50 Ω koaksiyel anten kablosuna bağlanır.
- U.FL bağlantı çevresinde mekanik keep-out ve kablo bükülme yarıçapı korunur.
- Modül çevresinde üretici tarafından belirtilen anten/RF keep-out koşulları uygulanır.
- RF hattı gerekiyorsa kısa, kontrollü empedanslı ve kesintisiz referans düzlemi üzerinde olmalıdır.
- RF hattı altından split-plane, slot, via bariyeri hatası veya ani referans değişimi geçirilmez.
- VNA eğitim kuponu, gerçek üretici stack-up'ına göre ayrı bir 50 Ω microstrip/CPWG yapısı olarak tasarlanır. Genişlik/boşluk tahminle verilmez.

## 5. RS-485 ve dış dünya

- A/B diferansiyel hatları birlikte ve mümkün olduğunca eşit çevresel koşullarda yönlendirilir.
- Hat koruma elemanları saha konnektörüne yakın.
- Terminasyon jumper/konfigürasyonla devre dışı bırakılabilir.
- GND/şasi bağlantı stratejisi ürünün izolasyon ve topraklama gereksinimleri netleşmeden kesinleştirilmez.
- Harici kablo ekranı bağlantısı, konektör gövdesi ve PCB şasi referansı sistem seviyesinde tanımlanmalıdır.

## 6. DFM/DFT ve üreticiye gönderim

- Bakır boşluk, minimum iz, delik, annular ring ve solder mask toleransları seçilen üretici kapasitesine göre ayarlanır.
- Test noktaları prob erişimine uygun.
- Polarize konnektör pin 1 ve yön işaretleri silkscreen'de.
- Fiducial, tooling hole, panelizasyon ve montaj yönü üreticiyle teyit edilir.
- Gerber/ODB++ ve drill çıktıları CAM kontrolünden geçirilir.
- BOM, pick-and-place, assembly drawing ve fab drawing aynı revizyon numarasını taşır.

## 7. Tasarım inceleme kontrol listesi

- [ ] Stack-up üretici tarafından teyit edildi.
- [ ] Kritik izlerin empedansı hesaplandı/üretici tarafından onaylandı.
- [ ] L2 referans düzlemi sürekliliği kontrol edildi.
- [ ] Buck hot-loop ve SW alanı gözden geçirildi.
- [ ] RF modül keep-out ve anten kablosu mekanik olarak doğrulandı.
- [ ] RS-485 ESD, terminasyon ve ekran yaklaşımı gözden geçirildi.
- [ ] ERC ve DRC sıfır açıklanamayan hata ile tamamlandı.
- [ ] DFM/CAM raporu kapatıldı.

**Üretim notu:** Bu dosyada örnek iz genişliği veya empedans geometrisi verilmemiştir; üretici stack-up'ı olmadan sayısal geometri vermek yanıltıcı olur.
