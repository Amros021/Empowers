import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const faqs = [
    {
        q: `Wat zijn catalogusadvertenties in Meta Ads?`,
        a: `Het zijn advertenties die hun producten halen uit een productcatalogus die je aan Meta koppelt. Meta kiest per persoon welke producten worden getoond, op basis van gedrag op je site en in de app. Je maakt dus geen advertentie per product, maar één sjabloon dat zichzelf vult.`,
    },
    {
        q: `Hoeveel producten heb je nodig voor catalogusadvertenties?`,
        a: `Een vast minimum dat voor iedere webshop geldt, bestaat niet. Hoe groter en gevarieerder je assortiment, hoe meer de automatische selectie toevoegt. Bij een handvol producten is een gewone carrouseladvertentie vaak net zo sterk en makkelijker te sturen.`,
    },
    {
        q: `Heb ik de Meta-pixel of Conversie-API nodig voor catalogusadvertenties?`,
        a: `Ja, zeker voor retargeting. Meta moet weten welke producten iemand heeft bekeken of in het winkelmandje heeft gelegd, en dat komt uit je tracking. Zonder betrouwbare productgebeurtenissen kan Meta die koppeling niet maken.`,
    },
    {
        q: `Zijn catalogusadvertenties alleen voor retargeting?`,
        a: `Nee. Je kunt ze ook inzetten om nieuwe mensen te bereiken, maar retargeting is waar ze de meeste waarde laten zien. Wie een product heeft bekeken, krijgt precies dat product terug. Voor koude doelgroepen werkt sterke creatie vaak beter dan een kale productfoto.`,
    },
    {
        q: `Wat gaat er vaak mis met een productfeed?`,
        a: `Verouderde voorraad, ontbrekende prijzen, matige foto's en afgekeurde producten. Een feed die niet klopt met je webshop levert advertenties op voor producten die niet meer leverbaar zijn. Controleer de diagnose in Commerce Manager regelmatig.`,
    },
];

export default function BlogPostCatalogusadvertentiesMetaAdsWebshop() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>Catalogusadvertenties in Meta: voor elke webshop? | Empowers</title>
                <meta name="description" content="Zijn catalogusadvertenties in Meta Ads iets voor jouw webshop? Zo check je of je assortiment, feed en tracking klaar zijn, en wanneer je beter iets anders doet." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/social-ads/catalogusadvertenties-meta-ads-webshop" />
                <meta property="og:title" content="Catalogusadvertenties in Meta Ads: voor welke webshop werkt het?" />
                <meta property="og:description" content="Zijn catalogusadvertenties in Meta Ads iets voor jouw webshop? Zo check je of je assortiment, feed en tracking klaar zijn, en wanneer je beter iets anders doet." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/social-ads/catalogusadvertenties-meta-ads-webshop" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/catalogusadvertenties-meta-ads-webshop.jpg" />
                <meta property="article:published_time" content="2026-10-11T12:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="Social Ads" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Catalogusadvertenties in Meta Ads: voor welke webshop werkt het?" />
                <meta name="twitter:description" content="Zijn catalogusadvertenties in Meta Ads iets voor jouw webshop? Zo check je of je assortiment, feed en tracking klaar zijn, en wanneer je beter iets anders doet." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "Catalogusadvertenties in Meta Ads: voor welke webshop werkt het?",
                                "description": "Zijn catalogusadvertenties in Meta Ads iets voor jouw webshop? Zo check je of je assortiment, feed en tracking klaar zijn, en wanneer je beter iets anders doet.",
                                "image": "https://www.empowers.nl/images/blogs/catalogusadvertenties-meta-ads-webshop.jpg",
                                "datePublished": "2026-10-11T12:00:00+02:00",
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
                                    { "@type": "ListItem", "position": 4, "name": "Catalogusadvertenties in Meta Ads", "item": "https://www.empowers.nl/blogs/social-ads/catalogusadvertenties-meta-ads-webshop" }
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
                        <span className="text-primary truncate">Catalogusadvertenties in Meta Ads</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            Social Ads
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            Catalogusadvertenties in Meta Ads: geschikt voor elke webshop?
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>11 oktober 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>6 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/catalogusadvertenties-meta-ads-webshop.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            Je hebt tweehonderd producten en je wilt ze allemaal adverteren. Een advertentie per product maken is geen optie, en één algemene advertentie laat het merendeel van je assortiment liggen. Catalogusadvertenties lossen dat op, maar ze passen niet bij elke webshop.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat catalogusadvertenties precies doen</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Je koppelt een productcatalogus aan Meta. Daarin staan je producten met titel, prijs, foto, link en voorraad. Meta bouwt daaruit advertenties en toont per persoon de producten die het meest waarschijnlijk interessant zijn.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Het verschil met een gewone advertentie is dat jij niets handmatig vervangt. Verandert een prijs in je webshop, dan verandert hij ook in je advertentie. Is een product uitverkocht, dan verdwijnt het uit de selectie. Je werkt aan het sjabloon en de feed, niet aan duizend losse creaties.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Voor welke webshops werkt het goed?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Het werkt het best bij webshops met een ruim assortiment waarin mensen vergelijken en terugkomen. Denk aan mode, interieur, elektronica, cosmetica of speelgoed. Daar bekijkt iemand vijf producten, vertrekt, en komt drie dagen later pas terug. Een advertentie die precies die vijf producten laat zien, haalt die koper weer binnen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Ook als je regelmatig nieuwe producten toevoegt, loont het. Een nieuw artikel zit meteen in je advertenties zonder dat iemand een ontwerp hoeft te maken. Een webshop die elk kwartaal een nieuwe collectie lanceert, bespaart er veel werk mee.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wanneer kun je het beter laten?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Heb je een klein assortiment, zeg een paar producten, dan voegt de automatische selectie weinig toe. Er valt niet veel te kiezen, en een gewone carrouselcampagne met sterke creatie geeft je meer grip. Hetzelfde geldt voor één topproduct waar je hele merk om draait.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Ook bij producten waar de aankoop een lang adviestraject vraagt, zoals maatwerk of dure diensten, werkt een productkaartje zelden. Daar heeft de koper een verhaal nodig en geen prijs. Dan is een video of een lead-campagne een betere inzet.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Zo check je of je webshop klaar is</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Begin met je feed. Heeft elk product een duidelijke titel, een actuele prijs, een goede foto en een werkende link? Klopt de voorraad? Meta keurt producten af die niet aan de eisen voldoen, en een afgekeurd product krijgt nul vertoningen. De diagnose in Commerce Manager laat zien waar het misgaat.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Dan je tracking. Catalogusadvertenties leven van productgebeurtenissen: bekeken, toegevoegd aan je winkelmand en gekocht. Die moeten kloppen en liefst ook via de server binnenkomen. Hoe je dat opzet, lees je in onze uitleg over de <Link to="/blogs/social-ads/meta-pixel-instellen-stap-stap" className="text-accent hover:underline">Meta-pixel instellen</Link> en in het artikel over de <Link to="/blogs/social-ads/conversie-api-meta-naast-pixel" className="text-accent hover:underline">Conversie-API naast de pixel</Link>.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Tot slot je foto's. Een product op een witte achtergrond is prima voor retargeting, want de koper kent het al. Voor nieuwe mensen valt zo'n kale foto weg tussen alles wat ze die dag al hebben gezien. Test daarom ook een versie met sfeerbeelden of gebruik in beeld.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Formats: carrousel, collectie of enkel product</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Met catalogusadvertenties kies je meestal uit een carrousel, een collectieadvertentie of een enkel product. De carrousel laat meerdere producten naast elkaar zien en is voor retargeting meestal een veilige keuze. De collectieadvertentie combineert een hoofdbeeld met productkaartjes eronder en voelt meer als een etalage.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Welke het beste werkt, hangt af van je assortiment en je doel. Een mode-webshop wint vaak met meerdere producten in beeld, een elektronicashop met één product per advertentie. Test het, want de uitkomst verschilt per shop.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Zo bouw je de campagne op</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Splits je doelgroepen op basis van gedrag. Mensen die een product hebben bekeken zijn warmer dan mensen die alleen je homepage zagen, en wie iets in zijn winkelmand legde is weer warmer. Geef elke groep een eigen boodschap en een eigen budgetgewicht. Het hele opbouwen van zo'n funnel staat beschreven in <Link to="/blogs/social-ads/effectieve-meta-ads-funnel" className="text-accent hover:underline">onze Meta Ads funnel-uitleg</Link>.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Sluit mensen uit die net hebben gekocht, anders blijf je ze het product tonen dat ze al in huis hebben. Houd ook de frequentie in de gaten, want retargeting wordt snel opdringerig. Hoe dat precies zit met <Link to="/blogs/social-ads/dynamic-ads-meta-automatisch-adverteren" className="text-accent hover:underline">dynamische advertenties</Link> en bijbehorende instellingen, lees je in dat aparte artikel.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat kun je verwachten van de resultaten?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Catalogusadvertenties zijn zelden de motor voor nieuwe klanten. Ze zijn sterk in het terughalen van mensen die al interesse toonden, en daar zie je vaak een lagere kostprijs per aankoop dan bij koude campagnes. Reken ze dus niet af op bereik, maar op omzet uit warme doelgroepen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Praktisch betekent dat: laat ze naast je koude campagnes draaien en niet in plaats ervan. Voor de uitleg over hoe producten uit je feed automatisch in je advertenties komen, is er ook ons artikel over <Link to="/blogs/social-ads/meta-ads-catalog-producten-automatisch" className="text-accent hover:underline">een Meta-catalogus met producten automatisch</Link>.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Budget en meten: waar kijk je naar?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Begin met een bescheiden dagbudget voor je warme doelgroepen. Die groepen zijn klein, en wie te veel budget op een klein publiek zet, ziet dezelfde mensen te vaak. Laat de campagne eerst leren en schaal pas op als de kosten per aankoop stabiel zijn.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Kijk verder dan de klikken. Wat telt, is de omzet die de campagne aantoonbaar oplevert, afgezet tegen wat je eraan uitgeeft. Let ook op welke producten veel vertoningen krijgen maar nooit worden gekocht. Zo'n product past misschien niet bij je prijs of je foto, en dat leer je alleen uit je cijfers.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Catalogus of handmatige productadvertenties?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Je hoeft niet te kiezen. Veel webshops draaien de catalogus voor retargeting en maken daarnaast handmatige advertenties voor hun bestsellers en acties. De handmatige advertentie vertelt een verhaal en de catalogus doet het vaste werk op de achtergrond.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zo houd je grip op je boodschap waar het ertoe doet, en laat je de routine over aan de automatisering. Een sterke seizoensactie krijgt een eigen creatie, terwijl de rest van je assortiment gewoon meeloopt.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Veelgemaakte fouten</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            De grootste is een slordige feed. Ontbrekende prijzen, dubbele producten, foto's van wisselende kwaliteit en afgekeurde items zie je direct terug in je advertenties. Een tweede fout is alles tegelijk willen: een kleine webshop die met een catalogus start zonder dat de tracking klopt, betaalt leergeld.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Ook zien we vaak dat de campagne wordt opgezet en dan een half jaar niet meer wordt aangeraakt. Prijzen en collecties veranderen, en je doelgroepen raken verzadigd. Kijk minstens maandelijks naar je feed-diagnose en je cijfers.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zelf geen tijd voor? Bekijk wat <Link to="/meta-ads" className="text-accent hover:underline">Meta Ads uitbesteden</Link> bij Empowers inhoudt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Twijfel je of catalogusadvertenties bij jouw webshop passen? Plan een gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>. We kijken samen naar je feed en je tracking, en zeggen eerlijk of het de moeite waard is.
                        </p>
                    </div>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Veelgestelde vragen</h2>
                        <div className="space-y-6 not-prose">
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Wat zijn catalogusadvertenties in Meta Ads?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Het zijn advertenties die hun producten halen uit een productcatalogus die je aan Meta koppelt. Meta kiest per persoon welke producten worden getoond, op basis van gedrag op je site en in de app. Je maakt dus geen advertentie per product, maar één sjabloon dat zichzelf vult.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Hoeveel producten heb je nodig voor catalogusadvertenties?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Een vast minimum dat voor iedere webshop geldt, bestaat niet. Hoe groter en gevarieerder je assortiment, hoe meer de automatische selectie toevoegt. Bij een handvol producten is een gewone carrouseladvertentie vaak net zo sterk en makkelijker te sturen.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Heb ik de Meta-pixel of Conversie-API nodig voor catalogusadvertenties?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Ja, zeker voor retargeting. Meta moet weten welke producten iemand heeft bekeken of in het winkelmandje heeft gelegd, en dat komt uit je tracking. Zonder betrouwbare productgebeurtenissen kan Meta die koppeling niet maken.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Zijn catalogusadvertenties alleen voor retargeting?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Nee. Je kunt ze ook inzetten om nieuwe mensen te bereiken, maar retargeting is waar ze de meeste waarde laten zien. Wie een product heeft bekeken, krijgt precies dat product terug. Voor koude doelgroepen werkt sterke creatie vaak beter dan een kale productfoto.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Wat gaat er vaak mis met een productfeed?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Verouderde voorraad, ontbrekende prijzen, matige foto's en afgekeurde producten. Een feed die niet klopt met je webshop levert advertenties op voor producten die niet meer leverbaar zijn. Controleer de diagnose in Commerce Manager regelmatig.</p>
                            </div>
                        </div>
                    </section>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h3 className="text-xl font-bold text-primary mb-6">Lees ook</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Link to="/blogs/social-ads/meta-ads-catalog-producten-automatisch" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Meta-catalogus automatisch</h3>
                                <p className="text-primary/60 text-sm">Producten uit je feed in je advertenties.</p>
                            </Link>
                            <Link to="/blogs/social-ads/dynamic-ads-meta-automatisch-adverteren" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Dynamische advertenties</h3>
                                <p className="text-primary/60 text-sm">Automatisch de juiste producten tonen.</p>
                            </Link>
                            <Link to="/blogs/social-ads/retargeting-meta-ads-haal-verloren" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Retargeting op Meta</h3>
                                <p className="text-primary/60 text-sm">Haal verloren bezoekers terug.</p>
                            </Link>
                        </div>
                    </section>

                </div>
            </article>

            <section className="w-full pb-32 px-6">
                <div className="max-w-4xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="relative z-10 font-drama italic text-background text-3xl sm:text-4xl md:text-5xl mb-6">
                        Catalogus die wel verkoopt?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We kijken samen naar je feed, je tracking en je assortiment, en bouwen een plan dat past bij jouw omzetdoel.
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
