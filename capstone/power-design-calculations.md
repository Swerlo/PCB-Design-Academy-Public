# Güç Tasarımı ve Hesaplamalar

**Durum:** Ön mühendislik hesabı — şematik ve PCB üretim onayı değildir.  
**Güç mimarisi:** 9–16 V DC giriş → giriş koruma bloğu → TPS54202 buck → 3.3 V ana ray.

## 1. Tasarım girdileri ve sınırlar

| Parametre | Değer | Not |
|---|---:|---|
| Nominal giriş çalışma aralığı | 9–16 V DC | Proje gereksinimi; darbe seviyesi değildir |
| Ana çıkış | 3.3 V | MCU, RS-485 PHY ve RF modül |
| Regülatör | TI TPS54202 | 4.5–28 V çalışma girişi, 2 A sınıfı |
| Anahtarlama frekansı | 500 kHz nominal, sabit | Elektriksel karakteristik tablosu: 390–630 kHz sınırları |
| RF modül | ESP32-C3-MINI-1U | 3.0–3.6 V; harici güç kaynağı en az 0.5 A sağlayabilmeli |
| Tasarım çıkış akımı | 1 A hedef bütçe; 2 A regülatör sınırı | Gerçek yük bütçesi ölçüm/hesapla kapanmalı |

TI TPS54202 Rev. C (Şubat 2026) veri sayfası 4.5–28 V giriş aralığını, 2 A sürekli çıkış sınıfını ve 500 kHz nominal sabit anahtarlamayı belirtir; elektriksel karakteristik tablosunda osilatör frekansı 390–630 kHz sınırlarıyla verilir. Bu nedenle 500 kHz hesaplarda nominal değerdir; tolerans ve çalışma koşulları tasarım doğrulamasında dikkate alınmalıdır. ESP32-C3-MINI-1U için önerilen besleme 3.0–3.6 V'tur; üretici harici beslemenin en az 0.5 A sağlayabilmesini ister. Wi-Fi TX tablolarında tepe akım çalışma moduna göre yaklaşık 290–350 mA seviyesindedir. Bu nedenle RF modül beslemesi ani yük değişimine göre tasarlanmalıdır.

## 2. Geri besleme dirençleri

TPS54202 geri besleme referansının tipik değeri 0.596 V'tur (veri sayfasında ±2.5% referans toleransı belirtilir). Üretici formülü:

\[
V_{OUT}=V_{REF}\left(1+\frac{R_{TOP}}{R_{BOT}}\right)
\]

R_TOP = 100 kΩ seçilirse, 0.596 V tipik referansla 3.3 V hedefi için:

\[
R_{BOT}=\frac{100k\times0.596}{3.3-0.596}=22.04k\Omega
\]

**Ön seçim:** R_TOP = 100 kΩ, R_BOT = 22.1 kΩ, %1.

\[
V_{OUT}=0.596\times(1+100/22.1)=3.293V
\]

Bu değer tipik referans ve nominal dirençlerle yaklaşık 3.293 V verir. Referansın ±2.5% toleransı ve direnç toleransı nedeniyle nihai worst-case çıkış aralığı veri sayfası min/max değerleriyle ayrıca hesaplanmalıdır. FB bölücüsü IC'nin GND referansına kısa ve gürültüden uzak bağlanmalıdır.

## 3. Endüktör ön hesabı

TI'nin minimum endüktans yaklaşımı:

\[
L_{MIN}=\frac{V_{OUT}(V_{IN(MAX)}-V_{OUT})}{V_{IN(MAX)}K_{IND}I_{OUT}f_{SW}}
\]

Ön tasarım varsayımları: VIN(max)=16 V, VOUT=3.3 V, KIND=0.30, IOUT=2 A. Nominal hesap için fSW=500 kHz; muhafazakâr kontrol için datasheet elektriksel karakteristik alt sınırı fSW=390 kHz kullanılır.

\[
L_{MIN,500kHz}=\frac{3.3(16-3.3)}{16\times0.30\times2\times500000}=8.66\,\mu H

L_{MIN,390kHz}=\frac{3.3(16-3.3)}{16\times0.30\times2\times390000}=11.1\,\mu H
\]

**Ön seçim güncellemesi: 15 µH nominal.** 390 kHz alt sınırında hesaplanan minimum 11.1 µH'dir. ±20% toleranslı 15 µH parçanın minimum değeri 12 µH olur ve bu hesap sınırını karşılar. TI Denklem 10 ile 15 µH nominalde tepe akımı yaklaşık 2.28 A; endüktansın −20% alt sınırında yaklaşık 2.35 A bulunur. TPS54202 yüksek taraf akım limitinin veri sayfası minimumu 2.5 A olduğundan 2 A çıkış varsayımında kalan yaklaşık 0.15 A fark dardır. Bu nedenle 2 A, bu kart için doğrulanmış sürekli çalışma hedefi değildir; proje hedefi 1 A olarak kalır ve 2 A köşe koşulu ayrıca analiz/test edilmeden garanti edilmez. Isat, Irms, DCR, çekirdek kaybı ve sıcaklık eğrileri exact MPN üzerinden kontrol edilmelidir. Daha yüksek endüktansın geçici cevap ve kararlılık etkisi de prototipte doğrulanacaktır.

## 4. Kapasitör ön seçimi

- **Giriş:** VIN-GND yakınında en az 10 µF seramik; yüksek frekans bypass için 100 nF opsiyonel. Gerilim sınıfı, maksimum sürekli giriş ve tanımlanmış transient/clamp seviyesiyle uyumlu olmalıdır. İlk prototip BOM'unda 35 V sınıfı seramik yalnızca geçici adaydır.
- **BOOT-SW:** 100 nF seramik, IC pinlerine çok yakın.
- **Çıkış:** 2 × 22 µF, 10 V, X7R seramik yalnızca geçici adaydır. Kesin MPN seçilmeden önce 3.3 V DC bias, tolerans, sıcaklık ve yaşlanma sonrasında kalan efektif kapasite doğrulanmalıdır.
- **RF modül yakınında:** Modül güç pinine yakın 10 µF + 100 nF yerel bypass başlangıç önerisi; Espressif referans tasarımı ve layout notlarıyla doğrulanmalıdır.

Yük adımı örneği: ΔI=0.35 A, izin verilen geçici düşüm ΔV=0.10 V. Nominal 500 kHz için COUT,MIN=14 µF; muhafazakâr 390 kHz kontrolünde COUT,MIN=17.95 µF.

\[
C_{OUT,MIN,500kHz}=\frac{2\Delta I}{f_{SW}\Delta V}=14\,\mu F

C_{OUT,MIN,390kHz}=\frac{2\times0.35}{390000\times0.10}=17.95\,\mu F
\]

Bu yaklaşık hesap, kontrol döngüsü, ESR/ESL, DC bias ve PCB parasitiklerini tek başına kapsamaz. Ayrıca TI Denklem 14'e göre kontrol döngüsü geçiş frekansı için yaklaşık fO = 3.95/(VOUT × COUT) bağıntısı kullanılır. VOUT=3.3 V için fO'nun 40 kHz altında kalması adına efektif COUT en az 29.9 µF olmalıdır. Bu nedenle 18 µF yük-adımı hesabını karşılamak yeterli değildir: tasarım hedefi, 3.3 V DC bias, tolerans, sıcaklık ve yaşlanma sonrasında en az 33 µF efektif kapasitedir. 2 × 22 µF / 10 V adayının bu koşulu sağladığı henüz kanıtlanmamıştır; exact MPN ve üretici DC-bias eğrisi olmadan BOM dondurulamaz. Osiloskopla yük adımı ve kararlılık testi ayrıca yapılmalıdır.

### 4.1 Feed-forward kondansatörü (CFF) — açık karar

TPS54202 veri sayfası, düşük ESR'li seramik COUT kullanıldığında faz marjını iyileştirmek için üst feedback direncine paralel CFF kullanılabileceğini belirtir. Üretici Denklem 16:

\[
C_{FF}=\frac{1}{2\pi f_O R_{TOP}}
\]

33 µF efektif COUT hedefinde Denklem 14 yaklaşık fO=36.3 kHz verir. RTOP=100 kΩ ile CFF hesabı yaklaşık 44 pF çıkar. **47–56 pF C0G** başlangıç adayıdır; TI'nin 3.3 V referans tablosunda 56 pF yer alır. Ancak gerçek değer, seçilecek kondansatörün efektif kapasitesi/ESR'si ve gerçek PCB parazitleriyle birlikte kontrol edilmelidir. Bu değer henüz kesin BOM kararı değildir; loop-stability analizi ve prototip ölçümü olmadan dondurulmaz.

## 5. Yük bütçesi ve güç marjı

| Yük | Ön tasarım yaklaşımı |
|---|---|
| ESP32-C3-MINI-1U | Besleme kaynağı en az 0.5 A sağlayabilmeli; Wi-Fi TX anlık yükü için yerel kapasitans ve düşük empedanslı besleme |
| STM32G0B1RBT6 | Saat, GPIO yükleri, çevre birimleri ve çalışma modu belirlendikten sonra datasheet tabanlı bütçe |
| THVD1450 | Sürücü yükü, bus terminasyonu ve veri hızı senaryosuna göre hesap |
| LED, pull-up ve yardımcı devreler | Şematik tamamlanınca eklenmeli |

İlk güç bütçesi hedefi 3.3 V rayında 1 A sürekli tasarım kapasitesidir; TPS54202'nin 2 A kapasitesi tasarım marjı sağlar ancak 2 A'nın termal olarak her PCB'de kullanılabileceği anlamına gelmez. Bakır alanı, via, ortam sıcaklığı, anahtarlama kayıpları ve paket sıcaklığı doğrulanmalıdır.

## 6. Giriş koruması — henüz dondurulmadı

Önerilen blok sırası: J1 → F1 → ters polarite koruması Q1 → TVS D1 / giriş filtreleme → buck VIN.

TVS parçası şu bilgiler olmadan kesin seçilemez:
1. Giriş kablosu uzunluğu ve kaynağın empedansı,
2. Beklenen transient dalga şekli, tepe gerilimi ve darbe enerjisi,
3. TVS'nin gerçek clamp gerilimi ve darbe akımındaki toleransı,
4. TPS54202 VIN pininin ve giriş kapasitörlerinin izin verilen gerilimleri,
5. Ters polarite, hot-plug ve ESD senaryoları.

TPS54202'nin çalışma VIN üst sınırı 28 V'tur; bu değer transient dayanım hedefi olarak yorumlanamaz. TVS clamp gerilimi, ilgili darbe akımında buck ve diğer tüm korunan parçaların sınırları altında kalmalıdır. Bu yüzden TVS/F1/Q1 parça numaraları açık bırakılmıştır.

## 7. Şematik uygulama kontrol listesi

- [ ] VIN, GND, SW, BOOT, EN ve FB pinleri veri sayfasına göre bağlandı.
- [ ] BOOT-SW 100 nF yerleşimi IC'ye yakın.
- [ ] Giriş bypass kapasitörü VIN-GND akım döngüsünü küçültüyor.
- [ ] SW düğümü küçük tutuldu; RF/analog/FB hatlarından uzak.
- [ ] FB bölücüsü sessiz GND noktasına ve kısa izlere sahip.
- [ ] Çıkış kapasitörleri endüktör/çıkış düğümüne yakın.
- [ ] EN/UVLO davranışı tanımlandı; boşta bırakma kararı bilinçli.
- [ ] 3.3 V rayı akım/gerilim test noktaları eklendi.

## 8. Doğrulama

1. İlk açılış akım sınırlı laboratuvar kaynağıyla yapılır.
2. 9 V, nominal ve 16 V girişte 3.3 V ölçülür.
3. RF modülü Wi-Fi TX durumuna geçirilerek rail droop/ripple osiloskopla izlenir.
4. 0.1 A → 0.5 A ve uygun daha yüksek yük adımları uygulanır.
5. Regülatör, endüktör ve çevre PCB sıcaklıkları kararlı termal koşulda kaydedilir.
6. 2 A köşe koşulu için endüktör tepe akımı ile TPS54202 yüksek taraf minimum akım limitinin marjı ayrıca doğrulanır; bu marj kapanmadan 2 A sürekli çıkış iddiası yapılmaz.
7. Düşük ESR seramik COUT ile CFF ihtiyacı/değeri, gerçek COUT ve loop-stability analiziyle doğrulanır.
6. Giriş transient testi yalnızca tanımlı test seviyeleri ve onaylı prosedürle yapılır.

## Kaynaklar

- [TI TPS54202 datasheet Rev. C (Şubat 2026)](https://www.ti.com/lit/ds/symlink/tps54202.pdf) — §5.5 elektriksel karakteristikler ve §7.2.3 tasarım prosedürü.
- [Espressif ESP32-C3-MINI-1 / MINI-1U datasheet v2.3](https://documentation.espressif.com/esp32-c3-mini-1_datasheet_en.pdf) — §6.2 önerilen besleme koşulları (3.0–3.6 V, en az 0.5 A kaynak kapasitesi) ve §6.4 Wi-Fi TX akımları.
- [TI TPS54202 product page](https://www.ti.com/product/TPS54202)
- [Espressif ESP32-C3-MINI-1 / MINI-1U datasheet](https://documentation.espressif.com/esp32-c3-mini-1_datasheet_en.pdf) — recommended operating conditions ve current consumption.
