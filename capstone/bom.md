# Başlangıç BOM — Revizyon 0.3

Bu BOM eğitim prototipi için ön seçimdir. "Ön seçim" statüsü, footprint/land pattern, güncel datasheet, tolerans, derating, termal ve tedarik incelemesi tamamlandı demek değildir.

| RefDes | Fonksiyon | Ön seçim / değer | Durum ve açık kontrol |
|---|---|---|---|
| J1 | DC giriş | 9–16 V DC uyumlu kilitli konnektör | Akım, pinout, kablo ve mekanik seçilecek |
| F1 | Giriş sigortası | TBD | Sürekli akım, açma eğrisi ve kesme kapasitesi hesaplanacak |
| Q1 | Ters polarite | MOSFET topolojisi TBD | VDS, RDS(on), SOA, gate clamp ve termal |
| D1 | Giriş TVS | TBD | Transient dalga şekli/kaynak empedansı olmadan seçilemez |
| U1 | 3.3 V buck | TI TPS54202 | 4.5–28 V, 2 A sınıfı; ön hesap 100 kΩ/22.1 kΩ; 15 µH nominal endüktör ön seçimi; kart hedefi 1 A |
| L1 | Buck endüktör | 15 µH nominal ön seçim (±20% alt sınır 12 µH) | 2 A köşe koşulunda minimum current-limit marjı dar; Isat, Irms, DCR ve kayıp exact MPN ile doğrulanacak |
| CIN | Giriş kapasitörü | ≥10 µF seramik + opsiyonel 100 nF | Gerilim sınıfı transient clamp'e göre kesinleşecek |
| CBOOT | Bootstrap | 100 nF | BOOT-SW pinlerine yakın |
| COUT | Buck çıkış | 2 × 22 µF, 10 V X7R geçici aday | 3.3 V bias/tolerans/sıcaklık/yaşlanma sonrası efektif COUT ≥33 µF hedefi; exact MPN açık |
| CFF | Feedback feed-forward | 47–56 pF C0G başlangıç adayı | TI Eq. 16; exact COUT/loop-stability ile doğrulanmadan kesinleşmez |
| U2 | Ana MCU | ST STM32G0B1RBT6, LQFP64 | Pin mux, boot, debug ve paket kodu doğrulanacak |
| U3 | RS-485 PHY | TI THVD1450 | 3.3 V uyum, DE/RE, bus yükü ve koruma doğrulanacak |
| D2 | RS-485 koruma | TBD | Bus gerilimi, ESD, kapasitans ve clamp koordinasyonu |
| RTERM | Hat terminasyonu | 120 Ω yalnızca konfigüre edilebilir opsiyon | Sadece fiziksel bus uçlarında |
| U4 | Wi-Fi/BLE modül | Espressif ESP32-C3-MINI-1U | 3.0–3.6 V; 0.5 A sağlayabilen besleme; anten/keep-out |
| J4 | RF anten | Modül U.FL/IPEX + koaksiyel pigtail | Anten MPN, kablo kaybı ve mating-cycle |
| J5 | RF test kuponu | Bağımsız 50 Ω kupon | Stack-up üretici verisiyle hesaplanacak |
| J3 | MCU debug | SWD header | VTref, GND, SWDIO, SWCLK, NRST |
| U5 | USB-UART | TBD | İhtiyaca göre; 3.3 V lojik ve USB ESD |
| CDEC | IC decoupling | Datasheet'e göre | Her IC pin grubu yakınında |
| TP* | Test noktaları | VIN, +3V3, GND, reset, UART, RS-485 | Erişim ve prob aralığı kontrolü |

Ön tasarım değerleri ve hesaplar için [power-design-calculations.md](power-design-calculations.md) dosyasına bakın. Değerler KiCad şematiğine aktarılmadan önce güncel üretici datasheet'i ve gerçek yük bütçesiyle tekrar kontrol edilmelidir.

## BOM release kapıları
- [ ] Kesin MPN, üretici ve paket kodu
- [ ] Footprint/land pattern datasheet ile doğrulandı
- [ ] Alternatif/ikinci kaynak ve tedarik riski
- [ ] Sıcaklık ve derating kontrolü
- [ ] Mutlak maksimum ve transient koordinasyonu
- [ ] Montaj/termal/DFM kontrolü
- [ ] Şematik, PCB ve BOM revizyonları eşleşiyor
