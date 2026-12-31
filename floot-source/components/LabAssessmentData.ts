export type LabAssessment = { question: string; options: string[]; correct: number; explanation: string };
export const labAssessments: LabAssessment[] = [
  {
    "question": "LED seri direncini seçerken hangi veriyle başlamak gerekir?",
    "options": [
      "Besleme gerilimi, LED ileri gerilimi ve hedef akım",
      "Yalnızca LED gövde rengi",
      "Kartın silkscreen rengi"
    ],
    "correct": 0,
    "explanation": "Seri direnç ilk yaklaşımda R=(Vbesleme−Vf)/I ile hesaplanır; tolerans ve güç kontrolü ayrıca yapılır."
  },
  {
    "question": "Footprint doğrulamasında en güvenilir referans hangisidir?",
    "options": [
      "Kütüphane görseli",
      "Üreticinin paket ve önerilen land-pattern çizimi",
      "Benzer parçanın 3B modeli"
    ],
    "correct": 1,
    "explanation": "MPN, pin numarası, pitch ve pad ölçüleri üretici dokümanıyla doğrulanmalıdır."
  },
  {
    "question": "ERC'de power-input uyarısı gördüğünde doğru yaklaşım nedir?",
    "options": [
      "Her yere power flag koymak",
      "Uyarıyı tasarım niyetine göre inceleyip gerçek besleme kaynağını doğrulamak",
      "Tüm ERC denetimlerini kapatmak"
    ],
    "correct": 1,
    "explanation": "Power flag yalnızca gerçekten besleme sağlayan kaynağı temsil etmelidir."
  },
  {
    "question": "Buck regülatörde öncelikle hangi yerleşim alanı küçültülmelidir?",
    "options": [
      "Logo çevresi",
      "Yüksek di/dt giriş anahtarlama akım döngüsü",
      "Kartın tüm GND alanı"
    ],
    "correct": 1,
    "explanation": "Giriş kondansatörü, anahtarlama elemanı ve dönüş yolu arasındaki sıcak döngü kompakt tutulur."
  },
  {
    "question": "Gerber dosyalarının oluşması neyi kanıtlar?",
    "options": [
      "Kartın elektriksel olarak çalıştığını",
      "Üretim verisinin dışa aktarıldığını; katmanların ayrıca incelenmesi gerektiğini",
      "EMC testini geçtiğini"
    ],
    "correct": 1,
    "explanation": "Gerber üretimi işlevsel doğrulama değildir; katmanlar ve drill hizası incelenmelidir."
  },
  {
    "question": "Kontrollü empedans hesabında hangi veri zorunludur?",
    "options": [
      "Rastgele FR-4 Dk değeri",
      "Üreticinin gerçek stack-up geometrisi ve malzeme verileri",
      "Yalnızca kartın rengi"
    ],
    "correct": 1,
    "explanation": "Dielektrik kalınlığı, Dk, bakır kalınlığı ve üretici stack-up revizyonu girdilerin parçasıdır."
  },
  {
    "question": "VNA kalibrasyonu neyi belirler?",
    "options": [
      "DUT'nin fiziksel boyutunu",
      "Ölçüm referans düzlemini ve sistematik hata düzeltmesini",
      "Kartın çalışma sıcaklığını"
    ],
    "correct": 1,
    "explanation": "Kalibrasyon düzlemi DUT portlarına taşınmalı; kablo ve adaptör etkisi bilinmelidir."
  },
  {
    "question": "Osiloskopla ripple ölçerken uzun ground lead neden sakıncalıdır?",
    "options": [
      "Prob ucunu soğutur",
      "Parazitik endüktansla ölçümde sahte ringing oluşturabilir",
      "DC gerilimi otomatik düzeltir"
    ],
    "correct": 1,
    "explanation": "Uzun ground lead sahte ringing oluşturabilir; kısa bağlantı tercih edilir."
  },
  {
    "question": "TVS koruma elemanını konektöre yakın yerleştirmenin temel nedeni nedir?",
    "options": [
      "Transient akım yolunu girişte kısa ve kontrollü tutmak",
      "PCB alanını büyütmek",
      "Sinyal izini uzatmak"
    ],
    "correct": 0,
    "explanation": "Koruma öncesi iz alanı ve endüktansı azaltılmalı; dönüş yolu da tasarlanmalıdır."
  },
  {
    "question": "Alıcı zincirinde ilk LNA öncesindeki pasif kayıp neden kritiktir?",
    "options": [
      "Yalnızca kart rengini değiştirir",
      "Kaskat noise figure üzerinde doğrudan olumsuz etki yapar",
      "Sinyal frekansını sabitler"
    ],
    "correct": 1,
    "explanation": "İlk kademeden önceki kayıp, alıcı noise figure'ını yaklaşık aynı dB miktarında kötüleştirebilir."
  },
  {
    "question": "Prototip ilk enerjilendirmesinde beklenmeyen yüksek akım görülürse ne yapılmalı?",
    "options": [
      "Akım limitini yükseltmek",
      "Enerjiyi kesip nedeni bulmadan tekrar denememek",
      "Kartı daha uzun süre açık bırakmak"
    ],
    "correct": 1,
    "explanation": "Anormal akımda güç kesilir; neden bulunmadan yeniden enerji verilmez."
  }
];
