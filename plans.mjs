const plans = [['1 hafta','0,99'],['1 ay','2,99'],['1 yıl','7,99'],['Sınırsız','12,99']]
export const plansHtml = `
<section class="plans" aria-labelledby="insaat">
  <span class="plan-status">PREMIUM &nbsp; / &nbsp; SATIŞ AKTİF</span>
  <h2 id="insaat">Kamp, Çiftlik ve İnşaat</h2>
  <div class="mode-list">
    <section><h3>Kamp Modu</h3><p>Çadırını kur, sandığını ve sandalyeni yerleştir. Kamp ateşinin başında NPC’lerle kahve iç, gitar çal. Akşam yemeği için koyun kes, ateşte yemek pişir.</p></section>
    <section><h3>Çiftlik Modu</h3><p>İneklerin, koyunların ve tavukların için küçük bir barınak kur. Sabahları inekleri sağ, kümesten yumurta topla. Köy hayatını kendi ritminde yaşa.</p></section>
    <section><h3>İnşaat Modu</h3><p>Ağaç kes, odun topla, kapılarını kendin yap. Evini ister tek katlı ister iki katlı inşa et. Evinin altına bir malzeme deposu tasarla. Silahlardan masalara kadar istediğin eşyaları burada sakla.</p></section>
  </div>
  <p class="version-note">1.5.0 sürümünde yalnızca çadır, sandık ve sandalye yerleştirme, inek, koyun ve tavuk ekleme ve hayvanları besleme araçları bulunur. Yerleşim ve hayvanlar oyun oturumu sonunda silinir.</p>
  <div class="terms">${plans.map(([term,price])=>`<details name="paket">
    <summary><span>${term}</span><strong>$${price}</strong><small>Tek ödeme</small><b>Paketi seç</b></summary>
    <div class="order"><p>Satın almak için Instagram’da <strong>@FurkanRDR2</strong> hesabına mesaj atın.</p>
    <blockquote>Merhaba, İnşaat Modu için “${term}” paketini ($${price}) satın almak istiyorum.</blockquote>
    <a href="https://www.instagram.com/FurkanRDR2/" target="_blank" rel="noopener noreferrer">Instagram’da mesaj at ↗</a></div>
  </details>`).join('')}</div>
  <p>Siparişler Instagram üzerinden alınır. Sitede ödeme yapılmaz. Fiyatlar ABD doları cinsindendir. Diğer Trainer özellikleri ücretsizdir.</p>
  <details><summary>Anahtarım varsa nasıl kullanırım?</summary><p>Anahtarın tamamını kopyala. Trainer içinde İnşaat Modu’nu aç ve “Anahtarı panodan yapıştır” seçeneğini kullan. Süre, anahtar oluşturulduğunda başlar. Otomatik yenileme yoktur.</p></details>
</section>`
