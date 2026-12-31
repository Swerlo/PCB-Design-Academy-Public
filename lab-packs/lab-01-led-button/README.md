# LAB 01 — LED ve buton devresi

Bu klasör, ilk laboratuvarı ölçülebilir ve izlenebilir bir çalışmaya dönüştürür. Buradaki sayısal değerler **eğitim örneğidir**; belirli bir LED veya buton için üretici onayı değildir.

## Hedef
5 V nominal beslemeden, seri dirençle sınırlanmış yaklaşık 5 mA LED akımı elde etmek; buton girişini ayrı bir lojik arayüz olarak tasarlamak; seçilen parçaların pinout ve footprint'lerini datasheet ile doğrulamak.

## Dosyalar
- `beginner-setup.md`: KiCad kurulumu, ilk proje ve arayüzde kaybolmadan ilerleme.
- `logical-netlist.csv`: devrenin net/pin bağlantı niyeti; gerçek sembol/footprint pin numaraları atanacak parçayla doğrulanmalı.
- `bom-template.csv`: üretici parça numarası seçimi için doldurulabilir BOM.
- `first-power-on-test.md`: ilk enerjilendirme öncesi güvenlik ve test adımları.
- `design-inputs.csv`: başlangıç varsayımları ve doğrulanması gerekenler.
- `led-resistor-calculation.csv`: örnek direnç hesabı ve tolerans köşe durumları.
- `acceptance-criteria.md`: tasarım gözden geçirme kapıları ve kanıt listesi.

## Önerilen sıra
1. Önce LED'in gerçek MPN'sini ve datasheet'ini seç. Vf değerini tek bir tipik sayıdan ibaret görme; hedef akım ve sıcaklıktaki aralığı bul.
2. Besleme toleransını ve direnç toleransını belirle. Hesabı kendi parçalarının min/max değerleriyle yeniden yap.
3. Butonun MCU girişine doğrudan bağlanması bu laboratuvarın kapsamı dışındadır; giriş seviyesi, pull-up/down ve debounce yaklaşımını tasarım notunda açıkla.
4. Şematikte LED polaritesini ve konnektör pin numaralarını doğrula; footprint pad numaralarını üretici çizimiyle karşılaştır.
5. ERC/DRC raporlarını ve 3B görünüm kanıtını sakla.

## Örnek hesap — yalnızca öğretim amaçlı
Varsayım: Vs=5.0 V, LED Vf=2.0 V, hedef If=5.0 mA.
R=(Vs−Vf)/If=(5−2)/0.005=600 Ω. E24 serisinden 620 Ω seçilirse nominal akım yaklaşık 4.84 mA olur.
Bu hesap, gerçek LED'in Vf dağılımı, besleme toleransı, direnç toleransı ve sıcaklık etkileriyle yeniden yapılmadan tasarım onayı değildir.

## Kapsam sınırı
Bu klasördeki netlist ve test dokümanları tasarım girdisidir; henüz KiCad'de açılıp ERC/DRC ile doğrulanmış dolu şematik/PCB dosyası veya fiziksel test raporu değildir. Gerber ve üretime hazır kart iddiası yoktur.

Bu klasörde henüz doğrulanmış bir KiCad şematiği veya PCB layout yoktur. Boş proje iskeletini kullanıp tasarımı kendin oluştur; bu çalışma föyünü gerçek tasarım kanıtı yerine koyma.
