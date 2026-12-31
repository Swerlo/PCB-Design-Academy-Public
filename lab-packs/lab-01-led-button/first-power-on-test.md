# İlk enerjilendirme ve işlev testi

> Bu prosedür eğitim amaçlı düşük gerilim kartı içindir. Gerçek parça seçimi, üretici limitleri ve laboratuvar güvenlik prosedürü önceliklidir.

## A. Enerji vermeden önce
1. Kartı kaynaktan ayır.
2. J1 pin 1 ve pin 2 işaretlerini, PCB üzerindeki +5V/GND yazılarını ve kablo polaritesini kontrol et.
3. LED'in anot/katot yönünü gerçek LED datasheet'iyle karşılaştır.
4. Buton footprint pad eşlemesini ve lehim köprülerini mikroskop/mercekle incele.
5. Multimetre continuity modunda +5V ile GND arasında doğrudan kısa devre olmadığını kontrol et. Kondansatör bulunmayan bu basit devrede düşük direnç görürsen bağlantıyı araştır; enerji verme.

## B. Akım sınırlı ilk açılış
1. Kaynağı 5.0 V'a ayarla; akım limitini başlangıçta 10 mA civarında tut. Kaynağın davranışını ve ölçü aletini tanı.
2. Buton bırakılmışken enerjiyi ver. LED sönük olmalı. Kaynak akımını gözle.
3. Butona bas. LED yanmalı; akım yaklaşık hesaplanan LED akımıyla tutarlı olmalı. Ölçüm, gerçek LED Vf ve direnç toleransına göre değişir.
4. Butonu bırak. LED sönmeli.
5. LED yanmıyorsa polarite, buton pin eşlemesi, lehim ve net bağlantılarını kontrol et. Kaynağın akım limitine girmesi kısa devre/yanlış bağlantı olasılığıdır; hemen enerjiyi kes.

## C. Kayıt
- [ ] Kaynak ayarı ve akım limiti kaydedildi.
- [ ] Buton bırakıldığında LED sönük.
- [ ] Butona basıldığında LED yanıyor.
- [ ] Ölçülen akım, hesap aralığıyla karşılaştırıldı.
- [ ] Test tarihi, kart revizyonu, operatör ve ölçü aleti bilgisi kaydedildi.

**Önemli:** Bu prosedür henüz fiziksel prototipte uygulanmış bir test raporu değildir. Test sonuçları ölçülmeden PASS yazılamaz.
