/* i18n.js : bouton FR/EN pour juliusboko.github.io
   À charger juste AVANT le script principal de index.html. */
(function () {
  var KEY = 'pf-lang', lang = 'fr';
  try { lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'fr'; } catch (e) {}

  /* ---------- Bouton FR | EN ---------- */
  var css = document.createElement('style');
  css.textContent = '.lang{position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);right:max(12px,env(safe-area-inset-right,0px));z-index:50;display:flex;border:1px solid var(--rule);border-radius:999px;background:var(--surface);overflow:hidden;font:500 .8rem var(--mono)}.lang button{font:inherit;border:0;background:none;color:var(--ink);padding:6px 12px;cursor:pointer}.lang button[aria-pressed=true]{background:var(--ink);color:var(--paper)}';
  document.head.appendChild(css);
  var box = document.createElement('div');
  box.className = 'lang'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Langue / Language');
  ['fr', 'en'].forEach(function (l) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = l.toUpperCase(); b.setAttribute('aria-pressed', String(l === lang));
    b.onclick = function () { if (l === lang) return; try { localStorage.setItem(KEY, l); } catch (e) {} location.reload(); };
    box.appendChild(b);
  });
  document.body.appendChild(box);
  if (lang !== 'en') return;

  /* ---------- Traductions des articles ---------- */
  var TH = { 'Art de vivre': 'Lifestyle', 'Voyage': 'Travel', 'Santé & beauté': 'Health & beauty', 'High-tech': 'Tech' };
  var FM = { 'Article explicatif': 'Explainer', 'Classement': 'Ranking', 'Conseils pratiques': 'Practical tips', 'Sélection': 'Selection', 'Guide pas à pas': 'Step-by-step guide', 'Idées cadeaux': 'Gift ideas' };

  /* Un article sans "html" garde son texte français (avec une note) ; son titre et son extrait sont traduits. */
  var EN = {
    'loupe-orme': { title: 'Why Is Elm Burl So Sought After in Furniture Making?', excerpt: 'Today, elm burl enjoys growing popularity, as it is commonly used to make a wide range of furniture. Indeed, this material is frequently used in…' },
    'villes': { title: 'Top 10 Cities to Visit on Your Vacation', excerpt: 'So that you can enjoy better vacation experiences, a ranking of the best cities based on well-known magazines is offered. These cities are ranked according to a number of…' },
    'diamant': { title: 'Why Is a Diamond Cut With Many Facets?', excerpt: 'Rough diamonds do not sparkle and have been used as gemstones for centuries. In other words, they were once used in their raw state. Raw crystals can…' },
    'peau': { title: '7 Techniques for Beautiful Skin in 2024', excerpt: 'Beautiful skin requires a well-suited care routine. With this in mind, we have compiled a series of techniques developed by health experts and experienced dermatologists…' },
    'jeux-video': { title: 'New Video Games to Discover This Fall', excerpt: 'Many gamers were treated to big titles in the first half of 2022. The most notable releases include the Pokémon spin-off, Horizon Forbidden West, Gran Turismo, Elden Ring and…' },
    'croisiere': { title: 'Where to Go on Your First Cruise?', excerpt: 'Going on a cruise is a great way to enjoy your vacation. Whether it is your first cruise or you are a seasoned explorer, there are many cruise options…' },
    'processeur': { title: 'How to Replace Your Processor', excerpt: 'A processor, or CPU, is a logic circuit built into a computer. Its role is to execute instructions on behalf of the programs installed on the system. It also performs logical operations…' },
    'rhum': {
      title: 'What Is the Best Gift for a Rum Lover?',
      excerpt: 'Rum is such a versatile spirit that it is no surprise so many people count it among their favorite drinks. Still, it can sometimes be hard to find what gift to give a…',
      plan: ['Rum tasting boxes', 'Printed ceramic mug', 'Rum cocktail kit', 'Rum chocolates'],
      html: `<p>Rum is such a versatile spirit that it is no surprise so many people count it among their favorite drinks. Still, it can sometimes be hard to find the right gift for a rum enthusiast. Here is a list of the best gifts you can give a rum lover to make them happy.</p>
<h2 id="rhum--boîtes-de-dégustation-de-rhum">Rum tasting boxes</h2>
<p>Rum tasting boxes suit beginners and seasoned tasters alike. You can <a href="https://www.macaveatoi.com/" target="_blank" rel="noopener">follow this link</a> to learn more about them. Each box comes with a selection of drinks, tasting notes and instructions on how best to enjoy them. These rum-themed tasting boxes are designed to help rum lovers discover new flavors. They let recipients treat their taste buds and share the experience with others.</p>
<h2 id="rhum--tasse-en-céramique-imprimée">Printed ceramic mug</h2>
<p>You can give your favorite rum lover a white ceramic mug with a message printed in black. For example, you could add a funny line such as “Rum is life”. Make sure the message is printed on both sides so the mug suits left- and right-handers alike. Also check that it is microwave-safe and can hold all kinds of hot or cold drinks. It is an ideal present for a rum lover with a sense of humor.</p>
<h2 id="rhum--kit-de-cocktail-de-rhum">Rum cocktail kit</h2>
<p>This is a gift that is sure to please a rum lover. A rum cocktail kit usually includes aromatic blends with citrus, mint and cinnamon. Most of these kits come with a glass infusion bottle and stainless steel tasting straws. All the recipient has to do is add rum, and that's it! They will have their own custom rum infusions, made to order. Some cocktail kits include instructions that let the recipient create delicious mixes.</p>
<h2 id="rhum--chocolat-avec-rhum">Rum chocolates</h2>
<p>Chocolate is one of the best possible pairings with rum, creating a sensory spectrum that is hard to match. You can give a rum lover a box of miniature rum-flavored chocolates. However tiny and delicate they are, they are not meant to be gobbled down. The precise flavors of the fillings and the complexity of the rum should be appreciated in small bites. It is undeniably one of the best gifts for lovers of spirits and sweets.</p>`
    },
    'sport': {
      title: 'What Is the Best Sport to Get Back in Shape?',
      excerpt: 'There are a whole range of sports you should consider if you are looking for a way to get in shape. For a sport to work on your body, it must raise your heart rate and work all the major muscle groups…',
      plan: ['Walking', 'Wrestling', 'Cycling', 'Running'],
      html: `<p>There are a whole range of sports you should consider if you are looking for a way to get back in shape. For a sport to have an effect on your body, it must raise your heart rate and work all of your body's major muscle groups. Here is a list of the best sports you can do to get fit.</p>
<h2 id="sport--la-marche">Walking</h2>
<p>Walking is a simple but powerful exercise. You can learn more about its benefits by visiting <a href="https://www.healthiehour.fr/" target="_blank" rel="noopener">healthie hour</a>. It can help you stay trim, improve your cholesterol, strengthen your bones, control your blood pressure and boost your mood. A number of studies have shown that walking can even strengthen memory and prevent age-related memory loss. All you need to get started is some time and a good pair of supportive shoes.</p>
<h2 id="sport--la-lutte">Wrestling</h2>
<p>Wrestling is excellent for overall physical health and fitness, as it requires strength, balance, agility, endurance, power, coordination and skill. Pushing and pulling movements work the upper body and, since you spend most of your time in a crouching position, your legs get a serious workout too. Core strength is essential for balance during explosive movements, while flexibility makes it possible to pull off maneuvers and fend off the opponent's attacks. A wrestling match means six minutes of non-stop action, which also demands excellent cardiovascular fitness.</p>
<h2 id="sport--le-cyclisme">Cycling</h2>
<p>Cycling is one of the best cardiovascular exercises there is. You can always add a competitive touch when you ride, for example by challenging yourself to go faster and beat a time you set earlier. As a sport, road and track racing involve every part of the human body. Of course, lower-body strength and endurance play an important role here.</p>
<h2 id="sport--la-course-à-pied">Running</h2>
<p>Whether it is a marathon or a simple jog, running is one of the most effective sports for getting back in shape. It demands a lot of endurance, resilience and body strength. That is why many runners follow a rigorous training regimen, which lets them be in top form on race day. So whether you think you could run competitively or just as a hobby, it is truly worth it.</p>`
    }
  };

  var el = document.getElementById('data'), A = JSON.parse(el.textContent);
  A.forEach(function (a) {
    a.theme = TH[a.theme] || a.theme; a.format = FM[a.format] || a.format;
    var e = (window.EN_EXTRA || {})[a.slug] || EN[a.slug]; if (!e) return;
    a.title = e.title; a.excerpt = e.excerpt;
    if (e.html) { e.plan.forEach(function (t, i) { a.plan[i].t = t; }); a.html = e.html; }
    else a.html = '<p><em>The English version of this article is coming soon. The original French text follows.</em></p>' + a.html;
  });
  el.textContent = JSON.stringify(A);

  /* ---------- Textes de l'interface ---------- */
  document.documentElement.lang = 'en';
  var md = document.querySelector('meta[name=description]');
  if (md) md.content = 'Portfolio of Julius Boko, freelance web and SEO writer: more than five years of experience, search-optimized articles on travel, tech, health and beauty, and lifestyle.';

  var M = {
    'Rédacteur web & SEO · Freelance · Télétravail': 'Web writer & SEO · Freelance · Remote',
    'Des articles': 'Clear,',
    'clairs, structurés': 'well-structured',
    'et prêts pour le référencement.': 'articles, ready for search.',
    "Plus de cinq ans de rédaction web pour des sites de conseils, de voyage, de high-tech et d'art de vivre. Voici une sélection d'articles livrés, à lire en entier.": 'More than five years of web writing for advice, travel, tech and lifestyle sites. Here is a selection of delivered articles, to read in full.',
    'Me contacter': 'Contact me', 'Profil LinkedIn ↗': 'LinkedIn profile ↗',
    'Ce que je fais': 'What I do',
    'Rédaction optimisée SEO': 'SEO-optimized writing',
    'Plan en Hn, intertitres explicites, chapô qui annonce le sujet et liens sortants intégrés naturellement dans le texte.': 'Hn outline, explicit subheadings, an intro that announces the topic, and outbound links woven naturally into the text.',
    'Formats variés': 'Varied formats',
    'Classements, sélections, guides pas à pas, articles explicatifs et conseils pratiques, de 400 à 1 300 mots.': 'Rankings, selections, step-by-step guides, explainers and practical tips, from 400 to 1,300 words.',
    'Sujets très différents': 'Very different topics',
    'Voyage, high-tech et jeux vidéo, santé et beauté, joaillerie, ameublement, gastronomie.': 'Travel, tech and video games, health and beauty, jewelry, furniture, gastronomy.',
    'Français et anglais': 'French and English',
    'Rédaction en français, lecture et recherche documentaire en anglais.': 'Writing in French, reading and research in English.',
    'Expérience': 'Experience',
    'Janvier 2023 – janvier 2026': 'January 2023 – January 2026',
    'Rédacteur web freelance · Web-Evolution': 'Freelance web writer · Web-Evolution',
    "Rédaction régulière d'articles de blog et de contenus SEO sur des thématiques variées, à partir de briefs et de mots-clés fournis, avec intégration de liens et reprise des textes après relecture.": 'Regular writing of blog articles and SEO content on a wide range of topics, from briefs and keywords provided, including link integration and revisions after proofreading.',
    'Janvier 2021 – janvier 2023': 'January 2021 – January 2023',
    'Rédacteur web freelance · White.Page': 'Freelance web writer · White.Page',
    "Rédaction de contenus web variés sur de nombreuses thématiques, en m'adaptant au sujet, au ton et au format demandés pour chaque commande.": 'Writing varied web content on many topics, adapting to the subject, tone and format requested for each order.',
    'Un article à rédiger, un blog à alimenter ou un poste en télétravail\u00a0? Écrivez-moi.': 'An article to write, a blog to feed, or a remote position? Get in touch.',
    'E-mail': 'Email',
    'Julius Boko · Rédacteur web freelance · Disponible en télétravail': 'Julius Boko · Freelance web writer · Available for remote work',
    '← Tous les articles': '← All articles', "Plan de l'article": 'Article outline',
    /* Générés par le script principal */
    'Tous': 'All', "Lire l'article →": 'Read the article →',
    'mots': 'words', 'thématiques': 'topics', 'ans de rédaction web': 'years of web writing',
    'Longueur': 'Length', 'Lecture': 'Reading', 'Intertitres': 'Subheadings', 'Thème': 'Topic',
    '← Précédent': '← Previous', 'Suivant →': 'Next →',
    'Copier': 'Copy', 'Copié': 'Copied', 'Sélectionné': 'Selected'
  };
  var RX = [[/^([\d,]+) mots$/, '$1 words'], [/^(\d+) min de lecture$/, '$1 min read'], [/^(\d+) intertitres$/, '$1 subheadings']];

  function fix(n) {
    if (n.nodeType === 3) {
      var v = n.nodeValue, raw = v.trim(); if (!raw) return;
      var k = raw.replace(/(\d)[\u202f\u00a0](?=\d{3})/g, '$1,'), o = M[k];
      if (o === undefined) RX.some(function (r) { if (r[0].test(k)) { o = k.replace(r[0], r[1]); return true; } });
      if (o === undefined && k !== raw) o = k;
      if (o !== undefined && o !== raw) n.nodeValue = v.replace(raw, o);
    } else if (n.nodeType === 1 && n.tagName !== 'SCRIPT' && n.tagName !== 'STYLE') {
      n.childNodes.forEach(fix);
    }
  }
  fix(document.body);
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(fix); }); })
    .observe(document.body, { childList: true, subtree: true });

  var T = document.querySelector('title');
  function fixTitle() { var t = document.title.replace('rédacteur web', 'web writer'); if (t !== document.title) document.title = t; }
  fixTitle(); new MutationObserver(fixTitle).observe(T, { childList: true });
})();
