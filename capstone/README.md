# Capstone — Modüler Gömülü Kontrol ve Arayüz Kartı

Bu bitirme projesi PCB tasarımı, güç bütünlüğü, sinyal bütünlüğü, EMC, RF/mikrodalga, kablo/konnektör ve doğrulama konularını tek bir eğitim projesinde birleştirir.

> Eğitim prototipidir. Askerî standarda uygunluk, operasyonel savunma kullanımı, çevresel dayanım veya RF sertifikasyonu iddiası taşımaz.

## Sistem özeti
- 9–16 V DC eğitim amaçlı giriş aralığı
- Giriş koruma bloğu: sigorta/akım sınırlama, ters polarite ve TVS (parça seçimi açık)
- 3.3 V ana güç rayı: TI TPS54202 ön seçimi
- Ana kontrol: STM32G0B1RBT6 ön seçimi
- RS-485: TI THVD1450 ön seçimi
- 2.4 GHz kablosuz modül: Espressif ESP32-C3-MINI-1U
- Harici anten: modül üzerindeki U.FL/IPEX bağlantısı
- Modülden bağımsız 50 Ω RF test kuponu
- Önerilen başlangıç stack-up: 4 katman; gerçek stack-up üreticiyle hesaplanacak

## Tasarım dokümanları
1. [Gereksinimler](requirements.md)
2. [Sistem mimarisi](architecture.md)
3. [Bileşen seçimi](component-selection.md)
4. [BOM](bom.md)
5. [Güç tasarım hesapları](power-design-calculations.md)
6. [Fonksiyonel şematik bağlantı planı](schematic-connectivity.md)
7. [PCB yerleşim/routing kuralları](pcb-layout-constraints.md)
8. [Firmware arayüzü](firmware-interface.md)
9. [Doğrulama matrisi](verification-matrix.md)
10. [Bring-up ve test prosedürü](bringup-and-test-procedure.md)
11. [Üretim/release kontrol listesi](manufacturing-release.md)
12. [Proje durum raporu](project-status.md)
13. [Tasarım kararları kaydı](design-decisions.md)

## Aşamalar
- [x] Eğitim gereksinimleri ve sistem mimarisi taslağı
- [x] Bileşen ön seçimleri ve güç hesapları
- [x] Fonksiyonel bağlantı, layout ve test dokümantasyonu
- [ ] KiCad şematik ve gerçek elektriksel netlist
- [ ] KiCad PCB yerleşimi ve üretici stack-up onayı
- [ ] ERC/DRC, Gerber/ODB++, drill, BOM ve CAM
- [ ] Fiziksel prototip ve laboratuvar testleri

**Önemli durum:** Repository şu anda kapsamlı dokümantasyon/ön tasarım seviyesindedir. Henüz gerçek KiCad şematik/PCB, üretim çıktısı veya ölçülmüş prototip sonucu yoktur. Bunlar olmadan üretime hazır olarak işaretlenemez.
