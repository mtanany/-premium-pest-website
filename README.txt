Premium Pest Control — Website (Arabic & English)
==================================================
Export version: 20261224-172115 (download date and time)
Every page loads style.css and main.js with ?v=20261224-172115 so browsers
and hosting caches always fetch this export's files, never an older
copy saved under the same name. If the site still looks like an older
version, check that the ZIP file name ends with this same stamp.

HOW TO RUN / DEPLOY
-------------------
Unzip this file and upload the CONTENTS of the premium-pest-website
folder directly into public_html on your hosting, keeping the same
structure. Open index.html (Arabic home) or en/index.html (English).
sitemap.xml and robots.txt sit in the root ready for search engines;
every page already carries canonical, hreflang (ar/en) and Open Graph
tags pointing at https://premiumpestegy.com/.

STRUCTURE
---------
index.html                  Arabic home page (entry point)
ar/                         Arabic pages
  about.html                About Premium (+ testimonials + team)
  services.html             All services (the original seven) + sectors
  services/*.html           One page per service (7 services)
  areas.html                Service areas
  areas/*.html              Cairo / Al Rehab / Sheikh Zayed / Fifth Settlement
  licenses.html             Licenses & safety standards (ISO 22000 / NFSA)
  tips.html                 Expert advice / blog archive (post cards)
  article.html              Single-article TEMPLATE demo (one real
                            published article per language, verbatim)
                            — not a new live page; see note below
  faqs.html                 Frequently asked questions (footer link only)
  contact.html              Contact + free inspection form (WhatsApp)
                            + Google Map embed (6th of October City,
                            same location as the original site)
  terms.html                Terms & conditions
  warranty.html             Warranty & follow-up policy
  privacy.html              Privacy policy
en/                         English mirror of every page above
  index.html                English home page
sitemap.xml                 All ar/en URLs with hreflang alternates
robots.txt                  Allow all + sitemap location
assets/
  css/style.css             All styles (RTL + LTR), no inline styles
  js/main.js                Menu, counters, contact form
  images/                   Logo and all photos
  images/clients/           Client logo images (home page logo wall)

WORDPRESS CONVERSION MAP
------------------------
Every page shares identical header/footer markup and semantic HTML5
landmarks (header/nav/main/article/section/footer), one shared CSS
file and one shared JS file, so the split into a theme is mechanical:

  header markup (all pages)      -> header.php
  footer markup (all pages)      -> footer.php
  index.html + en/index.html     -> front-page.php
  ar/services/*.html, en/...     -> single-service.php
                                    (custom post type: service)
  ar/areas/*.html, en/areas/*    -> single-area.php
                                    (custom post type: area) or page template
  services.html / areas.html     -> archive-service.php / archive-area.php
                                    (or page templates listing the CPT)
  ar/tips.html, en/tips.html     -> home.php / index.php (blog archive);
                                    .blog-grid is the WordPress Loop:
                                    one .post-card per post, featured
                                    image (the_post_thumbnail) in
                                    .post-card__thumb, category, title
                                    (the_title) and read-more link.
                                    Card images here are placeholders
                                    reusing existing site photos; the
                                    Loop swaps in each post's real
                                    thumbnail.
  ar/article.html, en/article.html
                                 -> single.php (single article template).
                                    DEMO PAGES ONLY: each shows one real
                                    published article verbatim so the
                                    template can be reviewed on realistic
                                    content. They are not new pages for
                                    the live site — in the theme the
                                    Loop supplies the_title() in
                                    .article__title, category + date in
                                    .article__meta, the_post_thumbnail()
                                    in .article__thumb and the_content()
                                    in .article__content, and every
                                    existing article keeps its original
                                    URL. In this static build every blog
                                    card (thumbnail, title, read-more)
                                    and every related-article card links
                                    to the demo template page above
                                    (ar/article.html / en/article.html)
                                    so navigation stays inside the
                                    redesign; in the theme each card
                                    links to its own post permalink
                                    (the_permalink) instead. The
                                    articles' original URLs are
                                    preserved in url-map.txt. The
                                    article layout (.article__layout)
                                    puts the featured image atop the
                                    content column (.article__main)
                                    at that column's width, with a
                                    sticky sidebar (.article__sidebar)
                                    starting beside it, tops aligned
                                    — on the left in Arabic, mirrored
                                    in English, and never scrolling
                                    inside itself: when it is taller
                                    than the viewport, initArticle
                                    sets its sticky top negative so
                                    it travels with the page until
                                    the expert card is fully in view,
                                    then sticks — holding the table of
                                    contents (.article__toc, generated
                                    from the article H2 headings; in
                                    the theme build it automatically
                                    from the H2s in the_content(),
                                    each H2 carrying the id its
                                    contents item links to) and the
                                    Talk to an Expert CTA card
                                    (.article__expert: WhatsApp +
                                    call). A WhatsApp CTA
                                    (.article__inline-cta) also sits
                                    inside the article body after the
                                    second section, before the dark
                                    closing CTA panel (.article__cta).
                                    On phones the featured image runs
                                    full width, the contents collapses
                                    above the article and the expert
                                    card moves below it.
  about, licenses, contact, faqs,
  terms, warranty, privacy       -> page.php (generic page template)
  assets/css/style.css           -> style.css (enqueue in functions.php)
  assets/js/main.js              -> assets/js/main.js (enqueue, footer)
  assets/images/*                -> theme assets / Media Library

Suggested menus (Appearance > Menus):
  Primary menu: Home, About, Services (dropdown = the 7 services),
                Expert Advice, Contact Us + language switcher item.
  Footer menu:  Home, About, Services, Expert Advice, FAQs, Privacy Policy,
                Warranty, Terms, Contact Us.

Suggested widget areas:
  footer-1 (about text + logo), footer-2 (pages menu),
  footer-3 (services menu), footer-4 (contact info + social).

Suggested custom fields (e.g. ACF) for editable sections:
  Hero:        hero_title, hero_text, hero_image, hero_cta_label
  Services:    service card = post title + excerpt + featured image;
  Blog cards:  post title + category + featured image (the Loop)
  Single post: title + category/date meta + featured image + content
               single service body = post content blocks
  Stats:       stat_1..4 value + label (450 / 3520 / 35256 / 15)
  Why Premium: repeater (title + text) + trust chips repeater
  Testimonials: repeater (quote + author) or a testimonial CPT
  Clients:     repeater (logo image + name) — images/clients/*.webp
  Team:        repeater (name + role + photo)
  Sectors:     repeater (title + bullet list) on the services page
  FAQ section: repeater (question + answer) on the home page
  Contact:     phone, whatsapp, email, working_hours, facebook,
               instagram, map_embed_url (Google Maps embed for
               6th of October City) (Theme Options / Customizer)

Multilingual (ar/en):
  The ar/ and en/ trees are 1:1 mirrors, matching a Polylang or WPML
  setup: Arabic = default language at /, English under /en/. Create
  each page/post in Arabic, add its English translation, and let the
  plugin generate hreflang + sitemap entries (the static sitemap.xml
  here shows the exact URL pairs to reproduce). Keep RTL for Arabic
  (dir=rtl) and LTR for English; style.css already handles both via
  logical properties (inset-inline-start etc.).

CONTACT
-------
Phone / WhatsApp: 01023583880
Email: info@premiumpestegy.com
Website: premiumpestegy.com
