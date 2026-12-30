# Doğrulama Matrisi

| Gereksinim | Analiz/inceleme | Tezgâh testi | Kabul ölçütü |
|---|---|---|---|
| SYS-001 giriş aralığı | Güç ağacı ve parça gerilim kontrolü | 9 V, nominal ve 16 V'da açılış/çalışma | Reset veya anormal ısınma olmadan kararlı çalışma |
| SYS-002 ters polarite | Koruma topolojisi ve MOSFET SOA kontrolü | Akım sınırlı ters bağlantı testi | Kart hasarı ve tehlikeli ısınma olmaması |
| SYS-003 transient | TVS clamp ve kaynak empedansı hesabı | Tanımlanmış test darbesiyle osiloskop | Tüm düğümler parça sınırları içinde; test seviyesi önceden tanımlanmalı |
| SYS-004 3.3 V | Regülatör tolerans/ripple hesabı | DMM ve osiloskop | MCU ve çevre birimlerinin veri sayfası aralığında |
| SYS-006 RS-485 | Topoloji, terminasyon ve bias incelemesi | Loopback, kablo ve hata enjeksiyonu | Hedef veri hızında hatasız iletişim; test koşulu kayıtlı |
| SYS-008 RF | Stack-up/empedans ve launch incelemesi | VNA ile kalibrasyon sonrası S11/S21 veya TDR | Önceden belirlenmiş frekans bandı ve limitlere uyum |
| PCB-003 referans düzlemi | Gerber/ODB++ katman incelemesi | Görsel/elektriksel tasarım incelemesi | Kritik hat altında referans düzlemi sürekliliği |
| PCB-006 üretilebilirlik | Üretici DFM kontrolü | Üretim öncesi CAM geri bildirimi | Açık DFM hatası kalmaması |

## Test raporu şablonu
Her test için kaydedilecek bilgiler:
- Test ID ve gereksinim ID
- Kart seri numarası ve donanım revizyonu
- Firmware revizyonu
- Test ekipmanı ve kalibrasyon durumu
- Kablo/konnektör ve yük koşulları
- Ortam sıcaklığı ve giriş gerilimi
- Ölçülen sonuç, limit, geçer/kalır kararı
- Fotoğraf/ekran görüntüsü ve sapma kaydı

**Not:** Kabul limitleri, test prosedürü ve test seviyesi onaylanmadan “geçti” kararı verilmez.
