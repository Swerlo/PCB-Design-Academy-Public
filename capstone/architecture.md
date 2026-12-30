# Sistem Mimarisi

## 1. Fonksiyonel blok diyagram
```text
9–16 V DC INPUT
      |
      v
[Input Connector]
      |
      v
[Fuse / Reverse Polarity / TVS]
      |
      v
[Protected VIN]
      |
      v
[TPS54202 Buck — 3.3 V]
      |
      +-------------------+-------------------+
      |                   |                   |
      v                   v                   v
[STM32G0B1 MCU]     [THVD1450 PHY]     [ESP32-C3-MINI-1U]
      |                   |                   |
      | UART              | A/B               | U.FL RF port
      v                   v                   v
[RF Module Control] [RS-485 Connector] [External 2.4 GHz Antenna]

Separate learning structure: independent 50 Ω RF test coupon → VNA/TDR
```

## 2. Güç mimarisi
- Giriş: 9–16 V DC geçici proje hedefi.
- Koruma: sigorta/akım sınırlama + ters polarite MOSFET + TVS. Kesin parça seçimi transient zarfı tanımlanana kadar açık.
- Ana regülatör: TI TPS54202 ile 3.3 V buck ön seçimi.
- 3.3 V rayı: STM32, THVD1450 ve ESP32-C3-MINI-1U beslemesi.
- RF modül beslemesi, Wi-Fi TX anlık akımı ve yerel bypass ihtiyacına göre ölçülerek doğrulanır.

## 3. Kontrol ve haberleşme
- STM32G0B1RBT6 ana kontrolcü.
- STM32 ↔ ESP32-C3-MINI-1U: UART başlangıç arayüzü; pin mux doğrulamasından sonra kesin pin ataması.
- STM32 UART ↔ THVD1450 DI/RO; GPIO ile DE ve /RE kontrolü.
- SWD header: programlama ve hata ayıklama.
- USB-UART köprüsü sonraki aşamada seçilecek.

## 4. RF mimarisi
ESP32-C3-MINI-1U modülü kendi 2.4 GHz RF devresini içerir ve harici anteni U.FL/IPEX üzerinden bağlar. STM32 ile modül arasındaki hat dijital UART/GPIO'dur. Modül U.FL portu ile bağımsız 50 Ω eğitim kuponu aynı sinyal yolu değildir; kupon VNA/empedans eğitimi için ayrı test yapısıdır.

## 5. Başlangıç 4 katman stack-up
| Katman | Kullanım |
|---|---|
| L1 | Bileşenler ve kritik sinyaller |
| L2 | Kesintisiz GND referans düzlemi |
| L3 | Güç dağıtımı ve düşük hızlı sinyaller |
| L4 | Yardımcı sinyaller |

Bu yalnızca katman fonksiyonu önerisidir. Dielektrik kalınlığı, bakır ağırlığı ve 50 Ω hat geometrisi gerçek PCB üreticisiyle belirlenir.

## 6. Yerleşim bölgeleri
1. Giriş koruma: J1'e yakın.
2. Buck: küçük hot-loop; SW düğümü RF ve hassas sinyallerden uzak.
3. MCU: debug ve seri arayüzlere erişilebilir.
4. RS-485: saha konnektörüne yakın; ESD elemanları konnektör girişinde.
5. RF: modül, U.FL kablo çıkışı ve anten keep-out üretici mekanik/RF talimatına göre.

## 7. Açık mimari kararları
- Giriş transient seviyesi ve test standardı.
- RS-485 baud rate, kablo uzunluğu, node sayısı ve terminasyon.
- RF anten tipi, kablo kaybı ve ülke mevzuatı.
- Gerçek PCB üreticisinin stack-up ve empedans kontrol kabiliyeti.
- Kart boyutu, montaj, konektör ve çevresel profil.
