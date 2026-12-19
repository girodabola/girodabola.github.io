'use strict';
// Migration preview only. The GitHub Pages production build is not modified.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
cp.execFileSync(process.execPath,['scripts/build-seo.cjs'],{stdio:'inherit'});
const root=path.resolve('_site');
// Endereço oficial aprovado; modo preview explícito conserva noindex.
const newBase='https://ogirodabola.pages.dev';
const oldBase='https://girodabola.github.io';
const release=process.env.GIRO_CLOUDFLARE_RELEASE!=='preview';
// Publish only known public files. Never expose backend source or workflow files.
const allowed=new Set(['index.html','analytics-consent.js','torcedor.html','noticias','privacidade','sobre','contato','termos','guia','images','robots.txt','sitemap.xml','ads.txt','googled71e59f5ed9f29e5.html']);
for(const entry of fs.readdirSync(root))if(!allowed.has(entry))fs.rmSync(path.join(root,entry),{recursive:true,force:true});
// Preserve original canonical URLs during validation; don't create duplicate search results.
fs.writeFileSync(path.join(root,'_headers'),'/*\n'+(release?'':'  X-Robots-Tag: noindex\n')+'  X-Content-Type-Options: nosniff\n');
function mark(dir){for(const f of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,f.name);if(f.isDirectory())mark(p);else if(f.name.endsWith('.html')&&!/^google[a-f0-9]+\.html$/.test(f.name)){let html=fs.readFileSync(p,'utf8');if(!html.includes('</head>'))throw Error('Missing head: '+p);if(release){html=html.split(oldBase).join(newBase).split(encodeURIComponent(oldBase)).join(encodeURIComponent(newBase));}else{html=html.replace('</head>','<meta name="robots" content="noindex"></head>');}fs.writeFileSync(p,html)}}}
mark(root);
// Stable 96x96 favicon using the existing portal's G and brand colors.
const icon=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAGAAAABgBAMAAAAQtmoLAAAAMFBMVEXG/z3D+zy88jqz5jim1jWaxjGMtS57nilqiCRdeCFJXhw2RhckLxIYHw8MEAsHCQqkeBR2AAACK0lEQVR42u2Xu0sDMRjAc62PIgrq7FBQEUHwUcFFsYLgWhAUZyftoIJ/gLgqbrrq4CAo2sFFROrYpQ/QsdQuoihYFB+0evc5XNJLLvnS66qXJVzy/e5LvuedAaS+ESA+4AM+8JeABmTdPElnCq+dI6PTw64dUA1zL8z2jYWksKUEnmLCqZdLNYDHsOsUY1ktUA5LN5p0dmUrmTNFaW1IZ9bda9lmYY2VHlRGPsOPZC2pAI2Ge2U4AKoB4lWhpZOClT9aJISQIO7pT7bceEpXUlFCmnHHbTB5Jx6+10gLClRYAO3zgbXZigI3FBgXQ3EHBVZpzN8BOgTgmyqYAI/AB71BVgMIfri0p9CQ15xO2NOcNql5a7TbS0nNicDgvgTKIdtpFa9l5od62XNdyttTj2cgZ09TNFWN6ojpAWpUS5nSKoCml6lOOB4oCtuWGuD8QF9p0Mc3R6akDg1L1JlxCna7p3JfVMtwD4ABQX1DAb0GIid0yZ2BbQC6Ysy9mnpmBDmSIfqPEALXkqP1gKnwG3cHi5q7y2ktioTiNUTt+VmrISD3mXJCBILYkYAJDrAF+zZNaF16Z1rPhDeE0LrEktmaz/EeCaBlxqoavHEr/ZK/WCeyo8VSeaAM20Ec+FICK3htbY7VaqHuHndbo0lL0dofq1MDPMrycdB+L527xIPboAfgUJDvO4VaAKSiVfHerZK2P7DIOL5KFwIdke7IrMIEhv9r6QM+8L+BXwQ8w++hHtBpAAAAAElFTkSuQmCC','base64');
fs.mkdirSync(path.join(root,'images'),{recursive:true});
fs.writeFileSync(path.join(root,'images','giro-favicon.png'),icon);
const siteUrl=(release?newBase:oldBase)+'/';
function identity(dir){
 for(const f of fs.readdirSync(dir,{withFileTypes:true})){
  const p=path.join(dir,f.name);
  if(f.isDirectory()){identity(p);continue;}
  if(!f.name.endsWith('.html')||/^google[a-f0-9]+\.html$/.test(f.name))continue;
  let html=fs.readFileSync(p,'utf8');
  if(!/<link[^>]*rel=["'](?:shortcut )?icon["']/i.test(html))html=html.replace('</head>','<link rel="icon" type="image/png" sizes="96x96" href="/images/giro-favicon.png"><link rel="apple-touch-icon" href="/images/giro-favicon.png"></head>');
  if(p===path.join(root,'index.html')){
   const schema={'@context':'https://schema.org','@type':'WebSite',name:'O Giro da Bola',alternateName:'Giro da Bola',url:siteUrl,inLanguage:'pt-BR'};
   const oldSchema=/<script type="application\/ld\+json">([^<]*"@type"\s*:\s*"WebSite"[^<]*)<\/script>/;
   if(!oldSchema.test(html))throw Error('WebSite structured data missing');
   html=html.replace(oldSchema,'<script type="application/ld+json">'+JSON.stringify(schema)+'</script>');
   html=html.replace('<title>O Giro da Bola | Notícias, jogos e classificação do futebol</title>','<title>O Giro da Bola | Notícias de futebol, jogos e resultados</title>');
   html=html.replace(/<meta property="og:title" content="[^"]*">/,'<meta property="og:title" content="O Giro da Bola | Notícias de futebol, jogos e resultados">');
  }
  fs.writeFileSync(p,html);
 }
}
identity(root);
if(release){const sitemap=path.join(root,'sitemap.xml');fs.writeFileSync(sitemap,fs.readFileSync(sitemap,'utf8').split(oldBase).join(newBase));}
fs.writeFileSync(path.join(root,'robots.txt'),'User-agent: *\nAllow: /\n'+(release?'Sitemap: '+newBase+'/sitemap.xml\n':''));
for(const s of ['sobre','contato','termos','guia'])if(!fs.existsSync(path.join(root,s,'index.html')))throw Error('Missing institutional page: '+s);
if(!fs.existsSync(path.join(root,'analytics-consent.js')))throw Error('Script de consentimento ausente');
const home=fs.readFileSync(path.join(root,'index.html'),'utf8');
if(!home.includes((release?newBase:oldBase)+'/')||!home.includes('animation:introK')||!home.includes('google-adsense-account')||home.includes('adsbygoogle.js'))throw Error('Preview integrity failed');
if(!fs.existsSync(path.join(root,'noticias','manifest.json'))||!fs.existsSync(path.join(root,'ads.txt'))||!fs.existsSync(path.join(root,'privacidade','index.html')))throw Error('Missing required public asset');
console.log('Cloudflare build ready: '+(release?'new canonical URLs; indexable':'old canonical URLs; noindex')+'; original layout; no live ads; public files only.');
