import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const faqs = [
    {
        q: `Kun je in ChatGPT Ads targeten op leeftijd of interesses?`,
        a: `Nee. Je stuurt op locatie en platform, en vooral op context hints. In Europa draaien advertenties vooral op het huidige gesprek, aangevuld met signalen als locatie en taal.`,
    },
    {
        q: `Wat zijn context hints in ChatGPT Ads?`,
        a: `Beschrijvingen per advertentiegroep van wat je aanbiedt en wanneer het iemand helpt. Ze helpen het systeem relevante gesprekken te herkennen, maar het zijn geen zoekwoorden of harde targetingregels.`,
    },
    {
        q: `Kan ik een klantenlijst uploaden voor ChatGPT Ads?`,
        a: `Custom audiences bestaan, met minimaal 25.000 gematchte gebruikers voor een insluiting. Voor campagnes in de EER en Zwitserland raadt OpenAI het gebruik ervan af.`,
    },
    {
        q: `Kan ik ChatGPT Ads op een stad of postcode richten?`,
        a: `Ja, waar OpenAI de locatiegegevens heeft, kun je verder verfijnen dan het land, tot op stad of postcode. Campagnes met een productfeed werken alleen op landniveau.`,
    },
    {
        q: `Wie ziet advertenties in ChatGPT?`,
        a: `Gebruikers van de gratis versie en van Go. Betalende abonnees van Plus en hoger zien geen advertenties, en accounts die OpenAI als minderjarig herkent ook niet.`,
    },
];

export default function BlogPostChatgptAdsTargetingDoelgroepOpties() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>ChatGPT Ads targeting: wat kan wel en niet? | Empowers</title>
                <meta name="description" content="Welke targeting heeft ChatGPT Ads? Lees hoe locatie, platform, context hints en custom audiences werken, en wat in Europa wel en niet kan." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/ai-ads/chatgpt-ads-targeting-doelgroep-opties" />
                <meta property="og:title" content="ChatGPT Ads targeting: welke doelgroepopties heeft OpenAI" />
                <meta property="og:description" content="Welke targeting heeft ChatGPT Ads? Lees hoe locatie, platform, context hints en custom audiences werken, en wat in Europa wel en niet kan." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/ai-ads/chatgpt-ads-targeting-doelgroep-opties" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/chatgpt-ads-targeting-doelgroep-opties.jpg" />
                <meta property="article:published_time" content="2026-10-15T15:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="AI Ads" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="ChatGPT Ads targeting: welke doelgroepopties heeft OpenAI" />
                <meta name="twitter:description" content="Welke targeting heeft ChatGPT Ads? Lees hoe locatie, platform, context hints en custom audiences werken, en wat in Europa wel en niet kan." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "ChatGPT Ads targeting: welke doelgroepopties heeft OpenAI",
                                "description": "Welke targeting heeft ChatGPT Ads? Lees hoe locatie, platform, context hints en custom audiences werken, en wat in Europa wel en niet kan.",
                                "image": "https://www.empowers.nl/images/blogs/chatgpt-ads-targeting-doelgroep-opties.jpg",
                                "datePublished": "2026-10-15T15:00:00+02:00",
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
                                    { "@type": "ListItem", "position": 3, "name": "AI Ads", "item": "https://www.empowers.nl/blogs/ai-ads" },
                                    { "@type": "ListItem", "position": 4, "name": "ChatGPT Ads targeting: welke doelgroepopties heeft OpenAI", "item": "https://www.empowers.nl/blogs/ai-ads/chatgpt-ads-targeting-doelgroep-opties" }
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
                        <Link to="/blogs/ai-ads" className="hover:text-accent transition-colors">AI Ads</Link>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-primary truncate">ChatGPT Ads targeting</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            AI Ads
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            ChatGPT Ads targeting: welke doelgroepopties heeft OpenAI
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>15 oktober 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>8 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/chatgpt-ads-targeting-doelgroep-opties.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            Met ChatGPT Ads kies je geen doelgroep op leeftijd of interesse zoals bij Meta. Je stuurt op locatie en platform, en vooral op de context van het gesprek. In Europa geldt dat nog sterker dan in de VS. Zo zitten de opties in elkaar en zo haal je er het meeste uit.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Waarom targeting in ChatGPT anders werkt</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Bij Google bied je op zoekwoorden, bij Meta op profielen en gedrag. ChatGPT zit daar ergens tussenin. Je advertentie wordt gekoppeld aan het gesprek dat iemand op dat moment voert.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Dat gesprek zegt vaak meer dan een zoekterm van drie woorden. Iemand die vraagt welke laptop geschikt is voor videobewerking onder de 1500 euro, vertelt je in één keer budget, gebruik en koopfase. Het nadeel is dat je minder precies afbakent wie je advertentie ziet.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Sander Kwint van Omnicom Media vatte het in Emerce samen als de intentie van zoekadvertenties gecombineerd met de context van retail media. Een bruikbare manier om erover na te denken.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Locatie: van land tot postcode</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een land kiezen is verplicht. Waar OpenAI locatiegegevens heeft, verfijn je verder, soms tot op stad of postcode. Hoe fijn dat kan, verschilt per land.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Campagnes met een productfeed werken alleen op landniveau. Wil je alleen in Nederland adverteren, zet Nederland dan expliciet aan. Andere landen uitsluiten is niet hetzelfde als Nederland insluiten.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Lokale bedrijven hebben hier het meest aan. Een schildersbedrijf in Eindhoven hoeft niet te betalen voor klikken uit Groningen. Verkoop je door het hele land, houd het dan bij Nederland en laat het systeem zijn werk doen.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Platform en apparaat</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Je kiest op welke platforms je advertentie verschijnt: de ChatGPT-app en het web op Android en iOS, plus de desktopversie. Voor de meeste adverteerders is alles aan de beste start.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Converteert je landingspagina slecht op mobiel? Zet mobiel dan tijdelijk uit tot dat is opgelost. Betalen voor klikken die op een haperende pagina landen is weggegooid geld.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Bekijk na een paar weken ook de verdeling per platform in je rapportage. Gebruikers op desktop zitten vaker achter een bureau en vergelijken uitgebreider, terwijl mobiele gebruikers sneller doorklikken maar ook sneller afhaken. Welk patroon bij jou geldt, laat alleen je eigen data zien. Pas daarna maak je een keuze.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Context hints: je belangrijkste stuur</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Per advertentiegroep schrijf je context hints. Daarin beschrijf je wat je verkoopt en in welke situatie het iemand helpt. Hier zit in ChatGPT de meeste invloed die je als adverteerder hebt.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            OpenAI is er duidelijk over: hints zijn geen targetingregels. Ze helpen het systeem inschatten bij welke gesprekken je advertentie past, maar ze garanderen niets. Een gebruiker hoeft jouw woorden ook niet letterlijk te gebruiken om een match op te leveren.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Schrijf hints als gewone zinnen, met één idee per hint. Koppel een kenmerk aan een behoefte. Niet "waterdicht", maar "waterdichte wandelschoenen voor wie in de herfst lange tochten loopt". Werk je hints bij als je prijs of werkgebied verandert.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een veelgemaakte fout is een hint als opdracht formuleren, zoals "toon dit alleen aan ondernemers". Dat werkt niet. Voor beperkingen gebruik je de instellingen voor locatie en platform.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Voorbeelden van hints die werken</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Neem een softwarebedrijf dat planningssoftware maakt voor installatiebedrijven. Een zwakke hint is "planning software monteurs". Een sterkere is "planningssoftware voor installatiebedrijven die monteurs dagelijks over meerdere klussen verdelen". Die zin beschrijft de situatie waarin iemand ChatGPT om advies vraagt.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een tweede hint kan een ander probleem pakken, zoals "minder dubbele afspraken en gemiste klussen bij een groeiend team monteurs". Zo dek je met twee zinnen twee gesprekken af die allebei bij je product passen.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Voor een webshop werkt het net zo. Een fietsenwinkel schrijft niet "e-bike kopen", maar "elektrische fiets voor woon-werkverkeer van rond de twintig kilometer per dag". Wie in ChatGPT zijn situatie beschrijft, komt dan sneller bij jouw advertentie uit dan bij een algemene fietsadvertentie.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Controleer bij elke hint of je landingspagina hetzelfde verhaal vertelt. Een hint over woon-werkverkeer die naar een pagina met mountainbikes linkt, levert dure klikken op en weinig verkoop.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Custom audiences en wat in Europa niet kan</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            In de Ads Manager bestaan custom audiences, bijvoorbeeld op basis van een lijst met bestaande klanten. Voor een insluiting moeten er minstens 25.000 gebruikers matchen. Voor campagnes in de EER en Zwitserland raadt OpenAI zelf af om ze te gebruiken.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            In Europa draaien advertenties daardoor vooral op het huidige gesprek, aangevuld met signalen als locatie en taal. Volgens OpenAI houden gebruikers zelf controle over personalisatie en worden gesprekken niet met adverteerders gedeeld. Je ziet dus nooit wat iemand precies vroeg.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Op leeftijd of interesses richten kan niet. Accounts die OpenAI als minderjarig herkent krijgen geen advertenties, en betalende abonnees van Plus en hoger ook niet. Je bereik beperkt zich tot gebruikers van de gratis versie en van Go.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Taal en meertalige campagnes</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            ChatGPT kijkt ook naar de taalinstelling en de taal van het gesprek. Voor campagnes die alleen in Nederland draaien is dat zelden een probleem.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Adverteer je ook in België, dan is het verstandig om per taal een aparte campagne te maken. Zo krijgt een Franstalige gebruiker geen Nederlandse advertentie te zien, en kun je je hints en landingspagina's per taal goed afstemmen.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat dit betekent voor je aanpak</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Wie gewend is aan Meta, mist hier de knoppen. Lookalikes en remarketing op websitebezoekers ontbreken hier. Dat voelt als minder controle, maar het dwingt je om na te denken over het moment waarop je aanbod relevant is in plaats van over wie je klant is.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Begin breed op locatie en platform en wees specifiek in je hints. Splits advertentiegroepen op behoefte, niet op demografie. Een webshop in tuinmeubelen maakt bijvoorbeeld een groep voor kleine balkons en een groep voor grote tuinen, elk met een eigen landingspagina.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Meet daarna welke groep converteert, niet welke de meeste klikken trekt. Hoe je een campagne vanaf nul opbouwt, staat in <Link to="/blogs/ai-ads/adverteren-chatgpt-eerste-campagne" className="text-accent hover:underline">je eerste campagne in ChatGPT opzetten</Link>. Wil je de kanalen naast elkaar leggen, lees dan <Link to="/blogs/ai-ads/chatgpt-ads-vs-google-ads-vs-meta-ads" className="text-accent hover:underline">ChatGPT Ads, Google Ads of Meta Ads</Link>.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Houd er rekening mee dat de opties nog veranderen. OpenAI breidde de targeting in de VS dit jaar al een paar keer uit, en Europa volgt vaak later en voorzichtiger. Check de Ads Manager dus geregeld op nieuwe instellingen.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zelf geen tijd voor? Bekijk hoe <Link to="/google-ads" className="text-accent hover:underline">Google Ads uitbesteden</Link> bij Empowers werkt, met ChatGPT als extra testkanaal.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Benieuwd welke hints en instellingen bij jouw aanbod passen? Plan een gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>.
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
                            <Link to="/blogs/ai-ads/adverteren-chatgpt-eerste-campagne" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Je eerste campagne in ChatGPT</h3>
                                <p className="text-primary/60 text-sm">Zo zet je hem stap voor stap op.</p>
                            </Link>
                            <Link to="/blogs/ai-ads/chatgpt-ads-kosten-cpc-cpm-budget" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Wat kosten ChatGPT Ads</h3>
                                <p className="text-primary/60 text-sm">CPC, CPM en budgettips.</p>
                            </Link>
                            <Link to="/blogs/ai-ads/chatgpt-ads-vs-google-ads-vs-meta-ads" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">ChatGPT Ads, Google Ads of Meta Ads</h3>
                                <p className="text-primary/60 text-sm">Welk kanaal past bij jouw situatie.</p>
                            </Link>
                        </div>
                    </section>

                </div>
            </article>

            <section className="w-full pb-32 px-6">
                <div className="max-w-4xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="relative z-10 font-drama italic text-background text-3xl sm:text-4xl md:text-5xl mb-6">
                        Bereik je de juiste gesprekken?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We kijken mee naar je instellingen en hints, en zeggen eerlijk waar winst zit.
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
