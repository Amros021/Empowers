import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const faqs = [
    {
        q: 'Lezen AI-systemen mijn hele website?',
        a: `Nee. Ze halen losse pagina's op, vaak pas op het moment dat iemand een vraag stelt, en gebruiken daar alleen de stukken uit die bij de vraag passen. Je belangrijkste pagina's moeten dus op zichzelf het antwoord bevatten.`,
    },
    {
        q: 'Wat gebeurt er als ik AI-crawlers blokkeer in mijn robots.txt?',
        a: `Dan kunnen die systemen je pagina's niet live ophalen, en verklein je de kans dat je in actuele antwoorden wordt genoemd. Informatie uit eerdere trainingsdata kan nog wel in een model zitten. Blokkeer dus alleen als je daar een bewuste reden voor hebt.`,
    },
    {
        q: 'Begrijpen AI-systemen afbeeldingen en video op mijn site?',
        a: `Steeds beter, maar reken er niet op. Zet de kerninformatie altijd ook in tekst, met een goede alt-tekst bij afbeeldingen en een transcript bij video.`,
    },
    {
        q: 'Heb ik schema markup nodig?',
        a: `Verplicht is het niet. Het helpt wel om je gegevens eenduidig te maken, vooral voor je organisatie, producten, artikelen en veelgestelde vragen. Het kost weinig moeite en het werkt ook voor je SEO.`,
    },
    {
        q: 'Hoe weet ik of mijn site goed leesbaar is voor AI?',
        a: `Plak een pagina in een AI-assistent en vraag wat het bedrijf doet, voor wie en tegen welke prijs. Controleer daarnaast je robots.txt en kijk in de paginabron of je tekst zonder JavaScript zichtbaar is.`,
    },
];

export default function BlogPostAiSystemenWebsiteInhoudBegrijpen() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>Hoe begrijpt AI jouw website-inhoud? Uitleg | Empowers</title>
                <meta name="description" content="Hoe lezen ChatGPT, Gemini en Claude jouw website? Uitleg over crawlers, tekststukken, structuur en JavaScript, plus een eigen test en wat je vandaag kunt aanpassen." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/geo/ai-systemen-website-inhoud-begrijpen" />
                <meta property="og:title" content="Hoe begrijpt AI jouw website-inhoud?" />
                <meta property="og:description" content="Zo halen AI-systemen je pagina op, knippen ze je tekst in stukken en kiezen ze wat ze overnemen. Met een test die je zelf kunt doen." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/geo/ai-systemen-website-inhoud-begrijpen" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/ai-systemen-website-inhoud-begrijpen.jpg" />
                <meta property="article:published_time" content="2026-10-06T10:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="GEO" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Hoe begrijpt AI jouw website-inhoud?" />
                <meta name="twitter:description" content="Zo halen AI-systemen je pagina op, knippen ze je tekst in stukken en kiezen ze wat ze overnemen. Met een test die je zelf kunt doen." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "Hoe begrijpt AI jouw website-inhoud?",
                                "description": "Hoe lezen ChatGPT, Gemini en Claude jouw website? Uitleg over crawlers, tekststukken, structuur en JavaScript, plus een eigen test en wat je vandaag kunt aanpassen.",
                                "image": "https://www.empowers.nl/images/blogs/ai-systemen-website-inhoud-begrijpen.jpg",
                                "datePublished": "2026-10-06T10:00:00+02:00",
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
                                    { "@type": "ListItem", "position": 4, "name": "AI en website-inhoud", "item": "https://www.empowers.nl/blogs/geo/ai-systemen-website-inhoud-begrijpen" }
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
                        <span className="text-primary truncate">AI en website-inhoud</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            GEO
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            Hoe AI-systemen website-inhoud begrijpen en wat dat voor jou betekent
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>6 oktober 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>7 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/ai-systemen-website-inhoud-begrijpen.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            AI-systemen lezen je website niet zoals een mens. Ze halen je pagina op, knippen de tekst in stukken en wegen per stuk of het antwoord geeft op de vraag. Heldere zinnen en een duidelijke structuur doen dus meer dan welke slimme truc ook.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Hoe komt jouw pagina bij een AI-systeem terecht?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Er zijn grofweg twee routes. Bij de eerste zat je pagina al in de trainingsdata van een model, een momentopname van het web van maanden of jaren terug. Bij de tweede haalt het systeem tijdens de vraag actuele pagina's op, en dat doen ChatGPT, Gemini, Meta AI, Claude en Google AI Overviews steeds vaker.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Voor die tweede route gebruiken aanbieders eigen crawlers. Bekende voorbeelden zijn GPTBot en OAI-SearchBot van OpenAI en ClaudeBot van Anthropic. Staan die in je robots.txt op "disallow", dan komt je tekst daar niet langs. De eerste controle is dus simpel: wie blokkeer je, en deed je dat bewust?
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat gebeurt er met je tekst nadat hij is opgehaald?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Het systeem leest je pagina niet als één geheel. Het haalt de platte tekst eruit, knipt die in stukken van een paar alinea's en zet elk stuk om in een reeks getallen die de betekenis vastlegt. Komt er een vraag binnen, dan zoekt het de stukken waarvan de betekenis het dichtst bij die vraag ligt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een stuk met het antwoord erin gaat door naar het taalmodel, dat er een lopende tekst van maakt. Een stuk dat om de hete brij heen draait, valt af. Daarom word je met een pagina vol inleiding minder vaak geciteerd, ook als er ergens onderaan een prima antwoord staat.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat begrijpt een model goed en wat niet?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Heldere beweringen gaan goed. "Onze boekhouders werken voor zzp'ers in Utrecht en omgeving" begrijpt een model in één keer, net als definities, kopjes die zeggen waar het stuk over gaat en tabellen met een kop erboven.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Lastig wordt het bij verwijzingen als "zoals hierboven genoemd" of "klik hier", bij tekst die alleen in een afbeelding staat en bij alinea's waarin het onderwerp pas na vier zinnen duidelijk wordt. Ook cijfers zonder context helpen niet. "Wij zijn 30 procent sneller" zegt niets als je er niet bij zet waarmee je vergelijkt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Tegenstrijdigheid is een tweede valkuil. Staat er op je dienstenpagina een andere prijs of werkgebied dan op je over-ons-pagina, dan kiest het model willekeurig of laat het je weg. Eén feit, één plek, overal hetzelfde.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Waarom structuur zoveel verschil maakt</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Koppen vormen vaak de lijnen waarlangs een tekst wordt geknipt. Een kop die als vraag is geschreven, sluit direct aan op wat iemand intikt. Zet daaronder in een of twee zinnen het antwoord en werk het daarna uit, zodat ieder stuk los te gebruiken is.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Structured data werkt als een label op je pagina. Met schema markup zeg je expliciet dat dit een organisatie, product, artikel of FAQ is, met naam, prijs en datum erbij. Dan hoeft een model niets te raden. Hoe je dat aanpakt, lees je in ons artikel over <Link to="/blogs/geo/structured-data-schema-markup-geo" className="text-accent hover:underline">structured data voor GEO</Link>.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">JavaScript, accordeons en tekst in beelden</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Veel moderne sites, ook React-sites, laden hun tekst pas in de browser. Een deel van de crawlers voert dat JavaScript niet of maar beperkt uit en ziet dan een bijna lege pagina. Open de paginabron of zet JavaScript uit en kijk of je tekst er nog staat. Zo niet, dan zijn server-side rendering of prerendering de oplossing.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Tekst achter tabs en accordeons wordt vaak wel meegenomen zolang hij in de HTML staat. Tekst die pas na een klik wordt opgehaald niet. Voor afbeeldingen en video geldt hetzelfde: zonder alt-tekst of transcript bestaat die informatie voor veel systemen niet.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Zo test je zelf wat AI van je pagina begrijpt</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Plak de tekst van een belangrijke pagina in ChatGPT, Gemini, Meta AI of Claude en vraag: "Wat doet dit bedrijf, voor wie en wat kost het?" Klopt het antwoord niet, of mist er iets wat wel op de pagina staat, dan is die informatie te vaag of te diep verstopt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Doe daarna het omgekeerde. Stel de vraag zoals een klant hem stelt, zonder je tekst erbij, en kijk welke bronnen het systeem wel gebruikt. Het verschil tussen die antwoorden en wat jij wilt dat een klant leest, is je actielijst.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Waarom AI soms iets verkeerds over je zegt</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Het komt voor dat een assistent een verkeerd werkgebied, een oude prijs of een dienst noemt die je niet meer levert. Meestal is dat geen fout van het model alleen. Er staat ergens op het web een verouderde bron, of je eigen pagina's zeggen niet overal hetzelfde.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een model weegt wat het vindt. Is jouw pagina vaag en staat er op een vergelijkingssite een duidelijke beschrijving, dan wint die van de vergelijkingssite. Is jouw pagina duidelijk maar oud, dan pakt het misschien de nieuwste versie van een andere bron.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Het helpt om je gegevens op een vaste plek actueel te houden en overal gelijk te schrijven: je naam, adres, diensten, prijzen en werkgebied. Controleer ook je profielen op andere sites. Wat daar achterblijft, kan zo in een antwoord belanden.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat betekent dit voor je teksten?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Schrijf alsof elk stuk van je pagina los gelezen wordt, door iemand die de rest niet kent. Noem daarom het onderwerp in de alinea zelf en niet alleen in de kop erboven. Schrijf "ons boekhoudkantoor in Utrecht" in plaats van "wij" of "ons kantoor".
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Dat klinkt omslachtig, maar het is gewoon helder schrijven. Een mens die halverwege instapt, heeft er net zoveel aan als een model dat één stuk krijgt aangeleverd.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat kun je vandaag doen?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Begin bij je drie belangrijkste pagina's. Zet bovenaan in twee zinnen wat je doet en voor wie, maak van de koppen vragen, haal "klik hier" weg en voeg schema markup toe. Controleer daarna je robots.txt en test of je tekst ook zonder JavaScript zichtbaar is.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            De volgorde per stap staat in onze <Link to="/blogs/geo/geo-optimalisatie-checklist-gevonden-ai" className="text-accent hover:underline">GEO-checklist</Link>. Hoe je teksten schrijft die modellen graag overnemen, zie je in <Link to="/blogs/geo/geo-vriendelijke-blogposts" className="text-accent hover:underline">GEO-vriendelijke blogposts</Link>.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Liever uitbesteden? Ontdek wat <Link to="/geo" className="text-accent hover:underline">GEO uitbesteden</Link> bij Empowers inhoudt, van technische check tot content die AI-systemen goed begrijpen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Wil je weten hoe AI jouw site nu leest? Plan een gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>. We lopen je belangrijkste pagina's samen door.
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
                            <Link to="/blogs/geo/structured-data-schema-markup-geo" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Schema markup voor GEO</h3>
                                <p className="text-primary/60 text-sm">Help AI-modellen je content te begrijpen.</p>
                            </Link>
                            <Link to="/blogs/geo/geo-optimalisatie-checklist-gevonden-ai" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">GEO-optimalisatie checklist</h3>
                                <p className="text-primary/60 text-sm">Twaalf stappen om gevonden te worden door AI.</p>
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
                        Begrijpt AI jouw website?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We checken welke pagina's ChatGPT, Gemini, Meta AI en Claude goed lezen en waar het misgaat.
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
