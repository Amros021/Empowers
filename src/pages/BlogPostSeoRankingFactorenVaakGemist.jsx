import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const faqs = [
    {
        q: 'Wat zijn SEO-rankingfactoren?',
        a: `Rankingfactoren zijn de signalen die zoekmachines gebruiken om te bepalen welke pagina bovenaan komt te staan. Denk aan de inhoud van de pagina, de technische staat van je site, de snelheid en de manier waarop andere sites naar je verwijzen. Niemand buiten Google kent de precieze lijst en de weging.`,
    },
    {
        q: 'Hoeveel rankingfactoren gebruikt Google?',
        a: `Google noemt geen exact aantal. In de SEO-wereld wordt vaak gesproken over honderden signalen die samen een positie bepalen. Voor jouw praktijk is het nuttiger om de basis op orde te hebben dan om op zoek te gaan naar een volledige lijst.`,
    },
    {
        q: 'Welke SEO-factor heeft de meeste invloed?',
        a: `Dat verschilt per zoekwoord en per markt. Twee dingen zijn wel altijd een voorwaarde: je pagina moet in de index staan en hij moet aansluiten op wat de zoeker wil. Pas daarna maakt het uit of je sneller bent of meer links hebt dan de concurrent.`,
    },
    {
        q: 'Hoe snel zie je effect na het aanpassen van deze factoren?',
        a: `Een betere title kan na een paar weken al meer klikken opleveren. Technische verbeteringen en nieuwe of vernieuwde content hebben meestal een paar maanden nodig voordat het in je posities terugkomt. Meet daarom per pagina, met dezelfde methode, en vergelijk pas na een redelijke periode.`,
    },
    {
        q: 'Kan ik dit controleren zonder betaalde SEO-tools?',
        a: `Voor een groot deel wel. Google Search Console en PageSpeed Insights zijn gratis en laten zien hoe het met indexatie, klikgedrag en snelheid gaat. Betaalde tools als Semrush en Ahrefs helpen vooral bij het vergelijken met concurrenten en het vinden van linkkansen.`,
    },
];

export default function BlogPostSeoRankingFactorenVaakGemist() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>9 SEO-rankingfactoren die je mist: de checklist | Empowers</title>
                <meta name="description" content="Welke SEO-rankingfactoren worden het vaakst gemist? Negen checks voor indexatie, zoekintentie, titels, snelheid en meer, met een concrete aanpak per factor." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/seo/seo-ranking-factoren-vaak-gemist" />
                <meta property="og:title" content="9 SEO-rankingfactoren die vaak over het hoofd worden gezien" />
                <meta property="og:description" content="Van indexatie tot merkvermeldingen: negen SEO-rankingfactoren die ondernemers vaak missen en hoe je ze in een middag controleert." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/seo/seo-ranking-factoren-vaak-gemist" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/seo-ranking-factoren-vaak-gemist.jpg" />
                <meta property="article:published_time" content="2026-10-02T09:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="SEO" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="9 SEO-rankingfactoren die vaak over het hoofd worden gezien" />
                <meta name="twitter:description" content="Van indexatie tot merkvermeldingen: negen SEO-rankingfactoren die ondernemers vaak missen en hoe je ze in een middag controleert." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "9 SEO-rankingfactoren die vaak over het hoofd worden gezien",
                                "description": "Welke SEO-rankingfactoren worden het vaakst gemist? Negen checks voor indexatie, zoekintentie, titels, snelheid en meer, met een concrete aanpak per factor.",
                                "image": "https://www.empowers.nl/images/blogs/seo-ranking-factoren-vaak-gemist.jpg",
                                "datePublished": "2026-10-02T09:00:00+02:00",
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
                                    { "@type": "ListItem", "position": 4, "name": "SEO-rankingfactoren die je mist", "item": "https://www.empowers.nl/blogs/seo/seo-ranking-factoren-vaak-gemist" }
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
                        <span className="text-primary truncate">SEO-rankingfactoren</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            SEO
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            9 SEO-rankingfactoren die vaak over het hoofd worden gezien
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>2 oktober 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>8 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/seo-ranking-factoren-vaak-gemist.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            De SEO-rankingfactoren die ondernemers het vaakst missen zijn zelden spectaculair. Het gaat om zoekintentie, interne links, indexatie, titels, mobiele snelheid, actuele content, themadekking, merkvermeldingen en echte ervaring. Hieronder lees je per factor waarom hij meetelt en hoe je hem in een middag controleert.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Waarom missen zoveel websites dezelfde SEO-factoren?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Bij SEO draait het gesprek meestal om zoekwoorden en backlinks. Dat is logisch, want daar zijn de meeste tools en cursussen op gebouwd. De gaten zitten vaker in het minder spannende werk eromheen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een pagina kan prima geschreven zijn en toch stilstaan, omdat Google hem niet vindt, niet begrijpt of niet vertrouwt. In audits blijkt het verschil vaak te zitten in een paar details die nooit iemand gecontroleerd heeft. Je kunt de negen punten hieronder los van elkaar oppakken.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Welke SEO-rankingfactoren worden het vaakst gemist?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Dit zijn geen trucs. Het zijn basisdingen die je kunt nalopen zonder duur abonnement, met Google Search Console en een beetje geduld als belangrijkste gereedschap.
                        </p>

                        <h3 className="font-semibold text-primary text-xl mb-4">Past je pagina bij de zoekintentie?</h3>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Google beloont pagina's die geven wat de zoeker verwacht. Zoekt iemand naar "cv-ketel vervangen kosten" en toont Google vooral prijsoverzichten, dan komt jouw verkoopgerichte dienstpagina er niet doorheen. Ook niet als hij technisch perfect is.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zoek je belangrijkste zoekwoord zelf op en kijk welk type pagina's bovenaan staan. Lijkt jouw pagina daar niet op, dan pas je eerst het format aan voordat je iets anders optimaliseert. Hoe je dat herkent, lees je in ons artikel over <Link to="/blogs/seo/identificeer-zoekintentie-achter-keyword" className="text-accent hover:underline">de zoekintentie achter een zoekwoord</Link>.
                        </p>

                        <h3 className="font-semibold text-primary text-xl mb-4">Krijgen je belangrijkste pagina's interne links?</h3>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Interne links laten Google zien welke pagina's ertoe doen. Een dienstpagina waar nergens naartoe wordt gelinkt, bestaat voor een crawler nauwelijks. Na een redesign gebeurt dat sneller dan je denkt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Kijk met een crawltool welke pagina's weinig of geen interne links ontvangen. Voeg links toe vanuit blogs die over hetzelfde onderwerp gaan, met ankertekst die zegt waar de pagina over gaat. Het verschil met externe verwijzingen staat in <Link to="/blogs/seo/backlinks-vs-interne-links-waardevoller" className="text-accent hover:underline">backlinks versus interne links</Link>.
                        </p>

                        <h3 className="font-semibold text-primary text-xl mb-4">Staat alles wat moet ranken ook echt in de index?</h3>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Het klinkt te simpel, maar een pagina die niet in de index staat kan niet ranken. Een noindex-tag die na de testfase is blijven staan, een verkeerde canonical, een robots.txt die te veel blokkeert: het komt allemaal voor.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Open in <Link to="/blogs/seo/google-search-console-effectief" className="text-accent hover:underline">Google Search Console</Link> het indexeringsrapport en bekijk welke pagina's zijn uitgesloten en waarom. Controleer ook of je <Link to="/blogs/seo/xml-sitemap-heb-hem-nodig" className="text-accent hover:underline">XML-sitemap</Link> alleen pagina's bevat die je wilt laten ranken. Een kwartier werk met soms een verrassende uitkomst.
                        </p>

                        <h3 className="font-semibold text-primary text-xl mb-4">Zijn je titels en beschrijvingen klikwaardig?</h3>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Ranken is stap een, aangeklikt worden stap twee. Een title die wordt afgekapt, op elke pagina bijna hetzelfde is of niets belooft, kost bezoekers terwijl je positie gelijk blijft. Google heeft nooit bevestigd dat klikgedrag zelf een directe rankingfactor is, maar meer klikken op dezelfde positie is hoe dan ook meer verkeer.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Sorteer in Search Console op pagina's met veel vertoningen en weinig klikken. Herschrijf die titels met een concrete belofte, een jaartal of een vraag. Zo haal je extra verkeer uit pagina's die al scoren.
                        </p>

                        <h3 className="font-semibold text-primary text-xl mb-4">Werkt je site snel genoeg op een telefoon?</h3>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Veel ondernemers testen hun site op een desktop met snel wifi. Hun bezoekers zitten op mobiel, vaak met een wisselende verbinding. Google meet laadsnelheid, stabiliteit en reactiesnelheid (INP) bij echte bezoekers, dus niet op jouw kantoorlaptop.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Draai PageSpeed Insights op je belangrijkste pagina's en kijk naar de mobiele resultaten. Zware afbeeldingen en te veel scripts zijn meestal de boosdoener. Een praktisch stappenplan vind je bij <Link to="/blogs/seo/core-web-vitals-verbeteren-scoort" className="text-accent hover:underline">Core Web Vitals verbeteren</Link>.
                        </p>

                        <h3 className="font-semibold text-primary text-xl mb-4">Hoe oud is je belangrijkste content?</h3>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een gids met cijfers van een paar jaar terug verliest langzaam terrein, ook als hij ooit bovenaan stond. Concurrenten publiceren een actuelere versie en bezoekers blijven daar langer hangen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Maak een lijst van je best bezochte pagina's en markeer wat verouderd is. Werk cijfers, voorbeelden en screenshots bij en pas pas daarna de datum aan. Alleen een datum wijzigen helpt niet. Hoe je dit structureel doet, lees je in onze <Link to="/blogs/seo/content-audit" className="text-accent hover:underline">content-audit</Link>.
                        </p>

                        <h3 className="font-semibold text-primary text-xl mb-4">Dek je een onderwerp volledig af of alleen een los zoekwoord?</h3>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een losse pagina over één zoekwoord heeft het zwaar tegen een site die het hele onderwerp behandelt. Google herkent welke sites echt verstand van zaken hebben, doordat ze alle deelvragen beantwoorden en die onderling aan elkaar koppelen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Schrijf de vragen op die klanten over je kernonderwerp stellen en kijk welke je nog niet beantwoordt. Dat zijn je volgende pagina's. Waarom diepgang vaak beter werkt dan breedte, lees je bij <Link to="/blogs/seo/topical-authority-diepgang-beter-werkt" className="text-accent hover:underline">topical authority</Link>.
                        </p>

                        <h3 className="font-semibold text-primary text-xl mb-4">Word je buiten je eigen site genoemd?</h3>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Vermeldingen van je merknaam zonder link kunnen meetellen als signaal dat je een bekend en betrouwbaar bedrijf bent. Ze spelen ook mee bij AI-tools als ChatGPT, Gemini, Meta AI en Claude, die in de praktijk vaak putten uit bronnen waar een merk regelmatig voorkomt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zoek je bedrijfsnaam op en kijk waar je genoemd wordt zonder dat er een link staat. Vraag vriendelijk om een link, maar zie de vermelding zelf ook als winst. Hoe je ze opspoort, lees je bij <Link to="/blogs/seo/vind-ongelinkte-merkvermeldingen" className="text-accent hover:underline">ongelinkte merkvermeldingen vinden</Link>.
                        </p>

                        <h3 className="font-semibold text-primary text-xl mb-4">Zie je dat er echte ervaring achter je tekst zit?</h3>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Google gebruikt in zijn kwaliteitsrichtlijnen het kader E-E-A-T: ervaring, expertise, autoriteit en betrouwbaarheid. Het is geen losse score, maar een manier waarop beoordelaars naar content kijken. Teksten die alleen herhalen wat overal staat, vallen op den duur weg.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Voeg eigen voorbeelden, foto's uit je praktijk en duidelijke bedrijfsgegevens toe. Een over-ons-pagina met echte namen en een zichtbaar adres doet meer dan je denkt. Meer context staat in <Link to="/blogs/seo/eeat-belangrijk-voor-seo" className="text-accent hover:underline">waarom E-E-A-T belangrijk is voor SEO</Link>.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">In welke volgorde pak je dit aan?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Begin bij indexatie, want zonder index is de rest zinloos. Daarna volgen zoekintentie en titels op je belangrijkste pagina's, omdat die het snelst verkeer opleveren. Snelheid, interne links en het bijwerken van content zijn vaste onderhoudsrondes. Merkvermeldingen en ervaring bouw je langzaam op.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Doe het niet allemaal tegelijk. Eén pagina per week grondig nalopen levert meer op dan tien pagina's half.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Spelen deze factoren ook mee in AI-zoekresultaten?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Grotendeels wel. Pagina's die goed geïndexeerd zijn, een helder antwoord geven en ook elders worden genoemd, komen in de praktijk vaker terug in AI-antwoorden. De basis voor SEO en GEO overlapt dus flink. Waar ze wel verschillen, lees je in <Link to="/blogs/geo/geo-vs-seo-verschil-heb" className="text-accent hover:underline">GEO versus SEO</Link>.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zelf geen tijd om dit allemaal na te lopen? Bekijk wat een <Link to="/seo" className="text-accent hover:underline">SEO-bureau</Link> voor je kan controleren en oppakken.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Benieuwd welke van deze negen punten bij jouw site spelen? Plan een gratis gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>. We kijken met je mee naar de eerste kansen.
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
                            <Link to="/blogs/seo/identificeer-zoekintentie-achter-keyword" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Zoekintentie herkennen</h3>
                                <p className="text-primary/60 text-sm">Ontdek wat de zoeker achter een zoekwoord echt wil.</p>
                            </Link>
                            <Link to="/blogs/seo/core-web-vitals-verbeteren-scoort" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Core Web Vitals verbeteren</h3>
                                <p className="text-primary/60 text-sm">Maak je site sneller en stabieler op mobiel.</p>
                            </Link>
                            <Link to="/blogs/seo/content-audit" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Content-audit uitvoeren</h3>
                                <p className="text-primary/60 text-sm">Vind welke pagina's bijwerken of verwijderen waard zijn.</p>
                            </Link>
                        </div>
                    </section>

                </div>
            </article>

            <section className="w-full pb-32 px-6">
                <div className="max-w-4xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="relative z-10 font-drama italic text-background text-3xl sm:text-4xl md:text-5xl mb-6">
                        Welke SEO-factor laat jij liggen?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We lopen jouw site na op de punten die het vaakst worden gemist en vertalen de uitkomst naar een concrete SEO-planning.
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
