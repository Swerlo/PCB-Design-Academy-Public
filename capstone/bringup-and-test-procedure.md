# Prototip Bring-up ve Test Prosedürü

Bu prosedür gerçek prototip kart üretildikten sonra uygulanır. Test sonuçları ölçülmeden pass/fail işaretlenmez.

## 1. Güvenli ilk açılış

1. Kartı görsel olarak incele; lehim köprüsü, ters parça, eksik parça ve hasar ara.
2. Güç kaynağını akım sınırlamalı kullan.
3. İlk güç vermeden önce VIN-GND ve 3V3-GND kısa devre kontrolü yap.
4. Giriş akım limitini tasarımın beklenen ilk açılış tüketimine göre düşükten başlat.
5. 9 V girişte aç; giriş akımı, +3V3, reset ve sıcaklığı kaydet.
6. Anormal akım/ısınma varsa enerjiyi kes; sebep bulunmadan yeniden deneme.

## 2. Güç rayı

- DMM ile VIN_PROTECTED ve +3V3 ölç.
- Osiloskopla 3.3 V ripple, startup ve yük adımı tepkisini ölç.
- Wi-Fi TX sırasında RF modül besleme pininde droop ölç.
- 9 V, nominal ve 16 V giriş koşullarını kaydet.
- Buck IC, endüktör ve kapasitör sıcaklıklarını kararlı durumda kaydet.

## 3. MCU ve debug

- SWD bağlantısı ve target voltage kontrolü.
- Reset, boot ve firmware programlama.
- GPIO, UART loopback ve watchdog testi.
- Reset sırasında RS-485 DE pininin güvenli seviyede kaldığını doğrula.

## 4. RS-485

- İlk test kısa kablo ve iki düğümle yapılır.
- Terminasyon yalnızca bus uçlarında uygulanır.
- TX/RX yön kontrolü, paket kaybı, CRC ve timeout kaydı.
- Hedef kablo uzunluğu, baud rate, ortak-mod gerilim ve gürültü koşulları test planında tanımlanır.
- ESD/surge testleri uygun laboratuvar ve tanımlı standart/prosedür olmadan yapılmaz.

## 5. RF

- Modülün firmware ve anten bağlantısı kontrol edilir.
- U.FL kablosu/anten parça numarası ve mekanik bağlantı kaydedilir.
- RF performansı iddia edilmeden önce uygun kalibrasyonlu ekipman ve tanımlı test kurulumu kullanılır.
- Bağımsız 50 Ω kupon VNA ile ölçülecekse kalibrasyon düzlemi, fixture kaybı ve kupon geometrisi kaydedilir.
- S11/S21 limitleri önceden tanımlanmadan ölçüm sonucu pass/fail değildir.

## 6. Rapor formatı

| Alan | Kayıt |
|---|---|
| Test ID / gereksinim ID |  |
| PCB revizyonu / seri no |  |
| Firmware sürümü |  |
| Ekipman / kalibrasyon tarihi |  |
| Giriş gerilimi / yük |  |
| Ortam sıcaklığı |  |
| Ölçüm sonucu ve birim |  |
| Kabul limiti |  |
| Pass / Fail / Not run |  |
| Fotoğraf / osiloskop dosyası |  |
| Sapma / aksiyon |  |
