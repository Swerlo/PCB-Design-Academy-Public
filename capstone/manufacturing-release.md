# Üretim ve Tasarım Serbest Bırakma Paketi

**Bu kontrol listesi tamamlanmadan prototip üretim paketi released olarak işaretlenmez.**

## 1. Tasarım verileri

- [ ] KiCad proje kaynakları ve kullanılan kütüphane/sürüm bilgisi
- [ ] Şematik PDF ve kaynak dosyası
- [ ] PCB kaynak dosyası
- [ ] Gerber veya ODB++ katman çıktıları
- [ ] NC drill dosyaları
- [ ] Board outline, fab drawing ve assembly drawing
- [ ] Stack-up ve kontrollü empedans notu
- [ ] BOM: üretici parça numarası, üretici, adet, footprint, DNP işareti
- [ ] Pick-and-place / centroid dosyası
- [ ] Test point ve programlama bağlantı dokümanı

## 2. Otomatik kontroller

- [ ] ERC raporu
- [ ] PCB DRC raporu
- [ ] Unconnected nets = 0
- [ ] Footprint-pad eşleşmesi kontrolü
- [ ] 3D/mechanical clearance incelemesi
- [ ] Silkscreen, polarite ve pin-1 incelemesi
- [ ] BOM ile PCB/şematik revizyonu eşleşiyor
- [ ] Gerber viewer/CAM kontrolü tamamlandı

## 3. Üretici ve montaj teyidi

- [ ] Üretici stack-up onayı
- [ ] İz/boşluk/delik toleransları teyidi
- [ ] Kontrollü empedans imalat kabiliyeti teyidi
- [ ] Yüzey kaplama, bakır ağırlığı ve solder mask kararı
- [ ] Panelizasyon, fiducial ve tooling hole
- [ ] Kritik bileşenlerin tedarik ve MSL koşulları
- [ ] Montaj yönü ve reflow profili

## 4. Revizyon kontrolü

Her release aşağıdakileri içerir:
- Donanım revizyonu (ör. Rev A)
- Şematik ve PCB dosyalarının aynı revizyonu
- BOM revizyonu
- Firmware uyumluluk sürümü
- Değişiklik özeti
- Açık riskler ve waiver listesi
- Onaylayan tasarım gözden geçirenler

## 5. Prototip üretim öncesi onay

- [ ] Gereksinim izlenebilirliği tamam
- [ ] Güç/termal hesaplar gözden geçirildi
- [ ] RF ve RS-485 tasarım incelemesi tamam
- [ ] DFM/DFT incelemesi tamam
- [ ] Test planı ve kabul limitleri tanımlı
- [ ] Bağımsız tasarım incelemesi imzalı

**Mevcut durum:** Bu repository'de tasarım tanımı ve hesaplama dokümanları bulunur; üretime hazır KiCad şematik/PCB, Gerber, drill veya pick-and-place dosyası henüz yoktur. Bu dosyalar üretilmeden ve ERC/DRC/CAM kontrolleri yapılmadan üretim serbest bırakma onayı verilemez.
