# LAB 01 — Kabul kriterleri ve kanıtlar

Bu liste tasarım gözden geçirme içindir; otomatik test sonucu değildir.

| ID | Kabul kriteri | Kanıt | Durum |
|---|---|---|---|
| L01-01 | LED MPN ve datasheet revizyonu kaydedilmiş | Üretici datasheet bağlantısı/PDF ve MPN | OPEN |
| L01-02 | Vf aralığı hedef akım ve sıcaklık koşulunda doğrulanmış | Datasheet sayfa/koşul referansı | OPEN |
| L01-03 | Besleme ve direnç toleransıyla min/max LED akımı hesaplanmış | Güncellenmiş hesap tablosu | OPEN |
| L01-04 | LED sembol pinleri footprint pad numaralarıyla eşleşiyor | Pin-pad eşleme tablosu | OPEN |
| L01-05 | Buton pinout'u ve debounce/pull yaklaşımı açıklanmış | Şematik ve tasarım notu | OPEN |
| L01-06 | ERC sonuçları değerlendirilmiş | KiCad ERC raporu; istisna gerekçeleri | NOT RUN |
| L01-07 | DRC ve açık net kontrolleri tamamlanmış | KiCad DRC raporu | NOT RUN |
| L01-08 | 3B görünümde polarite ve mekanik yön kontrol edilmiş | KiCad 3D Viewer ekran görüntüsü | OPEN |
| L01-09 | Üretim çıktıları yalnızca doğru katmanlarla önizlenmiş | Gerber Viewer ve NC Drill kanıtı | NOT RUN |

## Serbest bırakma kapısı
- OPEN veya NOT RUN maddeleri varken çalışma “tamamlandı” ya da “üretime hazır” olarak işaretlenemez.
- ERC/DRC'nin temiz olması tek başına işlevsel, termal, EMC veya güvenlik doğrulaması değildir.
- Gerçek parça seçimi ve üretici tasarım kuralları, örnek sayısal değerlerin önüne geçer.
