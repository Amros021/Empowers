import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const faqs = [
    {
        q: `Hoe lang moet een advertentietekst zijn?`,
        a: `Zo kort als kan, zo lang als nodig is. Op Google Ads dwingen de tekenlimieten je tot korte zinnen. Op Meta Ads mag je meer vertellen, maar de eerste regel moet de lezer al overtuigen, want de rest staat achter een link met 'meer weergeven'.`,
    },
    {
        q: `Wat is het verschil tussen een kop en een call-to-action?`,
        a: `De kop trekt aandacht en laat de lezer doorlezen. De call-to-action zegt wat de lezer vervolgens moet doen, zoals 'Vraag een offerte aan' of 'Bekijk de collectie'. Je hebt allebei nodig, maar ze doen verschillend werk.`,
    },
    {
        q: `Hoeveel varianten van een advertentietekst moet ik testen?`,
        a: `Begin met twee of drie varianten die echt van elkaar verschillen, bijvoorbeeld een andere hoek of een andere belofte. Verschillen die te klein zijn, geven je geen bruikbare conclusie. Laat elke variant genoeg vertoningen krijgen voordat je kiest.`,
    },
    {
        q: `Mag ik AI gebruiken om advertentieteksten te schrijven?`,
        a: `Ja, als startpunt of voor extra varianten. Lees het resultaat wel altijd na en pas het aan op jouw klant, jouw aanbod en jouw toon. Tekst die iedereen kan schrijven, valt niet op.`,
    },
    {
        q: `Hoe weet ik of mijn advertentietekst werkt?`,
        a: `Kijk naar het klikpercentage, maar vooral naar wat er daarna gebeurt: aanvragen, bestellingen en de kosten per resultaat. Een tekst met veel klikken en weinig omzet trekt de verkeerde mensen aan.`,
    },
];

export default function BlogPostSchrijfOvertuigendeAdvertentieteksten() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>Advertentieteksten schrijven: tips en voorbeelden | Empowers</title>
                <meta name="description" content="Hoe schrijf je overtuigende advertentieteksten? Zo kies je een scherpe hoek, schrijf je koppen die stoppen en test je wat echt klikken oplevert." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/algemeen/schrijf-overtuigende-advertentieteksten" />
                <meta property="og:title" content="Advertentieteksten schrijven die werken: zo pak je het aan" />
                <meta property="og:description" content="Van scherpe koppen tot een duidelijke call-to-action: zo schrijf je advertentieteksten die mensen laten klikken en kopen." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/algemeen/schrijf-overtuigende-advertentieteksten" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/schrijf-overtuigende-advertentieteksten.jpg" />
                <meta property="article:published_time" content="2026-10-08T12:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="Algemeen" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Advertentieteksten schrijven die werken: zo pak je het aan" />
                <meta name="twitter:description" content="Van scherpe koppen tot een duidelijke call-to-action: zo schrijf je advertentieteksten die mensen laten klikken en kopen." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "Advertentieteksten schrijven die werken: zo pak je het aan",
                                "description": "Hoe schrijf je overtuigende advertentieteksten? Zo kies je een scherpe hoek, schrijf je koppen die stoppen en test je wat echt klikken oplevert.",
                                "image": "https://www.empowers.nl/images/blogs/schrijf-overtuigende-advertentieteksten.jpg",
                                "datePublished": "2026-10-08T12:00:00+02:00",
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
                                    { "@type": "ListItem", "position": 3, "name": "Algemeen", "item": "https://www.empowers.nl/blogs/algemeen" },
                                    { "@type": "ListItem", "position": 4, "name": "Advertentieteksten schrijven", "item": "https://www.empowers.nl/blogs/algemeen/schrijf-overtuigende-advertentieteksten" }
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
                        <Link to="/blogs/algemeen" className="hover:text-accent transition-colors">Algemeen</Link>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-primary truncate">Advertentieteksten schrijven</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            Algemeen
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            Hoe schrijf je overtuigende advertentieteksten?
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>8 oktober 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>7 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/schrijf-overtuigende-advertentieteksten.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            Een goede advertentietekst heeft een paar seconden om iets te doen: de juiste persoon laten stoppen. Dat lukt niet met een mooie slogan, maar met een duidelijke belofte die past bij wat de lezer net zocht. Zo bouw je teksten die niet alleen gelezen worden, maar ook tot een klik of aanvraag leiden.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Begin bij de lezer, niet bij je product</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            De meeste advertenties beginnen met wat het bedrijf kan. De lezer wil weten wat het voor hem oplost. Schrijf daarom eerst op welk probleem iemand heeft op het moment dat hij jouw advertentie ziet.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een loodgieter die schrijft &quot;Ervaren installateur sinds 1998&quot; vertelt over zichzelf. Schrijft hij &quot;Lekkage? Vandaag nog iemand bij je thuis&quot;, dan praat hij over het probleem van de lezer. Die tweede klikt vaker, omdat hij precies past bij het moment waarop iemand zoekt.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Kies één boodschap per advertentie</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een advertentie die alles belooft, overtuigt van niets. Kies één hoek: snelheid, prijs, gemak, kwaliteit of zekerheid. Wil je meer hoeken inzetten, maak dan meer advertenties.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zo kun je later ook zien welke hoek werkt. Zet je vijf beloftes in één tekst, dan weet je na een maand nog steeds niet waarom mensen klikten. Hoe je dit op Google doet, lees je in <Link to="/blogs/google-ads/schrijf-google-ads-advertentie-geklikt" className="text-accent hover:underline">een Google Ads-advertentie schrijven waar op geklikt wordt</Link>.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Schrijf koppen die de scroll stoppen</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            De kop bepaalt of de rest gelezen wordt. Een sterke kop is concreet, kort en past bij wat de lezer net zocht of zag. Een vraag, een getal of een duidelijke belofte werkt vaak beter dan een slogan.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Vergelijk &quot;Jouw partner in groei&quot; eens met &quot;Webshop met 40 bestellingen per week? Zo haal je er meer uit&quot;. De eerste kan bij elk bedrijf horen. De tweede spreekt één type ondernemer aan, en juist daarom blijft hij hangen.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Gebruik jij-taal en concrete details</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Schrijf zoals je tegen één persoon zou praten. Gebruik jij en jouw, kies gewone woorden en laat vakjargon weg. Een lezer die moet nadenken over wat je bedoelt, scrolt door.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Concrete details maken het geloofwaardig. &quot;Levering binnen 24 uur&quot; zegt meer dan &quot;Snelle levering&quot;. &quot;Gratis retour tot 30 dagen&quot; zegt meer dan &quot;Zorgeloos shoppen&quot;. Staat er een getal of een feit in, dan voelt de belofte echt.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Laat zien waarom mensen je kunnen geloven</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een belofte zonder bewijs is een mening. Gebruik wat je hebt: een beoordeling, het aantal klanten dat je hielp, een garantie of een bekende klant. Verzin niets en rond niet af naar boven, want een claim die niet klopt, schaadt je meer dan hij oplevert.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Heb je nog geen sterk bewijs? Dan kun je je richten op het proces: wat gebeurt er na de klik, hoe snel krijg je antwoord, wat kost het. Duidelijkheid werkt ook als vertrouwen. Wil je weten waarom bepaalde woorden en vormen zo goed werken? Dan helpt <Link to="/blogs/algemeen/gebruik-neuromarketing-advertenties" className="text-accent hover:underline">neuromarketing in advertenties</Link> als achtergrond.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Eindig met een call-to-action die één ding vraagt</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zeg de lezer wat hij moet doen. &quot;Vraag een offerte aan&quot;, &quot;Bekijk de collectie&quot; of &quot;Plan een gesprek&quot; is genoeg. Vage uitnodigingen als &quot;Ontdek meer&quot; laten de lezer gokken wat er gaat gebeuren.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Maak de stap ook klein. Wie net voor het eerst van je hoort, is nog niet klaar om te kopen. Een gratis check, een proefles of een korte vraag is vaak makkelijker te zetten dan een volledige bestelling.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Pas je tekst aan per platform</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Dezelfde tekst werkt niet overal. Op Google zoekt iemand actief, dus je tekst moet direct aansluiten op de zoekvraag en passen binnen strakke tekenlimieten. Op Meta Ads, TikTok Ads en LinkedIn Ads onderbreek je iemand die iets anders aan het doen was, dus je moet eerst de aandacht pakken.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Op TikTok klinkt een advertentie die op reclame lijkt al snel verkeerd. Op LinkedIn werkt een zakelijkere toon en een concreet zakelijk voordeel. Schrijf dus per kanaal, ook als de kernboodschap hetzelfde blijft. Gebruik je AI om te beginnen? Dan laat <Link to="/blogs/google-ads/ai-google-ads-advertentietekst-verbeteren" className="text-accent hover:underline">AI gebruiken voor betere Google Ads-teksten</Link> zien hoe je er een eigen stem aan geeft.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Test, meet en leer</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Je eerste versie is een hypothese. Maak twee of drie varianten die echt van elkaar verschillen, bijvoorbeeld een andere hoek of een andere kop, en laat ze tegen elkaar draaien. Pas daarna kies je een winnaar.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Kijk niet alleen naar het klikpercentage. Een advertentie met veel klikken en geen aanvragen trekt de verkeerde mensen. Meet ook wat er daarna gebeurt, zoals aanvragen, bestellingen en kosten per resultaat, en gebruik wat je leert in de volgende ronde.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Veelgemaakte fouten in advertentieteksten</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            De klassieker is de tekst die over het bedrijf gaat. Daarnaast zie je veel superlatieven zonder bewijs, zoals &quot;de beste&quot; of &quot;toonaangevend&quot;, en kopjes die zo algemeen zijn dat ze bij elke concurrent passen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Ook vaak: te veel in één advertentie willen zeggen, en een tekst die niet aansluit op de pagina waar de klik naartoe gaat. Belooft je advertentie 20 procent korting en zie je die niet terug op de landingspagina, dan haakt de bezoeker direct af.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Schrijf deze week voor je beste product of dienst drie koppen met elk een andere hoek. Zet ze naast elkaar, laat ze draaien en kijk over twee weken welke wint. Meer is het in het begin niet.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zelf geen tijd voor? Bekijk wat <Link to="/google-ads" className="text-accent hover:underline">Google Ads uitbesteden</Link> bij Empowers inhoudt, inclusief teksten die verkopen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Wil je advertenties die presteren? Plan een gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>. We kijken samen waar jouw teksten meer uit kunnen halen.
                        </p>
                    </div>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Veelgestelde vragen</h2>
                        <div className="space-y-6 not-prose">
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Hoe lang moet een advertentietekst zijn?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Zo kort als kan, zo lang als nodig is. Op Google Ads dwingen de tekenlimieten je tot korte zinnen. Op Meta Ads mag je meer vertellen, maar de eerste regel moet de lezer al overtuigen, want de rest staat achter een link met 'meer weergeven'.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Wat is het verschil tussen een kop en een call-to-action?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">De kop trekt aandacht en laat de lezer doorlezen. De call-to-action zegt wat de lezer vervolgens moet doen, zoals 'Vraag een offerte aan' of 'Bekijk de collectie'. Je hebt allebei nodig, maar ze doen verschillend werk.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Hoeveel varianten van een advertentietekst moet ik testen?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Begin met twee of drie varianten die echt van elkaar verschillen, bijvoorbeeld een andere hoek of een andere belofte. Verschillen die te klein zijn, geven je geen bruikbare conclusie. Laat elke variant genoeg vertoningen krijgen voordat je kiest.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Mag ik AI gebruiken om advertentieteksten te schrijven?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Ja, als startpunt of voor extra varianten. Lees het resultaat wel altijd na en pas het aan op jouw klant, jouw aanbod en jouw toon. Tekst die iedereen kan schrijven, valt niet op.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Hoe weet ik of mijn advertentietekst werkt?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Kijk naar het klikpercentage, maar vooral naar wat er daarna gebeurt: aanvragen, bestellingen en de kosten per resultaat. Een tekst met veel klikken en weinig omzet trekt de verkeerde mensen aan.</p>
                            </div>
                        </div>
                    </section>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h3 className="text-xl font-bold text-primary mb-6">Lees ook</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Link to="/blogs/google-ads/schrijf-google-ads-advertentie-geklikt" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Google Ads-advertentie schrijven</h3>
                                <p className="text-primary/60 text-sm">Teksten waar op geklikt wordt.</p>
                            </Link>
                            <Link to="/blogs/algemeen/gebruik-neuromarketing-advertenties" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Neuromarketing in advertenties</h3>
                                <p className="text-primary/60 text-sm">Waarom bepaalde woorden werken.</p>
                            </Link>
                            <Link to="/blogs/google-ads/ai-google-ads-advertentietekst-verbeteren" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">AI voor betere advertentieteksten</h3>
                                <p className="text-primary/60 text-sm">Gebruik AI zonder eigen stem te verliezen.</p>
                            </Link>
                        </div>
                    </section>

                </div>
            </article>

            <section className="w-full pb-32 px-6">
                <div className="max-w-4xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="relative z-10 font-drama italic text-background text-3xl sm:text-4xl md:text-5xl mb-6">
                        Advertenties die presteren?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We kijken samen waar jouw advertentieteksten meer uit kunnen halen.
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
