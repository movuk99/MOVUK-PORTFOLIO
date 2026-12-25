#!/usr/bin/env python3
"""Refreshes what search engines and AI assistants read. The site works without it.

Run it after changing photos.json, videos.json, places.json or a text:  python3 seo.py
It rewrites, from the site's own content:
  - the block between the "seo" comments in each page's <head>
  - the plain lists between the "static" comments (main.js replaces them with the design)
  - the Spanish pages es.html and es-*.html, sitemap.xml, robots.txt and llms.txt
Do not edit the es pages by hand: edit the English page or the translations in i18n.js.
"""
import html, json, re

SITE = 'https://movuk.me/'
load = lambda f: json.load(open(f, encoding='utf-8'))
read = lambda f: open(f, encoding='utf-8').read()
esc = lambda s: html.escape(s, quote=True)
photos, videos, places = load('photos.json'), load('videos.json'), load('places.json')

INSTAGRAM = 'https://www.instagram.com/mmovuk'
LINKEDIN = 'https://www.linkedin.com/in/matias-marcin-01139b333/'
YOUTUBE = 'https://www.youtube.com/@movukyt'

# English page: (Spanish page, share image, [title, description] EN, [title, description] ES)
PAGES = {
    'index.html': ('es.html', 'travel-ribadesella-portada.jpg',
        ['MOVUK — Outdoor Photographer & Videographer | Matías Marcín',
         'Portfolio of Matías Marcín (MOVUK), an outdoor, mountain, and travel photographer and videographer raised in Mexico City. Currently based in Rio de Janeiro, Brazil, until September 2027. Available internationally.'],
        ['MOVUK — Fotografía y video outdoor | Matías Marcín',
         'Portafolio de Matías Marcín (MOVUK): fotografía y videografía outdoor, de montaña y de viajes. De la Ciudad de México a Madrid, con base en Río de Janeiro hasta septiembre de 2027. Disponible a nivel internacional.']),
    'photography.html': ('es-fotografia.html', 'outdoor-toubkal-portada.jpg',
        ['Outdoor, Mountain & Travel Photography — MOVUK',
         'Outdoor and travel photography by Matías Marcín (MOVUK): surfing in Galicia, Kilimanjaro, Mount Toubkal, Tenerife, Yosemite, Ngorongoro wildlife, Thailand, the Philippines, and more.'],
        ['Fotografía outdoor, de montaña y viajes — MOVUK',
         'Fotografía outdoor y de viajes de Matías Marcín (MOVUK): surf en Galicia, Kilimanjaro, monte Toubkal, Tenerife, Yosemite, fauna en Ngorongoro, Tailandia, Filipinas y más.']),
    'videos.html': ('es-videos.html', 'video-cycle-of-joy.jpg',
        ['Outdoor Films, Documentaries & Commercial Video — MOVUK',
         'Films by Matías Marcín (MOVUK): outdoor sport climbing, mountaineering expeditions, micro-documentaries, and commercial work, including a Best Cinematography award at IE Film Challenge V.'],
        ['Videos outdoor, documentales y comerciales — MOVUK',
         'Videos de Matías Marcín (MOVUK): escalada deportiva, expediciones de montaña, microdocumentales y trabajo comercial, con un premio a la Mejor Fotografía en el IE Film Challenge V.']),
    'about.html': ('es-sobre-mi.html', 'about-portrait-02.jpg',
        ['About Matías Marcín (MOVUK) — Outdoor Photographer & Videographer',
         'Matías Marcín (MOVUK) is a videographer and photographer currently based in Rio de Janeiro, Brazil, focused on outdoor sports, nature, culture, and the human experience.'],
        ['Sobre Matías Marcín (MOVUK) — Fotografía y video outdoor',
         'Matías Marcín (MOVUK) se dedica a la videografía y la fotografía de deportes al aire libre, naturaleza, cultura y experiencia humana. Con base en Río de Janeiro, Brasil.']),
    'contact.html': ('es-contacto.html', 'travel-ribadesella-portada.jpg',
        ['Contact MOVUK — Outdoor Photographer & Videographer',
         'Contact Matías Marcín (MOVUK) for outdoor, mountain, and travel photography and video collaborations. Available internationally.'],
        ['Contacto — MOVUK, fotografía y video outdoor',
         'Contacta a Matías Marcín (MOVUK) para colaboraciones de fotografía y video outdoor, de montaña y de viajes. Disponible a nivel internacional.']),
}
H1 = {'index.html': ('MOVUK — outdoor photography and videography by Matías Marcín', 'MOVUK — fotografía y videografía outdoor de Matías Marcín'),
      'photography.html': ('Outdoor and travel photography by MOVUK', 'Fotografía outdoor y de viajes de MOVUK'),
      'videos.html': ('Outdoor films and videography by MOVUK', 'Videos outdoor y videografía de MOVUK')}


# ---- translations, read from i18n.js ----
def spanish():
    block = re.search(r"\n    es: \{(.*?)\n    \},", read('i18n.js'), re.S).group(1)
    s = r"""('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")"""
    un = lambda q: re.sub(r'\\(.)', r'\1', q[1:-1])
    return {un(a): un(b) for a, b in re.findall(s + r'\s*:\s*' + s, block)}
ES = spanish()
def tr(text, lang):
    if lang == 'en': return text
    if text in ES: return ES[text]
    i = text.find(' Role:')
    return tr(text[:i], lang) + ' ' + tr(text[i + 1:], lang) if i > 0 else text


# ---- structured data (schema.org) ----
def person(lang):
    return {
        '@type': 'Person', '@id': SITE + '#matias-marcin', 'name': 'Matías Marcín',
        'alternateName': ['MOVUK', 'Matias Marcin', 'mmovuk'], 'url': SITE,
        'image': SITE + 'about-portrait-02.jpg',
        'jobTitle': ['Outdoor photographer', 'Videographer'] if lang == 'en' else ['Fotografía outdoor', 'Videografía'],
        'description': PAGES['about.html'][2 if lang == 'en' else 3][1],
        'knowsAbout': ['Outdoor photography', 'Mountain photography', 'Surf photography', 'Travel photography', 'Documentary filmmaking', 'Outdoor sports video', 'Mountaineering', 'Analog photography'] if lang == 'en' else
                      ['Fotografía outdoor', 'Fotografía de montaña', 'Fotografía de surf', 'Fotografía de viajes', 'Cine documental', 'Video de deportes al aire libre', 'Montañismo', 'Fotografía analógica'],
        'workLocation': {'@type': 'Place', 'name': 'Rio de Janeiro, Brazil' if lang == 'en' else 'Río de Janeiro, Brasil'},
        'affiliation': [
            {'@type': 'CollegeOrUniversity', 'name': 'IE University', 'address': {'@type': 'PostalAddress', 'addressLocality': 'Madrid', 'addressCountry': 'ES'}},
            {'@type': 'CollegeOrUniversity', 'name': 'ESPM', 'address': {'@type': 'PostalAddress', 'addressLocality': 'Rio de Janeiro', 'addressCountry': 'BR'}},
            {'@type': 'Organization', 'name': 'OCMT', 'sameAs': 'https://www.instagram.com/outdoorscmt/',
             'description': 'International community that helps people enter the world of mountaineering' if lang == 'en' else 'Comunidad internacional que ayuda a las personas a entrar en el mundo del montañismo'}],
        'sameAs': [INSTAGRAM, LINKEDIN, YOUTUBE],
    }

def film_url(v): return f"{SITE}video.html?id={v['id']}"
def film_image(v): return SITE + v['thumbnail'] if v.get('thumbnail') else f"https://i.ytimg.com/vi/{v['id']}/hqdefault.jpg"
def video_data(v, lang):
    embed = 'https://www.youtube.com/embed/' if v['provider'] == 'youtube' else 'https://player.vimeo.com/video/'
    me = {'@id': SITE + '#matias-marcin'}
    d = {'@type': 'VideoObject', 'name': v['title'], 'description': tr(v['description'], lang), 'url': film_url(v),
         'thumbnailUrl': film_image(v), 'embedUrl': embed + v['id'], 'contributor': me}
    if v.get('uploaded'): d['uploadDate'] = v['uploaded'] + 'T00:00:00Z'
    if v.get('seconds'): d['duration'] = f"PT{v['seconds'] // 60}M{v['seconds'] % 60}S"
    if 'Role: Director' in v['description']: d['director'] = me
    return d

def series():
    for c in photos['categories']:
        for f in c['folders']:
            if not f.get('link'): yield c['name'], f
def alt(p, lang): return p.get('alt_es') or p['alt'] if lang == 'es' else p['alt']

def data(page, lang):
    es, image, *text = PAGES[page]
    title, desc = text[lang == 'es']
    url = address(page, lang)
    me = {'@id': SITE + '#matias-marcin'}
    kind = {'about.html': 'ProfilePage', 'contact.html': 'ContactPage', 'photography.html': 'CollectionPage', 'videos.html': 'CollectionPage'}.get(page, 'WebPage')
    site = {'@type': 'WebSite', '@id': SITE + '#website', 'url': SITE, 'name': 'MOVUK', 'alternateName': 'Matías Marcín — MOVUK', 'inLanguage': ['en', 'es'], 'publisher': me}
    p = {'@type': kind, '@id': url + '#page', 'url': url, 'name': title, 'description': desc, 'inLanguage': lang, 'isPartOf': {'@id': SITE + '#website'}, 'about': me}
    if page == 'about.html': p['mainEntity'] = me
    if page == 'videos.html': p['mainEntity'] = {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'item': video_data(v, lang)} for i, v in enumerate(videos)]}
    if page == 'photography.html':
        p['hasPart'] = [{'@type': 'ImageGallery', 'name': tr(f['title'], lang), 'creator': me, 'image': [
            {'@type': 'ImageObject', 'contentUrl': SITE + x['src'], 'caption': alt(x, lang), 'creator': me, 'creditText': 'MOVUK', 'copyrightNotice': '© MOVUK', 'acquireLicensePage': address('contact.html', lang)}
            for x in f['photos']]} for _, f in series()]
    return {'@context': 'https://schema.org', '@graph': [person(lang), site, p]}

def address(page, lang):
    if lang == 'es': return SITE + PAGES[page][0]
    return SITE + ('' if page == 'index.html' else page)


# ---- pieces of HTML ----
def head(page, lang):
    es, image, *text = PAGES[page]
    title, desc = (esc(x) for x in text[lang == 'es'])
    url = address(page, lang)
    block = json.dumps(data(page, lang), ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    # people see the site in English until they choose, so the Spanish pages also carry the English title
    english = f' data-en="{esc(text[0][0])}"' if lang == 'es' else ''
    return f'''<title{english}>{title}</title>
<meta name="description" content="{desc}">
<meta name="author" content="Matías Marcín (MOVUK)">
<meta name="robots" content="max-image-preview:large">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="en" href="{address(page, 'en')}">
<link rel="alternate" hreflang="es" href="{address(page, 'es')}">
<link rel="alternate" hreflang="x-default" href="{address(page, 'en')}">
<meta property="og:type" content="{'profile' if page == 'about.html' else 'website'}">
<meta property="og:site_name" content="MOVUK">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE + image}">
<meta property="og:locale" content="{'es_ES' if lang == 'es' else 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{block}</script>'''

def static(page, lang):
    if page == 'index.html':
        return '<ul>' + ''.join(f'<li>{esc(alt(p, lang))}</li>' for p in photos['hero']) + '</ul>'
    if page == 'photography.html':
        out, last = '', None
        for cat, f in series():
            if cat != last: out += f'<h2>{esc(tr(cat, lang))}</h2>'
            last = cat
            out += f'<h3>{esc(tr(f["title"], lang))}</h3><ul>' + ''.join(f'<li><a href="{p["src"]}">{esc(alt(p, lang))}</a></li>' for p in f['photos']) + '</ul>'
        return out
    if page == 'videos.html':
        return ''.join(f'<h2><a href="video.html?id={v["id"]}">{esc(v["title"])}</a></h2><p>{esc(tr(v["description"], lang))}</p>' for v in videos)
    if page == 'about.html':
        return '<ul>' + ''.join(f'<li>{esc(tr(p["location"], lang))}</li>' for p in places) + '</ul>'

def fill(text, name, inner):
    new, n = re.subn(rf'(<!-- {name}:start -->).*?(<!-- {name}:end -->)', lambda m: m[1] + inner + m[2], text, flags=re.S)
    assert n == 1, name
    return new

def to_spanish(page, text):
    text = re.sub(r'<!--(?! (seo|static):).*?-->\n?', '', text, flags=re.S)
    text = text.replace('<html lang="en">', '<html lang="es">')
    before, body = text.split('<body>')
    for en, (es, *_) in PAGES.items(): body = body.replace(f'href="{en}"', f'href="{es}"')
    def leaf(m):
        en = html.unescape(m[3]).strip()
        if 'data-en' in m[2] or en not in ES: return m[0]
        return f'<{m[1]}{m[2]} data-en="{esc(en)}">{html.escape(ES[en], quote=False)}</{m[1]}>'
    body = re.sub(r'<(a|p|h1|h2|h4|span|label|button)((?:\s[^>]*)?)>([^<]+)</\1>', leaf, body)
    body = body.replace('Matías Marcín taking a selfie in a green hooded jacket on a rocky mountainside with patches of snow',
                        'Selfie de Matías Marcín con chaqueta verde con capucha en una ladera rocosa con manchas de nieve')
    return before + '<body>' + body

def main():
    for page, (es, *_) in PAGES.items():
        source = read(page)
        for lang in ('en', 'es'):
            t = source
            if page in H1: t = re.sub(r'(<h1 class="sr-only"[^>]*>).*?(</h1>)', lambda m: (m[1] if lang == 'en' else f'<h1 class="sr-only" data-en="{esc(H1[page][0])}">') + H1[page][lang == 'es'] + m[2], t)
            if lang == 'es': t = to_spanish(page, t)
            t = fill(t, 'seo', '\n' + head(page, lang) + '\n')
            inner = static(page, lang)
            if inner: t = fill(t, 'static', inner)
            open(page if lang == 'en' else es, 'w', encoding='utf-8').write(t)

    urls = ''
    for page in PAGES:
        for lang in ('en', 'es'):
            urls += f'  <url>\n    <loc>{address(page, lang)}</loc>\n' + ''.join(
                f'    <xhtml:link rel="alternate" hreflang="{l}" href="{address(page, l)}"/>\n' for l in ('en', 'es'))
            if page == 'photography.html' and lang == 'en':
                urls += ''.join(f'    <image:image><image:loc>{SITE}{p["src"]}</image:loc></image:image>\n' for _, f in series() for p in f['photos'])
            urls += '  </url>\n'
    urls += ''.join(f'  <url>\n    <loc>{esc(film_url(v))}</loc>\n  </url>\n' for v in videos)
    open('sitemap.xml', 'w', encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + urls + '</urlset>\n')
    open('robots.txt', 'w', encoding='utf-8').write(f'# Search engines and AI assistants are welcome.\nUser-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n')

    bio = [html.unescape(x) for x in re.findall(r'<p>(.*?)</p>', re.search(r'<div class="about-copy">(.*?)</div>', read('about.html'), re.S)[1])]
    projects = '\n'.join(f'- {f["title"]} ({c}): {len(f["photos"])} photos' for c, f in series())
    films = '\n'.join(f'- [{v["title"]}]({film_url(v)}): {v["description"]}' for v in videos)
    links = '\n'.join(f'- [{PAGES[p][2][0]}]({address(p, "en")}) · [español]({address(p, "es")})' for p in PAGES)
    open('llms.txt', 'w', encoding='utf-8').write(f'''# MOVUK — Matías Marcín

> {PAGES['index.html'][2][1]}

## About
''' + '\n\n'.join(bio) + f'''

## Photography
{projects}

## Films
{films}

## Places worked at
{'; '.join(p['location'] for p in places)}

## Pages
{links}

## Profiles and contact
- Instagram: {INSTAGRAM}
- LinkedIn: {LINKEDIN}
- YouTube: {YOUTUBE}
- Contact form: {SITE}contact.html
''')

main()
