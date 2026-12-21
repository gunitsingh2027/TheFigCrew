#!/usr/bin/env python3
"""Generates The Fig Crew website pages into ../site  (v2: audit of 15 Dec 2026)"""
import json, re, os, html as H
from notes_content import NOTES
BASE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(BASE, '..', 'site')
PETALS = json.load(open(os.path.join(BASE, 'petals.json')))
WORDMARK = open(os.path.join(BASE, 'wordmark.svgfrag')).read()
SPARK_PATH = open(os.path.join(BASE, 'sparkle.path')).read().strip()
ICONS = os.path.join(BASE, 'node_modules', 'lucide-static', 'icons')

def ic(name, cls='ico'):
    s = open(os.path.join(ICONS, name + '.svg')).read()
    s = re.sub(r'<!--.*?-->', '', s, flags=re.S).strip()
    s = re.sub(r'\s+', ' ', s)
    s = re.sub(r'class="[^"]*"', f'class="{cls}" aria-hidden="true"', s)
    s = s.replace('stroke-width="2"', 'stroke-width="1.8"').replace(' width="24" height="24"', '')
    return s.replace('> <', '><')

_gid = [0]
def gid(p='g'):
    _gid[0] += 1; return f'{p}{_gid[0]}'
SUN = '<stop stop-color="#E0281A"/><stop offset=".5" stop-color="#FF5A1F"/><stop offset="1" stop-color="#FFB020"/>'

def bloom(cls='', pcls='pt', fills=None, label=''):
    """The In Bloom symbol. fills: list of 4 fills (top,right,bottom,left) or None for gradient."""
    g = gid('b'); defs = ''
    if fills is None or any(f == 'grad' for f in fills):
        defs = f'<defs><linearGradient id="{g}" x1="9.37" y1="65" x2="120.63" y2="65" gradientUnits="userSpaceOnUse">{SUN}</linearGradient></defs>'
    fs = [f if f != 'grad' else f'url(#{g})' for f in (fills or ['grad'] * 4)]
    paths = ''.join(f'<g class="{pcls}"><path d="{d}" fill="{fs[i]}"/></g>' for i, d in enumerate(PETALS))
    a = f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return f'<svg class="{cls}" viewBox="0 0 130 130" {a}>{defs}{paths}</svg>'

def petal(which, on='grad', off='#DEDAD2', cls='pet'):
    return bloom(cls, 'p', [on if i == which else off for i in range(4)])

SPARK = f'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="{SPARK_PATH}" fill="currentColor"/></svg>'
def spark(style, color=None):
    c = f'color:{color};' if color else ''
    return f'<span class="spark" style="{c}{style}" data-pop>{SPARK}</span>'

def ring(style, width=26, direction='cw', solid=None):
    """Gradient ring from the brand kit. Crop it with the section edge to make the semicircle."""
    g = gid('r')
    stroke = solid or f'url(#{g})'
    defs = '' if solid else f'<defs><linearGradient id="{g}" x1="0" y1="0" x2="1" y2="1">{SUN}</linearGradient></defs>'
    return f'<span class="ring" style="{style}" data-ring="{direction}"><svg viewBox="0 0 200 200" aria-hidden="true">{defs}<circle cx="100" cy="100" r="80" fill="none" stroke="{stroke}" stroke-width="{width}" stroke-linecap="round" transform="rotate(-90 100 100)"/></svg></span>'

def logo():
    b = bloom('', 'x')
    return (f'<svg viewBox="66 64 576 122" role="img" aria-label="The Fig Crew"><g transform="translate(60 60)">'
            + b[b.find('>') + 1:-6] + f'</g>{WORDMARK}</svg>')

def btn(text, href, cls='', arrow='arrow-right', mag=True, target=''):
    m = ' data-magnetic' if mag else ''
    t = f' target="{target}" rel="noopener"' if target else ''
    return f'<a class="btn {cls}" href="{href}"{t}{m}><span>{text}</span><span class="ar">{ic(arrow)}</span></a>'

def BOOK(cls=''): return btn('Book a discovery call', 'contact.html', cls)
WA = 'https://wa.me/919711293173?text=' + 'Hi%20The%20Fig%20Crew%2C%20I%27d%20like%20to%20talk%20about%20growing%20my%20business.'
WA_ATTR = ' target="_blank" rel="noopener"'
EMAIL = 'hello@thefigcrew.com'
ASSET_V = '20261216'  # bump when CSS/JS change so browsers fetch fresh files
INDEXABLE = False  # flip to True when content is ready for search engines
SOCIAL = [('linkedin', 'https://www.linkedin.com/company/thefigcrew/', 'LinkedIn'),
          ('instagram', 'https://www.instagram.com/thefig.crew/', 'Instagram'),
          ('facebook', 'https://www.facebook.com/profile.php?id=61586783489893', 'Facebook')]

def img(pid, w=1400):  # Unsplash (free licence), hotlinked — or a local asset path (e.g. 'assets/foo.jpg'), served as-is
    if pid.startswith('assets/'):
        return pid
    return f'https://images.unsplash.com/photo-{pid}?auto=format&fit=crop&w={w}&q=72'
def vid(mid, q=720):   # Mixkit (free licence), hotlinked
    return f'https://assets.mixkit.co/videos/{mid}/{mid}-{q}.mp4'
def video_tag(mid, poster, label):
    return f'<video data-auto autoplay muted loop playsinline preload="metadata" poster="{img(poster, 1200)}" aria-label="{label}"><source src="{vid(mid)}" type="video/mp4"></video>'

NAV = [('services.html', 'Services'), ('approach.html', 'Approach'), ('about.html', 'About'), ('team.html', 'Team'), ('notes.html', 'Founder Notes')]
SERVICES = [  # slug, short, title, line, petal index (cycles 0-3; 5th service wraps back to 0)
    ('strategy.html', 'Growth Strategy', 'Growth strategy & diagnosis', 'Find the real reason growth stalled.', 0),
    ('marketing.html', 'Marketing', 'Marketing that earns its keep', 'Channels tied to pipeline and revenue.', 1),
    ('content.html', 'Content', 'Content that does the selling', 'Words, reels and video that move buyers.', 2),
    ('technology.html', 'Technology', 'Websites & products that sell', 'Sites, stores and apps built to convert.', 3),
    ('automation.html', 'Automation', 'Automation & AI workflows', 'Take the manual work out of growth.', 0),
]

def head(title, desc, search):
    return f'''<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="claude:search" content="{H.escape(search)}">
<meta name="description" content="{H.escape(desc)}">
{'' if INDEXABLE else '<meta name="robots" content="noindex, nofollow">'}
<meta name="theme-color" content="#F4F2EE">
<meta property="og:title" content="{H.escape(title)}">
<meta property="og:description" content="{H.escape(desc)}">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/apple-touch-icon-180.png">
<link rel="preload" href="fonts/figtree-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="css/site.css?v={ASSET_V}">
<link rel="stylesheet" href="css/pages.css?v={ASSET_V}">
<script>{{const h=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){{h.classList.add('js');try{{if(!sessionStorage.getItem('tfc-seen'))h.classList.add('first');if(sessionStorage.getItem('tfc-nav')==='1')h.classList.add('arriving')}}catch(e){{}}}}}}</script>
</head>
<body>
<div class="loader" aria-hidden="true">{bloom('', 'lp')}<div class="meta"><span>The Fig Crew</span><span>Finding the breakthrough <b>000</b></span></div></div>
<div class="curtain" aria-hidden="true">{bloom('', 'cp', ['#fff'] * 4)}<span class="cap">Find the breakthrough</span></div>
<a class="sr" href="#main">Skip to content</a>
'''

def navbar(active):
    items = ''.join(f'<li><a href="{h}"{" aria-current=page" if h == active else ""}>{t}</a></li>' for h, t in NAV)
    big = ''.join(f'<li><a class="big" href="{h}">{t}</a></li>' for h, t in [('index.html', 'Home')] + NAV + [('contact.html', 'Book a call')])
    return f'''<header class="nav"><div class="wrap bar">
<a class="logo" href="index.html" aria-label="The Fig Crew home">{logo()}</a>
<nav aria-label="Main"><ul class="menu">{items}</ul></nav>
<div class="cta">{btn('Book a call', 'contact.html', 'sm')}<button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="drawer"><span></span><span></span></button></div>
</div></header>
<div class="drawer" id="drawer">{bloom('bloomx', 'x')}<ul>{big}</ul><div class="foot"><a href="mailto:{EMAIL}">{EMAIL}</a><div class="soc">{"".join(f'<a href="{u}" aria-label="{n}">{ic(i)}</a>' for i, u, n in SOCIAL)}</div></div></div>
<main id="main">'''

def footer():
    svc = ''.join(f'<li><a href="{s[0]}">{s[1]}</a></li>' for s in SERVICES)
    soc = ''.join(f'<a href="{u}" aria-label="{n}">{ic(i)}</a>' for i, u, n in SOCIAL)
    return f'''</main>
<footer class="foot" data-nav="dark"><div class="wrap">
<div class="top">
<div><p class="say">Stuck? Let’s find the one move that gets you moving.</p>{BOOK()}</div>
<div><h4>Services</h4><ul>{svc}<li><a href="services.html">All services</a></li></ul></div>
<div><h4>Company</h4><ul><li><a href="about.html">About</a></li><li><a href="approach.html">Approach</a></li><li><a href="team.html">Team</a></li><li><a href="notes.html">Founder Notes</a></li><li><a href="contact.html">Contact</a></li></ul></div>
<div><h4>Talk to the crew</h4><ul><li><a href="mailto:{EMAIL}">{EMAIL}</a></li><li><a href="{WA}"{WA_ATTR}>WhatsApp us</a></li></ul><div class="soc" style="margin-top:24px">{soc}</div></div>
</div>
<div class="legal"><span>© <span class="yr">2026</span> The Fig Crew · The Five Misfits LLP</span><span><a href="policies.html">Privacy policy</a> · <a href="policies.html#terms">Terms of use</a></span></div>
</div><div class="huge" aria-hidden="true">Find the breakthrough.</div></footer>
<script src="js/gsap.min.js"></script>
<script src="js/ScrollTrigger.min.js"></script>
<script src="js/lenis.min.js"></script>
<script src="js/site.js?v={ASSET_V}"></script>
</body>
</html>
'''

def cta_band(title='Stuck? Let’s find the <span class="pill">one move</span> that gets you moving.', lead='Book a discovery call. No pitch deck, no hard sell. Just the real question about your growth, asked plainly.'):
    return f'''<section class="band cta-band" data-nav="dark"><div class="streaks"></div>
{ring('left:-11vw;bottom:-11vw;width:min(30vw,440px)', 22, 'ccw', 'rgba(255,255,255,.14)')}
{spark('left:14%;top:20%;width:91px', '#FFB020')}{spark('right:16%;top:34%;width:44px', '#fff')}{spark('right:24%;bottom:20%;width:30px', '#FFB020')}
<div class="wrap" style="position:relative">
<h2 class="h1" data-split>{title}</h2>
<p class="lead" data-reveal>{lead}</p>
<div class="acts" data-reveal>{BOOK()}{btn('WhatsApp us', WA, 'ghost', 'message-circle', target='_blank')}</div>
</div></section>'''

def page(fn, active, title, desc, search, body):
    out = head(title, desc, search) + navbar(active) + body + footer()
    open(os.path.join(OUT, fn), 'w').write(out)
    print('wrote', fn, len(out))

def phero(over, title, lead, acts='', media='', crop=True):
    """Inner-page hero. media: HTML for the right-hand frame (photo or video)."""
    c = f'<div class="crop" data-speed="2">{bloom("", "x")}</div>' if crop and not media else ''
    txt = f'''<div><span class="over" data-reveal>{over}</span>
<h1 class="h1" data-split>{title}</h1>
<p class="lead" data-reveal>{lead}</p>
{f'<div class="acts" data-reveal>{acts}</div>' if acts else ''}</div>'''
    if media:
        return f'''<section class="phero split">{c}<div class="wrap" style="position:relative">{txt}
<div class="media-wrap" data-reveal>{ring('', 24)}{spark('left:-26px;top:12%;width:88px')}{spark('right:10%;top:-18px;width:37px', '#E0281A')}<div class="media" data-img>{media}</div></div>
</div></section>'''
    return f'<section class="phero">{c}<div class="wrap" style="position:relative">{txt}</div></section>'

def photo(pid, alt, tag=''):
    t = f'<span class="tag">{SPARK}{tag}</span>' if tag else ''
    return f'<img src="{img(pid)}" alt="{alt}" loading="eager" decoding="async">{t}'

# ============================================================ HOME
PROBLEMS = [
    ('Agencies promise. Then go quiet.', 'You’ve paid for decks, retainers and monthly reports. The numbers didn’t move, and nobody could tell you why.', 'We commit only to what we can measure, and we stay until it moves.', ''),
    ('Marketing spend you can’t trace to revenue.', 'Clicks, reach and followers look great in a report. They just don’t show up in the bank.', 'We tie every channel to pipeline and revenue, on one dashboard you trust.', 'dk'),
    ('Strategy, marketing and tech in separate rooms.', 'Each team does its job. Nobody does the whole job, so growth falls in the gaps between them.', 'One plan across every discipline, with one owner for every move.', ''),
    ('Too much still runs by hand.', 'Lead lists in spreadsheets, follow-ups from memory, reports rebuilt every Monday. It works until you try to scale.', 'We automate the boring middle so your team does the work that grows.', 'dk'),
    ('No one owns growth end to end.', 'You’re the only person who sees the whole picture, and you’ve run out of hours.', 'A senior crew that takes ownership from strategy through execution.', 'bd'),
]
def problems():
    cards = ''.join(f'''<article class="scard {k}" style="--i:{i}">
<div><span class="n">0{i+1} / 05</span><h3 class="h2">{t}</h3></div>
<div class="side"><p>{d}</p><div class="fix"><div><b>What we do</b><p>{f}</p></div></div></div>
</article>''' for i, (t, d, f, k) in enumerate(PROBLEMS))
    return f'''<section class="sec" id="problems"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>Sound familiar?</span><h2 class="h2" data-split>Five things founders tell us on the first call.</h2></div>
<p class="lead" data-reveal>Every founder hits the wall at some point. Sales flatten, the team stretches thin, the old playbook stops working. That moment isn’t the end of growth. It’s the start of the next chapter.</p></div>
<div class="stack-cards">{cards}</div></div></section>'''

def story():
    labs = [('Strategy', 'in one room'), ('Marketing', 'in another'), ('Technology', 'down the hall'), ('Automation', 'on someone’s to-do list')]
    l = ''.join(f'<div class="lab l{i}"><span>{a}<small>{b}</small></span></div>' for i, (a, b) in enumerate(labs))
    return f'''<section class="story" id="story" data-nav="dark" aria-label="Four petals, one centre">
<div class="stage"><div class="halo"></div>{bloom('', 'sp', label='The Fig Crew symbol: four petals turning to one centre')}{l}</div>
<h2 class="h2 st1">Most businesses run growth in four different rooms.</h2>
<div class="st2"><h2 class="h2">We put it in one. That’s where growth <span class="pill">blooms.</span></h2></div>
</section>'''

def diag_section():
    return f'''<section class="sec" id="diag"><div class="wrap diag">
<div class="intro"><span class="over" data-reveal>A 60-second check</span><h2 class="h2" data-split>Where’s your growth stuck?</h2>
<p class="lead" data-reveal>Pick everything that sounds like you. We’ll point to the likely constraint, and the first move we’d make.</p>
<div class="art" aria-hidden="true">{ring('left:0;top:0;width:min(100%,260px)', 28)}{spark('left:min(62%,190px);top:8%;width:119px')}{spark('left:12%;bottom:0;width:44px', '#E0281A')}</div></div>
<div class="panel" data-reveal><div class="chips" role="group" aria-label="Symptoms"></div>
<div class="row"><span class="dcount" aria-live="polite">Pick one or more</span><button class="btn dgo" type="button" disabled data-magnetic><span>Show my first move</span><span class="ar">{ic('sparkles')}</span></button></div></div>
<div class="dres" hidden aria-live="polite">
{ring('right:-120px;top:-120px;width:340px', 22, 'cw', 'rgba(255,255,255,.08)')}
<div><span class="tag">{ic('scan-search')}Likely constraint · <span class="r-p"></span></span>
<h3 class="h2 r-t"></h3><p class="r-d"></p>
<div class="move">{ic('zap')}<div><b>First move</b><p class="r-m"></p></div></div>
<p class="r-n">Also worth a look: <b></b></p>
<div class="acts">{btn('Book a call to confirm it', 'contact.html')}<button class="link dreset" type="button" style="color:var(--amber)">{ic('rotate-ccw')}Start again</button></div>
<p class="fine">A starting point, not a diagnosis. The real one takes two weeks inside your numbers, your team and your customers.</p></div>
</div></div></section>'''

CARD_CAPS = [['Growth diagnostic', 'Positioning & offer', 'Go-to-market plan', '90-day roadmap'],
             ['Performance & Google Ads', 'SEO · AEO · GEO', 'Influencer & UGC', 'Attribution'],
             ['Copy & long-form', 'Social & carousels', 'Reels & short-form', 'Video production'],
             ['Web design & build', 'E-commerce', 'Landing pages & CRO', 'Mobile apps'],
             ['CRM & pipelines', 'Lead routing', 'AI workflows', 'Live dashboards']]
def services_preview():
    cards = ''
    for i, (h, s, t, l, p) in enumerate(SERVICES):
        li = ''.join(f'<li>{c}</li>' for c in CARD_CAPS[i])
        cards += f'<a class="svc" href="{h}" data-reveal data-cursor="Explore">{petal(p)}<h3 class="h3">{t}</h3><p>{l}</p><ul>{li}</ul><span class="go">Explore {s.lower()}<i>{ic("arrow-up-right")}</i></span></a>'
    cards += f'<a class="svc cta" href="#diag" data-reveal data-cursor="Start">{bloom("pet", "p", ["#fff", "rgba(255,255,255,.2)", "rgba(255,255,255,.2)", "rgba(255,255,255,.2)"])}<div><h3 class="h3">Not sure where to start?</h3><p>Take the 60-second check. We’ll point to the likely constraint and the discipline that fixes it.</p></div><span class="go">Find your stuck point<i>{ic("arrow-up-right")}</i></span></a>'
    return f'''<section class="sec white" id="services"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>What we do</span><h2 class="h2" data-split>Five disciplines. One plan.</h2></div>
<p class="lead" data-reveal>We don’t sell packages. We find the constraint, then bring in whichever mix of these it takes to fix it, and keep it fixed as you scale.</p></div>
<div class="grid g3">{cards}</div></div></section>'''

STEPS = [
    ('Listen', 'Weeks 1–2', 'ear', 'We hear it all, numbers, people and customers, before we say a word.', ['Founder interviews', 'Data & funnel audit', 'Customer calls', 'Team sessions']),
    ('Find', 'Week 3', 'scan-search', 'We pinpoint the one thing holding everything else back, and name it plainly.', ['Constraint map', 'The one move', 'Priorities, ranked']),
    ('Fix', 'Weeks 4–10', 'wrench', 'We build the plan and run it with your team, side by side. Small moves, shipped weekly.', ['90-day roadmap', 'An owner per move', 'Weekly shipping', 'Fortnightly reviews']),
    ('Fly', 'Ongoing', 'rocket', 'Momentum you can measure, and keep. We compound what works and cut what doesn’t.', ['Live dashboards', 'Monthly growth review', 'Scale what works']),
]
def process():
    st = ''.join(f'''<article class="hstep"><div class="wk hs-in"><span>{w}</span>{ic(i)}</div>
<div class="big hs-in">{t}.</div><p class="hs-in">{d}</p><ul class="hs-in">{"".join(f"<li>{x}</li>" for x in L)}</ul></article>''' for t, w, i, d, L in STEPS)
    return f'''<section class="hscroll" id="process" data-nav="dark"><div class="viewport"><div style="width:100%;overflow:visible">
<div class="htrack"><div class="hintro"><span class="over">How we work</span><h2 class="h2" data-split>From stuck to unstoppable.</h2>
<p class="lead">Every engagement follows one arc. Fast enough to feel the momentum, careful enough to get it right.</p>
<div style="margin-top:36px"><a class="link" href="approach.html">See the full approach {ic('arrow-right')}</a></div></div>{st}</div>
</div></div><div class="hbar"><i></i></div></section>'''

def stats():
    rows = [('3', 'Founders in the room, every time', ''), ('4', 'Steps from stuck to unstoppable', ''), ('1', 'Breakthrough we chase first', 'g'), ('0', 'Fluff. Ever.', '')]
    s = ''.join(f'<div class="stat" data-reveal><span class="v num {g}" data-count="{v}">{v}</span><p>{t}</p></div>' for v, t, g in rows)
    return f'''<section class="sec tight"><div class="wrap">
<div class="head" style="margin-bottom:56px"><div><span class="over" data-reveal>The Fig Crew, by the numbers</span><h2 class="h2" data-split>A crew of senior operators who roll up their sleeves.</h2></div>
<p class="lead" data-reveal>Strategy, marketing, content, technology and operations. We look at the whole business, then go after the one thing that unlocks the rest.</p></div>
<div class="stats">{s}</div></div></section>'''

def compare():
    Y = lambda t='Yes': f'<span class="y">{ic("circle-check")}{t}</span>'
    N = lambda t='Rarely': f'<span class="n">{ic("circle-minus")}{t}</span>'
    S = lambda t='Sometimes': f'<span class="s">{ic("circle-dot")}{t}</span>'
    rows = [('Starts with a diagnosis, not a package', Y(), N(), N(), S()),
            ('Ties marketing to revenue, not vanity metrics', Y(), S(), N(), S()),
            ('Strategy and execution under one roof', Y(), S('Execution only'), N('One skill'), S()),
            ('Technology and automation included', Y(), N('Separate vendor'), N(), N('Separate hire')),
            ('Senior people doing the work', Y('Founders, every time'), S('Pitch team only'), S(), S()),
            ('Owns the outcome, not just the hours', Y(), N(), N(), Y()),
            ('Scales up or down with you', Y(), S(), Y(), N('Slow to change'))]
    body = ''.join(f'<tr><td>{r[0]}</td><td class="us">{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td></tr>' for r in rows)
    return f'''<section class="sec" id="compare"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>The smarter path</span><h2 class="h2" data-split>Why not just hire another agency?</h2></div>
<p class="lead" data-reveal>Because the problem usually isn’t a missing vendor. It’s the gaps between the ones you already have.</p></div>
<div class="cmp" data-reveal><table><thead><tr><th></th><th class="us"><span class="lg">{bloom()}The Fig Crew</span></th><th>Typical agency</th><th>Freelancers</th><th>New in-house hire</th></tr></thead><tbody>{body}</tbody></table></div>
</div></section>'''

FOR = ['Founders and leadership teams at roughly ₹50 lakh to ₹5 crore in revenue','You’ve found early traction and want the next stage, not a restart', 'You want one accountable crew instead of five disconnected vendors', 'You judge marketing by what it adds to revenue', 'You’ll open up the numbers and the people, so we can find the real problem']
NOTFOR = ['You want the cheapest possible execution', 'You need small, one-off tasks with no one accountable for results', 'You expect marketing to pay off overnight', 'You believe complex work fits any budget or timeline', 'You want outsized returns without a realistic investment']
def fit():
    a = ''.join(f'<li>{ic("check")}{x}</li>' for x in FOR)
    b = ''.join(f'<li>{ic("x")}{x}</li>' for x in NOTFOR)
    return f'''<section class="sec peach"><div class="wrap">
<span class="over" data-reveal>Fit, honestly</span><h2 class="h2" data-split style="margin:20px 0 40px;max-width:18ch">We’re not for everyone. That’s the point.</h2>
<div class="seg" data-seg="fit" role="tablist"><span class="knob"></span><button role="tab" aria-selected="true">Who we’re for</button><button role="tab" aria-selected="false">Who we’re not for</button></div>
<div class="fit"><div><ul data-pane="fit">{a}</ul><ul data-pane="fit" class="no" hidden>{b}</ul></div>
<div class="media-wrap" data-reveal>{spark('left:-20px;top:10%;width:74px')}<div class="vid" data-img>{video_tag(4809, '1522071820081-009f0129c71c', 'A founding team working together around a table')}</div></div></div>
<p class="body" style="margin-top:40px">We work with founders in India, the UAE, Australia, Canada, the US and Europe.</p>
</div></section>'''

def note_cards(items):
    return ''.join(f'''<a class="note" href="{n['slug']}.html" data-reveal data-tags="{n['tag']}" data-cursor="Read"><div class="cv c{i % 3}">{bloom('', 'x', ['#fff'] * 4 if i % 3 != 2 else None)}</div>
<div class="bd"><span class="tg">{n['cat']} <span>· {n['mins']} min read</span></span><h3>{n['title']}</h3><p>{n['dek']}</p><span class="rd">Read the note {ic('arrow-right')}</span></div></a>''' for i, n in enumerate(items))

def notes_teaser():
    return f'''<section class="sec white"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>Founder Notes</span><h2 class="h2" data-split>Say less. Mean all of it.</h2></div>
<div data-reveal><p class="lead">Short, plain notes on what actually moves growth. No jargon, no hype.</p><div style="margin-top:24px"><a class="link" href="notes.html">All notes {ic('arrow-right')}</a></div></div></div>
<div class="grid g3">{note_cards(NOTES[:3])}</div></div></section>'''

def marquee():
    words = ['Strategy', 'Marketing', 'Content', 'Technology', 'Automation', 'One plan', 'One crew']
    it = ''.join(f'<span class="it">{w}<span style="color:var(--flame)">{SPARK}</span></span>' for w in words)
    return f'<div class="sec tight" style="padding-block:44px;border-block:1px solid rgba(18,18,18,.08)" aria-hidden="true"><div class="marq"><div class="tr">{it}</div><div class="tr">{it}</div></div></div>'

CLIENT_LOGOS = [
    ('kenning.png', 'Kenning', False),
    ('ohm.png', 'OHM One Heritage Media', False),
    ('mealgiri.png', 'Mealgiri', False),
    ('ink.png', 'Ink', False),
    ('chili-dhaaga.png', 'Chili Dhaaga', False),
    ('bulwark-health.png', 'Bulwark Health', False),
    ('peppy-papaya.png', 'Peppy Papaya', False),
    ('matter.png', 'Matter', False),
    ('canvas-laugh-club.png', 'Canvas Laugh Club', False),
    ('canvas-literature-club.png', 'Canvas Literature Club', False),
    ('ns-tyres.png', 'NS Tyres', False),
    ('hom.png', 'HOM', False),
    ('kollide.png', 'Kollide', False),
    ('drive-design-studio.png', 'Drive Design Studio', True),
    ('allcare.png', 'Allcare', False),
    ('samespace.png', 'Samespace', False),
    ('ihg.png', 'IHG Hotels & Resorts', False),
    ('radisson.png', 'Radisson Hotels', False),
]
def clients_strip():
    def track(hidden):
        out = []
        for f, alt, dk in CLIENT_LOGOS:
            cls = 'cl dk' if dk else 'cl'
            a = '' if hidden else alt
            out.append(f'<div class="{cls}"><img src="assets/clients/{f}" alt="{a}" loading="lazy"></div>')
        return ''.join(out)
    return f'''<section class="sec tight clients-strip" aria-label="Clients"><div class="wrap"><div class="ctop"><span class="over" data-reveal>Brands that trust the crew</span></div></div>
<div class="cmarq"><div class="tr">{track(False)}</div><div class="tr" aria-hidden="true">{track(True)}</div></div>
<div class="wrap"><p class="fine" style="text-align:center;margin-top:clamp(20px,2.4vw,28px)">*Logos shown represent past clients of The Fig Crew or its Founders. No endorsement or testimonial is implied.</p></div>
</section>'''

home = f'''<section class="hero" id="top">
<div class="hero-art"><div style="width:100%;height:100%;position:relative">{bloom('', 'pt', label='').replace('<svg class=""', '<svg id="heroBloom"')}{spark('left:12%;top:14%;width:108px')}{spark('right:28%;bottom:12%;width:37px', '#E0281A')}</div></div>
<div class="wrap"><div class="txt">
<span class="over" data-reveal>Growth advisors for founders</span>
<h1 class="display" data-split>Scalable <span class="pill">Growth</span> for Stalled Businesses.</h1>
<p class="lead" data-reveal>We find what’s holding your growth back, then build the strategy, marketing, technology and automation to fix it. Side by side, until it works.</p>
<div class="acts" data-reveal>{BOOK()}{btn('Find your stuck point', '#diag', 'ghost', 'arrow-down')}</div>
<div class="meta" data-reveal><span>{ic('users')}Founders in the room, every time</span><span>{ic('target')}Measured in revenue, not reports</span></div>
</div></div></section>
{marquee()}
{story()}
<section class="sec deco"><div class="wrap"><p class="state" data-lit>Most growth problems are one problem wearing different masks. Our job is to find which one.</p><p class="state-by" data-reveal>— The Fig Crew</p></div>
{ring('right:-17vw;top:50%;margin-top:-17vw;width:34vw', 30)}{spark('right:12vw;top:16%;width:98px')}{spark('right:24vw;bottom:18%;width:34px', '#E0281A')}</section>
{clients_strip()}
{problems()}
{diag_section()}
{services_preview()}
{process()}
{stats()}
{compare()}
{fit()}
{notes_teaser()}
{cta_band()}'''
page('index.html', 'index.html', 'The Fig Crew · Growth advisors for founders',
     'The Fig Crew finds what’s holding your growth back and builds the strategy, marketing, content, technology and automation to fix it. Book a discovery call.',
     'Marketing website home page for The Fig Crew, a growth advisory and marketing consulting firm for founders. Visitors scroll through an animated four-petal story, a growth stuck-point quiz, services, process and a book-a-call section. Warm orange brand on off-white paper with petal, ring and sparkle shapes.', home)

# ============================================================ SERVICES HUB
PILLARS = [
    ('Strategy', 'Find the real reason growth stalled.', 'Diagnosis before advice. We spend two weeks inside your numbers, team and customers, then name the one constraint holding the rest back, and build the plan around it.', ['Growth diagnostic', 'Positioning & offer', 'Pricing & packaging', 'Go-to-market strategy', '90-day roadmap', 'Fortnightly growth reviews']),
    ('Marketing', 'Channels that pay their way.', 'Marketing should be a revenue engine, not a support function. Every channel we run is tied to pipeline and revenue, so you can see what’s working and stop paying for what isn’t.', ['Performance marketing', 'Google Ads (PPC)', 'SEO · AEO · GEO', 'Local SEO & Google Business Profile', 'Influencer & UGC', 'Attribution & reporting']),
    ('Content', 'Content with a job to do.', 'Words, reels and videos built around what your buyers need to hear before they say yes. One message, produced once and shaped for every place your buyers are.', ['Content strategy', 'Copywriting & long-form', 'Social content & carousels', 'Reels & short-form video', 'UGC & creator content', 'Video production']),
    ('Technology', 'Websites, stores and apps that sell.', 'Your site is your hardest-working salesperson, or your most expensive brochure. We design and build digital products around one job: turning interest into customers.', ['Web design', 'Web development', 'Landing pages & CRO', 'E-commerce', 'Mobile apps', 'Maintenance, hosting & security']),
    ('Automation', 'Take the manual work out of growth.', 'When growth runs on spreadsheets and memory, it stops scaling. We connect your tools and automate the busy middle, so your team spends its time on work that grows.', ['CRM setup & pipelines', 'Lead routing & follow-ups', 'WhatsApp & email automation', 'AI workflows & agents', 'Live dashboards', 'Integrations & APIs']),
]
def pillars():
    out = ''
    for i, (n, t, d, caps) in enumerate(PILLARS):
        li = ''.join(f'<li>{c}</li>' for c in caps)
        p = SERVICES[i][4]; dark = i in (0, 3)
        fills = [('#fff' if dark else 'grad') if k == p else ('rgba(255,255,255,.18)' if dark else '#DEDAD2') for k in range(4)]
        cls = ['c0', 'c1', 'c3', 'c2', 'c1'][i] if False else ['c0', 'c1', 'c3', 'c0', 'c1'][i]
        out += f'''<div class="pillar"><div class="pv {cls}" data-img data-cursor="{n}">{bloom('pb', 'x', fills)}<span class="lbl">0{i+1} · {n}</span></div>
<div><span class="over" data-reveal>{n}</span><h2 class="h2" data-split>{t}</h2><p class="lead" data-reveal>{d}</p><ul data-reveal>{li}</ul><div data-reveal>{btn('Explore ' + n.lower(), SERVICES[i][0], 'ghost')}</div></div></div>'''
    return out

hub = phero('Services', 'Five disciplines. <span class="pill">One plan.</span>',
            'We don’t sell hours or packages. We find the constraint, then bring the right mix of strategy, marketing, content, technology and automation to fix it.',
            BOOK() + btn('How we work', 'approach.html', 'ghost')) + f'''
<section class="sec tight" style="padding-top:0"><div class="wrap">{pillars()}</div></section>
<section class="sec dark deco" data-nav="dark">{ring('left:-12vw;bottom:-14vw;width:30vw', 22, 'ccw', 'rgba(255,255,255,.07)')}<div class="wrap">
<div class="head"><div><span class="over" data-reveal>What we sell, and what we don’t</span><h2 class="h2" data-split>Outcomes, not hours.</h2></div>
<p class="lead" data-reveal>Execution matters. But every task we take on connects to your bigger problem and the result you’re after.</p></div>
<div class="grid g2">
<div class="card" data-reveal><div class="tile">{ic('check')}</div><h3 class="h3" style="margin:28px 0 16px">What we sell</h3><p class="body">Expertise, problem-solving and outcomes. A clear read on what’s holding you back, and the strategy, marketing, content, technology and automation to fix it.</p></div>
<div class="card" data-reveal><div class="tile">{ic('x')}</div><h3 class="h3" style="margin:28px 0 16px">What we don’t sell</h3><p class="body">Hours by the bucket, isolated one-off tasks, or the lowest price in town. If that’s what you need, we’ll happily point you elsewhere.</p></div>
</div></div></section>
{cta_band()}'''
page('services.html', 'services.html', 'Services · The Fig Crew',
     'Growth strategy, marketing, content, technology and automation from The Fig Crew, brought together in one plan for founders.',
     'Services overview page for The Fig Crew growth advisory: five disciplines, strategy, marketing, content, technology and automation, each with capabilities and a link to its own page. Orange petal graphics on warm paper and ink panels.', hub)

# ============================================================ SERVICE PAGES
# How each discipline connects to the others: CONNECT[from][to]
CONNECT = {
 'strategy.html': {'marketing.html': 'We turn the chosen bet into channel plans with revenue targets.', 'content.html': 'The positioning becomes the message every post, page and video carries.', 'technology.html': 'The site and funnel get rebuilt around the buyer we chose.', 'automation.html': 'The new process gets automated so it scales without the founder.'},
 'marketing.html': {'strategy.html': 'Strategy tells us who to target and what to say before we spend.', 'content.html': 'Content gives every campaign creative worth stopping for.', 'technology.html': 'Landing pages and the site turn the clicks we buy into leads.', 'automation.html': 'Routing and follow-ups make sure no paid lead goes cold.'},
 'content.html': {'strategy.html': 'Positioning gives every piece one clear message.', 'marketing.html': 'Paid and organic distribution puts it in front of buyers.', 'technology.html': 'Pages and stores give it somewhere to convert.', 'automation.html': 'Workflows repurpose and schedule it without the busywork.'},
 'technology.html': {'strategy.html': 'The diagnosis decides who the site is for and what it must say.', 'marketing.html': 'Campaigns send the right visitors to pages built to convert them.', 'content.html': 'Copy, video and visuals give every page something worth reading.', 'automation.html': 'Forms feed straight into your CRM and follow-up flows.'},
 'automation.html': {'strategy.html': 'We automate the process the diagnosis says matters most.', 'marketing.html': 'Every lead from every channel gets routed and followed up.', 'content.html': 'Content gets repurposed and scheduled on autopilot.', 'technology.html': 'Your site, store and tools talk to each other without copy-paste.'},
}
SP = {
 'strategy.html': dict(media=('1557804506-669a67965ba0', 'A team mapping out a plan on a whiteboard', 'Diagnosis first'),
   over='Growth strategy & diagnosis', title='Find the <span class="pill">real</span> reason growth stalled.',
   lead='Most growth problems are one problem wearing different masks. We find which one, name it plainly, and build the plan around it.',
   signs=['Sales have been flat for two quarters and nobody agrees why.', 'We keep adding channels. Revenue doesn’t follow.', 'Everyone has a theory. No one has the numbers.'],
   what_h='From guesswork to a plan you can run.', what_sub='Six pieces of work, from first diagnosis to fortnightly reviews. Each one ends in a decision, not a document.',
   caps=[('scan-search', 'Growth diagnostic', 'Two weeks inside your numbers, team and customers. One constraint, named.'), ('crosshair', 'Positioning & offer', 'Who it’s for, why now, why you. Sharpened until it lands.'), ('tags', 'Pricing & packaging', 'Plans and price points that make the yes easier.'), ('compass', 'Go-to-market strategy', 'Which market, which message, which channel, in which order.'), ('map', '90-day roadmap', 'A focused plan with an owner for every move.'), ('calendar-check', 'Fortnightly reviews', 'We check the numbers together and adjust fast.')],
   get_h='Leave with answers, not a slide deck.', get_sub='At the end of the diagnostic you’ll have four things on the table, each one specific enough to act on the same week.',
   gets=[('A constraint map', 'Where growth is leaking, ranked by impact.'), ('The one move', 'The single change that unlocks the rest.'), ('A 90-day roadmap', 'Clear priorities and an owner for each.'), ('A scorecard', 'The few numbers that tell you it’s working.')],
   conn_h='Strategy sets the direction. The rest delivers it.', conn_sub='A plan only matters if it gets executed. Here’s how the diagnosis feeds every other discipline.',
   faq=[('How long does the diagnostic take?', 'About three weeks: two weeks of listening across your numbers, team and customers, then a week to find and name the constraint.'),
        ('What do you need from us?', 'Access to sales, marketing and finance numbers, a few hours with the founders, and time with the people closest to customers. We can’t find the real problem from the outside.'),
        ('What if the answer isn’t marketing?', 'Then we’ll tell you. Sometimes it’s the offer, the pricing, the sales process or operations. Truth first.'),
        ('How is this different from a consulting report?', 'A report describes the problem. We name one constraint, agree the first move with you, and stay to run it with your team.'),
        ('Can you work alongside our existing team and agencies?', 'Yes. Often the fastest win is getting the people you already have working on one plan, against one set of numbers.'),
        ('What happens after the diagnostic?', 'You get a 90-day roadmap with owners. You can run it yourselves, or we run it with you across marketing, content, technology and automation.'),
        ('What does the diagnostic cost?', 'It depends on the size and complexity of the business. We scope it with you after the discovery call, so you know the full cost before we start.'),
        ('Do you work with early-stage startups?', 'There’s no fixed revenue cutoff. What matters is real traction: paying customers and enough history in the numbers for us to find the constraint.')]),
 'marketing.html': dict(media=('1460925895917-afdab827c52f', 'Marketing analytics dashboard on a laptop screen', 'Measured in revenue'),
   over='Marketing', title='Marketing that <span class="pill">earns</span> its keep.',
   lead='Every channel we run is tied to pipeline and revenue. You’ll see what’s working, and stop paying for what isn’t.',
   signs=['Our ad spend keeps rising. Revenue doesn’t.', 'Every agency report says we’re winning.', 'We show up on Google, but not in AI answers.'],
   what_h='Six levers. One revenue number.', what_sub='We pick the levers that fit your buyer, and run them against pipeline and revenue, never clicks or followers alone.',
   caps=[('trending-up', 'Performance marketing', 'Meta, Google Ads (PPC) and LinkedIn campaigns, run against cost per customer, not cost per click.'), ('search', 'SEO, AEO & GEO', 'Rank on Google and get cited in AI answers from ChatGPT, Gemini and Perplexity, built on what your buyers actually ask.'), ('map-pin', 'Local SEO & Google Business Profile', 'Show up when nearby buyers search, with listings and reviews that convert.'), ('users', 'Influencer & UGC', 'Creators and real customers who sell for you, sourced, briefed and measured on results.'), ('message-square', 'Social media management', 'A clear point of view, posted consistently where your buyers are, with replies handled.'), ('chart-no-axes-combined', 'Attribution & reporting', 'One dashboard connecting every rupee of spend to leads, customers and revenue.')],
   get_h='A marketing engine you can read at a glance.', get_sub='Every month you see what we spent, what it brought in, and what we’ll change next. No vanity charts.',
   gets=[('A channel plan', 'Where to spend, where to stop, and why.'), ('Campaigns that ship', 'Built, launched and tuned every week.'), ('One source of truth', 'Spend, pipeline and revenue on one dashboard.'), ('Monthly reviews', 'What worked, what didn’t, what’s next.')],
   conn_h='Marketing is only as good as what it plugs into.', conn_sub='Traffic leaks if the offer, the creative, the site or the follow-up is broken. That’s why we run marketing alongside the other four.',
   faq=[('Do you replace our current agency?', 'Sometimes. Often we start by connecting what you already have, then take over the channels that need it.'),
        ('Which channels do you run?', 'Meta, Google Ads, LinkedIn, SEO, local SEO, influencer and UGC programmes, and social. We pick by your buyer, not by what we like.'),
        ('What are AEO and GEO, and do we need them?', 'Answer Engine Optimisation and Generative Engine Optimisation help your business get named in AI answers from tools like ChatGPT, Gemini and Perplexity. As more buyers ask AI before they search, it’s worth building in alongside SEO.'),
        ('How soon will we see results?', 'Quick wins often show within weeks. Compounding growth takes a quarter or two. We won’t promise overnight.'),
        ('Who owns the ad accounts and data?', 'You do. We work inside your accounts, so the history, audiences and data stay with your business.'),
        ('Is there a minimum ad budget?', 'There’s no fixed minimum. If a budget is too small to learn from, we’ll say so, and suggest where else the money would work harder.'),
        ('How do you work with influencers?', 'We find creators who fit your buyer, brief them clearly and track what each one brings in, so you renew the ones that sell.'),
        ('How do you report?', 'One live dashboard and a monthly review: spend, leads, customers and revenue by channel, plus what we’re changing next.')]),
 'content.html': dict(media=('1757845524683-611470b2d7ce', 'A filmmaker’s desk with cameras, lenses and editing monitors', 'Made to sell'),
   over='Content production', title='Content that does the <span class="pill">selling.</span>',
   lead='Words, reels and videos built around what your buyers need to hear before they say yes. Made to move the numbers, not just fill a calendar.',
   signs=['We post every day. Nothing comes of it.', 'Our content looks nice, but sales never uses it.', 'We can’t keep up with what social needs.'],
   what_h='From one idea to every format.', what_sub='One message, produced once and shaped for every place your buyers are: the page, the feed, the inbox and the screen.',
   caps=[('calendar-range', 'Content strategy & calendar', 'What to say, to whom, where and when, tied to your sales cycle and campaigns.'), ('pen-line', 'Copywriting & long-form', 'Website copy, blogs, newsletters and sales material written in your buyer’s words.'), ('layout-grid', 'Social content & carousels', 'Posts and carousels designed to stop the scroll and start conversations.'), ('clapperboard', 'Reels & short-form video', 'Scripted, shot and edited for Instagram, YouTube Shorts and LinkedIn.'), ('users', 'UGC & creator content', 'Real customer and creator videos, briefed for ads and organic use.'), ('video', 'Video production', 'Brand films, product demos, founder videos and ad creatives, from script to final cut.')],
   get_h='Content with a job to do.', get_sub='Every piece we make has a place in the funnel and a number it’s meant to move.',
   gets=[('A content system', 'Themes, formats and a calendar you can run.'), ('A steady pipeline', 'Produced in batches, approved every week.'), ('Assets that sell', 'Creatives ready for ads, sales and social.'), ('Performance read-outs', 'What landed, and what to make more of.')],
   conn_h='Great content needs somewhere to go.', conn_sub='Content works hardest when strategy aims it, marketing distributes it, and every view is measured end to end.',
   faq=[('Do you handle shoots end to end?', 'Yes. We plan, script, shoot and edit. Locations, crew and talent are agreed in the scope before anything is booked.'),
        ('How much content will we get each month?', 'It depends on your goals and channels. We agree the volume and formats up front, so there are no surprises.'),
        ('Can founders appear without losing hours to it?', 'Yes. We batch-record in short sessions and turn one conversation into weeks of posts, clips and articles.'),
        ('Will you follow our brand guidelines?', 'Always. If you don’t have guidelines yet, we’ll set up simple templates so everything looks like it came from one place.'),
        ('Who owns the content?', 'You do: final files and raw footage. For creator and UGC content, we agree usage rights with each creator before we shoot.'),
        ('How do you measure content?', 'By what it does: saves, shares, replies, clicks, leads and assisted sales, not just views.'),
        ('Can you make content for ads as well as organic?', 'Yes. We produce variations for testing, so the ads team can find winners faster.'),
        ('Do you write long-form and SEO content?', 'Yes. Long-form is planned with the SEO, AEO and GEO work, so it ranks and gets cited, not just published.')]),
 'technology.html': dict(media=('1498050108023-c5249f4df085', 'Code on a laptop screen on a busy desk', 'Built to convert'),
   over='Technology', title='Websites and products that <span class="pill">sell.</span>',
   lead='Your site is your hardest-working salesperson, or your most expensive brochure. We build for the first one.',
   signs=['The website looks fine. It just doesn’t sell.', 'Every small change needs a developer and a week.', 'Our store gets traffic, but carts don’t check out.'],
   what_h='Built to convert. Built to last.', what_sub='We design, build and look after the digital front door of your business, with every page built around one next step.',
   caps=[('layout-template', 'Web design', 'Clear, fast, on-brand pages built around one next step.'), ('code-xml', 'Web development', 'Custom builds and CMS setups your team can actually update.'), ('panels-top-left', 'Landing pages & CRO', 'Pages tested and tuned to turn clicks into leads.'), ('shopping-bag', 'E-commerce', 'Stores built to convert, with payments, inventory and integrations.'), ('smartphone', 'Mobile apps', 'Apps that solve a real customer job, not a feature list.'), ('shield-check', 'Maintenance, hosting & security', 'Domains, hosting, updates and security, looked after.')],
   get_h='A site that works as hard as your best salesperson.', get_sub='Not a handover and goodbye. You get a site you can change, numbers you can read and a plan for what to fix next.',
   gets=[('A conversion plan', 'Where visitors drop-off, and the fixes in order.'), ('Design that sells', 'On-brand, fast and built around one action.'), ('A build you own', 'Clean code and a CMS your team can run.'), ('Ongoing care', 'Updates, hosting and security handled.')],
   conn_h='A great site still needs traffic, content and follow-up.', conn_sub='The website is where every other discipline meets the buyer, so we build it with all of them in mind.',
   faq=[('Do you only build new sites?', 'No. Often the fastest win is fixing the journey on the site you already have.'),
        ('Which platforms do you use?', 'Whatever fits the job and your team: custom builds, WordPress, Shopify, Webflow and more.'),
        ('How long does a website take?', 'It depends on scope. You’ll get a timeline with milestones in the proposal, and see work in progress every week.'),
        ('Will we be able to edit it ourselves?', 'Yes. We set up a CMS and show your team how to update pages without a developer.'),
        ('Can you move us from our old site without losing rankings?', 'Yes. We map old pages to new ones, set up redirects and check search performance after launch.'),
        ('Is SEO part of the build?', 'Yes: fast pages, clean structure, proper metadata and content built for how people search, including AI answers.'),
        ('Can you look after hosting and maintenance?', 'Yes: domains, hosting, updates, backups and security.'),
        ('Who owns the code and accounts?', 'You do. Domains, hosting, code and analytics are set up in your name.')]),
 'automation.html': dict(media=('assets/automation-hero.jpg', 'Automated workflows and dashboards running across laptops on a desk', 'Runs on its own'),
   over='Automation & AI workflows', title='Take the <span class="pill">manual</span> work out of growth.',
   lead='When growth runs on spreadsheets and memory, it stops scaling. We automate the busy middle so your team can do the work that grows.',
   signs=['Leads sit in a spreadsheet until someone remembers them.', 'Every Monday, someone rebuilds the same report.', 'Everything still runs through the founder.'],
   what_h='If it happens twice a week, it can run itself.', what_sub='These are the systems we build most often. Each one starts with a clean process and ends with your team using it every day.',
   caps=[('database', 'CRM setup & pipelines', 'One clean pipeline from first touch to closed deal, set up in the tool that fits you.'), ('route', 'Lead routing & follow-ups', 'The right lead to the right person, followed up on time, every time.'), ('message-circle', 'WhatsApp & email automation', 'Instant replies, reminders and nurture sequences on the channels your customers already use.'), ('bot', 'AI workflows & agents', 'AI that drafts, summarises, qualifies and tags, with a person checking what matters.'), ('gauge', 'Live dashboards', 'Reports that build themselves and update in real time.'), ('plug', 'Integrations & APIs', 'Your tools talking to each other, without copy-paste.')],
   get_h='Systems your team will actually use.', get_sub='We map, build, test and hand over, then train your team so everything keeps running when we step back.',
   gets=[('A process map', 'Where time goes, and what to automate first.'), ('Working automations', 'Built, tested and documented.'), ('Live reporting', 'Numbers you trust, without the Monday scramble.'), ('A trained team', 'So the system runs without us.')],
   conn_h='What we automate, team by team.', conn_sub='Automation pays off fastest where work repeats. Here’s where we usually start, and how it connects to the rest of your growth.',
   teams=[('Sales', 'trending-up', ['Lead routing by region, size or product', 'Follow-up reminders and sequences', 'Proposal and quote drafts']),
          ('Marketing', 'megaphone', ['Lead scoring and tagging', 'Campaign reporting across channels', 'Content repurposing and scheduling']),
          ('Operations', 'workflow', ['Customer onboarding checklists', 'Order and inventory alerts', 'Hand-offs between teams']),
          ('Finance', 'receipt-indian-rupee', ['Payment reminders', 'Invoice and collections tracking', 'Weekly revenue snapshots']),
          ('Support', 'headphones', ['WhatsApp and email auto-replies', 'Ticket routing and tagging', 'AI-drafted answers for review'])],
   faq=[('Which tools do you work with?', 'HubSpot, Zoho, Google Workspace, Zapier, Make, n8n, WhatsApp Business and more. We start with what you have.'),
        ('Do we need a CRM first?', 'No. If you don’t have one, we’ll recommend and set up the simplest one that fits how you sell.'),
        ('Will AI replace our team?', 'No. It takes the repetitive work off their plate so they can focus on customers and growth.'),
        ('Can you automate WhatsApp?', 'Yes, through the WhatsApp Business Platform and within Meta’s rules on templates and consent.'),
        ('How soon will something be live?', 'We aim to ship the first useful automation early, so you see value before the bigger build is finished.'),
        ('What happens if something breaks?', 'Every automation is documented and monitored. We agree a support plan for fixes and changes before we hand over.'),
        ('Is our data safe?', 'We follow least-access principles, document every integration, and hand over full ownership of accounts and data.'),
        ('Do we own what you build?', 'Yes. Workflows, accounts and documentation are set up in your name.')]),
}
def connect_links(fn):
    return ''.join(f'<a href="{o[0]}" data-reveal><span>{o[2]}<small>{CONNECT[fn][o[0]]}</small></span>{ic("arrow-right")}</a>' for o in SERVICES if o[0] != fn)

for fn, s in SP.items():
    i = [x[0] for x in SERVICES].index(fn); svc = SERVICES[i]; name = svc[1]; p = svc[4]
    signs = ''.join(f'<div class="sign" data-reveal><div class="tile">{ic("triangle-alert")}</div><p class="q">{x}</p></div>' for x in s['signs'])
    caps = ''.join(f'<div class="cap" data-reveal><div class="tile">{ic(a)}</div><h3 class="h4">{b}</h3><p>{c}</p></div>' for a, b, c in s['caps'])
    gets = ''.join(f'<div class="get" data-reveal><h4>{a}</h4><p>{b}</p></div>' for a, b in s['gets'])
    def faq_cols(items):
        items = [f'<details><summary>{q}<span class="pm"></span></summary><div class="ans"><p>{a}</p></div></details>' for q, a in items]
        half = (len(items) + 1) // 2
        return f'<div class="acc-col">{"".join(items[:half])}</div><div class="acc-col">{"".join(items[half:])}</div>'
    faq = faq_cols(s['faq'])
    pid, alt, tag = s['media']
    if 'teams' in s:
        tcards = ''.join(f'<div class="card" data-reveal><div class="tile">{ic(icn)}</div><h3 class="h4" style="margin:24px 0 12px">{tn}</h3><ul style="margin:0;padding-left:1.1em;color:var(--g600);display:grid;gap:8px">{"".join(f"<li>{x}</li>" for x in L)}</ul></div>' for tn, icn, L in s['teams'])
        connect = f'''<section class="sec white"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>Where automation pays off</span><h2 class="h2" data-split>{s['conn_h']}</h2></div><p class="lead" data-reveal>{s['conn_sub']}</p></div>
<div class="grid g3">{tcards}<div class="card" data-reveal style="background:var(--ink);color:#fff"><div class="tile" style="background:rgba(255,255,255,.08);color:var(--amber)">{ic('layers')}</div><h3 class="h4" style="margin:24px 0 14px">Connected to the rest</h3><div class="mini-links">{''.join(f'<a href="{o[0]}"><span>{o[1]}</span>{ic("arrow-right")}</a>' for o in SERVICES if o[0] != fn)}</div></div></div></div></section>'''
    else:
        connect = f'''<section class="sec white"><div class="wrap connect">
<div data-reveal>{petal(p, cls='pb')}</div>
<div><span class="over" data-reveal>How it connects</span><h2 class="h2" data-split style="margin:20px 0 22px">{s['conn_h']}</h2><p class="lead" data-reveal style="margin-bottom:36px">{s['conn_sub']}</p><div class="links">{connect_links(fn)}</div></div>
</div></section>'''
    body = phero(s['over'], s['title'], s['lead'], BOOK() + btn('All services', 'services.html', 'ghost'), photo(pid, alt, tag)) + f'''
<section class="sec tight" style="padding-top:0"><div class="wrap">
<span class="over" data-reveal>Sound familiar?</span><h2 class="h2" data-split style="margin:20px 0 48px;max-width:16ch">Signs you need this.</h2>
<div class="signs">{signs}</div></div></section>
<section class="sec dark deco" data-nav="dark">{ring('right:-10vw;top:-10vw;width:26vw', 20, 'cw', 'rgba(255,255,255,.07)')}<div class="wrap">
<div class="head"><div><span class="over" data-reveal>What we do</span><h2 class="h2" data-split>{s['what_h']}</h2></div><p class="lead" data-reveal>{s['what_sub']}</p></div>
<div class="caps">{caps}</div></div></section>
<section class="sec deco">{ring('left:-15vw;bottom:-15vw;width:30vw', 30)}{spark('right:8%;top:14%;width:95px')}{spark('right:16%;top:30%;width:34px', '#E0281A')}<div class="wrap">
<div class="head"><div><span class="over" data-reveal>What you get</span><h2 class="h2" data-split>{s['get_h']}</h2></div><p class="lead" data-reveal>{s['get_sub']}</p></div>
<div class="gets">{gets}</div></div></section>
{connect}
<section class="sec"><div class="wrap" style="max-width:1100px">
<span class="over" data-reveal>Questions founders ask</span><h2 class="h2" data-split style="margin:20px 0 48px">Straight answers.</h2>
<div class="acc" data-reveal>{faq}</div></div></section>
{cta_band()}'''
    page(fn, 'services.html', f'{svc[2]} · The Fig Crew', s['lead'],
         f'Service page for The Fig Crew: {svc[2].lower()}. Shows a stock photo hero, warning signs, capabilities, deliverables, how it connects to the other disciplines, an FAQ and a book-a-call section. Warm orange brand on paper and ink with ring and sparkle shapes.', body)

# ============================================================ APPROACH
def arc():
    rows = ''.join(f'''<div class="arow"><div class="dot">{ic(i)}</div>
<div data-reveal><span class="wk">{w}</span><h2 class="h2">{t}.</h2></div>
<div class="det" data-reveal><p>{d}</p><ul>{"".join(f"<li>{x}</li>" for x in L)}</ul></div></div>''' for t, w, i, d, L in STEPS)
    return f'<div class="arc" id="arc"><div class="line"><i></i></div>{rows}</div>'
VALUES = [('Truth first', 'We say what we see, kindly, clearly and early. Good news can wait; the real problem can’t.'),
          ('Momentum over perfection', 'Small moves, shipped this week, beat the perfect plan that never leaves the deck.'),
          ('Side by side', 'We work in your business, with your people. Your win is the only scorecard we keep.')]
def vals():
    return ''.join(f'<div class="val" data-reveal><span class="n">0{k+1}</span><h3 class="h3">{a}</h3><p>{b}</p></div>' for k, (a, b) in enumerate(VALUES))
STAIRS = [('Clarity', 'One constraint, written down', 'Founders agree on the one problem to solve first.'),
          ('Focus', 'Three priorities, three owners', 'Each priority has an owner and a number to move.'),
          ('Momentum', 'Shipping every week', 'Four straight weeks of shipped, measured moves.'),
          ('Growth', 'The scorecard moves', 'A full quarter of the right numbers trending up.')]
CADENCE = [('Every week', 'Something ships', 'A working session on what went live, what’s blocked and what goes next. Progress you can see, not a status update.'),
           ('Every fortnight', 'Numbers review', 'We look at the scorecard together and change course early if a move isn’t working.'),
           ('Every month', 'Leadership read-out', 'One page for the founders: what we spent, what it returned, and the call we need from you.'),
           ('Every move', 'One named owner', 'Each priority has a single person accountable for it, on your side or ours. No shared blame.'),
           ('All the time', 'One live dashboard', 'Spend, pipeline and revenue in one place everyone trusts, updated automatically.'),
           ('From day one', 'You own everything', 'Accounts, data, code, content and documents sit in your name. If we part ways, nothing walks out with us.')]
appr = phero('Our approach', 'From stuck to <span class="pill">unstoppable.</span>',
             'A clear arc from first conversation to compounding growth, with an exit test at every stage so you always know where you stand.',
             BOOK(), f'{video_tag(4547, "1517048676732-d65bc937f952", "A team working through a plan around a table")}<span class="tag">{SPARK}Listen · Find · Fix · Fly</span>') + f'''
<section class="sec tight" style="padding-top:0"><div class="wrap">{arc()}</div></section>
<section class="sec dark deco" data-nav="dark">{ring('right:-12vw;top:-12vw;width:28vw', 20, 'cw', 'rgba(255,255,255,.07)')}<div class="wrap">
<div class="head"><div><span class="over" data-reveal>How progress is judged</span><h2 class="h2" data-split>Four stages. Each with an exit test.</h2></div>
<p class="lead" data-reveal>We don’t move to the next stage on gut feel. Each one ends when a clear test is met, so you always know where you stand and what comes next.</p></div>
<div class="stairs" id="stairs">{"".join(f'<div class="stair"><b>{a}</b><span>{c}</span><small><b>Exit test</b>{b}</small></div>' for a, b, c in STAIRS)}</div></div></section>
<section class="sec deco">{spark('right:7%;top:9%;width:91px')}{spark('right:14%;top:20%;width:30px', '#E0281A')}<div class="wrap">
<div class="head"><div><span class="over" data-reveal>What working with us looks like</span><h2 class="h2" data-split>The rhythm of an engagement.</h2></div>
<p class="lead" data-reveal>No mystery retainers. This is the cadence you can expect from the first week, and what you’ll have in hand at each point.</p></div>
<div class="grid g3 cad">{"".join(f'<div class="card" data-reveal><span class="when">{a}</span><h3>{b}</h3><p>{c}</p></div>' for a, b, c in CADENCE)}</div></div></section>
{cta_band('Ready to find your <span class="pill">one move?</span>', 'The first step is a conversation. We listen before we say a word.')}'''
page('approach.html', 'approach.html', 'Our approach · The Fig Crew',
     'Listen, Find, Fix, Fly: how The Fig Crew takes founders from stuck to unstoppable, with an exit test at every stage.',
     'Approach page for The Fig Crew growth advisory: a video hero, a four-step timeline (Listen, Find, Fix, Fly), four stages with exit tests and the weekly-to-monthly rhythm of an engagement. Warm orange on paper and ink.', appr)

# ============================================================ ABOUT
PAIRS = [('Direct, but kind', 'Blunt or harsh'), ('Confident, not cocky', 'Arrogant'), ('Smart, not academic', 'Full of jargon'), ('Warm, not fluffy', 'Salesy'), ('Ambitious, not reckless', 'Hype-driven'), ('Honest, even when it’s hard', 'Telling you what you want to hear')]
WHY = [('scan-eye', 'Outside eyes', 'Founders are often too close to see the real problem. We bring the distance to name it.'),
       ('target', 'Beyond vanity metrics', 'We measure what reaches the bank: pipeline, customers and revenue.'),
       ('layers', 'Systems that last', 'We build things that keep working as you scale, then hand them over.')]
about = phero('About us', 'Built for the moment <span class="pill">before</span> the leap.',
              'We sit beside founders, find the one move that changes everything, and make it happen, together.', BOOK() + btn('Meet the crew', 'team.html', 'ghost')) + f'''
<section class="sec tight" style="padding-top:0"><div class="wrap">
<span class="over" data-reveal>Our story</span><h2 class="h2" data-split style="margin:20px 0 56px;max-width:18ch">A crew of friends who got tired of disconnected growth.</h2>
<div class="story-cols" data-reveal>
<div><p>We met through our corporate careers around 2020: Strategy, Marketing, Technology and Operations people who kept seeing the same thing.</p><p>Businesses with real products and real customers, stuck. Not for lack of effort, but because their strategy, marketing, tech and operations were pulling in different directions, each run by a different vendor or team.</p></div>
<div><p>Traditional roles let us fix one piece at a time. We wanted to solve the whole problem, end to end, and be measured on the outcome.</p><p>So we built The Fig Crew: a founder-led team that diagnoses before it advises, connects strategy to execution, and stays until it works.</p></div>
</div></div></section>
<section class="sec white"><div class="wrap mv">
<div class="card dk" data-reveal><span class="over">Our mission</span><h2 class="h2">Turn stuck businesses into moving ones.</h2><p class="body" style="margin-top:18px">By finding the one change that unlocks everything else, and staying until it does.</p></div>
<div class="card peach" data-reveal><span class="over">Our vision</span><h2 class="h2">A world where no good business stalls for want of the right people in the room.</h2></div>
</div></section>
<section class="sec dark deco" data-nav="dark">{ring('left:-12vw;bottom:-12vw;width:30vw', 20, 'ccw', 'rgba(255,255,255,.07)')}<div class="wrap why">
<div class="media-wrap" data-reveal>{spark('right:-14px;top:8%;width:81px')}<div class="vid" data-img>{video_tag(42648, '1460925895917-afdab827c52f', 'A business owner walking through growth charts')}</div></div>
<div><span class="over" data-reveal>Why we exist</span><h2 class="h2" data-split style="margin:20px 0 20px">Too close to see it. That’s where we come in.</h2>
<p class="lead" data-reveal>We help businesses see and solve problems they’re too close to recognise, and build growth that’s measured, dependable and theirs to keep.</p>
<ol data-reveal>{"".join(f'<li><span>{ic(a)}</span><div><b>{b}</b><p>{c}</p></div></li>' for a, b, c in WHY)}</ol></div>
</div></section>
<section class="sec"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>What we stand for</span><h2 class="h2" data-split>Truth first. Momentum over perfection. Side by side.</h2></div></div>
<div class="vals">{vals()}</div></div></section>
<section class="sec white"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>How we show up</span><h2 class="h2" data-split>Who we are. Who we’re not.</h2></div><p class="lead" data-reveal>Every strength has a shadow. These keep us on the right side of the line.</p></div>
<div class="pairs" data-reveal>{''.join(f'<div class="pair"><span>{a}</span><span>{b}</span></div>' for a, b in PAIRS)}</div></div></section>
{cta_band()}'''
page('about.html', 'about.html', 'About · The Fig Crew',
     'The Fig Crew is a founder-led growth crew that diagnoses before it advises and stays until it works.',
     'About page for The Fig Crew: founding story, mission and vision, why the company exists with a stock video, values and a we-are-we-aren’t list. Warm orange brand on paper and ink.', about)

# ============================================================ TEAM
TEAM = [
    dict(n='Mohit Handa', r='Co-founder', i='MH', photo='assets/mohit-handa.jpg',
         bio='13+ years turning marketing from a cost centre into revenue: hotel operations with IHG and Radisson, marketing leadership at a global EOR and payroll platform, and SEO work that moved clients from page sixteen to page one with 2x–5x growth. Mohit leads The Fig Crew’s business growth, strategy and marketing: the plans, the content and the systems that make them stick. A food connoisseur at heart, he chases the best meal in every city he visits and is always planning the next trip.',
         ln='https://www.linkedin.com/in/mohit-handa/'),
    dict(n='Gaurav Bhatt', r='Co-founder', i='GB', photo='assets/gaurav-bhatt.jpg',
         bio='Eleven years turning founder-dependent businesses into systems that run without them: a restaurant and QSR in Dehradun, a subscription meal business that reached 1,000 customers in six months, and a D2C literature platform he took to ₹25 lakh in four months. Gaurav builds The Fig Crew’s operating side: process, pipelines, dashboards. He is a restaurateur first, drives whenever he gets the chance, and takes any excuse to head for the hills.',
         ln='https://www.linkedin.com/in/gaurav-bhatt-business-growth-partner/'),
    dict(n='Gunit Singh', r='Co-founder', i='GS', photo='assets/gunit-singh.jpg',
         bio='Seven years of turning ideas into revenue: a computer science graduate who moved from data into a Founder’s Office, ran strategy and operations for a consulting group, and co-founded a meal subscription business that reached 1,000 customers in six months. Gunit leads The Fig Crew’s strategy and GTM side: positioning, growth plans and the tech that ties them together. A proud misfit, he spends his spare hours dreaming up modifications for cars he doesn’t own yet.',
         ln='https://www.linkedin.com/company/thefigcrew/'),
]
def team_cards():
    def ph(k, d):
        if d['photo']:
            return f'<div class="ph"><img src="{d["photo"]}" alt="{d["n"]}, co-founder of The Fig Crew" loading="lazy"></div>'
        return f'<div class="ph">{bloom("", "x", ["rgba(255,255,255,.22)"] * 4 if k % 3 != 2 else None)}<span class="ini">{d["i"]}</span><span class="soon">Photo coming</span></div>'
    return ''.join(f'''<article class="member" data-reveal data-tilt>{ph(k, d)}
<div class="in"><h3>{d["n"]}</h3><span class="rl">{d["r"]}</span><p>{d["bio"] or "Short bio: what they’ve built, where they’ve worked, and the problem they love solving."}</p><a class="link ln" href="{d["ln"]}">{ic('linkedin')}LinkedIn</a></div></article>''' for k, d in enumerate(TEAM))
team = phero('The crew', 'Three founders in the room. <span class="pill">Every time.</span>',
             'No pitch team that disappears after the contract. The people you meet are the people who do the work.', BOOK()) + f'''
<section class="sec tight" style="padding-top:0"><div class="wrap"><div class="team">{team_cards()}</div></div></section>
<section class="sec dark deco" data-nav="dark">{ring('right:-12vw;bottom:-12vw;width:28vw', 20, 'cw', 'rgba(255,255,255,.07)')}<div class="wrap">
<div class="head"><div><span class="over" data-reveal>How the crew works</span><h2 class="h2" data-split>We, not I.</h2></div><p class="lead" data-reveal>We’re a crew. We sit beside you, not above you.</p></div>
<div class="grid g3">
<div class="card" data-reveal><div class="tile">{ic('users')}</div><h3 class="h4" style="margin:28px 0 10px">Senior, hands-on</h3><p class="body">Founders and senior operators do the work. No hand-offs to juniors after the first meeting.</p></div>
<div class="card" data-reveal><div class="tile">{ic('layers')}</div><h3 class="h4" style="margin:28px 0 10px">Whole-business view</h3><p class="body">Strategy, marketing, content, technology and operations in one room, looking at the same numbers.</p></div>
<div class="card" data-reveal><div class="tile">{ic('flag')}</div><h3 class="h4" style="margin:28px 0 10px">Owners, not advisors</h3><p class="body">An owner for every move, and shared wins measured in growth, not decks.</p></div>
</div></div></section>
<section class="sec"><div class="wrap"><div class="nl dark" data-reveal>{bloom('crop', 'x')}
<div><span class="over">Join the crew</span><h2 class="h2" style="margin:18px 0 16px;max-width:16ch">Good at finding the one move?</h2><p class="lead">We’re always glad to meet sharp strategists, marketers, builders and operators.</p></div>
<div>{btn('Say hello', 'mailto:' + EMAIL + '?subject=Joining%20The%20Fig%20Crew', '', 'mail')}<p style="margin-top:12px;color:rgba(255,255,255,.55);font-size:15px">{EMAIL}</p></div></div></div></section>
{cta_band()}'''
page('team.html', 'team.html', 'Team · The Fig Crew',
     'Meet the founders of The Fig Crew: Mohit Handa, Gaurav Bhatt and Gunit Singh.',
     'Team page for The Fig Crew growth advisory listing three co-founders with photo slots, roles, short bios and LinkedIn links, plus how the crew works and a join-the-crew prompt. Orange petal graphics on paper and ink.', team)

# ============================================================ NOTES
chips = ''.join(f'<button type="button" class="chip" data-t="{t}" aria-pressed="{str(t == "all").lower()}">{n}</button>' for t, n in [('all', 'All notes'), ('strategy', 'Strategy'), ('marketing', 'Marketing'), ('technology', 'Technology'), ('automation', 'Automation')])
notes = phero('Founder Notes', 'Growth isn’t a channel. It’s a <span class="pill">decision.</span>',
              'Short, plain notes on what actually moves growth, from the founders who do the work.') + f'''
<section class="sec tight" style="padding-top:0"><div class="wrap">
<div class="chips" data-filter="notelist" style="margin-bottom:40px" data-reveal>{chips}</div>
<div class="grid g3" id="notelist">{note_cards(NOTES)}</div></div></section>
<section class="sec tight"><div class="wrap"><div class="nl dark" data-reveal>{bloom('crop', 'x')}
<div><span class="over">In your inbox</span><h2 class="h2" style="margin:18px 0 16px;max-width:15ch">One useful note a fortnight.</h2><p class="lead">No fluff, no exclamation storms. Unsubscribe any time.</p></div>
<div>{btn('Get Founder Notes', 'mailto:' + EMAIL + '?subject=Subscribe%20to%20Founder%20Notes', '', 'mail')}</div></div></div></section>
{cta_band()}'''
page('notes.html', 'notes.html', 'Founder Notes · The Fig Crew',
     'Founder Notes: short, plain articles on strategy, marketing, technology and automation for growing businesses.',
     'Resources and blog page for The Fig Crew called Founder Notes: filterable article cards by topic linking to six full articles, a newsletter prompt and a book-a-call section. Orange gradient covers with petal marks.', notes)

for k, n in enumerate(NOTES):
    nxt = NOTES[(k + 1) % len(NOTES)]
    body = f'''<section class="art-head">{ring('right:-10vw;top:9vw;width:24vw', 26)}{spark('right:20vw;top:34%;width:68px')}<div class="wrap" style="position:relative">
<a class="back-link" href="notes.html" data-reveal>{ic('arrow-left')}All Founder Notes</a>
<div style="margin-top:28px"><span class="over" data-reveal>Founder Notes · {n['cat']}</span></div>
<h1 class="h1" data-split>{n['title']}</h1>
<div class="art-meta" data-reveal><span>{n['mins']} min read</span><span>December 2026</span><span>The Fig Crew</span></div></div></section>
<section><div class="wrap"><article class="article" data-reveal>{n['body']}
<div class="art-next"><span class="over">Read next</span><h3 class="h3" style="margin:14px 0 18px"><a href="{nxt['slug']}.html">{nxt['title']}</a></h3><a class="link" href="{nxt['slug']}.html">Read the note {ic('arrow-right')}</a></div>
</article></div></section>
{cta_band()}'''
    page(n['slug'] + '.html', 'notes.html', f"{n['title']} · Founder Notes · The Fig Crew", n['dek'],
         f"Founder Notes article from The Fig Crew: {n['dek']} A long-form read with headings, lists and a pull quote, then a link to the next note and a book-a-call section.", body)

# ============================================================ CONTACT
REV = ['Under ₹50 lakh', '₹50 lakh – ₹1 crore', '₹1 – 5 crore', 'Over ₹5 crore', 'Prefer not to say']
ROLE = ['Founder / CEO', 'CMO / Head of marketing', 'COO / Operations', 'Other leadership']
TIME = ['Mornings (IST)', 'Afternoons (IST)', 'Evenings (IST)', 'Any time']
opt = lambda L: '<option value="">Select</option>' + ''.join(f'<option>{x}</option>' for x in L)
NEXT_ICON = ic('arrow-right')
contact = f'''<section class="deco">{ring('right:-14vw;bottom:-6vw;width:30vw', 26)}<div class="wrap book">
<div><span class="over" data-reveal>Book a discovery call</span>
<h1 class="h1" data-split>Let’s find your <span class="pill">breakthrough.</span></h1>
<p class="lead" data-reveal>Tell us where growth is stuck. We’ll come to the call having read it, ready to ask the real question.</p>
<ol class="next" data-reveal><li><div><b>Tell us what’s stuck</b><p>Three short steps. About two minutes.</p></div></li><li><div><b>We read it before we call</b><p>So the first conversation isn’t spent on basics.</p></div></li><li><div><b>One honest conversation</b><p>No pitch deck. If we’re not the right fit, we’ll say so.</p></div></li></ol>
<div class="direct" data-reveal><a href="mailto:{EMAIL}">{ic('mail')}{EMAIL}</a><a href="{WA}"{WA_ATTR}>{ic('message-circle')}Message us on WhatsApp</a><a href="https://www.linkedin.com/company/thefigcrew/">{ic('linkedin')}The Fig Crew on LinkedIn</a></div>
</div>
<div class="fcard" data-reveal>
<form id="book" novalidate>
<div class="fhead"><span class="fstep" aria-live="polite">Step 1 of 3</span><span class="fstep">About 2 minutes</span></div>
<div class="fbar"><i></i></div>
<div class="step"><h2>Where’s growth stuck?</h2><p>Pick any that apply.</p><div class="chips" role="group" aria-label="Where growth is stuck"></div>
<div class="field" style="margin-top:22px"><label for="note">Anything else we should know? <span class="muted">(optional)</span></label><textarea id="note" name="note" placeholder="Sales have been flat for two quarters…"></textarea></div>
<div class="facts"><span></span><button type="button" class="btn" data-next><span>Next</span><span class="ar">{NEXT_ICON}</span></button></div></div>
<div class="step" hidden><h2>About you and the business</h2><p>So we can come prepared.</p>
<div class="fgrid"><div class="field"><label for="name">Your name</label><input id="name" name="name" autocomplete="name" required><span class="err"></span></div>
<div class="field"><label for="company">Company</label><input id="company" name="company" autocomplete="organization" required><span class="err"></span></div>
<div class="field"><label for="site">Website <span class="muted">(optional)</span></label><input id="site" name="site" type="url" inputmode="url" placeholder="https://"></div>
<div class="field"><label for="role">Your role</label><select id="role" name="role">{opt(ROLE)}</select></div>
<div class="field full"><label for="rev">Monthly revenue</label><select id="rev" name="rev">{opt(REV)}</select></div></div>
<div class="facts"><button type="button" class="back" data-back>{ic('arrow-left')}Back</button><button type="button" class="btn" data-next><span>Next</span><span class="ar">{NEXT_ICON}</span></button></div></div>
<div class="step" hidden><h2>How should we reach you?</h2><p>We’ll reply to set a time that suits you.</p>
<div class="fgrid"><div class="field"><label for="email">Work email</label><input id="email" name="email" type="email" autocomplete="email" required><span class="err"></span></div>
<div class="field"><label for="phone">Phone or WhatsApp <span class="muted">(optional)</span></label><input id="phone" name="phone" type="tel" autocomplete="tel"></div>
<div class="field full"><label for="time">Best time for a call</label><select id="time" name="time">{opt(TIME)}</select></div></div>
<div class="consents"><label class="consent"><input type="checkbox" name="consent_marketing" value="yes"><span>I’d like to receive occasional emails from The Fig Crew — growth tips, Founder Notes, and updates. You can unsubscribe any time. See our <a href="policies.html#privacy" target="_blank" rel="noopener">Privacy Policy</a>.</span></label></div>
<div class="facts"><button type="button" class="back" data-back>{ic('arrow-left')}Back</button><button type="submit" class="btn" data-magnetic><span>Book my discovery call</span><span class="ar">{ic('calendar-check')}</span></button></div></div>
</form>
<div class="done" hidden><div class="burst">{SPARK}</div>
<h2>Nice one, <span class="d-name"></span>.</h2>
<p class="d-sent" hidden>Got it. We’ll read it properly and reply to set a time.</p>
<div class="d-mail"><p>Your note is ready. Send it to us from your email app and we’ll reply to set a time.</p>
<div class="acts"><a class="btn" href="#"><span>Send to {EMAIL}</span><span class="ar">{ic('send')}</span></a><button type="button" class="btn ghost d-copy" style="padding:0 26px">Copy details</button></div></div>
</div>
</div></div></section>
<section class="sec dark" data-nav="dark"><div class="wrap" style="max-width:1100px">
<span class="over" data-reveal>Before you book</span><h2 class="h2" data-split style="margin:20px 0 48px">Fair questions.</h2>
<div class="acc" data-reveal>
<div class="acc-col"><details><summary>What happens on the discovery call?<span class="pm"></span></summary><div class="ans"><p>We ask about your numbers, your team and your customers, and share an honest first read on where growth might be stuck. No slides, no hard sell.</p></div></details>
<details><summary>Who will I speak to?<span class="pm"></span></summary><div class="ans"><p>One of our founders. The people you meet are the people who do the work.</p></div></details></div>
<div class="acc-col"><details><summary>Do you work with businesses globally?<span class="pm"></span></summary><div class="ans"><p>Yes. We work with founders across India, the UAE, Australia, Canada, the US and Europe.</p></div></details>
<details><summary>What does an engagement cost?<span class="pm"></span></summary><div class="ans"><p>It depends on the constraint and the mix of work it takes to fix it. We’ll scope it with you after the diagnostic, so you only pay for what moves the numbers.</p></div></details></div>
</div></div></section>'''
page('contact.html', 'contact.html', 'Book a discovery call · The Fig Crew',
     'Book a discovery call with The Fig Crew. Tell us where growth is stuck and we’ll come ready to ask the real question.',
     'Contact and booking page for The Fig Crew: a three-step book-a-discovery-call form with symptom chips, business details and contact preferences, plus email, WhatsApp link and FAQs. Warm orange on paper with a ring shape and a sparkle on success.', contact)

# ============================================================ POLICIES
pol = f'''<section class="phero"><div class="wrap">
<span class="over">Policies</span><h1 class="h1" style="margin:24px 0 28px">Privacy and terms.</h1>
<div class="legal-doc"><div class="notice">{ic('info')}<span>Placeholder page. Carry over the current privacy policy and terms of use from thefigcrew.com, reviewed by your legal advisor, before launch.</span></div>
<h2 id="privacy">Privacy policy</h2><p>This section will explain what information The Five Misfits LLP collects through this website, why, how it is used and stored, and how visitors can ask for it to be changed or deleted.</p>
<h2 id="terms">Terms of use</h2><p>This section will set out the terms that apply to using thefigcrew.com and its content.</p>
<h2>Contact</h2><p>Questions about these policies: {EMAIL}</p></div></div></section>'''
page('policies.html', '', 'Policies · The Fig Crew', 'Privacy policy and terms of use for The Fig Crew.', 'Policies page for The Fig Crew website with privacy policy and terms of use sections, currently a placeholder awaiting legal text.', pol)
