#!/usr/bin/env python3
"""Generates The Fig Crew website pages into ../site"""
import json, re, os, html as H
BASE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(BASE, '..', 'site')
PETALS = json.load(open(os.path.join(BASE, 'petals.json')))
WORDMARK = open(os.path.join(BASE, 'wordmark.svgfrag')).read()
ICONS = os.path.join(BASE, 'node_modules', 'lucide-static', 'icons')

def ic(name, cls='ico'):
    s = open(os.path.join(ICONS, name + '.svg')).read()
    s = re.sub(r'<!--.*?-->', '', s, flags=re.S).strip()
    s = re.sub(r'\s+', ' ', s)
    s = re.sub(r'class="[^"]*"', f'class="{cls}" aria-hidden="true"', s)
    s = s.replace('stroke-width="2"', 'stroke-width="1.8"').replace(' width="24" height="24"', '')
    return s.replace('> <', '><')

_gid = [0]
def bloom(cls='', pcls='pt', fills=None, label='', view='0 0 130 130', grad='sun'):
    """The In Bloom symbol. fills: list of 4 fills (top,right,bottom,left) or None for gradient."""
    _gid[0] += 1; g = f'b{_gid[0]}'
    defs = ''
    if fills is None or any(f == 'grad' for f in fills):
        stops = '<stop stop-color="#E0281A"/><stop offset=".5" stop-color="#FF5A1F"/><stop offset="1" stop-color="#FFB020"/>'
        defs = f'<defs><linearGradient id="{g}" x1="9.37" y1="65" x2="120.63" y2="65" gradientUnits="userSpaceOnUse">{stops}</linearGradient></defs>'
    fs = [f if f != 'grad' else f'url(#{g})' for f in (fills or ['grad'] * 4)]
    paths = ''.join(f'<g class="{pcls}"><path d="{d}" fill="{fs[i]}"/></g>' for i, d in enumerate(PETALS))
    a = f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return f'<svg class="{cls}" viewBox="{view}" {a}>{defs}{paths}</svg>'

def petal(which, on='grad', off='#DEDAD2', cls='pet'):
    return bloom(cls, 'p', [on if i == which else off for i in range(4)])

SPARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.8 6.6 5.4 11.2 12 12-6.6.8-11.2 5.4-12 12-.8-6.6-5.4-11.2-12-12C6.6 11.2 11.2 6.6 12 0Z" fill="currentColor"/></svg>'
def spark(style, cls='spark'):
    return f'<span class="{cls}" style="{style}" data-pop>{SPARK}</span>'

def logo():
    b = bloom('', 'x')
    return (f'<svg viewBox="66 64 576 122" role="img" aria-label="The Fig Crew"><g transform="translate(60 60)">'
            + b[b.find('>') + 1:-6] + f'</g>{WORDMARK}</svg>')

def btn(text, href, cls='', arrow='arrow-right', mag=True):
    m = ' data-magnetic' if mag else ''
    return f'<a class="btn {cls}" href="{href}"{m}><span>{text}</span><span class="ar">{ic(arrow)}</span></a>'

def BOOK(cls=''): return btn('Book a discovery call', 'contact.html', cls)
WA_NUM = '+91 97112 93173'
WA = 'https://wa.me/919711293173'
EMAIL = 'hello@thefigcrew.com'
INDEXABLE = False  # flip to True when content is ready for search engines
SOCIAL = [('linkedin', 'https://www.linkedin.com/company/thefigcrew/', 'LinkedIn'),
          ('instagram', 'https://www.instagram.com/thefig.crew/', 'Instagram'),
          ('facebook', 'https://www.facebook.com/profile.php?id=61586783489893', 'Facebook')]

NAV = [('services.html', 'Services'), ('approach.html', 'Approach'), ('about.html', 'About'), ('team.html', 'Team'), ('notes.html', 'Founder Notes')]
SERVICES = [  # slug, short, title, line
    ('strategy.html', 'Growth Strategy', 'Growth strategy & diagnosis', 'Find the real reason growth stalled.'),
    ('marketing.html', 'Marketing', 'Marketing that earns its keep', 'Channels tied to pipeline and revenue.'),
    ('technology.html', 'Technology', 'Websites & products that sell', 'Sites, stores and apps built to convert.'),
    ('automation.html', 'Automation', 'Automation & AI workflows', 'Take the manual work out of growth.'),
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
<link rel="stylesheet" href="css/site.css">
<link rel="stylesheet" href="css/pages.css">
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
<div><h4>Talk to the crew</h4><ul><li><a href="mailto:{EMAIL}">{EMAIL}</a></li><li><a href="{WA}">WhatsApp {WA_NUM}</a></li></ul><div class="soc" style="margin-top:24px">{soc}</div></div>
</div>
<div class="legal"><span>© <span class="yr">2026</span> The Fig Crew · The Five Misfits LLP</span><span><a href="policies.html">Privacy policy</a> · <a href="policies.html#terms">Terms of use</a></span></div>
</div><div class="huge" aria-hidden="true">Find the breakthrough.</div></footer>
<script src="js/gsap.min.js"></script>
<script src="js/ScrollTrigger.min.js"></script>
<script src="js/lenis.min.js"></script>
<script src="js/site.js"></script>
</body>
</html>
'''

def cta_band(title='Stuck? Let’s find the <span class="pill">one move</span> that gets you moving.', lead='Book a discovery call. No pitch deck, no hard sell. Just the real question about your growth, asked plainly.', fig='welcome'):
    return f'''<section class="band cta-band" data-nav="dark"><div class="streaks"></div>
{spark('left:12%;top:22%;width:40px')}{spark('right:14%;top:30%;width:26px')}{spark('right:22%;bottom:18%;width:48px')}
<div class="wrap" style="position:relative">
<img class="figaro" src="assets/figaro-{fig}.webp" alt="Figaro, The Fig Crew’s hornbill mascot, waving hello" width="210" height="210" loading="lazy" data-pop>
<h2 class="h1" data-split>{title}</h2>
<p class="lead" data-reveal>{lead}</p>
<div class="acts" data-reveal>{BOOK()}{btn('WhatsApp us', WA, 'ghost', 'message-circle')}</div>
</div></section>'''

def page(fn, active, title, desc, search, body):
    out = head(title, desc, search) + navbar(active) + body + footer()
    open(os.path.join(OUT, fn), 'w').write(out)
    print('wrote', fn, len(out))

def phero(over, title, lead, acts='', art='', crop=True):
    c = f'<div class="crop" data-speed="2">{bloom("", "x")}</div>' if crop else ''
    return f'''<section class="phero">{c}<div class="wrap" style="position:relative">
<span class="over" data-reveal>{over}</span>
<h1 class="h1" data-split>{title}</h1>
<p class="lead" data-reveal>{lead}</p>
{f'<div class="acts" data-reveal>{acts}</div>' if acts else ''}
{art}
</div></section>'''

# ============================================================ HOME
PROBLEMS = [
    ('Agencies promise. Then go quiet.', 'You’ve paid for decks, retainers and monthly reports. The numbers didn’t move, and nobody could tell you why.', 'We commit only to what we can measure, and we stay until it moves.', ''),
    ('Marketing spend you can’t trace to revenue.', 'Clicks, reach and followers look great in a report. They just don’t show up in the bank.', 'We tie every channel to pipeline and revenue, on one dashboard you trust.', 'dk'),
    ('Strategy, marketing and tech in separate rooms.', 'Each team does its job. Nobody does the whole job, so growth falls in the gaps between them.', 'One plan across all four, with one owner for every move.', ''),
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
<div class="st2"><h2 class="h2">We put it in one. That’s where growth <span class="pill">blooms.</span></h2><p>Four petals, one centre. It’s the idea behind our mark, and the way every engagement works: one plan, one crew, one breakthrough at a time.</p></div>
</section>'''

def diag_section():
    return f'''<section class="sec" id="diag"><div class="wrap diag">
<div class="intro"><span class="over" data-reveal>A 60-second check</span><h2 class="h2" data-split>Where’s your growth stuck?</h2>
<p class="lead" data-reveal>Pick everything that sounds like you. We’ll point to the likely constraint, and the first move we’d make.</p>
<img class="figaro" src="assets/figaro-thinking.webp" alt="Figaro thinking, wing to his bill" width="260" height="260" loading="lazy" data-pop></div>
<div class="panel" data-reveal><div class="chips" role="group" aria-label="Symptoms"></div>
<div class="row"><span class="dcount" aria-live="polite">Pick one or more</span><button class="btn dgo" type="button" disabled data-magnetic><span>Show my first move</span><span class="ar">{ic('sparkles')}</span></button></div></div>
<div class="dres" hidden aria-live="polite">
<img class="figaro" src="assets/figaro-thinking.webp" alt="" width="200" height="200" loading="lazy">
<div><span class="tag">{ic('scan-search')}Likely constraint · <span class="r-p"></span></span>
<h3 class="h2 r-t"></h3><p class="r-d"></p>
<div class="move">{ic('zap')}<div><b>First move</b><p class="r-m"></p></div></div>
<p class="r-n">Also worth a look: <b></b></p>
<div class="acts">{btn('Book a call to confirm it', 'contact.html')}<button class="link dreset" type="button" style="color:var(--amber)">{ic('rotate-ccw')}Start again</button></div>
<p class="fine">A starting point, not a diagnosis. The real one takes two weeks inside your numbers, your team and your customers.</p></div>
</div></div></section>'''

def services_preview():
    cards = ''
    caps = [['Growth diagnostic', 'Positioning & offer', 'Go-to-market plan', '90-day roadmap'],
            ['Performance & PPC', 'SEO & local search', 'Social & content', 'Attribution'],
            ['Web design & build', 'E-commerce', 'Landing pages', 'Mobile apps'],
            ['CRM & pipelines', 'Lead routing', 'AI workflows', 'Live dashboards']]
    for i, (h, s, t, l) in enumerate(SERVICES):
        li = ''.join(f'<li>{c}</li>' for c in caps[i])
        cards += f'<a class="svc" href="{h}" data-reveal data-cursor="Explore">{petal(i)}<h3 class="h3">{t}</h3><p>{l}</p><ul>{li}</ul><span class="go">Explore {s.lower()}<i>{ic("arrow-up-right")}</i></span></a>'
    return f'''<section class="sec white" id="services"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>What we do</span><h2 class="h2" data-split>Four disciplines. One plan.</h2></div>
<p class="lead" data-reveal>We don’t sell packages. We find the constraint, then bring in whichever mix of these it takes to fix it, and keep it fixed as you scale.</p></div>
<div class="grid g4">{cards}</div></div></section>'''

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
<p class="lead" data-reveal>Strategy, marketing, technology and operations. We look at the whole business, then go after the one thing that unlocks the rest.</p></div>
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

FOR = ['Founders and leadership teams at roughly ₹50 lakh to ₹5 crore in monthly revenue', 'You’ve found early traction and want the next stage, not a restart', 'You want one accountable crew instead of five disconnected vendors', 'You judge marketing by what it adds to revenue', 'You’ll open up the numbers and the people, so we can find the real problem']
NOTFOR = ['You want the cheapest possible execution', 'You need small, one-off tasks with no one accountable for results', 'You expect marketing to pay off overnight', 'You believe complex work fits any budget or timeline', 'You want outsized returns without a realistic investment']
def fit():
    a = ''.join(f'<li>{ic("check")}{x}</li>' for x in FOR)
    b = ''.join(f'<li>{ic("x")}{x}</li>' for x in NOTFOR)
    return f'''<section class="sec peach"><div class="wrap">
<span class="over" data-reveal>Fit, honestly</span><h2 class="h2" data-split style="margin:20px 0 40px;max-width:18ch">We’re not for everyone. That’s the point.</h2>
<div class="seg" data-seg="fit" role="tablist"><span class="knob"></span><button role="tab" aria-selected="true">Who we’re for</button><button role="tab" aria-selected="false">Who we’re not for</button></div>
<div class="fit"><div><ul data-pane="fit">{a}</ul><ul data-pane="fit" class="no" hidden>{b}</ul></div>
<img class="figaro" src="assets/figaro-thumbs-up.webp" alt="Figaro giving a thumbs-up" width="340" height="340" loading="lazy" data-pop></div>
<p class="body" style="margin-top:40px">We work with founders in India, the UAE, Australia, Canada, the US and Europe.</p>
</div></section>'''

NOTES = [
    ('Growth isn’t a channel. It’s a decision.', 'Strategy', 'Why adding channels rarely fixes a stall, and the one decision that usually does.', 6, 'strategy'),
    ('Your pricing isn’t the problem. Your positioning is.', 'Strategy', 'How to tell an offer problem from a traffic problem before you spend another rupee.', 7, 'strategy'),
    ('Why ad spend went up and revenue didn’t', 'Marketing', 'Four places money leaks between the click and the customer, and how to plug them.', 8, 'marketing'),
    ('The hidden cost of five agencies', 'Marketing', 'Every vendor reports a win. So why isn’t the business growing?', 5, 'marketing'),
    ('Your website looks great. Does it sell?', 'Technology', 'A founder’s checklist for a site that earns its keep, not just compliments.', 6, 'technology'),
    ('Automate the boring middle', 'Automation', 'Lead routing, follow-ups, reporting: the three automations we set up first, and why.', 7, 'automation'),
]
def note_cards(items):
    return ''.join(f'''<a class="note" href="notes.html" data-reveal data-tags="{k}" data-cursor="Read"><div class="cv c{i % 3}">{bloom('', 'x', ['#fff'] * 4 if i % 3 != 2 else None)}</div>
<div class="bd"><span class="tg">{c} <span>· {m} min read</span></span><h3>{t}</h3><p>{d}</p><span class="rd">Read the note {ic('arrow-right')}</span></div></a>''' for i, (t, c, d, m, k) in enumerate(items))

def notes_teaser():
    return f'''<section class="sec white"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>Founder Notes</span><h2 class="h2" data-split>Say less. Mean all of it.</h2></div>
<div data-reveal><p class="lead">Short, plain notes on what actually moves growth. No jargon, no hype.</p><div style="margin-top:24px"><a class="link" href="notes.html">All notes {ic('arrow-right')}</a></div></div></div>
<div class="grid g3">{note_cards(NOTES[:3])}</div><p class="sample">Sample notes for layout. Swap in published articles before launch.</p></div></section>'''

def marquee():
    words = ['Strategy', 'Marketing', 'Technology', 'Automation', 'One plan', 'One crew']
    it = ''.join(f'<span class="it">{w}<span style="color:var(--flame)">{SPARK}</span></span>' for w in words)
    return f'<div class="sec tight" style="padding-block:44px;border-block:1px solid rgba(18,18,18,.08)" aria-hidden="true"><div class="marq"><div class="tr">{it}</div><div class="tr">{it}</div></div></div>'

home = f'''<section class="hero" id="top">
<div class="hero-art"><div style="width:100%;height:100%;position:relative">{bloom('', 'pt', label='').replace('<svg class=""', '<svg id="heroBloom"')}{spark('left:16%;top:18%')}{spark('right:30%;bottom:14%;width:22px')}</div></div>
<div class="wrap"><div class="txt">
<span class="over" data-reveal>Growth advisors for founders</span>
<h1 class="display" data-split>Scalable <span class="pill">Growth</span> for Stalled Businesses.</h1>
<p class="lead" data-reveal>We find what’s holding your growth back, then build the strategy, marketing, technology and automation to fix it. Side by side, until it works.</p>
<div class="acts" data-reveal>{BOOK()}{btn('Find your stuck point', '#diag', 'ghost', 'arrow-down')}</div>
<div class="meta" data-reveal><span>{ic('users')}Founders in the room, every time</span><span>{ic('target')}Measured in revenue, not reports</span></div>
</div></div></section>
{marquee()}
{story()}
<section class="sec"><div class="wrap"><p class="state" data-lit>Most growth problems are one problem wearing different masks. Our job is to find which one.</p><p class="state-by" data-reveal>— The Fig Crew</p></div></section>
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
     'The Fig Crew finds what’s holding your growth back and builds the strategy, marketing, technology and automation to fix it. Book a discovery call.',
     'Marketing website home page for The Fig Crew, a growth advisory and marketing consulting firm for founders. Visitors scroll through an animated four-petal story, a growth stuck-point quiz, services, process and a book-a-call section. Warm orange and ink brand on off-white paper, with a hornbill mascot.', home)

# ============================================================ SERVICES HUB
PILLARS = [
    ('Strategy', 'Find the real reason growth stalled.', 'Diagnosis before advice. We spend two weeks inside your numbers, team and customers, then name the one constraint holding the rest back, and build the plan around it.', ['Growth diagnostic', 'Positioning & offer', 'Pricing & packaging', 'Go-to-market strategy', '90-day roadmap', 'Fortnightly growth reviews']),
    ('Marketing', 'Channels that pay their way.', 'Marketing should be a revenue engine, not a support function. Every channel we run is tied to pipeline and revenue, so you can see what’s working and stop paying for what isn’t.', ['Performance marketing', 'Google Ads (PPC)', 'SEO & GMB local SEO', 'Social media', 'Content & founder-led LinkedIn', 'Attribution & reporting']),
    ('Technology', 'Websites, stores and apps that sell.', 'Your site is your hardest-working salesperson, or your most expensive brochure. We design and build digital products around one job: turning interest into customers.', ['Web design', 'Web development', 'Landing pages & CRO', 'E-commerce', 'Mobile apps', 'Maintenance, hosting & security']),
    ('Automation', 'Take the manual work out of growth.', 'When growth runs on spreadsheets and memory, it stops scaling. We connect your tools and automate the busy middle, so your team spends its time on work that grows.', ['CRM setup & pipelines', 'Lead routing & follow-ups', 'AI workflows', 'Live dashboards', 'Integrations & APIs', 'Process design']),
]
def pillars():
    out = ''
    for i, (n, t, d, caps) in enumerate(PILLARS):
        li = ''.join(f'<li>{c}</li>' for c in caps)
        fills = [('#fff' if i in (0, 2) else 'grad') if k == i else ('rgba(255,255,255,.18)' if i in (0, 2) else '#DEDAD2') for k in range(4)]
        out += f'''<div class="pillar"><div class="pv c{i}" data-img data-cursor="{n}">{bloom('pb', 'x', fills)}<span class="lbl">0{i+1} · {n}</span></div>
<div><span class="over" data-reveal>{n}</span><h2 class="h2" data-split>{t}</h2><p class="lead" data-reveal>{d}</p><ul data-reveal>{li}</ul><div data-reveal>{btn('Explore ' + n.lower(), SERVICES[i][0], 'ghost')}</div></div></div>'''
    return out

hub = phero('Services', 'Four disciplines. <span class="pill">One plan.</span>',
            'We don’t sell hours or packages. We find the constraint, then bring the right mix of strategy, marketing, technology and automation to fix it.',
            BOOK() + btn('How we work', 'approach.html', 'ghost')) + f'''
<section class="sec tight" style="padding-top:0"><div class="wrap">{pillars()}</div></section>
<section class="sec dark" data-nav="dark"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>What we sell, and what we don’t</span><h2 class="h2" data-split>Outcomes, not hours.</h2></div>
<p class="lead" data-reveal>Execution matters. But every task we take on connects to your bigger problem and the result you’re after.</p></div>
<div class="grid g2">
<div class="card" data-reveal><div class="tile">{ic('check')}</div><h3 class="h3" style="margin:28px 0 16px">We sell</h3><p class="body">Expertise, problem-solving and outcomes. A clear read on what’s holding you back, and the strategy, marketing, technology and automation to fix it.</p></div>
<div class="card" data-reveal><div class="tile">{ic('x')}</div><h3 class="h3" style="margin:28px 0 16px">We don’t sell</h3><p class="body">Hours by the bucket, isolated one-off tasks, or the lowest price in town. If that’s what you need, we’ll happily point you elsewhere.</p></div>
</div></div></section>
{cta_band()}'''
page('services.html', 'services.html', 'Services · The Fig Crew',
     'Growth strategy, marketing, technology and automation from The Fig Crew, brought together in one plan for founders.',
     'Services overview page for The Fig Crew growth advisory: four disciplines, strategy, marketing, technology and automation, each with capabilities and a link to its own page. Orange petal graphics on warm paper and ink panels.', hub)

# ============================================================ SERVICE PAGES
SP = {
 'strategy.html': dict(i=0, fig='thinking', over='Growth strategy & diagnosis', title='Find the <span class="pill">real</span> reason growth stalled.',
   lead='Most growth problems are one problem wearing different masks. We find which one, name it plainly, and build the plan around it.',
   signs=['Sales have been flat for two quarters and nobody agrees why.', 'We keep adding channels. Revenue doesn’t follow.', 'Everyone has a theory. No one has the numbers.'],
   caps=[('scan-search', 'Growth diagnostic', 'Two weeks inside your numbers, team and customers. One constraint, named.'), ('crosshair', 'Positioning & offer', 'Who it’s for, why now, why you. Sharpened until it lands.'), ('tags', 'Pricing & packaging', 'Plans and price points that make the yes easier.'), ('compass', 'Go-to-market strategy', 'Which market, which message, which channel, in which order.'), ('map', '90-day roadmap', 'A focused plan with an owner for every move.'), ('calendar-check', 'Fortnightly reviews', 'We check the numbers together and adjust fast.')],
   gets=[('A constraint map', 'Where growth is leaking, ranked by impact.'), ('The one move', 'The single change that unlocks the rest.'), ('A 90-day roadmap', 'Clear priorities and an owner for each.'), ('A scorecard', 'The few numbers that tell you it’s working.')],
   faq=[('How long does the diagnostic take?', 'About three weeks: two weeks of listening across your numbers, team and customers, then a week to find and name the constraint.'), ('Do you need access to our data?', 'Yes. Sales, marketing and finance numbers, plus time with your team. We can’t find the real problem from the outside.'), ('What if the answer isn’t marketing?', 'Then we’ll tell you. Sometimes it’s the offer, the sales process or the operations. Truth first.')]),
 'marketing.html': dict(i=1, fig='celebrate', over='Marketing', title='Marketing that <span class="pill">earns</span> its keep.',
   lead='Every channel we run is tied to pipeline and revenue. You’ll see what’s working, and stop paying for what isn’t.',
   signs=['Our ad spend keeps rising. Revenue doesn’t.', 'Every agency report says we’re winning.', 'We post every day. Nothing comes of it.'],
   caps=[('trending-up', 'Performance marketing', 'Paid social and search, run against revenue targets, not clicks.'), ('mouse-pointer-click', 'Google Ads (PPC)', 'Search campaigns structured around buyers who are ready to act.'), ('search', 'SEO & GMB local SEO', 'Rankings that bring in customers, including in your city.'), ('message-square', 'Social media', 'A clear point of view, shown up consistently where your buyers are.'), ('pen-line', 'Content & founder-led LinkedIn', 'Useful, evidence-led content that builds trust before the call.'), ('chart-no-axes-combined', 'Attribution & reporting', 'One dashboard that connects spend to revenue.')],
   gets=[('A channel plan', 'Where to spend, where to stop, and why.'), ('Campaigns that ship', 'Built, launched and tuned weekly.'), ('One source of truth', 'Spend, pipeline and revenue on one dashboard.'), ('Monthly reviews', 'What worked, what didn’t, what’s next.')],
   faq=[('Do you replace our current agency?', 'Sometimes. Often we start by connecting what you already have, then take over the channels that need it.'), ('Which channels do you run?', 'Google Ads, Meta, LinkedIn, SEO, local SEO and content. We pick by your buyer, not by what we like.'), ('How soon will we see results?', 'Quick wins often show within weeks. Compounding growth takes a quarter or two. We won’t promise overnight.')]),
 'technology.html': dict(i=2, fig='teach', over='Technology', title='Websites and products that <span class="pill">sell.</span>',
   lead='Your site is your hardest-working salesperson, or your most expensive brochure. We build for the first one.',
   signs=['The website looks fine. It just doesn’t sell.', 'Every small change needs a developer and a week.', 'Our store gets traffic, but carts don’t check out.'],
   caps=[('layout-template', 'Web design', 'Clear, fast, on-brand pages built around one next step.'), ('code-xml', 'Web development', 'Custom builds and CMS setups your team can actually update.'), ('panels-top-left', 'Landing pages & CRO', 'Pages tested and tuned to turn clicks into leads.'), ('shopping-bag', 'E-commerce', 'Stores built to convert, with payments, inventory and integrations.'), ('smartphone', 'Mobile apps', 'Apps that solve a real customer job, not a feature list.'), ('shield-check', 'Maintenance, hosting & security', 'Domains, hosting, updates and security, looked after.')],
   gets=[('A conversion plan', 'Where visitors drop off, and the fixes in order.'), ('Design that sells', 'On-brand, fast and built around one action.'), ('A build you own', 'Clean code and a CMS your team can run.'), ('Ongoing care', 'Updates, hosting and security handled.')],
   faq=[('Do you only build new sites?', 'No. Often the fastest win is fixing the journey on the site you already have.'), ('Which platforms do you use?', 'Whatever fits the job and your team: custom builds, WordPress, Shopify, Webflow and more.'), ('Can you look after hosting and maintenance?', 'Yes: domains, hosting, updates, backups and security.')]),
 'automation.html': dict(i=3, fig='thumbs-up', over='Automation & AI workflows', title='Take the <span class="pill">manual</span> work out of growth.',
   lead='When growth runs on spreadsheets and memory, it stops scaling. We automate the busy middle so your team can do the work that grows.',
   signs=['Leads sit in a spreadsheet until someone remembers them.', 'Every Monday, someone rebuilds the same report.', 'Everything still runs through the founder.'],
   caps=[('database', 'CRM setup & pipelines', 'One clean pipeline, from first touch to closed deal.'), ('route', 'Lead routing & follow-ups', 'The right lead to the right person, followed up on time, every time.'), ('bot', 'AI workflows', 'AI handling the repetitive work in content, sales ops and support.'), ('gauge', 'Live dashboards', 'Reports that build themselves and update in real time.'), ('plug', 'Integrations & APIs', 'Your tools talking to each other, without copy-paste.'), ('workflow', 'Process design', 'Clear, documented processes before we automate anything.')],
   gets=[('A process map', 'Where time goes, and what to automate first.'), ('Working automations', 'Built, tested and handed over.'), ('Live reporting', 'Numbers you trust, without the Monday scramble.'), ('A team that’s trained', 'So the system keeps running without us.')],
   faq=[('Which tools do you work with?', 'HubSpot, Zoho, Google Workspace, Zapier, Make, n8n, WhatsApp Business and more. We start with what you have.'), ('Will AI replace our team?', 'No. It takes the repetitive work off their plate so they can focus on customers and growth.'), ('Is our data safe?', 'We follow least-access principles, document every integration, and hand over full ownership.')]),
}
for fn, s in SP.items():
    i = s['i']; name = SERVICES[i][1]
    signs = ''.join(f'<div class="sign" data-reveal><div class="tile">{ic("message-circle-warning")}</div><p class="q">{x}</p></div>' for x in s['signs'])
    caps = ''.join(f'<div class="cap" data-reveal><div class="tile">{ic(a)}</div><h3 class="h4">{b}</h3><p>{c}</p></div>' for a, b, c in s['caps'])
    gets = ''.join(f'<div class="get" data-reveal><h4>{a}</h4><p>{b}</p></div>' for a, b in s['gets'])
    faq = ''.join(f'<details><summary>{q}<span class="pm"></span></summary><div class="ans"><p>{a}</p></div></details>' for q, a in s['faq'])
    others = ''.join(f'<a href="{o[0]}" data-reveal><span>{o[2]}<small>{o[3]}</small></span>{ic("arrow-right")}</a>' for k, o in enumerate(SERVICES) if k != i)
    body = phero(s['over'], s['title'], s['lead'], BOOK() + btn('All services', 'services.html', 'ghost'),
                 f'<img class="art figaro" src="assets/figaro-{s["fig"]}.webp" alt="Figaro, The Fig Crew’s hornbill mascot" width="380" height="380" data-pop>', crop=False) + f'''
<section class="sec tight" style="padding-top:0"><div class="wrap">
<span class="over" data-reveal>Sound familiar?</span><h2 class="h2" data-split style="margin:20px 0 48px;max-width:16ch">Signs you need this.</h2>
<div class="signs">{signs}</div></div></section>
<section class="sec dark" data-nav="dark"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>What we do</span><h2 class="h2" data-split>{SERVICES[i][2]}.</h2></div><p class="lead" data-reveal>Each piece is part of one plan, never a standalone package.</p></div>
<div class="caps">{caps}</div></div></section>
<section class="sec"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>What you get</span><h2 class="h2" data-split>Things you can act on.</h2></div><p class="lead" data-reveal>Everything we make is simple and easy to act on. If it can’t be used this week, we haven’t finished it.</p></div>
<div class="gets">{gets}</div></div></section>
<section class="sec white"><div class="wrap connect">
<div data-reveal>{petal(i, cls='pb')}</div>
<div><span class="over" data-reveal>One petal of four</span><h2 class="h2" data-split style="margin:20px 0 22px">{name} works best connected.</h2><p class="lead" data-reveal style="margin-bottom:36px">Growth falls in the gaps between disciplines. That’s why we run {name.lower()} as part of one plan with the other three.</p><div class="links">{others}</div></div>
</div></section>
<section class="sec"><div class="wrap" style="max-width:1100px">
<span class="over" data-reveal>Questions</span><h2 class="h2" data-split style="margin:20px 0 48px">Asked across the table.</h2>
<div class="acc" data-reveal>{faq}</div></div></section>
{cta_band()}'''
    page(fn, 'services.html', f'{SERVICES[i][2]} · The Fig Crew', s['lead'],
         f'Service page for The Fig Crew: {SERVICES[i][2].lower()}. Shows warning signs, capabilities, deliverables, how it connects to the other disciplines, questions and a book-a-call section. Warm orange brand on paper and ink with the hornbill mascot.', body)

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
appr = phero('Our approach', 'From stuck to <span class="pill">unstoppable.</span>',
             'Every engagement follows one arc: fast enough to feel the momentum, careful enough to get it right.',
             BOOK(), '<img class="art figaro" src="assets/figaro-teach.webp" alt="Figaro at a whiteboard, teaching" width="380" height="380" data-pop>', crop=False) + f'''
<section class="sec tight" style="padding-top:0"><div class="wrap">{arc()}</div></section>
<section class="sec dark" data-nav="dark"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>What we move</span><h2 class="h2" data-split>Clarity first. Growth follows.</h2></div>
<p class="lead" data-reveal>Every engagement climbs the same staircase. Get clear on the problem, focus the team on it, build momentum, and the numbers follow.</p></div>
<div class="stairs" id="stairs">
<div class="stair"><b>Clarity</b><span>Name the real problem</span></div>
<div class="stair"><b>Focus</b><span>Put the team on it</span></div>
<div class="stair"><b>Momentum</b><span>Ship, learn, repeat</span></div>
<div class="stair"><b>Growth</b><span>The numbers follow</span></div>
</div></div></section>
<section class="sec"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>How it feels</span><h2 class="h2" data-split>Welcome. Trust. Clarity. Momentum.</h2></div>
<p class="lead" data-reveal>A first call, a weekly check-in, a follow-up email: every touchpoint should leave you feeling the same four things.</p></div>
<div class="grid g4">
<div class="card" data-reveal><div class="tile">{ic('hand')}</div><h3 class="h4" style="margin:28px 0 10px">Welcome</h3><p class="body">Friendly and human from the first hello. No jargon, no hard sell.</p></div>
<div class="card" data-reveal><div class="tile">{ic('shield-check')}</div><h3 class="h4" style="margin:28px 0 10px">Trust</h3><p class="body">We say what we see, kindly, plainly and early.</p></div>
<div class="card" data-reveal><div class="tile">{ic('lightbulb')}</div><h3 class="h4" style="margin:28px 0 10px">Clarity</h3><p class="body">Everything we make is simple and easy to act on.</p></div>
<div class="card" data-reveal><div class="tile">{ic('trending-up')}</div><h3 class="h4" style="margin:28px 0 10px">Momentum</h3><p class="body">You leave every conversation ready to move.</p></div>
</div></div></section>
<section class="sec white"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>What we stand for</span><h2 class="h2" data-split>Three values. No exceptions.</h2></div></div>
<div class="vals">{vals()}</div></div></section>
{cta_band('Ready to find your <span class="pill">one move?</span>', 'The first step is a conversation. We listen before we say a word.', 'teach')}'''
page('approach.html', 'approach.html', 'Our approach · The Fig Crew',
     'Listen, Find, Fix, Fly: how The Fig Crew takes founders from stuck to unstoppable.',
     'Approach page for The Fig Crew growth advisory: a four-step timeline (Listen, Find, Fix, Fly) with weeks and deliverables, an animated clarity-to-growth staircase, brand experience and values. Warm orange on paper and ink.', appr)

# ============================================================ ABOUT
PAIRS = [('Direct, but kind', 'Blunt or harsh'), ('Confident, not cocky', 'Arrogant'), ('Smart, not academic', 'Full of jargon'), ('Warm, not fluffy', 'Salesy'), ('Ambitious, not reckless', 'Hype-driven'), ('Honest, even when it’s hard', 'Telling you what you want to hear')]
about = phero('About us', 'Built for the moment <span class="pill">before</span> the leap.',
              'We sit beside founders, find the one move that changes everything, and make it happen, together.', BOOK() + btn('Meet the crew', 'team.html', 'ghost')) + f'''
<section class="sec tight" style="padding-top:0"><div class="wrap">
<span class="over" data-reveal>Our story</span><h2 class="h2" data-split style="margin:20px 0 56px;max-width:18ch">A crew of friends who got tired of disconnected growth.</h2>
<div class="story-cols" data-reveal>
<div><p>We met through our corporate careers around 2020: strategy, marketing, technology and operations people who kept seeing the same thing.</p><p>Businesses with real products and real customers, stuck. Not for lack of effort, but because their strategy, marketing, tech and operations were pulling in different directions, each run by a different vendor or team.</p></div>
<div><p>Traditional roles let us fix one piece at a time. We wanted to solve the whole problem, end to end, and be measured on the outcome.</p><p>So we built The Fig Crew: a founder-led team that diagnoses before it advises, connects strategy to execution, and stays until it works.</p></div>
</div></div></section>
<section class="sec white"><div class="wrap mv">
<div class="card dk" data-reveal><span class="over">Our mission</span><h2 class="h2">Turn stuck businesses into moving ones.</h2><p class="body" style="margin-top:18px">By finding the one change that unlocks everything else, and staying until it does.</p></div>
<div class="card peach" data-reveal><span class="over">Our vision</span><h2 class="h2">A world where no good business stalls for want of the right people in the room.</h2></div>
</div></section>
<section class="sec"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>What we stand for</span><h2 class="h2" data-split>Truth first. Momentum over perfection. Side by side.</h2></div></div>
<div class="vals">{vals()}</div></div></section>
<section class="sec dark" data-nav="dark"><div class="wrap why">
<img class="figaro" src="assets/figaro-welcome.webp" alt="Figaro the great hornbill in an orange hoodie and reading glasses, waving" width="520" height="520" loading="lazy" data-pop>
<div><span class="over" data-reveal>Meet Figaro</span><h2 class="h2" data-split style="margin:20px 0 20px">Why a hornbill?</h2>
<p class="lead" data-reveal>Hornbills keep fig trees growing. We keep founders growing. Figaro is a great hornbill: a wise mentor with a hero’s nerve, who listens first, sees the big picture from up high, and never leaves a founder’s side until the job is done.</p>
<ol data-reveal><li><span>{ic('sprout')}</span><div><b>The fig tree’s partner</b><p>They eat figs and spread the seeds. Like us, they help good things grow.</p></div></li>
<li><span>{ic('heart-handshake')}</span><div><b>Partners for life</b><p>They stay and feed their family every day. We stay beside founders until it works.</p></div></li>
<li><span>{ic('map-pin')}</span><div><b>Proudly Indian</b><p>State bird of Kerala and Arunachal Pradesh. Distinctive, local, and ours.</p></div></li></ol></div>
</div></section>
<section class="sec"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>How we show up</span><h2 class="h2" data-split>We are. We aren’t.</h2></div><p class="lead" data-reveal>Every strength has a shadow. These keep us on the right side of the line.</p></div>
<div class="pairs" data-reveal>{''.join(f'<div class="pair"><span>{a}</span><span>{b}</span></div>' for a, b in PAIRS)}</div></div></section>
{cta_band()}'''
page('about.html', 'about.html', 'About · The Fig Crew',
     'The Fig Crew is a founder-led growth crew that diagnoses before it advises and stays until it works.',
     'About page for The Fig Crew: founding story, mission and vision, values, the hornbill mascot Figaro and why a hornbill, and a we-are-we-aren’t list. Warm orange brand on paper and ink.', about)

# ============================================================ TEAM
TEAM = [('Mohit Handa', 'Co-founder', 'MH'), ('Gaurav Bhatt', 'Co-founder', 'GB'), ('Gunit Singh', 'Co-founder', 'GS')]
def team_cards():
    return ''.join(f'''<article class="member" data-reveal data-tilt><div class="ph">{bloom('', 'x', ['rgba(255,255,255,.22)'] * 4 if k % 3 != 2 else None)}<span class="ini">{i}</span><span class="soon">Photo coming</span></div>
<div class="in"><h3>{n}</h3><span class="rl">{r}</span><p>Short bio: what they’ve built, where they’ve worked, and the problem they love solving.</p><a class="link ln" href="https://www.linkedin.com/company/thefigcrew/">{ic('linkedin')}LinkedIn</a></div></article>''' for k, (n, r, i) in enumerate(TEAM))
team = phero('The crew', 'Three founders in the room. <span class="pill">Every time.</span>',
             'No pitch team that disappears after the contract. The people you meet are the people who do the work.', BOOK(),
             '<img class="art figaro" src="assets/figaro-thumbs-up.webp" alt="Figaro giving a thumbs-up" width="380" height="380" data-pop>', crop=False) + f'''
<section class="sec tight" style="padding-top:0"><div class="wrap"><div class="team">{team_cards()}</div>
<p class="sample">Photos, roles and bios to be added.</p></div></section>
<section class="sec dark" data-nav="dark"><div class="wrap">
<div class="head"><div><span class="over" data-reveal>How the crew works</span><h2 class="h2" data-split>We, not I.</h2></div><p class="lead" data-reveal>We’re a crew. We sit beside you, not above you.</p></div>
<div class="grid g3">
<div class="card" data-reveal><div class="tile">{ic('users')}</div><h3 class="h4" style="margin:28px 0 10px">Senior, hands-on</h3><p class="body">Founders and senior operators do the work. No hand-offs to juniors after the first meeting.</p></div>
<div class="card" data-reveal><div class="tile">{ic('layers')}</div><h3 class="h4" style="margin:28px 0 10px">Whole-business view</h3><p class="body">Strategy, marketing, technology and operations in one room, looking at the same numbers.</p></div>
<div class="card" data-reveal><div class="tile">{ic('flag')}</div><h3 class="h4" style="margin:28px 0 10px">Owners, not advisors</h3><p class="body">An owner for every move, and shared wins measured in growth, not decks.</p></div>
</div></div></section>
<section class="sec"><div class="wrap"><div class="nl dark" data-reveal>{bloom('crop', 'x')}
<div><span class="over">Join the crew</span><h2 class="h2" style="margin:18px 0 16px;max-width:16ch">Good at finding the one move?</h2><p class="lead">We’re always glad to meet sharp strategists, marketers, builders and operators.</p></div>
<div>{btn('Say hello', 'mailto:' + EMAIL + '?subject=Joining%20The%20Fig%20Crew', '', 'mail')}<p style="margin-top:12px;color:rgba(255,255,255,.55);font-size:15px">{EMAIL}</p></div></div></div></section>
{cta_band()}'''
page('team.html', 'team.html', 'Team · The Fig Crew',
     'Meet the founders of The Fig Crew: senior operators across strategy, marketing, technology and operations.',
     'Team page for The Fig Crew growth advisory listing five co-founders with photo slots, roles, short bios and LinkedIn links, plus how the crew works and a join-the-crew prompt. Orange petal graphics on paper and ink.', team)

# ============================================================ NOTES
chips = ''.join(f'<button type="button" class="chip" data-t="{t}" aria-pressed="{str(t == "all").lower()}">{n}</button>' for t, n in [('all', 'All notes'), ('strategy', 'Strategy'), ('marketing', 'Marketing'), ('technology', 'Technology'), ('automation', 'Automation')])
notes = phero('Founder Notes', 'Growth isn’t a channel. It’s a <span class="pill">decision.</span>',
              'Short, plain notes on what actually moves growth, from the founders who do the work.', '',
              '<img class="art figaro" src="assets/figaro-read.webp" alt="Figaro reading a notebook" width="380" height="380" data-pop>', crop=False) + f'''
<section class="sec tight" style="padding-top:0"><div class="wrap">
<div class="chips" data-filter="notelist" style="margin-bottom:40px" data-reveal>{chips}</div>
<div class="grid g3" id="notelist">{note_cards(NOTES)}</div>
<p class="sample">Sample notes for layout. Swap in published articles before launch.</p></div></section>
<section class="sec tight"><div class="wrap"><div class="nl dark" data-reveal>{bloom('crop', 'x')}
<div><span class="over">In your inbox</span><h2 class="h2" style="margin:18px 0 16px;max-width:15ch">One useful note a fortnight.</h2><p class="lead">No fluff, no exclamation storms. Unsubscribe any time.</p></div>
<div>{btn('Get Founder Notes', 'mailto:' + EMAIL + '?subject=Subscribe%20to%20Founder%20Notes', '', 'mail')}</div></div></div></section>
{cta_band()}'''
page('notes.html', 'notes.html', 'Founder Notes · The Fig Crew',
     'Founder Notes: short, plain articles on strategy, marketing, technology and automation for growing businesses.',
     'Resources and blog page for The Fig Crew called Founder Notes: filterable article cards by topic, a newsletter prompt and a book-a-call section. Orange gradient covers with petal marks.', notes)

# ============================================================ CONTACT
REV = ['Under ₹50 lakh', '₹50 lakh – ₹1 crore', '₹1 – 5 crore', 'Over ₹5 crore', 'Prefer not to say']
ROLE = ['Founder / CEO', 'CMO / Head of marketing', 'COO / Operations', 'Other leadership']
TIME = ['Mornings (IST)', 'Afternoons (IST)', 'Evenings (IST)', 'Any time']
opt = lambda L: '<option value="">Select</option>' + ''.join(f'<option>{x}</option>' for x in L)
NEXT_ICON = ic('arrow-right')
contact = f'''<section><div class="wrap book">
<div><span class="over" data-reveal>Book a discovery call</span>
<h1 class="h1" data-split>Let’s find your <span class="pill">breakthrough.</span></h1>
<p class="lead" data-reveal>Tell us where growth is stuck. We’ll come to the call having read it, ready to ask the real question.</p>
<ol class="next" data-reveal><li><div><b>Tell us what’s stuck</b><p>Three short steps. About two minutes.</p></div></li><li><div><b>We read it before we call</b><p>So the first conversation isn’t spent on basics.</p></div></li><li><div><b>One honest conversation</b><p>No pitch deck. If we’re not the right fit, we’ll say so.</p></div></li></ol>
<div class="direct" data-reveal><a href="mailto:{EMAIL}">{ic('mail')}{EMAIL}</a><a href="{WA}">{ic('message-circle')}WhatsApp {WA_NUM}</a><a href="https://www.linkedin.com/company/thefigcrew/">{ic('linkedin')}The Fig Crew on LinkedIn</a></div>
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
<div class="facts"><button type="button" class="back" data-back>{ic('arrow-left')}Back</button><button type="submit" class="btn" data-magnetic><span>Book my discovery call</span><span class="ar">{ic('calendar-check')}</span></button></div></div>
</form>
<div class="done" hidden><img class="figaro" src="assets/figaro-celebrate.webp" alt="Figaro celebrating with confetti" width="200" height="200">
<h2>Nice one, <span class="d-name"></span>.</h2>
<p class="d-sent" hidden>Got it. We’ll read it properly and reply to set a time.</p>
<div class="d-mail"><p>Your note is ready. Send it to us from your email app and we’ll reply to set a time.</p>
<div class="acts"><a class="btn" href="#"><span>Send to {EMAIL}</span><span class="ar">{ic('send')}</span></a><button type="button" class="btn ghost d-copy" style="padding:0 26px">Copy details</button></div></div>
</div>
</div></div></section>
<section class="sec dark" data-nav="dark"><div class="wrap" style="max-width:1100px">
<span class="over" data-reveal>Before you book</span><h2 class="h2" data-split style="margin:20px 0 48px">Fair questions.</h2>
<div class="acc" data-reveal style="--c:#fff">
<details><summary>What happens on the discovery call?<span class="pm" style="color:var(--ink)"></span></summary><div class="ans"><p style="color:rgba(255,255,255,.7)">We ask about your numbers, your team and your customers, and share an honest first read on where growth might be stuck. No slides, no hard sell.</p></div></details>
<details><summary>Who will I speak to?<span class="pm" style="color:var(--ink)"></span></summary><div class="ans"><p style="color:rgba(255,255,255,.7)">One of our founders. The people you meet are the people who do the work.</p></div></details>
<details><summary>Do you work outside India?<span class="pm" style="color:var(--ink)"></span></summary><div class="ans"><p style="color:rgba(255,255,255,.7)">Yes. We work with founders in India, the UAE, Australia, Canada, the US and Europe.</p></div></details>
<details><summary>What does an engagement cost?<span class="pm" style="color:var(--ink)"></span></summary><div class="ans"><p style="color:rgba(255,255,255,.7)">It depends on the constraint and the mix of work it takes to fix it. We’ll scope it with you after the diagnostic, so you only pay for what moves the numbers.</p></div></details>
</div></div></section>'''
page('contact.html', 'contact.html', 'Book a discovery call · The Fig Crew',
     'Book a discovery call with The Fig Crew. Tell us where growth is stuck and we’ll come ready to ask the real question.',
     'Contact and booking page for The Fig Crew: a three-step book-a-discovery-call form with symptom chips, business details and contact preferences, plus email, WhatsApp and FAQs. Warm orange on paper with the hornbill mascot celebrating on success.', contact)

# ============================================================ POLICIES
pol = f'''<section class="phero"><div class="wrap">
<span class="over">Policies</span><h1 class="h1" style="margin:24px 0 28px">Privacy and terms.</h1>
<div class="legal-doc"><div class="notice">{ic('info')}<span>Placeholder page. Carry over the current privacy policy and terms of use from thefigcrew.com, reviewed by your legal advisor, before launch.</span></div>
<h2 id="privacy">Privacy policy</h2><p>This section will explain what information The Five Misfits LLP collects through this website, why, how it is used and stored, and how visitors can ask for it to be changed or deleted.</p>
<h2 id="terms">Terms of use</h2><p>This section will set out the terms that apply to using thefigcrew.com and its content.</p>
<h2>Contact</h2><p>Questions about these policies: {EMAIL}</p></div></div></section>'''
page('policies.html', '', 'Policies · The Fig Crew', 'Privacy policy and terms of use for The Fig Crew.', 'Policies page for The Fig Crew website with privacy policy and terms of use sections, currently a placeholder awaiting legal text.', pol)
