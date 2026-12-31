# KiCad kurulumu ve ilk proje

## 1. KiCad'i kur
1. Resmî indirme sayfasını aç: https://www.kicad.org/download/
2. Kullandığın işletim sistemini seç (Windows, macOS veya Linux).
3. Güncel kararlı sürümü indir. Kurulum sihirbazında varsayılan sembol, footprint ve 3B model kütüphanelerini kurulu bırak.
4. KiCad'i aç. **KiCad Project Manager** penceresi gelmeli.
5. **Preferences → Manage Symbol Libraries** ve **Manage Footprint Libraries** ekranlarında varsayılan kütüphanelerin yüklü olduğunu kontrol et. Kütüphaneler yoksa resmi kurulum paketini tekrar çalıştırıp library components seçeneğini ekle.

## 2. İlk projeyi oluştur
1. File → New Project.
2. Klasör adı: `LED_Button_Starter`. Proje klasörünün içinde aynı isimli proje dosyaları oluşmalı.
3. Schematic Editor'e çift tıkla. Boş sayfa açıldığında Ctrl+S ile kaydet.
4. A tuşuyla sembol ekleme penceresini aç. Arama alanına sembol adını yaz; listede tam library ID'yi kontrol et.
5. Fare tekerleğiyle yakınlaş/uzaklaş; orta tuşla sayfayı kaydır. Esc aktif komutu iptal eder. Ctrl+S sık kaydet.
6. Bir sembolü seçip E tuşuyla özelliklerini aç; Reference ve Value alanlarını kontrol et.

## 3. Öğrenme ipuçları
- Şematikte kablo çizmek için W; kabloyu bitirmek için hedef pine tıkla, Esc ile komutu kapat.
- Sembol eklemek A; güç sembolü eklemek P; döndürmek R; silmek Delete.
- Bir pinin elektriksel bağlantısını sadece çizgilerin yakın görünmesine göre varsayma. Net highlight/Inspect bağlantı kontrolü yap.
- KiCad sürümüne göre menü yerleri az değişebilir. Bir komut görünmüyorsa menü aramasını kullan.

## 4. Kurulum tamamlandı mı?
- [ ] KiCad Project Manager açılıyor.
- [ ] Schematic Editor açılıyor ve proje dosyası kaydediliyor.
- [ ] Varsayılan sembol ve footprint kütüphaneleri mevcut.
- [ ] 3D Viewer açılabiliyor.
