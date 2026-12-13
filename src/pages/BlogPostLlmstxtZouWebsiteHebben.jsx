import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const faqs = [
    {
        q: 'Wat is een llms.txt bestand?',
        a: `Een llms.txt is een tekstbestand in Markdown dat in de root van je website staat, op jouwsite.nl/llms.txt. Het geeft taalmodellen in een paar regels een samenvatting van je bedrijf en wijst ze naar de pagina's die ertoe doen. Het idee komt uit 2024 en is een voorstel, geen officiële webstandaard.`,
    },
    {
        q: 'Gebruiken ChatGPT, Gemini en Claude een llms.txt?',
        a: `Voor zover bekend hebben de grote aanbieders niet bevestigd dat ze het bestand structureel meenemen bij het beantwoorden van vragen. Er zijn wel ontwikkelaarstools en agents die het lezen. Reken dus niet op een zichtbare boost in ChatGPT, Gemini, Meta AI of Claude.`,
    },
    {
        q: 'Is een llms.txt hetzelfde als robots.txt?',
        a: `Nee. Een robots.txt bepaalt welke bots je site mogen crawlen. Een llms.txt is een leesbare wegwijzer die uitlegt wat er op je site staat. Het ene regelt toegang, het andere geeft context.`,
    },
    {
        q: 'Kan een llms.txt mijn SEO of GEO schaden?',
        a: `Nee, het bestand is onschadelijk zolang je er geen verouderde of misleidende informatie in zet. Houd het kort en actueel. Een bestand vol kapotte links of oude diensten werkt tegen je.`,
    },
    {
        q: 'Hoe maak ik een llms.txt aan?',
        a: `Maak een tekstbestand met een H1 met je bedrijfsnaam, een korte samenvatting in een quote en daaronder lijsten met je belangrijkste pagina's en een beschrijving per link. Zet het bestand in de publieke map van je website en test of het bereikbaar is op /llms.txt. Het kost meestal minder dan een uur.`,
    },
];

export default function BlogPostLlmstxtZouWebsiteHebben() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>llms.txt: wat is het en heeft jouw site het nodig? | Empowers</title>
                <meta name="description" content="Wat is een llms.txt, wat doet het wel en niet, en heb je het nodig? Eerlijk antwoord voor MKB-sites, met een voorbeeld en een korte aanmaakgids." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/geo/llmstxt-zou-website-hebben" />
                <meta property="og:title" content="llms.txt: wat is het en heeft jouw site het nodig?" />
                <meta property="og:description" content="Wat een llms.txt is, wat het (nog) niet doet en hoe je er in een uur zelf een maakt." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/geo/llmstxt-zou-website-hebben" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/llmstxt-zou-website-hebben.jpg" />
                <meta property="article:published_time" content="2026-10-04T09:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="GEO" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="llms.txt: wat is het en heeft jouw site het nodig?" />
                <meta name="twitter:description" content="Wat een llms.txt is, wat het (nog) niet doet en hoe je er in een uur zelf een maakt." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "llms.txt: wat is het en heeft jouw site het nodig?",
                                "description": "Wat is een llms.txt, wat doet het wel en niet, en heb je het nodig? Eerlijk antwoord voor MKB-sites, met een voorbeeld en een korte aanmaakgids.",
                                "image": "https://www.empowers.nl/images/blogs/llmstxt-zou-website-hebben.jpg",
                                "datePublished": "2026-10-04T09:00:00+02:00",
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
                                    { "@type": "ListItem", "position": 3, "name": "GEO", "item": "https://www.empowers.nl/blogs/geo" },
                                    { "@type": "ListItem", "position": 4, "name": "llms.txt", "item": "https://www.empowers.nl/blogs/geo/llmstxt-zou-website-hebben" }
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
                        <Link to="/blogs/geo" className="hover:text-accent transition-colors">GEO</Link>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-primary truncate">llms.txt</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            GEO
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            llms.txt: wat is het en waarom hoor je er steeds meer over?
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>4 oktober 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>7 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/llmstxt-zou-website-hebben.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            Een llms.txt is een tekstbestand in de root van je website dat taalmodellen vertelt wie je bent en welke pagina's ertoe doen. Het is een voorstel uit 2024, geen officiële standaard. Aanmaken kost weinig moeite, maar een wondermiddel voor je zichtbaarheid in AI-antwoorden is het niet.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat is een llms.txt precies?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zie het als een inhoudsopgave voor machines. Het bestand staat op jouwsite.nl/llms.txt en is geschreven in Markdown, een simpele opmaaktaal die ook mensen kunnen lezen. Bovenaan staat de naam van je bedrijf, daaronder een samenvatting van een paar zinnen en vervolgens lijsten met links naar je belangrijkste pagina's.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Het voorstel kwam in september 2024 van Jeremy Howard, medeoprichter van Answer.AI. Zijn redenering: een taalmodel heeft een beperkt contextvenster en kan niet je hele site met menu's en pop-ups verwerken. Een compact bestand zonder ruis helpt dan om snel te begrijpen waar je site over gaat.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Hoe zit het met robots.txt en sitemap.xml?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Die twee ken je al. Een robots.txt zegt welke bots waar mogen komen. Een sitemap.xml somt al je pagina's op voor zoekmachines, zonder uitleg. Een llms.txt doet iets anders: het kiest, het beschrijft en het geeft context.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Het is dus geen vervanging. Een sitemap met tweehonderd URL's vertelt een model niet welke vijf pagina's jouw diensten uitleggen. Daarvoor is de llms.txt bedoeld. En blokkeer je AI-crawlers in je robots.txt, dan helpt een llms.txt je niets: het bestand wijst de weg naar een deur die dicht zit.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Gebruiken ChatGPT, Gemini en Claude het al?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Eerlijk antwoord: voor zover bekend niet als vast onderdeel van hoe ze vragen beantwoorden. Geen van de grote aanbieders heeft publiekelijk bevestigd dat een llms.txt je positie in ChatGPT, Gemini, Meta AI of Claude beïnvloedt. Wie je dat als gegarandeerde GEO-winst verkoopt, loopt voor op de feiten.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Waar het bestand wel gelezen wordt, is in de hoek van ontwikkelaars. Coderingsassistenten en agents die documentatie ophalen gebruiken het soms als startpunt, en veel techbedrijven publiceren er een voor hun docs. Voor een webshop of dienstverlener is dat gebruik nu nog beperkt.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Waarom zou je het dan toch aanmaken?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Omdat het weinig kost en niets kapotmaakt. Een uurtje werk, geen risico voor je rankings en een kleine kans dat je er later van profiteert. Dat is een redelijke gok.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Er is nog een bijeffect dat je meteen merkt. Om het bestand te schrijven moet je kiezen welke pagina's jouw bedrijf het beste uitleggen. Veel sites ontdekken daarbij dat hun belangrijkste dienstpagina nauwelijks tekst heeft of dat de over-ons-pagina niets zegt. Die les is meer waard dan het bestand zelf.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Hoe ziet een goede llms.txt eruit?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Hou het kort en feitelijk. Een voorbeeld voor een fictieve webshop in tuinartikelen:
                        </p>
                        <pre className="bg-primary/5 border border-primary/10 rounded-xl p-6 text-sm text-primary/80 overflow-x-auto mb-6 whitespace-pre-wrap">
{`# Tuinhoek

> Tuinhoek is een Nederlandse webshop in tuinmeubelen en tuingereedschap, met gratis verzending in Nederland en 30 dagen retour.

## Producten
- [Tuinmeubelen](https://www.voorbeeld.nl/tuinmeubelen): loungesets, tafels en stoelen voor buiten
- [Gereedschap](https://www.voorbeeld.nl/gereedschap): snoeischaren, harken en schoffels

## Hulp
- [Verzending en retour](https://www.voorbeeld.nl/retour): levertijden en retourvoorwaarden
- [Over ons](https://www.voorbeeld.nl/over-ons): wie wij zijn en waar je ons vindt`}
                        </pre>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Schrijf de samenvatting zoals je een nieuwe klant zou uitleggen wat je doet, zonder superlatieven. Noem wat je verkoopt en voor wie. Beschrijf elke link in een paar woorden en laat verouderde pagina's weg.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Waar zet je het bestand neer?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            In de root van je domein, dus bereikbaar op jouwsite.nl/llms.txt. In een React- of Vite-project zet je het in de public-map. Bij WordPress upload je het via FTP of een plug-in naar de hoofdmap, bij Shopify kun je geen bestanden direct in de root zetten, dus daar werk je met een redirect naar een geüpload bestand.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Test daarna in je browser of het bestand als platte tekst opent. Zie je een 404 of een opgemaakte pagina? Dan staat het verkeerd. Plan ook een controlemoment in als je diensten of URL's wijzigen, anders staat er binnen een jaar een verouderde wegwijzer.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat levert meer op dan een llms.txt?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een llms.txt is een kleine bijzaak. Wat AI-modellen daadwerkelijk laat verwijzen naar jouw site, is duidelijke content die vragen direct beantwoordt, <Link to="/blogs/geo/structured-data-schema-markup-geo" className="text-accent hover:underline">schema markup</Link>, vermeldingen op andere sites en een site die technisch toegankelijk is. In onze <Link to="/blogs/geo/geo-optimalisatie-checklist-gevonden-ai" className="text-accent hover:underline">GEO-checklist</Link> staat de volgorde waarin je dat aanpakt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Twijfel je of GEO nu al iets voor jouw bedrijf is? Lees dan <Link to="/blogs/geo/geo-mkb-nodig-kun-wachten" className="text-accent hover:underline">of je als MKB kunt wachten met GEO</Link>. Het korte antwoord: de basis kost weinig, achterstand inhalen later kost meer.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zelf geen tijd om dit uit te zoeken? Ontdek wat een <Link to="/geo" className="text-accent hover:underline">GEO-bureau</Link> zoals Empowers voor je regelt, van llms.txt tot content die AI-modellen graag citeren.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Benieuwd waar jouw site nu staat? Plan een gratis gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>. We kijken samen wat zinvol is en wat kan wachten.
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
                            <Link to="/blogs/geo/geo-optimalisatie-checklist-gevonden-ai" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">GEO-optimalisatie checklist</h3>
                                <p className="text-primary/60 text-sm">Twaalf stappen om gevonden te worden door AI.</p>
                            </Link>
                            <Link to="/blogs/geo/structured-data-schema-markup-geo" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Schema markup voor GEO</h3>
                                <p className="text-primary/60 text-sm">Help AI-modellen je content te begrijpen.</p>
                            </Link>
                            <Link to="/blogs/geo/ai-zoekmachines-bronnen" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Bronnen van AI-zoekmachines</h3>
                                <p className="text-primary/60 text-sm">Waar AI-modellen hun antwoorden vandaan halen.</p>
                            </Link>
                        </div>
                    </section>

                </div>
            </article>

            <section className="w-full pb-32 px-6">
                <div className="max-w-4xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="relative z-10 font-drama italic text-background text-3xl sm:text-4xl md:text-5xl mb-6">
                        Gevonden worden door AI?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We laten zien wat jouw site nodig heeft om genoemd te worden in ChatGPT, Gemini en Claude.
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
