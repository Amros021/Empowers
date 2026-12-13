import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function BlogPostGoedeConversieratioGoogleAds() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>Wat is een goede conversieratio voor Google Ads? | Empowers</title>
                <meta name="description" content="Een goede conversieratio in Google Ads ligt rond de 8 procent, maar verschilt fors per branche. Bekijk de benchmarks en check waar jij staat." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/google-ads/goede-conversieratio-google-ads" />
                <meta property="og:title" content="Wat is een goede conversieratio voor Google Ads?" />
                <meta property="og:description" content="Benchmarks per branche en wat jouw cijfer echt betekent." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/google-ads/goede-conversieratio-google-ads" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/goede-conversieratio-google-ads.jpg" />
                <meta property="article:published_time" content="2026-08-03T09:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="Google Ads" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Wat is een goede conversieratio voor Google Ads?" />
                <meta name="twitter:description" content="Benchmarks per branche en wat jouw cijfer echt betekent." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "Wat is een goede conversieratio voor Google Ads?",
                                "description": "Een goede conversieratio in Google Ads ligt rond de 8 procent, maar verschilt fors per branche. Bekijk de benchmarks en check waar jij staat.",
                                "image": "https://www.empowers.nl/images/blogs/goede-conversieratio-google-ads.jpg",
                                "datePublished": "2026-08-03T09:00:00+02:00",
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
                                    { "@type": "ListItem", "position": 3, "name": "Google Ads", "item": "https://www.empowers.nl/blogs/google-ads" },
                                    { "@type": "ListItem", "position": 4, "name": "Goede conversieratio Google Ads", "item": "https://www.empowers.nl/blogs/google-ads/goede-conversieratio-google-ads" }
                                ]
                            },
                            {
                                "@type": "FAQPage",
                                "mainEntity": [
                                    {
                                        "@type": "Question",
                                        "name": "Wat is een goede conversieratio voor Google Ads?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "Het gemiddelde voor zoekcampagnes ligt rond de 8 procent, gemeten door LocaliQ over ruim 13.000 campagnes. Per branche loopt dat uiteen van onder de 3 procent in de financiële sector tot boven de 15 procent bij lokale spoeddiensten. Vergelijk jezelf daarom altijd met je eigen branche, niet met het totaalgemiddelde."
                                        }
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "Hoe bereken je de conversieratio in Google Ads?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "Deel het aantal conversies door het aantal klikken en vermenigvuldig met honderd. Krijg je 15 aanvragen uit 250 klikken, dan is je conversieratio 6 procent. In Google Ads vind je dit cijfer terug in de kolom Conversiepercentage, op elk niveau van account tot zoekwoord."
                                        }
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "Waarom is mijn conversieratio lager dan het branchegemiddelde?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "Meestal ligt de oorzaak bij de zoekwoorden of de landingspagina. Trek je klikken aan van mensen die alleen informatie zoeken, dan converteren die zelden. En sluit je landingspagina niet aan op de advertentie, dan haakt de bezoeker af. Ook een te ruime conversie-instelling vertekent het beeld."
                                        }
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "Is een hogere conversieratio altijd beter?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "Nee. Een campagne met 2 procent conversie op orders van 3.000 euro levert meer op dan een campagne met 10 procent conversie op een product met een marge van een tientje. Stuur daarom op kosten per conversie en omzet, en gebruik de ratio als signaal, niet als doel."
                                        }
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "Wat is een goede conversieratio voor een webshop?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "Webshops zitten doorgaans onder het algemene gemiddelde, omdat een directe aankoop een hogere drempel heeft dan een aanvraag of telefoontje. Een webshop stuurt daarom beter op ROAS: de omzet per uitgegeven advertentie-euro zegt meer dan het percentage bezoekers dat bestelt."
                                        }
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "Hoe snel kun je een conversieratio verbeteren?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "Uitsluitingszoekwoorden en een betere aansluiting tussen advertentie en landingspagina geven vaak binnen enkele weken zichtbaar effect. Structurele verbetering vraagt testcycli van een paar maanden, omdat je per aanpassing genoeg data nodig hebt om het verschil betrouwbaar te zien."
                                        }
                                    }
                                ]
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
                        <Link to="/blogs/google-ads" className="hover:text-accent transition-colors">Google Ads</Link>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-primary truncate">Goede conversieratio</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            Google Ads
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            Wat is een goede conversieratio voor Google Ads?
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>3 augustus 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>7 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/goede-conversieratio-google-ads.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            Een goede conversieratio voor Google Ads ligt rond de 8 procent voor zoekcampagnes. Dat is het gemiddelde over alle branches heen, gemeten door LocaliQ over ruim 13.000 campagnes. Maar dat gemiddelde zegt weinig. In de ene branche is 3 procent sterk, in de andere is 12 procent normaal. Wat goed is, hangt af van wat je verkoopt en wat een conversie bij jou betekent.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat telt eigenlijk als conversie in Google Ads?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een conversie is elke actie die jij als waardevol hebt ingesteld: een aankoop, een offerteaanvraag, een telefoontje of een ingevuld formulier. Google telt alleen wat jij meet. Staat je conversiemeting verkeerd of te ruim ingesteld, dan is elke benchmark die je ernaast legt zinloos.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Elke serieuze vergelijking begint dus bij je meting. Tel je micro-conversies mee, zoals nieuwsbriefinschrijvingen of scrolldiepte, dan oogt je ratio mooier dan hij commercieel is. Vergelijk jezelf alleen op conversies die echt geld opleveren. Hoe je die meting goed opzet lees je in ons artikel over <Link to="/blogs/google-ads/link-google-ads-google-analytics" className="text-accent hover:underline">Google Ads koppelen aan GA4</Link>.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat is de gemiddelde conversieratio per branche?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            LocaliQ, het bedrijf achter WordStream, publiceert jaarlijks benchmarks op basis van duizenden Google Ads accounts. In de editie van 2026 ligt het gemiddelde conversiepercentage voor zoekcampagnes op 8,18 procent. De spreiding is fors: van 2,64 procent in de financiële en verzekeringsbranche tot ruim 16 procent in de dierenbranche. Ook autoreparatie scoort met ruim 15 procent opvallend hoog.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            De logica erachter is herkenbaar. Wie met een kapotte auto zoekt naar een garage in de buurt, belt snel. Wie een hypotheek of verzekering vergelijkt, neemt weken de tijd en klikt ondertussen op tientallen advertenties. Hoe urgenter de behoefte en hoe lokaler de dienst, hoe hoger de ratio. Webshops zitten vaak onder het gemiddelde, want een directe aankoop is een grotere stap dan een aanvraag.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Waarom zegt het branchegemiddelde weinig over jouw account?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            De benchmarks komen uit Amerikaanse data en elke adverteerder definieert een conversie anders. De een telt alleen aankopen, de ander telt elk formulier. Daar komt bij dat jouw regio, jouw prijsstelling en jouw aanbod nergens in dat gemiddelde zitten. Een benchmark is een thermometer, geen doel.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Nuttiger is je eigen historie. Zet je conversieratio van deze maand naast die van de afgelopen zes maanden en kijk naar de richting. Een account dat van 4 naar 6 procent groeit doet iets goed, ook als de branchebenchmark op 8 staat. De trend vertelt je meer dan het getal.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Hoe bereken je je eigen conversieratio?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Deel het aantal conversies door het aantal klikken en vermenigvuldig met honderd. Haal je 15 aanvragen uit 250 klikken, dan zit je op 6 procent. Google Ads rekent dit automatisch voor je uit in de kolom Conversiepercentage.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Kijk daarbij verder dan het accountniveau. Een sterke merkcampagne kan een zwakke generieke campagne maskeren. Bekijk het percentage per campagne en per zoekwoord, dan zie je precies waar het budget verdampt en waar het rendeert.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Hoe verbeter je een lage conversieratio?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Begin bij de intentie van je zoekwoorden. Wie zoekt op wat kost een dakkapel zit in een andere fase dan wie zoekt op dakkapel offerte aanvragen. Trek je veel oriënterende klikken aan, dan drukt dat je ratio zonder dat er iets mis is met je advertenties. Scherpe uitsluitingszoekwoorden zijn de snelste winst die er is.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Daarna volgt de landingspagina. In accounts die wij doorlichten zit het probleem zelden in de advertentie zelf: de klik is er, maar de pagina maakt hem niet af. Zorg dat de kop van je pagina de belofte uit de advertentie herhaalt, dat de pagina binnen een paar seconden laadt en dat er één duidelijke actie is. Waarom bezoekers wel klikken maar niet converteren lees je verder in <Link to="/blogs/google-ads/waarom-google-ads-klikken-converteren" className="text-accent hover:underline">dit artikel over klikken zonder conversies</Link>.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wanneer is een lage conversieratio geen probleem?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Als de waarde per conversie hoog genoeg is. Een campagne die 2 procent converteert op opdrachten van 3.000 euro verslaat een campagne die 10 procent converteert op een product met een marge van een tientje. De ratio is een signaal, geen eindcijfer. Stuur op kosten per conversie en op wat een klant je uiteindelijk oplevert.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Andersom geldt hetzelfde. Een hoge ratio met te dure klikken kan alsnog verlies draaien. Pak er dus altijd je kostprijs en je marge bij voordat je conclusies trekt uit een percentage.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zelf geen tijd om wekelijks in je account te duiken? Bekijk wat <Link to="/google-ads" className="text-accent hover:underline">Google Ads uitbesteden</Link> bij Empowers inhoudt.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Wil je weten waar jouw conversieratio staat en hoeveel rek erin zit? We rekenen het graag met je door. Plan een gratis gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>.
                        </p>
                    </div>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Veelgestelde vragen</h2>
                        <div className="space-y-6 not-prose">
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Wat is een goede conversieratio voor Google Ads?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Het gemiddelde voor zoekcampagnes ligt rond de 8 procent, gemeten door LocaliQ over ruim 13.000 campagnes. Per branche loopt dat uiteen van onder de 3 procent in de financiële sector tot boven de 15 procent bij lokale spoeddiensten. Vergelijk jezelf daarom altijd met je eigen branche, niet met het totaalgemiddelde.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Hoe bereken je de conversieratio in Google Ads?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Deel het aantal conversies door het aantal klikken en vermenigvuldig met honderd. Krijg je 15 aanvragen uit 250 klikken, dan is je conversieratio 6 procent. In Google Ads vind je dit cijfer terug in de kolom Conversiepercentage, op elk niveau van account tot zoekwoord.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Waarom is mijn conversieratio lager dan het branchegemiddelde?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Meestal ligt de oorzaak bij de zoekwoorden of de landingspagina. Trek je klikken aan van mensen die alleen informatie zoeken, dan converteren die zelden. En sluit je landingspagina niet aan op de advertentie, dan haakt de bezoeker af. Ook een te ruime conversie-instelling vertekent het beeld.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Is een hogere conversieratio altijd beter?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Nee. Een campagne met 2 procent conversie op orders van 3.000 euro levert meer op dan een campagne met 10 procent conversie op een product met een marge van een tientje. Stuur daarom op kosten per conversie en omzet, en gebruik de ratio als signaal, niet als doel.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Wat is een goede conversieratio voor een webshop?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Webshops zitten doorgaans onder het algemene gemiddelde, omdat een directe aankoop een hogere drempel heeft dan een aanvraag of telefoontje. Een webshop stuurt daarom beter op ROAS: de omzet per uitgegeven advertentie-euro zegt meer dan het percentage bezoekers dat bestelt.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Hoe snel kun je een conversieratio verbeteren?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Uitsluitingszoekwoorden en een betere aansluiting tussen advertentie en landingspagina geven vaak binnen enkele weken zichtbaar effect. Structurele verbetering vraagt testcycli van een paar maanden, omdat je per aanpassing genoeg data nodig hebt om het verschil betrouwbaar te zien.</p>
                            </div>
                        </div>
                    </section>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h3 className="text-xl font-bold text-primary mb-6">Lees ook</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Link to="/blogs/google-ads/waarom-google-ads-klikken-converteren" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Klikken maar geen conversies?</h3>
                                <p className="text-primary/60 text-sm">Waarom campagnes klikken trekken zonder klanten.</p>
                            </Link>
                            <Link to="/blogs/google-ads/link-google-ads-google-analytics" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Google Ads koppelen aan GA4</h3>
                                <p className="text-primary/60 text-sm">Meet wat je advertenties na de klik opleveren.</p>
                            </Link>
                            <Link to="/blogs/strategie/goede-conversieratio-benchmarks-per-branche" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Conversieratio benchmarks per branche</h3>
                                <p className="text-primary/60 text-sm">Wat is normaal voor jouw type website?</p>
                            </Link>
                        </div>
                    </section>

                </div>
            </article>

            <section className="w-full pb-32 px-6">
                <div className="max-w-4xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="relative z-10 font-drama italic text-background text-3xl sm:text-4xl md:text-5xl mb-6">
                        Meer conversies uit hetzelfde budget?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We lichten je account door en laten zien waar de rek zit. Geen rapport vol jargon, maar een lijst met wat er beter kan.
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
