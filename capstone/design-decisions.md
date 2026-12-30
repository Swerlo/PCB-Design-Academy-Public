# Tasarım Kararları Kaydı (DDR)

| DDR | Konu | Karar / seçenek | Gerekçe ve kanıt | Durum |
|---|---|---|---|---|
| 001 | Kartın amacı | Eğitim amaçlı modüler kontrol ve arayüz kartı | PCB, güç, dijital haberleşme, RF arayüzü ve EMC konularını kapsar | Geçici |
| 002 | Giriş beslemesi | 9–16 V DC başlangıç hedefi | Güç koruma ve regülasyon tasarımını çalışmak için | Geçici |
| 003 | PCB katman sayısı | 4 katman başlangıç varsayımı | GND referansı ve güç/sinyal ayrımı için | Geçici |
| 004 | RF kapsamı | ESP32-C3-MINI-1U modül; PA/verici tasarımı kapsam dışı | Hazır modül ile dijital kontrol, anten bağlantısı ve RF test kuponu çalışılır | Ön seçim |
| 005 | Ana MCU | STM32G0B1RBT6, LQFP64 ön seçimi | USART/SPI/GPIO/SWD gereksinimleri | Ön seçim; pin mux doğrulanacak |
| 006 | RS-485 PHY | TI THVD1450 ön seçimi | 3.3 V sistem ve yarı çift yönlü saha arayüzü | Ön seçim |
| 007 | Ana regülatör | TI TPS54202, 3.3 V çıkış | 4.5–28 V giriş, 2 A sınıfı; üretici datasheet hesapları | Ön seçim; termal doğrulama açık |
| 008 | Feedback bölücü | 100 kΩ / 22.1 kΩ, %1 | 0.596 V tipik referans ile yaklaşık 3.293 V hesaplanır | Hesaplandı; tolerans analizi/test açık |
| 009 | Buck endüktörü | 10 µH başlangıç değeri | TI minimum endüktans hesabı, 16 V giriş ve 2 A varsayımıyla yaklaşık 8.66 µH | Ön seçim; Isat/Irms/DCR seçimi açık |
| 010 | Giriş TVS | Şimdilik parça seçilmedi | Transient dalga şekli ve kaynak empedansı bilinmeden clamp koordinasyonu yapılamaz | Açık |
| 011 | RF ölçüm yapısı | Modülden bağımsız 50 Ω test kuponu | Modülün U.FL anten yolu ile test kuponu birbirinden ayrı tutulur | Mimari kararı |

## Önemli varsayımlar
- 9–16 V, nominal çalışma aralığıdır; transient test seviyesi olarak yorumlanmaz.
- 3.3 V rayı MCU, RS-485 PHY ve RF modülün ortak beslemesidir.
- RF modül için güç kaynağı en az 0.5 A sağlayabilecek şekilde tasarlanır; gerçek eşzamanlı yük bütçesi ayrıca kapanır.
- 4 katman stack-up ve 50 Ω geometri, üretici stack-up verisi alınmadan kesinleştirilmez.
- Hiçbir simülasyon veya fiziksel ölçüm sonucu yapılmış gibi gösterilmez.

## Yeni karar kaydı şablonu
| DDR | Tarih | Konu | Seçenekler | Seçilen karar | Kanıt/risk | Onay |
|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |
