# Sistem Gereksinimleri

**Belge durumu:** Eğitim projesi başlangıç gereksinimleri — Rev 0.2. Sayısal değerler geçici eğitim hedefleridir; gerçek ürün veya askeri standart gereksinimi değildir.

## 1. Amaç ve kullanım
Laboratuvar/masaüstü ortamında mikrodenetleyici kontrolü, RS-485 kablolu haberleşme ve hazır 2.4 GHz RF modül entegrasyonunu gösteren 4 katmanlı bir eğitim PCB'si tasarlamak.

## 2. Elektriksel gereksinimler
| ID | Gereksinim | Başlangıç hedefi | Doğrulama |
|---|---|---|---|
| SYS-001 | Ana besleme | 9–16 V DC | 9/nominal/16 V güç kaynağı testi |
| SYS-002 | Ters polarite | Hatalı bağlantıda kart hasarı olmamalı | Tasarım incelemesi ve akım sınırlı test |
| SYS-003 | Transient | Tanımlanmış giriş transient zarfına göre koruma | Hesap ve tanımlı darbe testi |
| SYS-004 | Mantık beslemesi | 3.3 V regüle ray | DMM, ripple ve yük adımı |
| SYS-005 | Kontrol | STM32G0B1RBT6 ön seçimi | Pin-mux/datasheet incelemesi |
| SYS-006 | Kablolu haberleşme | Yarı çift yönlü RS-485 | Loopback/kablo testi |
| SYS-007 | Servis | SWD ve USB-UART opsiyonu | Programlama/konsol testi |
| SYS-008 | Kablosuz | ESP32-C3-MINI-1U 2.4 GHz Wi-Fi/BLE | Modül ve anten bağlantı kontrolü |
| SYS-009 | Durum göstergesi | Güç ve en az iki durum LED'i | Fonksiyon testi |
| SYS-010 | Hat koruması | RS-485 hatlarında uygun ESD/TVS | Şematik inceleme ve uygun laboratuvar testi |
| SYS-011 | RF eğitim kuponu | Modülden bağımsız 50 Ω test kuponu | Üretici stack-up hesabı ve VNA/TDR planı |

## 3. PCB ve mekanik
| ID | Gereksinim | Başlangıç hedefi |
|---|---|---|
| PCB-001 | Kart boyutu | Yerleşime göre belirlenecek |
| PCB-002 | Katman | 4 katman başlangıç önerisi |
| PCB-003 | Referans düzlemi | Kritik sinyaller altında kesintisiz GND |
| PCB-004 | RF kuponu | Gerçek stack-up ile kontrollü empedans |
| PCB-005 | Konnektörler | Güç, RS-485, debug ve RF fiziksel olarak ayrılmış |
| PCB-006 | Üretilebilirlik | Seçilen üretici DFM kabiliyetlerine uygun |

## 4. Güvenilirlik ve tasarım kısıtları
- Tüm parçalar veri sayfası çalışma koşulları, mutlak maksimum değerleri ve derating ile seçilir.
- Regülatör, TVS, MOSFET ve konnektörlerde transient ve termal sınırlar incelenir.
- Kritik hatlarda test noktaları sağlanır.
- BOM, şematik, PCB ve üretim dosyaları aynı revizyon altında tutulur.
- RF performansı yalnızca empedans hesabıyla garanti edilmiş sayılmaz.

## 5. Kapsam dışı
- Uçak/araç/saha entegrasyonu
- Yüksek güçlü RF verici veya PA tasarımı
- Silah, hedefleme veya operasyonel askeri işlevler
- Çevresel/EMC sertifikasyonu veya askeri standarda uygunluk iddiası
- Güvenlik-kritik kontrol

## 6. Açık kararlar
Giriş transient zarfı, RS-485 baud rate/kablo uzunluğu, anten ve U.FL kablosu, çevresel sıcaklık, PCB üreticisi stack-up ve nihai BOM parça numaraları henüz dondurulmamıştır.
