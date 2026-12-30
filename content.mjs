export const social = {
  youtube: 'https://youtube.com/@FurkanRDR2',
  instagram: 'https://instagram.com/FurkanRDR2',
  email: 'Furkanredemption@gmail.com'
}

export const categories = {
  grafik: 'Grafik', oynanis: 'Oynanış', trainer: 'Trainer',
  dunya: 'Harita ve Dünya', at: 'At', gorev: 'Görev', arac: 'Mod Araçları'
}

// En yeni kayıt en üstte. Boş alanlar yayımlanana kadar bağlantı gösterilmez.
export const mods = [
  {
    id: 'visual', name: 'FurkanRDR2 Visual', category: 'grafik',
    description: 'RDR2’de günün saatine ve hava durumuna göre ışığı, renkleri ve atmosferi ayarlayan 16 profil. ReShade gerektirmez.',
    image: 'assets/visual.jpg', featured: true, version: '0.5.0',
    imageNote: 'Temsili kapak görseli · Yapay zekâ ile oluşturuldu.',
    guideTitle: 'Kurulum ve Kullanım Rehberi',
    steps: [
      '<strong>Hazırlık.</strong> Windows x64 için oyun sürümünle uyumlu ScriptHookRDR2, tek bir ASI yükleyici ve Lenny’s Mod Loader (LML) gerekir. Bunlar ZIP’e dahil değildir.',
      '<strong>Oyunu kapat.</strong> Eski Visual dosyalarını oyun dışında yedekle. 0.4.0’dan geçiyorsan FurkanRDR2_Visual.addon64 ve reshade-shaders/Shaders/FurkanRDR2_Visual.fx dosyalarını da oyun dışına taşı. Bu sürüm ek keskinleştirme uygulamaz.',
      '<strong>ZIP’i aç.</strong> İndir düğmesinden FurkanRDR2_Visual_0.5.0.zip dosyasını al. İçindeki <strong>FurkanRDR2_Visual.asi</strong> dosyasını RDR2.exe’nin yanına kopyala.',
      '<strong>LML dosyalarını yerleştir.</strong> Arşivin lml klasöründeki FurkanRDR2_Visual klasörünü oyunun lml klasörüne kopyala. install.xml ve fr2v_light.xml dosyaları lml/FurkanRDR2_Visual içinde olmalı.',
      '<strong>Hikâye Modu’na gir.</strong> Dışarıda karakter kontrolünü aldıktan sonra birkaç saniye bekle. Visual açık başlar. <strong>Ctrl + F10</strong> tuşlarına birlikte yarım saniye basıp bırakarak açıp kapatabilirsin. Red Dead Online için modsuz kurulum kullan.'
    ],
    download: 'https://www.mediafire.com/file/6k94c8u6c8i79rm/FurkanRDR2_Visual_0.5.0.zip/file'
  },
  {
    id: 'manager', name: 'FurkanRDR2 Mod Manager', category: 'arac',
    description: 'FurkanRDR2 Mod Manager, Red Dead Redemption 2 için ASI ve LML dosyalarını ayrı ayrı inceleyen profesyonel bir mod yönetim aracıdır.',
    image: 'assets/manager.jpg', featured: true,
    version: '', guideTitle: 'Kurulum ve İlk Kullanım Rehberi',
    steps: [
      '<strong>Oyunu kapat.</strong> Mod dosyalarında değişiklik yapacaksan önce bu dosyaların bir kopyasını oyun klasörünün dışında sakla.',
      '<strong>Mod Manager’ı indir.</strong> Yukarıdaki <strong>İndir</strong> düğmesiyle MediaFire sayfasını aç ve <strong>FurkanRDR2_ModManager.exe</strong> dosyasını indir.',
      '<strong>Programı aç.</strong> İndirdiğin dosyaya çift tıkla. Bir kurulum penceresi açılırsa ekrandaki adımları tamamla ve FurkanRDR2 Mod Manager’ı başlat.',
      '<strong>Oyun klasörünü belirle.</strong> Program bir klasör seçmeni isterse <strong>RDR2.exe</strong> dosyasının bulunduğu ana klasörü seç. Bu adımda <strong>lml</strong> alt klasörünü seçme.',
      '<strong>ASI dosyalarını incele.</strong> Mod Manager’ın gösterdiği ASI dosyalarını oyun klasöründeki <strong>.asi</strong> uzantılı dosyalarla karşılaştır. Örneğin FurkanRDR2 Trainer kuruluysa <strong>FurkanRDR2_Trainer.asi</strong> adını ara.',
      '<strong>LML modlarını ayrı kontrol et.</strong> Lenny’s Mod Loader (LML) kullanıyorsan oyun dizinindeki <strong>lml</strong> klasörünü aç. Buradaki mod klasörlerini Mod Manager’ın LML için gösterdiği kayıtlarla karşılaştır.',
      '<strong>Bir mod görünmüyorsa</strong> önce doğru oyun klasörünü kontrol ettiğinden emin ol. Ardından modun kendi kurulum rehberindeki dosya yollarını bilgisayarındaki konumlarla karşılaştır. Dosyaları düzelttiysen Mod Manager’ı yeniden açıp kontrol et.'
    ], download: 'https://www.mediafire.com/file/66xi4zcznp9ajkx/FurkanRDR2_ModManager.exe/file'
  },
  {
    id: 'trainer', name: 'FurkanRDR2 Trainer', category: 'trainer',
    description: 'RDR2 hikâye modu için FurkanRDR2 trainer projesi.',
    image: 'assets/trainer.jpg', featured: true,
    version: '', steps: [
      'Oyunu kapat ve kayıt dosyalarını yedekle. Oyun klasöründe değiştireceğin dosyaların da bir kopyasını al.',
      'Yukarıdaki <strong>İndir</strong> düğmesinden <strong>FurkanRDR2 Trainer.zip</strong> arşivini indir ve içindeki <strong>FurkanRDR2_Trainer.asi</strong> dosyasını çıkar.',
      'Red Dead Redemption 2’nin kurulu olduğu klasörü aç. <strong>RDR2.exe</strong> dosyasını görüyorsan doğru klasördesin.',
      'Script Hook RDR2 ile kurulum için <a href="https://www.dev-c.com/rdr2/scripthookrdr2/"><u>geliştiricinin sayfasından</u></a> oyun sürümünle uyumlu paketi indir. <strong>ScriptHookRDR2.dll</strong> dosyasını RDR2.exe ile aynı klasöre kopyala. Uyumlu bir ASI yükleyicin yoksa paketteki <strong>dinput8.dll</strong> dosyasını da aynı klasöre ekle. Paketteki NativeTrainer.asi ayrı bir trainer olduğu için onu kopyalamana gerek yok.',
      '<strong>FurkanRDR2_Trainer.asi</strong> dosyasını doğrudan RDR2.exe’nin yanına kopyala. Bu dosyayı lml klasörüne taşıma.',
      'Oyunu başlat ve <strong>Hikâye Modu</strong>’nu seç. Red Dead Online’a geçmeden önce oyunu kapat ve modsuz kuruluma dön.'
    ], download: 'https://www.mediafire.com/file/359gw7yo61x82l9/FurkanRDR2+Trainer.zip/file'
  }
]

// Her video için title ve url girin.
export const videos = []
