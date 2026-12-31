# Bileşen Seçimi — Revizyon 0.3

## Ön seçim tablosu
| Fonksiyon | Ön seçim | Gerekçe | Kapanması gereken kontrol |
|---|---|---|---|
| Ana MCU | ST STM32G0B1RBT6, LQFP64 | 1.7–3.6 V besleme aralığı; USART/SPI/GPIO/SWD | Sipariş kodu, pin mux, clock, boot ve güç bütçesi |
| 2.4 GHz modül | Espressif ESP32-C3-MINI-1U | 3.0–3.6 V; harici anten konnektörü; güç kaynağı en az 0.5 A sağlayabilmeli | Besleme transient'i, footprint, RF keep-out, anten ve tam sipariş kodu |
| RS-485 PHY | TI THVD1450 | 3–5.5 V yarı çift yönlü PHY; 50 Mbps azami sinyal hızı | DE/RE, gerçek baud rate, bus yükü, terminasyon ve koruma |
| Buck | TI TPS54202 | 4.5–28 V giriş; cihaz 2 A sınıfında; kartın tasarım hedefi 1 A | 15 µH nominal ve efektif COUT ön seçimi; 2 A akım-limit marjı, termal, EMI layout ve güncel alternatif incelemesi |
| Giriş koruma | Fuse + reverse-polarity MOSFET + TVS | Giriş hatası/transient riskleri | Dalga şekli/kaynak empedansı olmadan TVS seçilmez |
| Debug | SWD header; USB-UART TBD | Programlama ve seri konsol | Pinout, lojik seviye ve ESD |
| RF anten | U.FL/IPEX koaksiyel pigtail | Modülün RF çıkışını antene taşır | Anten MPN, kablo kaybı ve mekanik |

## Buck regülatör alternatifi ve açık karar
TI ürün sayfası TPS54202 için daha yeni TPS542021 alternatifini de listeler. Bu nedenle TPS54202 seçimi henüz dondurulmuş değildir. TPS542021; pin uyumluluğu, akım limiti, kontrol/kompanzasyon, termal davranış, EMI ve tedarik koşulları veri sayfası üzerinden karşılaştırılmadan doğrudan ikame edilmeyecektir.

## RF mimari notu
ESP32-C3-MINI-1U, RF transceiver ve Wi-Fi/BLE işlevini kendi modülü içinde barındırır. STM32 ile bağlantı dijital UART/GPIO'dur. U.FL modülün RF anten çıkışıdır; modül ile U.FL arasında kullanıcı PCB'sinde ayrıca RF feedline tasarlanmaz. Ayrı 50 Ω test kuponu yalnızca empedans/VNA eğitimi içindir.

## Güç mimarisi
- 3.3 V rayı STM32, THVD1450 ve ESP32-C3-MINI-1U besler.
- TPS54202 2 A sınıfı regülatör ön seçimidir.
- ESP32 modül veri sayfası beslemenin en az 0.5 A sağlayabilmesini ister; Wi-Fi TX tepe akımları moda göre yaklaşık 290–350 mA seviyesindedir.
- Ön hesap ve pasif seçimi: [power-design-calculations.md](power-design-calculations.md).

## Üretici kaynakları
- [STM32G0B1 datasheet — ST](https://www.st.com/resource/en/datasheet/stm32g0b1rb.pdf)
- [ESP32-C3-MINI-1U — Espressif](https://www.espressif.com/en/module/esp32-c3-mini-1u-en)
- [ESP32-C3-MINI-1 / MINI-1U datasheet v2.3](https://documentation.espressif.com/esp32-c3-mini-1_datasheet_en.pdf) — §1.2, §6.2 ve §6.4
- [THVD14xx datasheet Rev. E](https://www.ti.com/lit/ds/symlink/thvd1450.pdf)
- [TPS54202 datasheet Rev. C](https://www.ti.com/lit/ds/symlink/tps54202.pdf) — Şubat 2026 revizyonu
- [THVD1450 — TI](https://www.ti.com/product/THVD1450)
- [TPS54202 — TI](https://www.ti.com/product/TPS54202)
- [TPS542021 — TI (yeni alternatif)](https://www.ti.com/product/TPS542021)
- [TPS54202 datasheet](https://www.ti.com/lit/ds/symlink/tps54202.pdf)

## Açık maddeler
Kesin parça numaraları, TVS/transient koordinasyonu, MCU pin ataması, RS-485 bias/terminasyon, üretici stack-up ve anten seçimi şematik/PCB dondurulmadan önce doğrulanacaktır.
