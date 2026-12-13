import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const faqs = [
    {
        q: `Hoeveel tekens mag een ChatGPT-advertentie hebben?`,
        a: `OpenAI noemt in de helpdocumentatie aanbevolen tekenlimieten, maar noemt de getallen niet in het artikel zelf. Externe overzichten rekenen met ongeveer 50 tekens voor de titel en 100 voor de beschrijving. Kijk bij het maken van je advertentie in de Ads Manager naar de limiet die daar getoond wordt.`,
    },
    {
        q: `Schrijft de Ads Manager mijn advertentietekst voor me?`,
        a: `Nee. Bij een nieuwe advertentie vult de Ads Manager een concept met titel, beschrijving en afbeelding uit de metadata van je website. Er wordt geen nieuwe tekst of beeld door AI gemaakt, dus je schrijft de tekst zelf of past het concept aan.`,
    },
    {
        q: `Hoeveel varianten moet ik per aanbod maken?`,
        a: `OpenAI geeft geen vast aantal, maar adviseert een grote en gevarieerde set advertenties. Begin met enkele titels en beschrijvingen die elk een andere invalshoek kiezen, en laat de resultaten bepalen welke blijven.`,
    },
    {
        q: `Waarom wordt mijn advertentie afgekeurd?`,
        a: `Advertenties kunnen worden geweigerd als ze misleidend zijn, niet overeenkomen met de landingspagina of verboden inhoud bevatten. Controleer dat tekst, beeld en pagina hetzelfde beloven en lees het advertentiebeleid van OpenAI voordat je live gaat.`,
    },
    {
        q: `Kan ik een Google Ads-tekst gewoon hergebruiken?`,
        a: `Als startpunt wel, maar niet ongewijzigd. Een zoekadvertentie speelt in op een zoekwoord, terwijl een ChatGPT-advertentie onder een gesprek staat. Herschrijf de tekst zodat hij aansluit op de vraag die iemand net stelde.`,
    },
];

export default function BlogPostChatgptAdsAdvertentietekstenConverteren() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>ChatGPT Ads teksten schrijven: voorbeelden | Empowers</title>
                <meta name="description" content="Zo schrijf je een ChatGPT-advertentie die gekliekt wordt: titel, beschrijving, afbeelding en landingspagina, met voorbeelden en een testplan per gespreksthema." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/ai-ads/chatgpt-ads-advertentieteksten-converteren" />
                <meta property="og:title" content="Advertentieteksten voor ChatGPT Ads die converteren" />
                <meta property="og:description" content="Zo schrijf je een ChatGPT-advertentie die gekliekt wordt: titel, beschrijving, afbeelding en landingspagina, met voorbeelden en een testplan per gespreksthema." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/ai-ads/chatgpt-ads-advertentieteksten-converteren" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/chatgpt-ads-advertentieteksten-converteren.jpg" />
                <meta property="article:published_time" content="2026-10-20T10:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="AI Ads" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Advertentieteksten voor ChatGPT Ads die converteren" />
                <meta name="twitter:description" content="Zo schrijf je een ChatGPT-advertentie die gekliekt wordt: titel, beschrijving, afbeelding en landingspagina, met voorbeelden en een testplan per gespreksthema." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "Advertentieteksten voor ChatGPT Ads die converteren",
                                "description": "Zo schrijf je een ChatGPT-advertentie die gekliekt wordt: titel, beschrijving, afbeelding en landingspagina, met voorbeelden en een testplan per gespreksthema.",
                                "image": "https://www.empowers.nl/images/blogs/chatgpt-ads-advertentieteksten-converteren.jpg",
                                "datePublished": "2026-10-20T10:00:00+02:00",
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
                                    { "@type": "ListItem", "position": 4, "name": "Advertentieteksten voor ChatGPT Ads die converteren", "item": "https://www.empowers.nl/blogs/ai-ads/chatgpt-ads-advertentieteksten-converteren" }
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
                        <span className="text-primary truncate">Advertentieteksten</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            AI Ads
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            Advertentieteksten voor ChatGPT Ads die converteren
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>20 oktober 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>6 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/chatgpt-ads-advertentieteksten-converteren.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            Een ChatGPT-advertentie heeft een titel, een beschrijving en een plaatje. Meer ruimte krijg je niet. Zo gebruik je die kleine ruimte om iemand te laten klikken die net een antwoord kreeg.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Waarom schrijf je hier anders dan voor Google Ads?</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Iemand die in ChatGPT een vraag stelt, zoekt geen advertentie. Hij wil een antwoord. Jouw advertentie staat daar direct onder, gelabeld als gesponsord, en moet voelen als een logische volgende stap.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Bij Google speel je in op een zoekwoord van twee of drie woorden. In ChatGPT start het gesprek met een lange, specifieke vraag, en het antwoord daarop is net gegeven. Een tekst die schreeuwt over jouw aanbod zonder die vraag te raken, wordt overgeslagen.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Dat vraagt om een ander beginpunt. Schrijf niet vanuit je product, maar vanuit de situatie waarin iemand zit op het moment dat hij jouw advertentie ziet.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat kun je schrijven in een ChatGPT-advertentie?</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een advertentie bestaat volgens de helpdocumentatie van OpenAI uit een titel, een beschrijving en een afbeelding. Dat is alles. OpenAI adviseert binnen de aanbevolen tekenlimieten te blijven en noemt de exacte getallen niet in het artikel. Externe overzichten rekenen met ongeveer 50 tekens voor de titel en 100 voor de beschrijving, maar kijk in je eigen Ads Manager wat daar geldt.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Bij een nieuwe advertentie vult de Ads Manager een concept voor met de metadata van je website. Er wordt geen nieuwe tekst gegenereerd. Meestal is die metadata geschreven voor Google en niet voor een gesprek, dus neem het concept niet klakkeloos over.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">De titel: zeg eerst wat het is</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Op een telefoon is weinig ruimte, dus het belangrijkste woord staat vooraan. Noem wat je aanbiedt in woorden die iemand in een gesprek zou gebruiken. Een slogan helpt niemand, een duidelijke naam voor je dienst wel.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Stel: je verkoopt boekhoudsoftware voor zzp&apos;ers. Dan is <em>Boekhouding voor zzp&apos;ers, zonder gedoe</em> sterker dan een zin over slimme financiële groei. De eerste zegt wat het is en voor wie. De tweede laat de lezer raden.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">De beschrijving: een voordeel en een volgende stap</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Je hebt hier ruimte voor precies een gedachte. OpenAI adviseert voordeelgerichte tekst en raadt een generieke oproep tot actie af. Dus geen Klik hier of Lees meer, maar wat de lezer erbij wint, en wat hij daarna kan doen.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Bij het voorbeeld hierboven werkt <em>Verstuur je eerste factuur in vijf minuten. Probeer 30 dagen gratis.</em> beter dan een lijst met functies. Een concreet getal, een duidelijke drempel en klaar. Gebruik alleen claims die je op je landingspagina kunt waarmaken.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Schrijf per gespreksthema, niet per product</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Je weet niet precies welk gesprek je advertentie raakt, maar je weet wel welke vragen jouw klanten stellen. Een bouwer van tuinhuisjes krijgt vragen over vergunningen en over prijs. Dat zijn twee gesprekken met elk een eigen reden om te klikken.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Schrijf daarom per aanbod meerdere titels en beschrijvingen, elk met een andere invalshoek. Een probleemhoek (<em>Geen vergunning nodig?</em>) en een prijshoek werken meestal verschillend, net als een vergelijking met een alternatief. OpenAI adviseert zelf een grote en gevarieerde set advertenties. Hoe je de doelgroep daaromheen instelt, lees je in ons artikel over <Link to="/blogs/ai-ads/chatgpt-ads-targeting-doelgroep-opties" className="text-accent hover:underline">targeting in ChatGPT Ads</Link>.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Afbeelding en landingspagina horen bij de tekst</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Houd het beeld simpel en relevant. Abstracte of volle afbeeldingen werken slecht, zeker op een klein formaat. Het beeld moet dezelfde belofte maken als de titel, en dezelfde belofte staat daarna op de pagina waar iemand landt.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Link naar de pagina die het beste past, zoals een productpagina of een collectie, en niet naar je homepage. Zorg dat de link werkt en blokkeer de bots OAI-AdsBot en OAI-SearchBot niet. UTM-parameters mag je zelf toevoegen, en dat is verstandig, want zo zie je in je eigen analytics wat de advertentie oplevert.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat leidt tot afkeuring?</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Volgens OpenAI kunnen advertenties worden afgewezen als ze misleidend zijn, niet consistent zijn met de pagina of ongeoorloofde inhoud bevatten. De simpelste preventie is eerlijk schrijven. Beloof geen resultaat dat je niet kunt aantonen en laat advertentie en pagina hetzelfde zeggen.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Schrijf zoals je klant praat</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Mensen typen in ChatGPT zoals ze praten. Ze schrijven hele zinnen, soms met een typefout, en gebruiken woorden die jij op je eigen website nooit zou kiezen. Haal die taal uit je klantenservice, uit reviews en uit de vragen die telkens terugkomen in je inbox.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een vakterm in je titel kan prima werken als je klant hem zelf gebruikt. Zo niet, kies dan het woord dat hij wel gebruikt. Een advertentie die klinkt als het gesprek zelf, wordt eerder gezien als een logisch vervolg en minder snel weggeklikt als reclame.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Houd ook je toon in de gaten. Een gesprek met een AI-assistent voelt persoonlijk, dus overdreven uitroepen en hoofdletters passen er slecht bij. Schrijf rustig, concreet en menselijk, en laat de pagina daarna het werk doen.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Dezelfde aanpak in twee branches</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Neem een webshop in duurzame schoenen. Iemand vraagt ChatGPT welke wandelschoen goed is voor brede voeten. Een titel als <em>Wandelschoenen voor brede voeten</em> sluit direct aan, en een beschrijving over gratis retour en pasadvies haalt de drempel weg om te bestellen.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Neem nu een accountantskantoor. Hier gaat de vraag over de btw-aangifte of over het starten van een bv. De titel noemt het onderwerp, de beschrijving biedt een kort kennismakingsgesprek aan. Zakelijke diensten hebben meer uitleg nodig, dus hier werkt een rustige toon beter dan een kortingsactie.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            In beide gevallen begint de tekst bij de vraag van de lezer. Pas daarna komt jouw aanbod. Die volgorde maakt het verschil tussen een advertentie die aanvoelt als hulp en eentje die voelt als reclame.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Fouten die we steeds terugzien</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            De meest gemaakte fout is een tekst die voor alle gesprekken tegelijk bedoeld is. Hij raakt niemand echt. Ook een titel vol bijvoeglijke naamwoorden zonder te zeggen wat je verkoopt, komt vaak voor.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Daarnaast zien we advertenties die iets beloven wat de landingspagina niet laat zien, zoals een actieprijs die op de pagina ontbreekt. Dat kost niet alleen klikken, het kan ook tot afkeuring leiden. Loop daarom altijd het hele pad door als bezoeker: gesprek, advertentie, pagina, bestelling.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Testen: een ding tegelijk veranderen</h2>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een eerste versie is een hypothese. Maak twee titels met dezelfde beschrijving, of twee beschrijvingen onder dezelfde titel, en verander nooit meer dan een element tegelijk. Anders weet je niet wat het verschil maakte.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Beoordeel varianten niet alleen op kliks, maar op wat er daarna gebeurt: een lead of een aankoop. Hoe je dat meet, staat in ons artikel over <Link to="/blogs/ai-ads/chatgpt-ads-conversietracking-attributie" className="text-accent hover:underline">conversietracking in ChatGPT Ads</Link>. Wat een klik kost, zie je in de <Link to="/blogs/ai-ads/chatgpt-ads-kosten-cpc-cpm-budget" className="text-accent hover:underline">kostenoverzicht van ChatGPT Ads</Link>.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zit je nog voor de eerste campagne? Dan helpt het stappenplan voor <Link to="/blogs/ai-ads/adverteren-chatgpt-eerste-campagne" className="text-accent hover:underline">je eerste campagne in ChatGPT</Link> bij de rest van de opzet.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zelf geen tijd om teksten te schrijven en varianten te testen? Ontdek wat <Link to="/google-ads" className="text-accent hover:underline">Google Ads uitbesteden</Link> bij Empowers inhoudt, van advertentietekst tot rapportage.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Wil je weten welke invalshoeken bij jouw aanbod passen? Plan een gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>. Je hoort direct wat je kunt testen.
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
                                <p className="text-primary/60 text-sm">Zo zet je de eerste test op.</p>
                            </Link>
                            <Link to="/blogs/ai-ads/chatgpt-ads-targeting-doelgroep-opties" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Targeting in ChatGPT Ads</h3>
                                <p className="text-primary/60 text-sm">Welke doelgroepopties heb je?</p>
                            </Link>
                            <Link to="/blogs/ai-ads/chatgpt-ads-kosten-cpc-cpm-budget" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Wat kost ChatGPT Ads?</h3>
                                <p className="text-primary/60 text-sm">CPC, CPM en budgettips.</p>
                            </Link>
                        </div>
                    </section>

                </div>
            </article>

            <section className="w-full pb-32 px-6">
                <div className="max-w-4xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="relative z-10 font-drama italic text-background text-3xl sm:text-4xl md:text-5xl mb-6">
                        Welke tekst past bij jouw aanbod?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We schrijven en testen samen de invalshoeken die jouw klanten laten klikken.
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
