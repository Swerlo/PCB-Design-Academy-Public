# Firmware ve Arayüz Kontrol Tanımı

Bu belge donanım-firmware arayüz sözleşmesinin başlangıç sürümüdür. Kesin pin atamaları şematikte ve firmware konfigürasyonunda birlikte dondurulacaktır.

## 1. Sorumluluk dağılımı

- STM32G0B1RBT6: ana kontrol, sistem durum makinesi, RS-485 protokol yönetimi ve RF modül kontrolü.
- ESP32-C3-MINI-1U: Wi-Fi/BLE haberleşme alt modülü.
- THVD1450: fiziksel RS-485 katmanı.

## 2. UART bağlantı sözleşmesi

| Sinyal | Yön | Tanım |
|---|---|---|
| MCU_RF_TX | STM32 → ESP32 | UART veri gönderme |
| MCU_RF_RX | ESP32 → STM32 | UART veri alma |
| MCU_RS485_TX | STM32 → THVD1450 DI | RS-485 gönderme |
| MCU_RS485_RX | THVD1450 RO → STM32 | RS-485 alma |
| RS485_DE | STM32 → PHY | Sürücü enable |
| RS485_nRE | STM32 → PHY | Alıcı enable; aktif seviye veri sayfasına göre |

UART baud rate, parity, stop bit, timeout ve framing protokolü uygulama gereksinimiyle belirlenir; bu aşamada keyfi sabit değer atanmaz.

## 3. Güç açılış ve reset sırası

1. 3.3 V rayı geçerli aralığa ulaşır.
2. STM32 resetten çıkar ve güvenli GPIO durumlarını kurar.
3. RS-485 sürücüsü varsayılan olarak bus'ı sürmeyecek durumda tutulur.
4. RF modül enable/boot pinleri üretici önerisine göre yönetilir.
5. Haberleşme hazır olunca modül durum mesajı ve watchdog gözetimi başlar.

## 4. Hata durumları

- RF modül cevap vermiyor: timeout, sınırlı yeniden başlatma ve hata kaydı.
- RS-485 bus meşgul: tekrar deneme ve backoff stratejisi.
- Brownout/reset: çıkışlar güvenli duruma alınır, sebep kaydedilir.
- Firmware güncelleme: servis/debug arayüzü fiziksel erişim ve yetkilendirme gerektirir.

## 5. Firmware güvenlik ve bakım

- Üretim debug erişimi politikası açıkça tanımlanır.
- Bootloader ve firmware update doğrulama yaklaşımı seçilir.
- Sürüm bilgisi ve hata kayıtları erişilebilir olmalıdır.
- RF modülün kendi firmware'i ve STM32 firmware'i ayrı sürümlenir.
- Bu eğitim prototipinde kriptografik güvenlik veya güvenli boot uygulanmış olduğu iddia edilmez; istenirse ayrı gereksinim ve tehdit modeli hazırlanmalıdır.

## 6. Donanım test noktaları

- RF UART TX/RX
- RS-485 UART TX/RX, DE ve /RE
- MCU NRST ve SWD
- RF_EN/CHIP_EN
- +3V3, VIN_PROTECTED ve GND
