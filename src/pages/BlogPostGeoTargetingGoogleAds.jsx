import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function BlogPostGeoTargetingGoogleAds() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>Geo-targeting in Google Ads instellen: stappenplan | Empowers</title>
                <meta name="description" content="Met geo-targeting in Google Ads adverteer je alleen waar jouw klanten zitten. Lees hoe je locaties instelt en welke standaardinstelling budget kost." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/google-ads/geo-targeting-google-ads-regionaal" />
                <meta property="og:title" content="Geo-targeting in Google Ads: zo adverteer je regionaal" />
                <meta property="og:description" content="Zo richt je locatietargeting goed in en voorkom je verspild budget buiten jouw regio." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/google-ads/geo-targeting-google-ads-regionaal" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/geo-targeting-google-ads-regionaal.jpg" />
                <meta property="article:published_time" content="2026-08-04T09:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="Google Ads" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Geo-targeting in Google Ads: zo adverteer je regionaal" />
                <meta name="twitter:description" content="Zo richt je locatietargeting goed in en voorkom je verspild budget buiten jouw regio." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "Geo-targeting in Google Ads: zo adverteer je regionaal",
                                "description": "Met geo-targeting in Google Ads adverteer je alleen waar jouw klanten zitten. Lees hoe je locaties instelt en welke standaardinstelling budget kost.",
                                "image": "https://www.empowers.nl/images/blogs/geo-targeting-google-ads-regionaal.jpg",
                                "datePublished": "2026-08-04T09:00:00+02:00",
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
                                    { "@type": "ListItem", "position": 4, "name": "Geo-targeting in Google Ads", "item": "https://www.empowers.nl/blogs/google-ads/geo-targeting-google-ads-regionaal" }
                                ]
                            },
                            {
                                "@type": "FAQPage",
                                "mainEntity": [
                                    {
                                        "@type": "Question",
                                        "name": "Wat is geo-targeting in Google Ads?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "Geo-targeting betekent dat je zelf bepaalt in welk geografisch gebied je advertenties verschijnen. Je kiest bijvoorbeeld een stad of een straal rond je vestiging. Zoekers buiten dat gebied zien je advertentie niet, dus je budget gaat alleen naar mensen die je ook echt kunt bedienen."
                                        }
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "Wat is het verschil tussen Aanwezigheid en Aanwezigheid of interesse?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "Bij Aanwezigheid bereik je alleen mensen die fysiek in je doelgebied zijn of er regelmatig komen. Bij Aanwezigheid of interesse bereik je ook mensen elders die interesse tonen in dat gebied. Die tweede optie staat standaard aan en is voor de meeste lokale adverteerders te ruim."
                                        }
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "Hoe klein kan het gebied zijn dat je target?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "Met straaltargeting kun je in Google Ads een gebied instellen vanaf 1 kilometer rond een adres of plaats. In de praktijk werkt een heel kleine straal zelden goed, omdat er dan te weinig zoekvolume overblijft om campagnes op te laten leren. Begin ruimer en snijd bij op basis van data."
                                        }
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "Kun je per regio een ander bod instellen?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "Ja. Met biedingsaanpassingen per locatie verhoog of verlaag je je bod voor een specifiek gebied, tot 900 procent omhoog of 90 procent omlaag. Zo bied je meer in regio's die goed converteren en minder in gebieden die vooral klikken zonder klanten opleveren."
                                        }
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "Waar zie je in Google Ads waar je klikken vandaan komen?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "In het locatierapport. Open in je campagne het onderdeel Locaties en je ziet per plaats of regio hoeveel vertoningen en klikken er waren en hoeveel conversies dat opleverde. Dit rapport is de basis voor het uitsluiten van gebieden en het bijsturen van biedingen."
                                        }
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "Werkt geo-targeting ook voor webshops?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "Zeker. Een webshop die alleen in Nederland levert sluit het buitenland uit en voorkomt zo klikken van mensen die nooit kunnen bestellen. Ook binnen Nederland loont bijsturen: als bepaalde regio's structureel beter converteren, kun je daar met een hoger bod meer zichtbaarheid pakken."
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
                        <span className="text-primary truncate">Geo-targeting</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            Google Ads
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            Geo-targeting in Google Ads: zo adverteer je regionaal
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>4 augustus 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>6 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/geo-targeting-google-ads-regionaal.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            Met geo-targeting bepaal je zelf waar je Google Ads advertenties te zien zijn: van een hele provincie tot een kleine straal rond je vestiging. Je stelt het in via de campagne-instellingen onder Locaties. Let daarbij goed op de standaardinstelling van Google, want die is ruimer dan de meeste adverteerders doorhebben.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat is geo-targeting in Google Ads?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Geo-targeting, in het Nederlands locatietargeting, betekent dat je advertenties alleen vertoond worden aan mensen in een gebied dat jij kiest. Een kapper in Utrecht heeft niets aan klikken uit Groningen. Elke klik van buiten je werkgebied is budget dat verdampt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Voor regionale bedrijven is dit de belangrijkste instelling van het hele account. Je concurreert niet met heel Nederland maar met de bedrijven in jouw regio. Dat maakt je klikprijzen vaak lager en je bezoekers relevanter. Hoe dat uitpakt voor bijvoorbeeld een lokale dienstverlener lees je ook in ons artikel over <Link to="/blogs/google-ads/google-ads-lokale-bedrijven" className="text-accent hover:underline">Google Ads voor lokale bedrijven</Link>.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Hoe stel je locatietargeting in?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Open je campagne, ga naar Instellingen en klik op Locaties. Daar typ je de plaatsen of provincies in waar je zichtbaar wilt zijn. Google toont per gebied direct het geschatte bereik, zodat je ziet of er genoeg zoekvolume overblijft.
                        </p>
                        <h3 className="font-semibold text-primary text-xl mb-4">Werken met een straal rond je vestiging</h3>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Naast plaatsnamen kun je een straal instellen. Je kiest een adres en bepaalt hoeveel kilometer eromheen je wilt adverteren, vanaf 1 kilometer. Dit werkt goed voor bedrijven met een natuurlijk verzorgingsgebied, zoals een garage of een fysiopraktijk. Kies de straal niet te krap. Een heel klein gebied levert zo weinig vertoningen op dat je campagne nauwelijks data verzamelt om van te leren.
                        </p>
                        <h3 className="font-semibold text-primary text-xl mb-4">Meerdere regio's in aparte campagnes</h3>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Bedien je meerdere regio's met verschillende budgetten of boodschappen? Splits ze dan op in eigen campagnes. Zo kun je per regio het budget bepalen en in je advertentietekst de plaatsnaam noemen. Een advertentie met de eigen stad erin voelt voor de zoeker direct relevanter dan een landelijke tekst.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Waarom is de standaardinstelling een valkuil?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Onder Locaties zit een uitklapmenu met locatieopties. Standaard staat daar Aanwezigheid of interesse: je bereikt dan ook mensen buiten je gebied die interesse tonen in dat gebied. Iemand in Spanje die zoekt op loodgieter Amsterdam kan jouw advertentie dus gewoon te zien krijgen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Voor de meeste regionale adverteerders is dat te ruim. Zet de optie op Aanwezigheid, zodat je alleen mensen bereikt die fysiek in je doelgebied zijn of er regelmatig komen. In accounts die wij overnemen staat de ruime standaardinstelling er opvallend vaak nog op, zonder dat de eigenaar het weet. Het aanpassen kost een minuut en scheelt direct verspild budget.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Hoe sluit je locaties uit?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Uitsluiten werkt hetzelfde als targeten, maar dan omgekeerd. Lever je in heel Nederland behalve de Waddeneilanden, dan voeg je die toe als uitgesloten locatie. Ook binnen een straal kun je plaatsen uitzonderen waar je niet wilt of kunt leveren.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Kijk hiervoor in het locatierapport van je campagne. Zie je een plaats die wel klikt maar nooit converteert, dan is dat een kandidaat om uit te sluiten. Dit werkt net zoals het opschonen van je zoektermen met <Link to="/blogs/google-ads/negatieve-zoekwoorden-google-ads" className="text-accent hover:underline">negatieve zoekwoorden</Link>: je snijdt weg wat geen klanten oplevert en houdt budget over voor wat wel werkt.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Hoe stuur je biedingen per regio bij?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Niet elke regio presteert gelijk. Met biedingsaanpassingen per locatie verhoog je je bod in gebieden die goed converteren en verlaag je het waar de resultaten achterblijven. Google staat aanpassingen toe van 90 procent omlaag tot 900 procent omhoog.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Begin pas met bijsturen als er genoeg data staat. Een regio met drie klikken zegt niets. Werk je met slimme biedstrategieën zoals doel-CPA, dan neemt Google locatie al mee als signaal en hebben handmatige aanpassingen minder effect. In dat geval stuur je vooral via de gebieden die je wel of niet target.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wanneer loont regionaal adverteren?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Regionaal adverteren loont zodra je klanten uit een afgebakend gebied komen. Denk aan dienstverleners met een vast werkgebied, of aan winkels en horecazaken met een fysieke locatie. Je betaalt alleen voor zoekers die daadwerkelijk klant kunnen worden, en dat zie je terug in je kosten per conversie.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Ook landelijk opererende bedrijven halen er voordeel uit. Wie ziet dat de Randstad fors beter converteert dan de rest van het land, kan daar met een hoger bod of een eigen campagne extra zichtbaarheid pakken. Geo-targeting is dan geen beperking maar een manier om je budget te laten renderen waar het rendement het hoogst is.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Goed ingestelde locatietargeting voorkomt verspild budget en maakt je advertenties relevanter voor de mensen die je wilt bereiken. Liever een specialist die dit voor je inricht en bijstuurt? Bekijk wat <Link to="/google-ads" className="text-accent hover:underline">Google Ads uitbesteden</Link> bij Empowers inhoudt.
                        </p>

                        <p className="text-primary/80 leading-relaxed mb-6">
                            Wil je weten of jouw campagnes in de juiste regio's draaien? We kijken er graag met je naar. Plan een gratis gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>.
                        </p>
                    </div>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Veelgestelde vragen</h2>
                        <div className="space-y-6 not-prose">
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Wat is geo-targeting in Google Ads?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Geo-targeting betekent dat je zelf bepaalt in welk geografisch gebied je advertenties verschijnen. Je kiest bijvoorbeeld een stad of een straal rond je vestiging. Zoekers buiten dat gebied zien je advertentie niet, dus je budget gaat alleen naar mensen die je ook echt kunt bedienen.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Wat is het verschil tussen Aanwezigheid en Aanwezigheid of interesse?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Bij Aanwezigheid bereik je alleen mensen die fysiek in je doelgebied zijn of er regelmatig komen. Bij Aanwezigheid of interesse bereik je ook mensen elders die interesse tonen in dat gebied. Die tweede optie staat standaard aan en is voor de meeste lokale adverteerders te ruim.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Hoe klein kan het gebied zijn dat je target?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Met straaltargeting kun je in Google Ads een gebied instellen vanaf 1 kilometer rond een adres of plaats. In de praktijk werkt een heel kleine straal zelden goed, omdat er dan te weinig zoekvolume overblijft om campagnes op te laten leren. Begin ruimer en snijd bij op basis van data.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Kun je per regio een ander bod instellen?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Ja. Met biedingsaanpassingen per locatie verhoog of verlaag je je bod voor een specifiek gebied, tot 900 procent omhoog of 90 procent omlaag. Zo bied je meer in regio's die goed converteren en minder in gebieden die vooral klikken zonder klanten opleveren.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Waar zie je in Google Ads waar je klikken vandaan komen?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">In het locatierapport. Open in je campagne het onderdeel Locaties en je ziet per plaats of regio hoeveel vertoningen en klikken er waren en hoeveel conversies dat opleverde. Dit rapport is de basis voor het uitsluiten van gebieden en het bijsturen van biedingen.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Werkt geo-targeting ook voor webshops?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Zeker. Een webshop die alleen in Nederland levert sluit het buitenland uit en voorkomt zo klikken van mensen die nooit kunnen bestellen. Ook binnen Nederland loont bijsturen: als bepaalde regio's structureel beter converteren, kun je daar met een hoger bod meer zichtbaarheid pakken.</p>
                            </div>
                        </div>
                    </section>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h3 className="text-xl font-bold text-primary mb-6">Lees ook</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Link to="/blogs/google-ads/google-ads-lokale-bedrijven" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Google Ads voor lokale bedrijven</h3>
                                <p className="text-primary/60 text-sm">Zo word je zichtbaar voor klanten in jouw regio.</p>
                            </Link>
                            <Link to="/blogs/google-ads/google-ads-dienstenbedrijven-werkt-anders" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Google Ads voor dienstenbedrijven</h3>
                                <p className="text-primary/60 text-sm">Waarom adverteren voor diensten anders werkt.</p>
                            </Link>
                            <Link to="/blogs/google-ads/negatieve-zoekwoorden-google-ads" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Negatieve zoekwoorden inzetten</h3>
                                <p className="text-primary/60 text-sm">Voorkom klikken die nooit klant worden.</p>
                            </Link>
                        </div>
                    </section>

                </div>
            </article>

            <section className="w-full pb-32 px-6">
                <div className="max-w-4xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="relative z-10 font-drama italic text-background text-3xl sm:text-4xl md:text-5xl mb-6">
                        Adverteren waar jouw klanten zitten?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We richten je locatietargeting in en sturen bij op de regio's die klanten opleveren. Geen verspild budget buiten je werkgebied.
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
