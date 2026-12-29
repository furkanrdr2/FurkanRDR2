import {plansHtml} from './plans.mjs'
import { writeFileSync } from 'node:fs'
import { categories, social, mods, videos } from './content.mjs'

const paths = {
  index:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
  modlar:'m2 7 10-5 10 5-10 5Z M2 12l10 5 10-5 M2 17l10 5 10-5',
  rehberler:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  videolar:'M5 5h14q3 0 3 3v8q0 3-3 3H5q-3 0-3-3V8q0-3 3-3 M10 9l5 3-5 3Z',
  hakkimda:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M3 21q0-8 9-8t9 8Z',
  iletisim:'M2 5h20v14H2Z M2 6l10 7 10-7',
  ig:'M8 2h8q6 0 6 6v8q0 6-6 6H8q-6 0-6-6V8q0-6 6-6 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M17.5 6.5h.1',
  arrow:'M3 12h18m-7-7 7 7-7 7',
  star:'M12 2l3 7 7 .6-5.5 5 1.8 7L12 18l-6.3 3.6 1.8-7-5.5-5L9 9Z',
  down:'M12 2v13m-6-6 6 6 6-6 M3 15v6h18v-6',
  diamond:'M2 9l4-6h12l4 6-10 13Z M2 9h20 M12 22 8 9l4-6 4 6Z',
  latest:'M21 12a9 9 0 1 1-3-6.7L21 8 M21 3v5h-5 M12 7v5l3 2',
  play:'M6 3v18l15-9Z', menu:'M3 5h18M3 12h18M3 19h18',
  external:'M14 3h7v7m0-7L10 14M9 5H4v15h15v-5'
}
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="${['star','play'].includes(key)?'currentColor':'none'}" d="${paths[key]}"/></svg>`
const pages = {index:'Ana Sayfa',modlar:'Modlar',rehberler:'Rehberler',videolar:'Videolar',hakkimda:'Hakkımda',iletisim:'İletişim'}
const socialLinks = `<div class="social"><a href="${social.youtube}" aria-label="YouTube">${icon('videolar')}</a><a href="${social.instagram}" aria-label="Instagram">${icon('ig')}</a></div>`
const brand = '<a class="brand" href="index.html"><img src="assets/logo.jpg" width="112" height="112" alt=""><span>FURKAN<b>RDR2</b><small>RDR2 MOD MERKEZİ</small></span></a>'
const youtube = `<a class="btn outline" href="${social.youtube}">${icon('play')} YouTube Kanalım ${icon('external')}</a>`
const url = 'https://furkanrdr2.github.io/FurkanRDR2/'
const canonicalUrls = new Set()
function page(id,title,description,body,active=id,image='assets/west.jpg') {
  const name = id === 'index' ? 'FurkanRDR2 | RDR2 Modları, Mod Manager ve Trainer'
    : title.startsWith('FurkanRDR2 ') ? title + ' – İndir ve Kur' : title + ' | FurkanRDR2'
  const file = id + '.html'
  const canonical = id === 'index' ? url : url + file
  canonicalUrls.add(canonical)
  const nav = Object.entries(pages).map(([key,label])=>`<a href="${key}.html"${active===key?' aria-current="page"':''}>${icon(key)}${label}</a>`).join('')
  writeFileSync(new URL(file,import.meta.url),`<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${name}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#100606">
${id === 'index' ? '  <meta name="google-site-verification" content="gJaf2ifr0QGI9IUmT5QbYcQF3ygslEDo543NDEb3lQw">' : ''}
  <meta property="og:site_name" content="FurkanRDR2">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${name}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${url+image}">
  <meta property="og:type" content="website">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="assets/logo.jpg">
  <link rel="stylesheet" href="assets/style.css">${id === 'trainer' ? '<link rel="stylesheet" href="plans.css">' : ''}
  <script defer src="assets/site.js"></script>
</head>
<body>
<header><div class="wrap bar">
  ${brand}
  <button id="menu" aria-label="Menü" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
  <nav id="nav" aria-label="Ana menü">${nav}</nav>
  ${socialLinks}
</div></header>
<main>${id==='index'?body:`<div class="wrap inner"><a class="back" href="${active==='modlar'&&id!==active?'modlar':'index'}.html">‹ &nbsp; ${active==='modlar'&&id!==active?'Modlar':'Ana Sayfa'}</a><h1>${title}</h1>${body}</div>`}</main>
<footer><div class="wrap bar">${brand}<p>Bağımsız bir RDR2 mod projesidir. Rockstar Games ile bağlantısı yoktur.</p>${socialLinks}</div></footer>
</body>
</html>
`)
}

const categoryLinks = Object.entries(categories).map(([key,value])=>`<a href="modlar.html#${key}">${value}</a>`).join('')
const cards = list => `<div class="grid">${list.map(m=>`
  <a class="card" data-category="${m.category}" href="${m.id}.html">
    <div class="cover"><img src="${m.image}" alt=""><span>${categories[m.category]}</span></div>
    <div class="caption"><div><h3>${m.name}</h3><p>${m.description}</p></div>${icon('arrow')}</div>
  </a>`).join('')}</div>`
const features = [
  ['modlar','Mod Merkezi','Tüm modları keşfet'],
  ['rehberler','Kurulum Rehberleri','Kurulum öncesi hazırlık'],
  ['diamond','Kategoriler','Türüne göre modları bul'],
  ['latest','Son Eklenenler','Yeni projelere göz at']
].map(([key,name,desc],i)=>`<a href="${['modlar.html','rehberler.html','#kategoriler','#son'][i]}">${icon(key)}<span>${name}<small>${desc}</small></span></a>`).join('')
page('index','RDR2 Mod Merkezi','FurkanRDR2 Visual, Mod Manager ve Trainer projelerini incele. Red Dead Redemption 2 modları, Türkçe rehberler ve videoları keşfet.',`
<section class="hero">
  <div class="intro">
    <strong>Red Dead Redemption 2</strong>
    <h1>RDR2 MODLARININ <em>RESMÎ MERKEZİ</em></h1>
    <p>FurkanRDR2 modlarını ve araçlarını tek bir yerde keşfet. Mod Manager ve Trainer projelerini incele, Türkçe rehberlere ve videolara ulaş.</p>
    <div class="actions"><a class="btn" href="modlar.html">${icon('down')} Modları Görüntüle</a>${youtube}</div>
  </div>
</section>
<div class="wrap">
  <div class="features">${features}</div>
  <section><div class="heading"><h2>${icon('star')} Öne Çıkan Modlar</h2><a href="modlar.html">Tüm Modları Gör ${icon('arrow')}</a></div>
  ${cards(mods.filter(m=>m.featured))}</section>
  <section id="son"><h2>${icon('latest')} Son Eklenen Modlar</h2>
  ${mods.slice(0,4).map(m=>`<a class="row" href="${m.id}.html"><img loading="lazy" src="${m.image}" alt="">${m.name}<small>${categories[m.category]}</small>${icon('arrow')}</a>`).join('')}</section>
  <section id="kategoriler"><h2>${icon('modlar')} Kategoriler</h2><div class="chips">${categoryLinks}</div></section>
</div>`)

page('modlar','Mod Merkezi','RDR2 modlarını ve araçlarını kategoriye göre incele.',`
  <div class="chips filters"><a href="#tumu">Tümü</a>${categoryLinks}</div>
  ${cards(mods)}
  <p hidden id="empty" role="status">Bu kategoriye henüz mod eklenmedi.</p>`)

for (const m of mods) {
  page(m.id,m.name,m.description,`
  <article class="detail">
    ${m.imageNote ? '<figure>' : ''}<img src="${m.image}" alt="${m.name} temsili kapak görseli">${m.imageNote ? '<figcaption>'+m.imageNote+'</figcaption></figure>' : ''}
    <div><p>${m.description}</p>
      <dl><dt>Kategori</dt><dd><a href="modlar.html#${m.category}">${categories[m.category]}</a>${m.id === 'trainer' ? '<strong style="display:block;margin-top:.35rem;color:var(--gold);font-size:.95rem">HEM ÜCRETSİZ HEM PREMİUM seçenekler mevcuttur.</strong>' : ''}</dd>
      <dt>Sürüm</dt><dd>${m.version || 'Henüz açıklanmadı'}</dd></dl>
      ${m.download ? `<a class="btn" href="${m.download}">${icon('down')} İndir</a>` : '<p class="notice">İndirme bağlantısı henüz yayımlanmadı.</p>'}
    </div>
  </article>
  ${m.id === 'trainer' ? plansHtml : ''}
  <h2>${icon('rehberler')} ${m.guideTitle || 'Kurulum Rehberi'}</h2>
  ${m.steps.length ? '<ol>'+m.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol>' : '<p>Bu proje için kurulum adımları henüz yayımlanmadı.</p>'}
  <a class="row" href="rehberler.html">Kurulum öncesi hazırlık ${icon('arrow')}</a>`,'modlar',m.image)
}

page('rehberler','Kurulum Rehberleri','RDR2 modlarını kurmadan önce yedekleme, sürüm ve uyumluluk kontrolleri.',`
  <article class="panel"><h2>Kurulum öncesi hazırlık</h2>
  <ol><li>Oyunu kapat. Kayıt dosyalarını ve değiştireceğin dosyaları ayrı bir klasöre yedekle.</li>
  <li>Modun desteklediği oyun sürümünü ve gerekli ek araçları kendi kurulum rehberinden kontrol et.</li>
  <li>Modları tek tek kur. Her kurulumdan sonra hikâye modunda oyunun açıldığını kontrol et.</li>
  <li>Red Dead Online’a geçmeden önce oyunu modsuz hâline döndür.</li></ol></article>
  <h2>Proje rehberleri</h2>
  ${mods.map(m=>`<a class="row" href="${m.id}.html">${m.name}<small>${m.steps.length?'Rehberi aç':'Henüz yayımlanmadı'}</small>${icon('arrow')}</a>`).join('')}`)

page('videolar','Videolar','FurkanRDR2 YouTube kanalına ve RDR2 videolarına ulaş.',`
  <div class="panel"><h2>${icon('play')} FurkanRDR2</h2>
  <p>Red Dead Redemption 2 videolarımı YouTube kanalımda izleyebilirsin.</p>${youtube}</div>
  ${videos.map(v=>`<a class="row" href="${v.url}">${v.title}${icon('external')}</a>`).join('')}`)

page('hakkimda','Hakkımda','FurkanRDR2 ve Red Dead Redemption 2 projelerim hakkında.',`
  <article class="panel"><h2>Merhaba, ben Furkan.</h2>
  <p>Red Dead Redemption 2 için modlar ve araçlar geliştiriyorum. FurkanRDR2 Mod Manager ve Trainer projelerimi burada bir araya getirdim.</p>
  <p>Her projenin sayfasından sürüm bilgilerini ve kurulum rehberinin durumunu takip edebilirsin. Soruların ve önerilerin için bana ulaşabilirsin.</p>
  <a class="btn" href="iletisim.html">${icon('iletisim')} İletişim</a></article>`)

page('iletisim','İletişim','FurkanRDR2 e-posta adresi, Instagram ve YouTube hesapları.',`
  <p>Modlarla ilgili soru ve önerilerini e-posta ile gönderebilirsin.</p>
  <a class="row" href="mailto:${social.email}">${icon('iletisim')} ${social.email}${icon('arrow')}</a>
  <a class="row" href="${social.youtube}">${icon('videolar')} YouTube · @FurkanRDR2${icon('external')}</a>
  <a class="row" href="${social.instagram}">${icon('ig')} Instagram · @FurkanRDR2${icon('external')}</a>`)


const entries = [...canonicalUrls].map(loc => '  <url><loc>' + loc + '</loc></url>')
writeFileSync(new URL('sitemap.xml', import.meta.url), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries,
  '</urlset>', ''
].join('\n'))
