# Gereksinim İzlenebilirlik ve Doğrulama Matrisi

**Belge durumu:** Ön tasarım doğrulama planı — Rev 0.2.  
**Kural:** Bu matris bir test sonucu değildir. Prototip ve ölçüm kanıtı oluşmadan hiçbir satır PASS olarak işaretlenemez. Sayısal limitler, parça numaraları ve test profilleri dondurulmadan kabul kararı verilmez.

## 1. Sistem gereksinimleri

| Gereksinim ID | Doğrulama yöntemi | Gerekli kanıt / kayıt | Kabul ölçütü | Durum |
|---|---|---|---|---|
| SYS-001 | 9 V, nominal (tanımlanacak) ve 16 V girişte güç açılışı ve fonksiyon testi | VIN, giriş akımı, 3V3, reset, ortam sıcaklığı ölçümleri | Her giriş koşulunda raylar seçilen parçaların çalışma aralığında; reset/ısınma yok. Nominal giriş değeri test öncesi tanımlanır. | NOT RUN |
| SYS-002 | Ters polarite devre analizi; akım sınırlı tezgâh testi | Koruma MOSFET'i SOA hesabı, test akımı/gerilimi ve termal kayıt | Parça sınırları aşılmaz; kart hasarı veya tehlikeli ısınma yok. Ters test seviyesi önceden onaylanır. | NOT RUN |
| SYS-003 | TVS clamp, kaynak empedansı ve transient enerji analizi; tanımlı darbe testi | Dalga şekli, kaynak empedansı, test standardı/seviyesi, osiloskop görüntüsü | Korunan düğümlerdeki gerilimler tüm parçaların mutlak maksimum sınırlarının altında kalır; test profili önceden dondurulur. | BLOCKED — profil açık |
| SYS-004 | DC doğruluk, ripple, startup ve yük adımı | DMM/osiloskop kayıtları; giriş/yük/sıcaklık koşulları | +3V3, MCU ve modül veri sayfası çalışma aralığında; ripple ve transient limitleri tasarım girdisi olarak önceden belirlenir. | NOT RUN |
| SYS-005 | MCU pin-mux, besleme, clock, reset ve boot tasarım incelemesi | Tam MPN datasheet kontrol listesi; şematik pin eşleme tablosu | Kullanılan her pinin fonksiyonu/alternate function çakışmasız; tüm zorunlu besleme ve boot pinleri üretici tavsiyesine uygun. | OPEN — CAD gerekli |
| SYS-006 | RS-485 kısa kablo loopback, sonra hedef kablo/topoloji testi | Baud, kablo tipi/uzunluğu, node sayısı, terminasyon, hata sayacı | Önceden dondurulmuş test süresinde CRC/frame/timeout hatası kabul limitini aşmaz. Baud ve kablo hedefi henüz açık. | BLOCKED — arayüz profili açık |
| SYS-007 | SWD programlama ve UART servis konsolu testi | Debug bağlantı şeması, programlama logu, UART logu | Kart hedef MCU'ya tekrar tekrar bağlanıp programlanabilir; servis pinleri çakışmaz ve lojik seviyeleri uyumludur. | OPEN — pin ataması gerekli |
| SYS-008 | Modül boot, UART haberleşme, anten bağlantı ve kablosuz fonksiyon kontrolü | Modül MPN/revizyonu, anten/kablo MPN, firmware sürümü, bağlantı logu | Modül üretici çalışma koşullarında başlar ve tanımlı fonksiyon testini tamamlar. RF menzil/performans iddiası ayrı ölçüm gerektirir. | NOT RUN |
| SYS-009 | LED polarite/akım incelemesi ve firmware durum testi | Şematik, direnç hesabı, durum tablosu ve fotoğraf | Güç LED'i ve en az iki durum LED'i doğru durumlarda görünür; LED akımı parça sınırları içinde. | OPEN — şematik gerekli |
| SYS-010 | RS-485 koruma topolojisi, clamp/kapasitans ve hat çalışma aralığı incelemesi | Seçilen TVS/ESD datasheet'i, hat şeması, test raporu | Koruma parçası çalışma ve clamp değerleri PHY/hat sınırlarıyla uyumlu; veri hızı ve sinyal bütünlüğü bozulmaz. | OPEN — MPN gerekli |
| SYS-011 | Gerçek stack-up ile field-solver/üretici hesabı; kupon VNA/TDR ölçümü | Üretici stack-up onayı, kupon çizimi, kalibrasyon kaydı, S11/TDR raporu | Hedef empedans toleransı üreticiyle önceden anlaşılır ve ölçüm sonucu bu tolerans içinde kalır. Kupon modül anten yolu değildir. | BLOCKED — stack-up açık |

## 2. PCB ve mekanik gereksinimleri

| Gereksinim ID | Doğrulama yöntemi | Gerekli kanıt / kayıt | Kabul ölçütü | Durum |
|---|---|---|---|---|
| PCB-001 | Mekanik yerleşim ve 3D clearance incelemesi | Kart sınırı, montaj delikleri, konektör ve kasa çizimi | Kart ölçüsü ve montaj arayüzü mekanik gereksinimlerle çakışmaz; ölçüler tasarım girdisi olarak dondurulur. | OPEN |
| PCB-002 | Üretici stack-up teyidi | Katman sırası, core/prepreg, bakır kalınlığı ve dielektrik bilgisi | Üretici tarafından onaylı dört katman stack-up dokümanı bulunur. | OPEN |
| PCB-003 | Gerber/ODB++ referans düzlemi incelemesi | L2 plane görüntüsü, kritik net overlay ve review kaydı | Kritik yüksek hızlı/RF hatların dönüş yolu altında istenmeyen yarık/slot yoktur; istisnalar belgelenir. | OPEN |
| PCB-004 | Stack-up tabanlı empedans hesaplaması ve kupon ölçümü | Field solver raporu, üretici empedans notu, VNA/TDR dosyası | Üreticiyle mutabık kalınan hedef empedans ve tolerans sağlanır. | BLOCKED — stack-up açık |
| PCB-005 | Konektör pinout, polarite, mekanik ve kablo incelemesi | Üretici çizimleri, MPN, pin-1 ve mating kontrolü | Güç/RS-485/debug/RF arayüzleri fiziksel olarak ayrılmış, yanlış eşleşmeye karşı işaretlenmiş ve mekanik olarak erişilebilir. | OPEN |
| PCB-006 | DRC, üretici DFM/CAM ve montaj review | ERC/DRC raporu, CAM raporu, üretici geri bildirimi | Açıklanamayan kritik DRC/DFM hatası yok; tüm sapmalar kayıtlı ve onaylı. | OPEN |

## 3. Test sırası ve bağımlılıklar

1. Gereksinimlerdeki açık test profilleri, nominal giriş, baud/kablo hedefi, transient dalga şekli ve kabul limitleri tanımlanır.
2. Tam MPN'ler ve datasheet revizyonları dondurulur; pin-mux, footprint ve güç/termal hesaplar gözden geçirilir.
3. KiCad şematik tamamlanır; ERC ve netlist incelemesi yapılır.
4. PCB, gerçek üretici stack-up'ına göre çizilir; DRC, 3D ve DFM/CAM kontrolleri yapılır.
5. Prototip üretildikten sonra bring-up prosedürü uygulanır.
6. Fonksiyonel testler, güç/termal testleri, RS-485 ve RF kupon ölçümleri gerçekleştirilir.
7. Sonuçlar gereksinim ID'sine bağlanır; başarısız testte kök neden ve düzeltme kaydı açılır.

## 4. Test raporu şablonu

Her testte aşağıdaki alanlar doldurulur:

- Test ID ve bağlı gereksinim ID
- Test prosedürü revizyonu ve test tarihi
- Kart seri numarası, donanım revizyonu ve BOM revizyonu
- Firmware/konfigürasyon sürümü
- Test ekipmanı, model/seri no ve kalibrasyon geçerliliği
- Giriş gerilimi, yük, kablo/topoloji ve ortam sıcaklığı
- Önceden onaylı kabul limiti ve kaynağı
- Ölçülen sonuç, birim ve belirsizlik (uygunsa)
- PASS / FAIL / NOT RUN / BLOCKED kararı
- Fotoğraf, osiloskop/ VNA dosyası veya otomatik test logu
- Sapma, kök neden, düzeltici faaliyet ve tekrar test bağlantısı

**Önemli:** Kabul limitinin sonuca bakılarak sonradan seçilmesi yasaktır. Test başlamadan önce limit ve koşullar onaylanmalıdır.
