# Şematik Bağlantı Planı

**Durum:** Fonksiyonel bağlantı tanımı; henüz KiCad şematiği veya elektriksel netlist değildir. MCU pin numaraları, tüm pasif değerler ve footprint'ler pin-mux/land-pattern incelemesinden sonra atanacaktır.

## 1. Güç girişi ve regülatör

| Blok | Giriş | Çıkış / bağlantı | Tasarım notu |
|---|---|---|---|
| J1 | 9–16 V DC, GND | VIN_RAW, GND | Konnektör akımı ve pinout doğrulanmalı |
| F1/Q1/D1 | VIN_RAW | VIN_PROTECTED | Sigorta, ters polarite ve TVS koordinasyonu açık |
| U1 TPS54202 | VIN_PROTECTED, GND | SW → L1 → +3V3 | 3.3 V feedback; detay power-design-calculations.md |
| U1 FB | +3V3 bölücü | FB | 100 kΩ / 22.1 kΩ ön seçim |
| U1 CFF | VOUT–FB, R_TOP'a paralel | Feed-forward | 47–56 pF C0G aday; exact değer loop-stability incelemesine bağlı |
| U1 BOOT | BOOT | 100 nF → SW | IC'ye çok yakın |
| TP1/TP2 | +3V3/GND | Test noktaları | Ölçüm probu için erişilebilir |

## 2. MCU — STM32G0B1RBT6

- Tüm VDD/VDDA pinleri üretici önerisine göre beslenir ve decoupling yapılır.
- Her besleme pin grubu yakınında datasheet önerisine uygun bypass; kapasitör GND dönüşü kısa.
- NRST, BOOT konfigürasyonu, SWDIO, SWCLK, GND ve hedef gerilim debug header'a çıkarılır.
- UART1 (veya uygun alternate-function UART) RF modül haberleşmesine ayrılır.
- Başka bir UART RS-485 PHY'ye ayrılır.
- Kullanılmayan pinler datasheet ve firmware ihtiyacına göre tanımlanır; rastgele açık bırakılmaz.
- Kesin MCU pinleri, LQFP64 pinout ve alternate-function tablosu üzerinden KiCad sembolünde tek tek doğrulanmalıdır.

## 3. RF modül — ESP32-C3-MINI-1U

- +3V3 ve GND besleme; modülün önerilen yerel bypass'ı.
- STM32 UART_TX → ESP_RX; STM32 UART_RX ← ESP_TX.
- Ortak GND referansı.
- EN/CHIP_EN ve boot/strap pinleri üretici boot konfigürasyonuna göre tasarlanır.
- U.FL anten portu 50 Ω RF bağlantısı ile uygun antene gider.
- RF modülün kendi U.FL portu ile harici bağımsız 50 Ω test kuponu aynı RF yolu değildir. Kupon yalnızca VNA/empedans eğitimi içindir.
- Modül keep-out, anten kablosu ve çevre metal/şasi açıklıkları üretici mekanik/RF tavsiyesine göre belirlenir.

## 4. RS-485 — THVD1450

- +3V3, GND ve datasheet decoupling.
- STM32 UART_TX → DI.
- RO → STM32 UART_RX.
- MCU GPIO → DE ve /RE kontrolü (uygun lojik birleştirme kararı şematikte gösterilmeli).
- A/B → saha konnektörü J2.
- Hat sonlandırması yalnızca fiziksel bus uçlarında uygulanır; kart her kurulumda uç nokta olmayabilir. 120 Ω jumper/konfigürasyon seçeneği değerlendirilsin.
- Bias ağı yalnızca bus mimarisi, sürücü fail-safe özellikleri ve toplam yük hesabı sonrası seçilsin.
- Harici ESD/surge koruması konnektöre yakın yerleştirilsin; parça kapasitansı ve clamp gerilimi veri hızı/hat gerilimiyle uyumlu olmalı.

## 5. Servis ve test

- SWD: VTref, GND, SWDIO, SWCLK, NRST.
- USB-UART köprüsü kullanılacaksa 3.3 V lojik seviyesi ve TX/RX yönü doğrulanır.
- Test noktaları: VIN_PROTECTED, +3V3, GND, MCU_RESET, RS485_A/B, RF_EN.
- UART header ve SWD header aynı pinleri çakıştırmamalı.

## 6. ERC öncesi kontrol

- [ ] Güç giriş/çıkış pin tipleri ve power flags doğru.
- [ ] Her IC besleme pinine doğru net bağlandı.
- [ ] MCU pin-mux çakışması yok.
- [ ] Boot/strap pinleri reset anında geçerli seviyede.
- [ ] RS-485 DE/RE reset davranışı güvenli.
- [ ] RF modül besleme kapasitesi ve yerel bypass yeterli.
- [ ] Test noktaları ve konektör pin 1 yönleri işaretlendi.
- [ ] Footprint'ler üretici land pattern'iyle karşılaştırıldı.

**Uyarı:** Bu belge bağlantı niyetini tanımlar. KiCad ERC, PCB DRC ve netlist karşılaştırması yapılmadan elektriksel olarak tamamlanmış şematik sayılmaz.
