import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const faqs = [
    {
        q: `Hoeveel budget heb je nodig voor een Meta Ads conversiecampagne?`,
        a: `Reken terug vanuit je kosten per aankoop. Meta heeft ongeveer vijftig optimalisatiegebeurtenissen per week per advertentiegroep nodig om uit de leerfase te komen. Dat zijn ruim zeven aankopen per dag. Vermenigvuldig dat met je gemiddelde kosten per aankoop en je hebt een realistisch dagbudget.`,
    },
    {
        q: `Hoe lang duurt de leerfase van een conversiecampagne?`,
        a: `Dat hangt af van hoe snel je advertentiegroep voldoende conversies verzamelt. Bij een passend budget is dat vaak een week of iets langer. Bij te weinig budget blijft de campagne hangen in 'beperkte leerfase', en dan helpt meer geduld niet maar wel een nauwere gebeurtenis of minder advertentiegroepen.`,
    },
    {
        q: `Welke doelstelling kies je voor een conversiecampagne?`,
        a: `Een webshop kiest meestal Verkoop met Aankoop als conversiegebeurtenis. Een dienstverlener kiest Leads, of Verkoop met een lead-gebeurtenis op de bedankpagina. Kies de gebeurtenis die het dichtst bij omzet ligt en die je voldoende vaak haalt.`,
    },
    {
        q: `Moet je de Conversie-API gebruiken naast de Meta-pixel?`,
        a: `Het is sterk aan te raden. De pixel draait in de browser en mist signalen door adblockers en privacyinstellingen. De Conversie-API stuurt gebeurtenissen vanaf je server en vult dat gat deels op, waardoor Meta meer van je conversies ziet.`,
    },
    {
        q: `Hoe vaak mag je een lopende campagne aanpassen?`,
        a: `Liever weinig. Grote wijzigingen in budget, doelgroep of advertenties kunnen de leerfase opnieuw starten. Wacht tot de leerfase klaar is, pas dan één ding tegelijk aan en noteer wat je veranderde en wanneer.`,
    },
];

export default function BlogPostMetaAdsConversieCampagneOpzetten() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>Meta Ads conversiecampagne opzetten: stappenplan | Empowers</title>
                <meta name="description" content="Zo zet je een Meta Ads conversiecampagne op: tracking, doelstelling, doelgroep, budget en advertenties. Een praktisch stappenplan voor webshops en dienstverleners." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/social-ads/meta-ads-conversie-campagne-opzetten" />
                <meta property="og:title" content="Meta Ads conversiecampagne opzetten: stap voor stap" />
                <meta property="og:description" content="Zo zet je een Meta Ads conversiecampagne op: tracking, doelstelling, doelgroep, budget en advertenties. Een praktisch stappenplan voor webshops en dienstverleners." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/social-ads/meta-ads-conversie-campagne-opzetten" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/meta-ads-conversie-campagne-opzetten.jpg" />
                <meta property="article:published_time" content="2026-10-12T12:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="Social Ads" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Meta Ads conversiecampagne opzetten: stap voor stap" />
                <meta name="twitter:description" content="Zo zet je een Meta Ads conversiecampagne op: tracking, doelstelling, doelgroep, budget en advertenties. Een praktisch stappenplan voor webshops en dienstverleners." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "Meta Ads conversiecampagne opzetten: stap voor stap",
                                "description": "Zo zet je een Meta Ads conversiecampagne op: tracking, doelstelling, doelgroep, budget en advertenties. Een praktisch stappenplan voor webshops en dienstverleners.",
                                "image": "https://www.empowers.nl/images/blogs/meta-ads-conversie-campagne-opzetten.jpg",
                                "datePublished": "2026-10-12T12:00:00+02:00",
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
                                    { "@type": "ListItem", "position": 3, "name": "Social Ads", "item": "https://www.empowers.nl/blogs/social-ads" },
                                    { "@type": "ListItem", "position": 4, "name": "Meta Ads conversiecampagne opzetten", "item": "https://www.empowers.nl/blogs/social-ads/meta-ads-conversie-campagne-opzetten" }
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
                        <Link to="/blogs/social-ads" className="hover:text-accent transition-colors">Social Ads</Link>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-primary truncate">Meta Ads conversiecampagne opzetten</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            Social Ads
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            Meta Ads conversiecampagne opzetten: stap voor stap
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>12 oktober 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>7 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/meta-ads-conversie-campagne-opzetten.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            Een Meta Ads conversiecampagne zet je op met vier onderdelen: tracking die klopt, de juiste doelstelling, een ruime doelgroep en advertenties met verschillende invalshoeken. Staat dat fundament, dan leert het algoritme snel wie bij je koopt. Staat het niet, dan betaal je vooral leergeld.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat is een conversiecampagne in Meta Ads?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een conversiecampagne vraagt Meta om mensen te vinden die waarschijnlijk een bepaalde actie op je site uitvoeren. Een aankoop, of een aanvraag. Je betaalt dus niet voor klikken, je stuurt het algoritme richting resultaat.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Dat werkt alleen als Meta die acties ook ziet. Precies daar gaat het vaak mis. Er wordt een mooie campagne gebouwd op een basis die niet meet, en daarna trekt iemand conclusies uit cijfers die niet kloppen.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Zorg dat je tracking klopt voordat je een euro uitgeeft</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Doorloop je eigen checkout of je eigen formulier en kijk in Events Manager of de gebeurtenis binnenkomt. Komt de waarde van de bestelling mee, en de valuta? Ontbreekt de waarde, dan kan Meta niet sturen op omzet. Hoe je dat inricht, staat in onze uitleg over de <Link to="/blogs/social-ads/meta-pixel-instellen-stap-stap" className="text-accent hover:underline">Meta-pixel instellen</Link>.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Voeg daarnaast de Conversie-API toe. Adblockers en privacyinstellingen laten steeds meer pixelsignalen verdwijnen, en een serverkoppeling vangt een deel daarvan op. Lees er alles over in ons artikel over de <Link to="/blogs/social-ads/conversie-api-meta-naast-pixel" className="text-accent hover:underline">Conversie-API naast de pixel</Link>.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Kies de juiste doelstelling en conversiegebeurtenis</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            In Ads Manager kies je voor Verkoop bij een webshop en voor Leads bij een dienstverlener. Daarna bepaal je waarop Meta optimaliseert. Voor een webshop is dat Aankoop. Heb je nog weinig aankopen, dan kan Toegevoegd aan winkelwagen een tijdelijke tussenstap zijn.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Optimaliseer je op een gebeurtenis die ver van geld ligt, zoals een paginaweergave, dan krijg je veel verkeer en weinig omzet. Meta doet precies wat je vraagt. Vraag je om bezoekers, dan krijg je bezoekers.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Maak je doelgroep ruim genoeg</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Veel adverteerders knippen hun doelgroep op in kleine stukjes met interesses en leeftijdsgroepen. Dat voelt als controle, maar het beperkt wat het algoritme kan leren. Begin liever breed, met alleen land en leeftijd, en laat Meta de rest vinden. Wat dat in de praktijk oplevert, lees je in ons artikel over <Link to="/blogs/social-ads/broad-targeting-meta-ads-2026" className="text-accent hover:underline">broad targeting op Meta</Link>.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Heb je klantdata, gebruik die dan als uitsluiting. Sluit bestaande kopers uit als je nieuwe klanten zoekt, anders verdeelt Meta je budget over mensen die al bij je kopen. Meer over de opties vind je in onze gids over <Link to="/blogs/social-ads/meta-ads-doelgroepen" className="text-accent hover:underline">Meta Ads doelgroepen</Link>.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Budget en leerfase: geef de campagne ruimte</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Meta heeft een leerfase waarin het algoritme uitzoekt wie het best reageert. Volgens Meta zelf heeft een advertentiegroep daarvoor ongeveer vijftig optimalisatiegebeurtenissen per week nodig. Deel vijftig door zeven en je komt op ruim zeven aankopen per dag. Kost een aankoop je twintig euro, dan zit je rond de honderdveertig euro per dag.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Past dat niet binnen je budget, begin dan met minder advertentiegroepen. Eén groep met genoeg budget presteert beter dan vier groepen die alle vier te weinig data krijgen. Verhoog je budget daarna in kleine stappen, want grote sprongen kunnen de leerfase opnieuw starten.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Bouw advertenties met echt verschillende invalshoeken</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Drie varianten van dezelfde foto met een andere knopkleur zijn geen test. Maak advertenties met een andere boodschap: een klantbeoordeling, een productdemonstratie, een video die een probleem laat zien en oplost. Meta verdeelt het budget over wat werkt, en jij ziet welke invalshoek het verschil maakt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Hoe je de tekst scherp krijgt, staat in ons artikel over <Link to="/blogs/algemeen/schrijf-overtuigende-advertentieteksten" className="text-accent hover:underline">overtuigende advertentieteksten schrijven</Link>. Voor video loont een blik op de <Link to="/blogs/social-ads/video-advertenties-meta-formats-specs" className="text-accent hover:underline">formats en specs van Meta-video</Link>, want een advertentie die niet verticaal is aangeleverd wordt in Stories en Reels afgesneden.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Plaatsingen en Advantage+: wanneer laat je Meta kiezen?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Automatische plaatsingen geven Meta de meeste ruimte en meestal de laagste kosten. Handmatig uitsluiten loont pas als je ziet dat een plaatsing niets oplevert, of als je materiaal er niet past.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Heb je een webshop met een catalogus, kijk dan ook naar <Link to="/blogs/social-ads/advantage-shopping-campagnes" className="text-accent hover:underline">Advantage+ shoppingcampagnes</Link>. Meta regelt daar meer automatisch. Wil je zelf leren wat werkt, dan is de handmatige conversiecampagne de leerzamere route.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat doe je na de lancering?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Laat de campagne de leerfase uitlopen voordat je ingrijpt. Wie na twee dagen advertenties uitzet omdat de kosten hoog lijken, haalt het algoritme uit zijn ritme. Kijk daarna naar de kosten per aankoop en naar omzet ten opzichte van je uitgaven, niet alleen naar de klikratio.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Pas één ding tegelijk aan. Verander je doelgroep, je creatie en je budget op dezelfde dag, dan weet je niet wat het effect veroorzaakte. Noteer wat je wijzigt en wanneer. Hoe je dat in een heldere opzet giet, lees je in <Link to="/blogs/social-ads/meta-ads-campagnestructuur-bouw-goed" className="text-accent hover:underline">onze uitleg over campagnestructuur</Link>.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Veelgemaakte fouten bij conversiecampagnes</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            De klassiekers: starten zonder gecontroleerde tracking, te veel advertentiegroepen met te weinig budget, te snel ingrijpen en optimaliseren op de verkeerde gebeurtenis. Los van elkaar kost het al resultaat. Samen laten ze een prima campagne er slecht uitzien.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een tweede valkuil zit in de rapportage. Meta rapporteert zijn eigen conversies en die tellen niet altijd op met de omzet in je webshop of in GA4. Leg je cijfers daarom altijd naast je eigen systeem voordat je budget verschuift. Zie je dat de campagne wel conversies toont maar je omzet niet meebeweegt, kijk dan eerst naar je tracking en daarna pas naar je advertenties.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Liever uitbesteden? Ontdek wat <Link to="/meta-ads" className="text-accent hover:underline">Meta Ads uitbesteden</Link> bij Empowers inhoudt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Wil je dat iemand meekijkt naar je tracking en je opzet voordat je budget uitgeeft? Plan een gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>. We zeggen eerlijk wat er nodig is om je campagne te laten leren.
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
                            <Link to="/blogs/social-ads/meta-pixel-instellen-stap-stap" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Meta-pixel instellen</h3>
                                <p className="text-primary/60 text-sm">Zorg dat je conversies goed binnenkomen.</p>
                            </Link>
                            <Link to="/blogs/social-ads/conversie-api-meta-naast-pixel" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Conversie-API naast de pixel</h3>
                                <p className="text-primary/60 text-sm">Meer signalen via je server.</p>
                            </Link>
                            <Link to="/blogs/social-ads/advantage-shopping-campagnes" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Advantage+ shoppingcampagnes</h3>
                                <p className="text-primary/60 text-sm">Wanneer automatisering past bij je webshop.</p>
                            </Link>
                        </div>
                    </section>

                </div>
            </article>

            <section className="w-full pb-32 px-6">
                <div className="max-w-4xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="relative z-10 font-drama italic text-background text-3xl sm:text-4xl md:text-5xl mb-6">
                        Een campagne die leert?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We bouwen een conversiecampagne die past bij jouw tracking, budget en omzetdoel.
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
