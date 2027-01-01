import { test, expect } from "@playwright/test";

test("main learning flow, quiz, and local progress", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Elektroniği tasarla/i })).toBeVisible();

  await page.locator("aside button").filter({ hasText: "Dersler" }).click();
  await page.getByText("PCB tasarımına giriş", { exact: true }).click();
  const lesson = page.locator('article[id="selected-lesson"]');
  await expect(lesson).toBeVisible();
  await expect(lesson.getByRole("heading", { name: "Aşamalı öğrenme kontrolü" })).toBeVisible();
  await lesson.locator("button").filter({ hasText: /^A ·/ }).first().click();
  await expect(lesson.getByText(/Temel kavram doğru/)).toBeVisible();
  await lesson.getByRole("button", { name: /A · Boyut, besleme, arayüz ve çevre koşullarını ölçülebilir gereksinimlere çevirmek/ }).click();
  await expect(lesson.getByText(/Tasarım kararın doğru/)).toBeVisible();

  await page.getByRole("button", { name: /İki aşamayı da geçerek dersi tamamla/ }).click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("pcb-academy-done") || "[]"))).toContain("01");
  await page.locator("aside button").filter({ hasText: "Genel Bakış" }).click();
  await expect(page.getByText("1/18", { exact: true })).toBeVisible();
});

test("labs, capstone, and searchable glossary open", async ({ page }) => {
  await page.goto("/");
  await page.locator("aside button").filter({ hasText: "Laboratuvar" }).click();
  const labGoals = [
    "5 V buton kontrollü LED devresini sıfırdan şematikten iki katmanlı karta taşı.",
    "Tam MPN için sembol pinlerini, footprint pad'lerini ve üretici land pattern'ini eşleştir.",
    "Fonksiyonel bloklardan okunabilir şematik oluştur ve ERC uyarılarını değerlendir.",
    "Kartı mekanik kısıtlar, kritik akım döngüleri ve dönüş yollarıyla yerleştirip yönlendir.",
    "Gerber, NC Drill, BOM ve centroid dosyalarını aynı revizyonda tutarlı paketle.",
    "Gerçek üretici stack-up verisiyle 50 Ω hat için ön tasarım hesabı yap.",
    "İletim hattı yansımasını hesapla ve tekrarlanabilir S-parametre ölçüm planı hazırla.",
    "PDN hedef empedansını hesapla; regülatör ve decoupling yerleşimini incele.",
    "PCB-konnektör-kablo-şasi boyunca EMC risklerini değerlendir.",
    "Datasheet tabanlı RF alıcı kazanç/gürültü bütçesi çıkar ve PA risklerini gözden geçir.",
    "Prototipi güvenli biçimde ilk kez enerjilendirip gereksinim kanıtlarını kaydet.",
  ];  for (let i = 0; i < 11; i++) {
    const label = "LAB " + String(i + 1).padStart(2, "0");
    await page.getByRole("button", { name: new RegExp(label) }).click();
    await expect(page.getByRole("heading", { name: "Uygulama adımları" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Teknik kontrol sorusu" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Uygulama öz değerlendirmesi" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Bu laboratuvarın çalışma notları" })).toBeVisible();
    await expect(page.locator("textarea").last()).toBeVisible();
    await expect(page.getByRole("link", { name: /Paketi indir/ })).toHaveCount(0);
    await expect(page.getByText(labGoals[i], { exact: false })).toBeVisible();
  }

  await page.getByRole("button", { name: /LAB 01/ }).click();
  await page.getByText("Ayrıntılı KiCad uygulama föyünü aç").click();
  await expect(page.getByText("KiCad kurulumu (ilk kez kullananlar için)", { exact: true })).toBeVisible();
  await expect(page.getByText("Gerber Viewer'da tüm katmanları açıp kontrol et.", { exact: false })).toBeVisible();
  await expect(page.getByText("Bitiş kontrolü", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: /LAB 05/ }).click();
  await page.getByText("Ayrıntılı KiCad uygulama föyünü aç").click();
  await expect(page.getByText("Üretim dosyaları ve revizyon kontrollü release", { exact: true })).toBeVisible();
  await expect(page.getByText("Generate Drill Files", { exact: false })).toBeVisible();

  await page.locator("aside button").filter({ hasText: "Bitirme Projesi" }).click();
  await expect(page.getByText(/Henüz KiCad şematiği/i)).toBeVisible();

  await page.locator("aside button").filter({ hasText: "Sözlük" }).click();
  const search = page.getByPlaceholder("Terim veya açıklama ara…");
  await search.fill("Return loss");
  await expect(page.getByText("Return loss", { exact: true })).toBeVisible();
  await search.fill("S11");
  await expect(page.getByText("S11", { exact: true })).toBeVisible();
  await search.fill("SOLT");
  await expect(page.getByText("SOLT", { exact: true })).toBeVisible();
  await search.fill("NC Drill");
  await expect(page.getByText("NC Drill", { exact: true })).toBeVisible();
  await search.fill("Recommended Operating Conditions");
  await expect(page.getByText("Recommended Operating Conditions", { exact: true })).toBeVisible();
});

test("mobile layout has no horizontal page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await expect(page.locator("aside button").first()).toBeVisible();
  await page.locator("aside button").filter({ hasText: "Dersler" }).click();
  await page.getByRole("button", { name: "PCB tasarımına giriş dersini aç" }).click();
  await expect(page.locator('article[id="selected-lesson"]')).toBeVisible();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});

test("service worker registers and pre-caches the production app bundles", async ({ page }) => {
  await page.goto("/");
  await expect.poll(() => page.evaluate(async () => {
    const registration = await navigator.serviceWorker?.getRegistration();
    if (!registration?.active) return false;
    const cache = await caches.open("pcb-academy-v4");
    const keys = await cache.keys();
    return keys.some((request) => new URL(request.url).pathname.includes("/assets/"));
  })).toBe(true);
});

test("all 18 lessons open with matching technical references and visual guidance", async ({ page }) => {
  const sourceChecks = [
    "Typical design flow",
    "Read a datasheet systematically",
    "ERC",
    "Library checks",
    "DFM: Design for Manufacturability",
    "Placement priorities",
    "Stack-up design process",
    "Common structures",
    "Reflection coefficient",
    "Power-distribution network",
    "Coupling mechanisms",
    "Prototype bring-up",
    "RF system view",
    "Shield termination",
    "S-parameter measurements with a VNA",
    "Differential pair routing",
    "Where heat comes from",
    "Requirements traceability",
  ];
  const titles = [
    "PCB tasarımına giriş",
    "Elektronik bileşenler ve datasheet",
    "Şematik tasarım ve ERC",
    "KiCad proje ve kütüphaneler",
    "Footprint ve üretim kuralları",
    "Placement ve kritik yerleşim",
    "Stack-up ve dönüş akımı",
    "Empedans kontrollü hatlar",
    "Sinyal bütünlüğü (SI)",
    "Güç bütünlüğü (PI) ve PDN",
    "EMI / EMC tasarım",
    "Üretim, montaj ve bring-up",
    "RF ve mikrodalga PCB",
    "RF konnektör, kablo ve ekranlama",
    "VNA ile S11/S21 ölçümü",
    "Yüksek hızlı arayüzler",
    "Termal ve mekanik güvenilirlik",
    "Tasarım doğrulama ve review",
  ];
  await page.goto("/");
  await page.locator("aside button").filter({ hasText: "Dersler" }).click();
  for (const title of titles) {
    await page.getByRole("button", { name: title + " dersini aç" }).click();
    const lesson = page.locator('article[id="selected-lesson"]');
    await expect(lesson.getByRole("heading", { name: title })).toBeVisible();
    await expect(lesson.getByRole("heading", { name: "Şimdi sen dene" })).toBeVisible();
    await expect(lesson.getByText("AŞAMA 2 / TASARIM KARARI", { exact: true })).toBeVisible();
    await expect(lesson.locator("img[alt]").first()).toHaveAttribute("alt", /.+/);
    await expect(lesson.locator("figure a[href*='commons.wikimedia.org']").first()).toHaveAttribute("href", /File:/);
    await expect(lesson.getByRole("heading", { name: "Bu dersin sonunda ne yapabileceksin?" })).toBeVisible();
    await expect(lesson.getByText("Bu çalışmanın sonunda elinde ne olmalı?", { exact: true })).toBeVisible();
    await lesson.getByText("Gerçek tasarımda nasıl kullanılır?").click();
    await expect(lesson.locator("details").first()).toHaveAttribute("open", "");
    await lesson.getByText("Kendimi nasıl kontrol ederim?").click();
    await expect(lesson.locator("details").filter({ hasText: "Kendimi nasıl kontrol ederim?" })).toHaveAttribute("open", "");
    await expect.poll(
      () => lesson.locator("img").evaluate((img) => img.complete && img.naturalWidth > 0),
      { timeout: 20000 }
    ).toBe(true);
    const sourceDetails = lesson.locator("details").filter({ hasText: "İleri teknik kaynak" });
    await sourceDetails.locator("summary").click();
    await expect(sourceDetails).toContainText(new RegExp(sourceChecks[titles.indexOf(title)], "i"));
    await page.getByRole("button", { name: "← Tüm dersler" }).click();
  }
});


test("all 18 application assessments have three choices and enforce retry before completion", async ({ page }) => {
  const titles = [
    "PCB tasarımına giriş", "Elektronik bileşenler ve datasheet",
    "Şematik tasarım ve ERC", "KiCad proje ve kütüphaneler",
    "Footprint ve üretim kuralları", "Placement ve kritik yerleşim",
    "Stack-up ve dönüş akımı", "Empedans kontrollü hatlar",
    "Sinyal bütünlüğü (SI)", "Güç bütünlüğü (PI) ve PDN",
    "EMI / EMC tasarım", "Üretim, montaj ve bring-up",
    "RF ve mikrodalga PCB", "RF konnektör, kablo ve ekranlama",
    "VNA ile S11/S21 ölçümü", "Yüksek hızlı arayüzler",
    "Termal ve mekanik güvenilirlik", "Tasarım doğrulama ve review",
  ];
  await page.goto("/");
  await page.locator("aside button").filter({ hasText: "Dersler" }).click();

  for (const title of titles) {
    await page.getByRole("button", { name: title + " dersini aç" }).click();
    const lesson = page.locator('article[id="selected-lesson"]');
    await expect(lesson.getByText("AŞAMA 2 / TASARIM KARARI", { exact: true })).toBeVisible();
    await expect(lesson.locator('button[class*="answer"]')).toHaveCount(6);
    await expect(lesson.getByRole("button", { name: /İki aşamayı da geçerek dersi tamamla/ })).toBeDisabled();
    await page.getByRole("button", { name: "← Tüm dersler" }).click();
  }
});

test("application assessment rejects a wrong answer and allows a correct retry", async ({ page }) => {
  await page.goto("/");
  await page.locator("aside button").filter({ hasText: "Dersler" }).click();
  await page.getByRole("button", { name: "Elektronik bileşenler ve datasheet dersini aç" }).click();
  const lesson = page.locator('article[id="selected-lesson"]');
  const completion = lesson.getByRole("button", { name: /İki aşamayı da geçerek dersi tamamla/ });
  await expect(completion).toBeDisabled();

  // Pass the foundational concept stage so this test isolates application-answer retry behavior.
  await lesson.locator('button[class*="answer"]').nth(1).click();
  await expect(lesson.getByText(/Temel kavram doğru/)).toBeVisible();

  const applicationChoices = lesson.locator('button[class*="answer"]').nth(3);
  await applicationChoices.click();
  await expect(lesson.getByText(/Bu seçim henüz doğru değil/)).toBeVisible();
  await expect(completion).toBeDisabled();

  await lesson.getByRole("button", { name: /B · 3.6 V; çünkü normal çalışma aralığı budur/ }).click();
  await expect(lesson.getByText(/Tasarım kararın doğru/)).toBeVisible();
  await expect(completion).toBeEnabled();
});

test("lab assessment gives feedback and supports evidence self-check", async ({ page }) => {
  await page.goto("/");
  await page.locator("aside button").filter({ hasText: "Laboratuvar" }).click();
  await page.getByRole("button", { name: /LAB 01/ }).click();
  await page.getByRole("button", { name: /A · Besleme gerilimi, LED ileri gerilimi ve hedef akım/ }).click();
  await expect(page.getByText(/Doğru\./)).toBeVisible();
  await page.getByRole("checkbox").first().check();
  await expect(page.getByText("1/7 kontrol")).toBeVisible();
});
