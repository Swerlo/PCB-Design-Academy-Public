# Üretim dosyaları ve revizyon kontrollü release

## Amaç
KiCad projesini üreticiye ve montajcıya aktarılabilecek, aynı tasarım revizyonundan türetilmiş tutarlı bir dosya paketine dönüştürmek. Dosyaların dışa aktarılmış olması tek başına tasarımın üretilebilir veya çalışır olduğunu kanıtlamaz.

## Ön koşullar
- Şematik ve PCB aynı proje revizyonunda olmalı.
- ERC/DRC raporları güncel olmalı; her hata ve uyarı incelenmeli.
- Üretici ve montajcının güncel dosya formatı ve kapasite gereksinimleri alınmalı.
- MPN, footprint ve BOM bilgileri gözden geçirilmeli.

## 1. Tasarımı dondur
1. Proje revizyonunu belirle ve kaynak dosyaları kaydet.
2. Şematik ve PCB'nin aynı revizyona ait olduğunu doğrula.
3. ERC ve DRC'yi yeniden çalıştır; KiCad sürümünü, tarihi ve istisnaları kaydet.
4. Açık net, bakır-kenar mesafesi, solder mask, courtyard ve delik ihlallerini tek tek incele.
5. Onaysız footprint veya MPN değişikliğini release paketine alma.

## 2. Gerber üret
1. PCB Editor → File → Plot ekranını aç.
2. Üreticinin istediği bakır, solder mask, silkscreen ve Edge.Cuts katmanlarını seç.
3. Gerber formatı, koordinat formatı, birim ve dosya adlandırmasını üretici talimatına göre ayarla.
4. Gerber dosyalarını tek revizyon klasörüne çıkar.
5. Gerber Viewer'da her katmanı ayrı ayrı aç; hizalama, açıklıklar, yazılar ve kart sınırını kontrol et.
6. Board outline'ın kapalı ve tek anlamlı olduğunu doğrula.

## 3. NC Drill üret
1. Generate Drill Files ekranında birim ve formatı üretici şartnamesine göre seç.
2. Plated ve non-plated delikleri üreticinin istediği şekilde ayır.
3. Delik çapı ve koordinat listesini kontrol et.
4. Drill dosyalarını Gerber Viewer'da bakır ve outline ile üst üste görüntüle.
5. Slot ve freze kanallarının ayrıca tanımlanması gerekip gerekmediğini üreticiyle teyit et.

## 4. BOM ve montaj koordinatları
BOM'da en az referans, adet, değer, üretici, tam MPN, footprint ve DNP alanları bulunmalı. Alternatif parçaları onaylanmamışsa ana MPN yerine yazma.

Centroid/Pick-and-place çıktısında X/Y birimi ve orijin, üst/alt yüz, dönüş açısı, referans tasarımcı listesi ve DNP durumu montajcının formatıyla karşılaştırılmalıdır. Dönüş açısını yalnızca ekranda doğru göründüğü varsayımıyla kabul etme.

## 5. Fabrication ve assembly dokümanları
Üretici talebine göre kart kalınlığı, bakır kalınlığı, malzeme, yüzey kaplama, solder mask, kontrollü empedans, tolerans, panelizasyon ve test coupon notlarını ekle. Assembly drawing üzerinde polarite, pin-1, referanslar ve özel montaj notları okunaklı olmalıdır.

## 6. Release manifest
Her dosyanın adını, revizyonunu, üretim amacını ve kontrol durumunu listele. Kaynak KiCad dosyaları ile Gerber/BOM/centroid çıktılarının aynı revizyondan üretildiğini doğrula.

| Dosya grubu | Kontrol |
|---|---|
| KiCad kaynakları | .kicad_pro, .kicad_sch, .kicad_pcb aynı revizyon |
| Elektriksel/geometrik kontrol | ERC ve DRC raporları, açıklanmış istisnalar |
| Fabrication | Gerber, NC Drill, outline, stack-up/fab drawing |
| Assembly | BOM, centroid, assembly drawing, DNP listesi |
| İzlenebilirlik | Revizyon, tarih, kaynak commit, hazırlayan ve kontrol eden |

## Sık yapılan hatalar
- Gerber dosyasının oluşmasını üretim onayı sanmak.
- NC Drill dosyasını önizlemede kontrol etmemek.
- BOM'da tam MPN ve footprint'i atlamak.
- Centroid orijinini ve dönüş açısını montajcı formatıyla doğrulamamak.
- Farklı revizyonlara ait Gerber, BOM ve centroid dosyalarını aynı pakete koymak.
- Üretici DFM geri bildirimini almadan paketi serbest bırakmak.

## Teslim
Gerber seti, NC Drill, BOM, centroid, fab/assembly drawing, ERC/DRC raporları ve release manifest.

**Geçme ölçütü:** Dosyalar aynı revizyona ait, Gerber/Drill önizlemesi kontrol edilmiş, BOM/centroid eşleşmesi doğrulanmış ve açık üretici soruları kayıt altına alınmış olmalıdır.
