import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const faqs = [
    {
        q: 'Hoe lang duurt het voordat een nieuwe website in Google staat?',
        a: `Soms staat een nieuwe site binnen een paar dagen in de index, soms duurt het weken. Het hangt af van hoe snel Google je pagina's vindt. Een sitemap in Search Console en een paar links van andere sites versnellen dat. Goede posities voor concurrerende zoekwoorden kosten meestal aanzienlijk meer tijd dan alleen geïndexeerd worden.`,
    },
    {
        q: 'Waarom wordt mijn nieuwe website niet gevonden in Google?',
        a: `De meest voorkomende oorzaak is een noindex-instelling of een robots.txt die de site nog blokkeert vanuit de testfase. Controleer dat eerst. Staat het goed, dan is de site vaak nog te nieuw, ontbreekt een sitemap of is er geen enkele link naartoe. Met de URL-inspectietool in Google Search Console zie je precies wat Google ziet.`,
    },
    {
        q: 'Moet ik een sitemap indienen bij Google?',
        a: `Het is niet verplicht, maar bij een nieuwe site wel verstandig. Een sitemap laat Google weten welke pagina's je hebt, zodat ze sneller worden gevonden. Dien hem in via Google Search Console en controleer daarna of de pagina's als geïndexeerd worden gemeld.`,
    },
    {
        q: 'Welke pagina moet ik eerst optimaliseren op een nieuwe website?',
        a: `Begin bij de pagina's die direct omzet kunnen opleveren: je belangrijkste dienst- of productpagina's en je homepage. Geef elke pagina één duidelijk hoofdzoekwoord, een sterke titel en een meta description die tot klikken uitnodigt. Blogs komen daarna om breder verkeer op te bouwen.`,
    },
    {
        q: 'Heb ik backlinks nodig voor een nieuwe website?',
        a: `Een paar goede links helpen om gevonden en vertrouwd te worden, maar een grote linkcampagne is in het begin niet nodig. Start met vermeldingen die vanzelf voor de hand liggen, zoals je Google Bedrijfsprofiel, brancheverenigingen en partners. Kwaliteit en relevantie wegen zwaarder dan aantallen.`,
    },
    {
        q: 'Kan ik SEO voor een nieuwe website zelf doen?',
        a: `De basis wel: techniek controleren, titels schrijven, een sitemap indienen en zoekwoorden kiezen. Dat kost tijd, maar is te leren. Een specialist wordt interessant zodra je sneller wilt groeien, concurrenten sterk zijn of je liever je tijd in je bedrijf steekt.`,
    },
];

export default function BlogPostVerbeterSeoNieuweWebsite() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>SEO voor een nieuwe website: stappenplan | Empowers</title>
                <meta name="description" content="SEO verbeteren voor een nieuwe website? Zo zorg je dat Google je site vindt: techniek, zoekwoorden, pagina's, links en meten, in een praktisch stappenplan." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/seo/verbeter-seo-nieuwe-website" />
                <meta property="og:title" content="Hoe verbeter je de SEO van een nieuwe website?" />
                <meta property="og:description" content="Een praktisch stappenplan om een nieuwe website te laten indexeren, vindbaar te maken en te laten groeien in Google." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/seo/verbeter-seo-nieuwe-website" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/verbeter-seo-nieuwe-website.jpg" />
                <meta property="article:published_time" content="2026-10-22T09:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="SEO" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Hoe verbeter je de SEO van een nieuwe website?" />
                <meta name="twitter:description" content="Een praktisch stappenplan om een nieuwe website te laten indexeren, vindbaar te maken en te laten groeien in Google." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "Hoe verbeter je de SEO van een nieuwe website?",
                                "description": "SEO verbeteren voor een nieuwe website? Zo zorg je dat Google je site vindt: techniek, zoekwoorden, pagina's, links en meten, in een praktisch stappenplan.",
                                "image": "https://www.empowers.nl/images/blogs/verbeter-seo-nieuwe-website.jpg",
                                "datePublished": "2026-10-22T09:00:00+02:00",
                                "author": { "@type": "Organization", "name": "Empowers" },
                                "publisher": {
                                    "@type": "Organization",
                                    "name": "Empowers",
                                    "url": "https://www.empowers.nl",
                                    "logo": { "@type": "ImageObject", "url": "https://www.empowers.nl/empowers-logo-color.svg" }
                                }
                            },
                            {
                                "@type": "BreadcrumbList",
                                "itemListElement": [
                                    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.empowers.nl" },
                                    { "@type": "ListItem", "position": 2, "name": "Blogs", "item": "https://www.empowers.nl/blogs" },
                                    { "@type": "ListItem", "position": 3, "name": "SEO", "item": "https://www.empowers.nl/blogs/seo" },
                                    { "@type": "ListItem", "position": 4, "name": "SEO nieuwe website verbeteren", "item": "https://www.empowers.nl/blogs/seo/verbeter-seo-nieuwe-website" }
                                ]
                            },
                            {
                                "@type": "FAQPage",
                                "mainEntity": faqs.map((f) => ({
                                    "@type": "Question",
                                    "name": f.q,
                                    "acceptedAnswer": { "@type": "Answer", "text": f.a }
                                }))
                            }
                        ]
                    })}
                </script>
            </Helmet>

            <Navbar />

            <article className="w-full pt-40 pb-24 px-6 relative">
                <div className="max-w-4xl mx-auto">
                    <nav className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary/50 mb-12">
                        <Link to="/" className="hover:text-accent transition-colors">Home</Link>
                        <ChevronRight className="w-3 h-3" />
                        <Link to="/nieuws" className="hover:text-accent transition-colors">Nieuws</Link>
                        <ChevronRight className="w-3 h-3" />
                        <Link to="/blogs/seo" className="hover:text-accent transition-colors">SEO</Link>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-primary truncate">SEO nieuwe website</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            SEO
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            Hoe verbeter je de SEO van een nieuwe website?
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>22 oktober 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>7 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/verbeter-seo-nieuwe-website.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            Een nieuwe website verbeter je voor Google door eerst te zorgen dat hij gevonden en geïndexeerd kan worden, daarna per pagina één duidelijk zoekwoord te kiezen en vervolgens vertrouwen op te bouwen met goede content en een paar sterke links. Die volgorde telt. Sla je de basis over, dan werkt al het andere niet.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Waarom staat een nieuwe website niet meteen bovenaan?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een nieuwe site heeft geen geschiedenis. Google kent je domein nog niet, er wijzen weinig links naartoe en er is nog geen bewijs dat bezoekers vinden wat ze zoeken. Dat is normaal en geen teken dat er iets mis is.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Je kunt dat proces wel versnellen. Het begint bij de techniek, want een pagina die Google niet kan lezen kan ook niet ranken.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat controleer je technisch vóór je live gaat?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Begin met de klassieker die elke maand weer iemand overkomt: de noindex-instelling uit de testfase die nog aan staat. Een vinkje bij 'zoekmachines ontmoedigen' of een regel in robots.txt, en Google blijft weg. Controleer dit op de live site, niet op de testomgeving.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zorg daarna dat de site over https draait, dat de mobiele weergave klopt en dat pagina's snel laden. Hoe je dat laatste meet, lees je in onze uitleg over <Link to="/blogs/seo/core-web-vitals-verbeteren-scoort" className="text-accent hover:underline">Core Web Vitals verbeteren</Link>. Heb je een oude site vervangen, leg dan 301-redirects van de oude naar de nieuwe URL's. Anders verdwijnt de waarde van de oude pagina's.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Hoe zorg je dat Google je site snel vindt?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Maak een Google Search Console-account aan, verifieer je domein en dien je sitemap in. Dat kost een kwartier en geeft je meteen inzicht in wat Google wel en niet indexeert. Hoe je die data goed leest, staat in onze gids over <Link to="/blogs/seo/google-search-console-effectief" className="text-accent hover:underline">Google Search Console effectief gebruiken</Link>.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Gebruik de URL-inspectietool voor je belangrijkste pagina's en vraag indexatie aan. Link ook intern: elke belangrijke pagina moet vanaf je homepage of menu binnen een paar klikken bereikbaar zijn. Pagina's zonder interne links zijn voor Google bijna onzichtbaar.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Welke zoekwoorden kies je voor een nieuw domein?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Mik niet meteen op de grootste termen in je branche. Daar staan sites met jaren voorsprong. Kies liever specifiekere zoekopdrachten waar iemand met een duidelijke vraag of koopintentie achter zit, zoals een dienst in combinatie met je plaats of doelgroep.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Geef elke pagina één hoofdzoekwoord en vermijd dat twee pagina's om hetzelfde zoekwoord strijden. Een stappenplan voor het onderzoek zelf vind je in onze <Link to="/blogs/seo/zoekwoordenonderzoek-2026-complete-gids" className="text-accent hover:underline">complete gids voor zoekwoordenonderzoek</Link>. Check bij elk zoekwoord ook wat Google bovenaan laat zien, want dat vertelt je wat de zoeker verwacht.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Hoe zet je de pagina's zelf goed neer?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een goede pagina begint met een titel die het zoekwoord bevat en ook uitnodigt om te klikken. Daaronder komt één H1, een heldere opbouw met tussenkoppen en een tekst die de vraag van de bezoeker echt beantwoordt. Schrijf voor mensen en laat het zoekwoord daar natuurlijk in meebewegen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Begin bij de pagina's die omzet kunnen opleveren. Je dienstpagina's en je homepage gaan vóór het blog. Vul daarna de gaten met artikelen over de vragen die klanten stellen voordat ze bij jou aankloppen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Werk je lokaal, dan is een compleet Google Bedrijfsprofiel een snelle winst. Lees daarvoor <Link to="/blogs/seo/lokale-seo-mkb-word-gevonden" className="text-accent hover:underline">lokale SEO voor het MKB</Link>.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Hoe bouw je vertrouwen op met links en vermeldingen?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Google zoekt signalen dat je bedrijf bestaat en serieus genomen wordt. Links van relevante sites zijn zo'n signaal. Begin met de voor de hand liggende: je Google Bedrijfsprofiel, branchegidsen, partners, leveranciers en lokale media.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Koop geen bulkpakketten met links. Dat levert op termijn meer risico dan resultaat op. Wil je dit verder uitbouwen, begin dan met <Link to="/blogs/seo/backlinks-opbouwen" className="text-accent hover:underline">backlinks opbouwen</Link> op een manier die bij een jonge site past.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wanneer zie je resultaat en wat meet je?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Reken op weken tot maanden, niet op dagen. Het verschilt per branche, concurrentie en hoeveel je aan de site doet. Wie na twee weken stopt, heeft het te vroeg opgegeven.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Kijk eerst naar indexatie, daarna naar vertoningen en klikken in Search Console. Verkeer volgt pas daarna. Het echte doel meet je met conversies: aanvragen of verkopen.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat doe je de eerste maand concreet?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Week één draait om techniek en Search Console. Week twee gaat naar zoekwoorden en je belangrijkste dienstpagina's. Daarna schrijf je wekelijks een pagina of artikel, bouw je de eerste vermeldingen op en kijk je maandelijks naar de cijfers.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Het klinkt als veel en dat is het ook, zeker naast het runnen van je bedrijf. Daarom beginnen veel ondernemers sterk en laten ze het na een paar weken liggen. Regelmaat wint het van een grote eenmalige inspanning.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Liever uitbesteden? Ontdek wat een <Link to="/seo" className="text-accent hover:underline">SEO-bureau</Link> zoals Empowers voor een nieuwe website doet, van techniek tot content.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Wil je weten waar jouw nieuwe site nu staat? Plan een gratis gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>. We kijken samen waar de snelste winst zit.
                        </p>
                    </div>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Veelgestelde vragen</h2>
                        <div className="space-y-6 not-prose">
                            {faqs.map((f) => (
                                <div key={f.q} className="border border-primary/10 rounded-xl p-6">
                                    <h3 className="font-sans font-semibold text-primary text-lg mb-3">{f.q}</h3>
                                    <p className="font-sans text-primary/70 leading-relaxed">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h3 className="text-xl font-bold text-primary mb-6">Lees ook</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Link to="/blogs/seo/technische-seo-audit" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Technische SEO-audit</h3>
                                <p className="text-primary/60 text-sm">Zo vind je de technische problemen die je site afremmen.</p>
                            </Link>
                            <Link to="/blogs/seo/zoekwoordenonderzoek-2026-complete-gids" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Zoekwoordenonderzoek 2026</h3>
                                <p className="text-primary/60 text-sm">Zo vind je zoekwoorden die verkeer en klanten opleveren.</p>
                            </Link>
                            <Link to="/blogs/seo/google-search-console-effectief" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Google Search Console</h3>
                                <p className="text-primary/60 text-sm">Lees de data die Google zelf met je deelt.</p>
                            </Link>
                        </div>
                    </section>

                </div>
            </article>

            <section className="w-full pb-32 px-6">
                <div className="max-w-4xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="relative z-10 font-drama italic text-background text-3xl sm:text-4xl md:text-5xl mb-6">
                        Nieuwe site, snel vindbaar?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We zetten de basis goed neer en bouwen door aan zichtbaarheid die aanvragen oplevert.
                    </p>
                    <Link
                        to="/contact"
                        className="relative z-10 btn-magnetic inline-flex items-center justify-center bg-accent text-background font-sans font-bold text-lg px-10 py-4 rounded-[2rem] hover:bg-accent/90 transition-colors"
                    >
                        Neem contact op
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
