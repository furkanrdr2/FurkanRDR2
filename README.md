# FurkanRDR2

Red Dead Redemption 2 için bağımsız Türkçe mod portalı. Giriş dosyası `index.html`. Siteyi doğrudan tarayıcıda açabilirsiniz.

## İçerik düzenleme

1. `content.mjs` dosyasında sosyal hesapları, kategorileri, modları ve videoları düzenleyin. Metinlerde HTML özel karakterlerini kodlayın.
2. Yeni modları `mods` dizisinin başına ekleyin. `id` benzersiz bir dosya adı olmalı. Mevcut sayfa adlarını kullanmayın. Kapakları `assets` altına koyun.
3. Doğrulanmış sürümü `version`, kurulum adımlarını sırayla `steps` dizisi, gerçek indirme adresini `download` alanı üzerinden girin. Bilinmeyen alanları boş bırakın. Ana sayfada öne çıkarmak için `featured` değerini true yapın.
4. Video için `videos` dizisine `title` ve `url` alanları olan bir nesne ekleyin.
5. Depo kökünde Node.js ile `node build.mjs` çalıştırın. Ek paket gerekmez. HTML dosyaları yeniden üretilir. Kaldırılan projelerin eski HTML dosyalarını ayrıca kontrol edin.

## GitHub Pages

Şablonlar ve varsayılan site adresi `build.mjs` içindedir. Özel alan adı kullanırsanız `url` değerini güncelleyin ve yeniden oluşturun. Üretilen HTML dosyaları ve assets dizini ile main dalının kökünden yayın yapılabilir. Sunucuda Node.js gerekmez.

Logo ve manzara sağlanan tasarım referansından alınmıştır. Mod görselleri temsili kapaklardır. Alfa Slab One ve Barlow Condensed lisansları assets dizinindedir.
