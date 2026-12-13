import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const faqs = [
    {
        q: `Welke afmeting moet een video-advertentie op Meta hebben?`,
        a: `Voor Reels en Stories gebruik je 9:16 (1080 bij 1920 pixels). Voor de feed werkt 4:5 (1080 bij 1350 pixels) goed omdat het veel schermruimte inneemt, en 1:1 is een veilige tussenvorm. Controleer altijd de actuele specs in Meta Ads Manager, want die kunnen wijzigen.`,
    },
    {
        q: `Hoe lang mag een video-advertentie op Meta zijn?`,
        a: `Dat verschilt per plaatsing, en Meta past de limieten regelmatig aan. Kijk in de preview van Ads Manager wat voor jouw plaatsing geldt. In de praktijk werken korte video's, vaak onder de 30 seconden, het best voor koude doelgroepen.`,
    },
    {
        q: `Moet ik voor elke plaatsing een aparte video maken?`,
        a: `Niet per se, maar een verticale 9:16-video die de randen vrijhoudt voor tekst en knoppen werkt op de meeste plaatsingen. Wil je het maximale uit de feed halen, maak dan daarnaast een 4:5-versie. Zo voorkom je dat Meta je video zelf bijsnijdt.`,
    },
    {
        q: `Is ondertiteling echt nodig in Meta-video's?`,
        a: `Ja, want een groot deel van de mensen kijkt zonder geluid. Zonder ondertiteling mis je dan je boodschap in de eerste seconden. Zet de kern van je verhaal daarom altijd ook als tekst in beeld.`,
    },
    {
        q: `Wat is beter voor Meta Ads: video of een enkele afbeelding?`,
        a: `Geen van beide wint altijd. Video helpt om uit te leggen, te laten zien en vertrouwen te bouwen, een afbeelding is sneller te maken en te testen. Test beide naast elkaar op jouw doelgroep en kijk naar kosten per resultaat.`,
    },
];

export default function BlogPostVideoAdvertentiesMetaFormatsSpecs() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>Video-advertenties op Meta: formats en specs (2026) | Empowers</title>
                <meta name="description" content="Welke videoformats bestaan er op Meta, welke specs gelden en wat werkt in de eerste seconden? Praktische gids voor Reels, Stories en feed." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/social-ads/video-advertenties-meta-formats-specs" />
                <meta property="og:title" content="Video-advertenties op Meta: formats, specs en wat werkt" />
                <meta property="og:description" content="Welke videoformats bestaan er op Meta, welke specs gelden en wat werkt in de eerste seconden? Praktische gids voor Reels, Stories en feed." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/social-ads/video-advertenties-meta-formats-specs" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/video-advertenties-meta-formats-specs.jpg" />
                <meta property="article:published_time" content="2026-10-10T12:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="Social Ads" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Video-advertenties op Meta: formats, specs en wat werkt" />
                <meta name="twitter:description" content="Welke videoformats bestaan er op Meta, welke specs gelden en wat werkt in de eerste seconden? Praktische gids voor Reels, Stories en feed." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "Video-advertenties op Meta: formats, specs en wat werkt",
                                "description": "Welke videoformats bestaan er op Meta, welke specs gelden en wat werkt in de eerste seconden? Praktische gids voor Reels, Stories en feed.",
                                "image": "https://www.empowers.nl/images/blogs/video-advertenties-meta-formats-specs.jpg",
                                "datePublished": "2026-10-10T12:00:00+02:00",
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
                                    { "@type": "ListItem", "position": 4, "name": "Video-advertenties op Meta", "item": "https://www.empowers.nl/blogs/social-ads/video-advertenties-meta-formats-specs" }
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
                        <span className="text-primary truncate">Video-advertenties op Meta</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            Social Ads
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            Video-advertenties op Meta: formats, specs en best practices
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>10 oktober 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>7 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/video-advertenties-meta-formats-specs.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            Je hebt een goede video, maar in de preview van Ads Manager staat je logo ineens onder een knop en je tekst valt half weg. Dat gebeurt vaker dan je denkt, en het kost je klikken voordat iemand je boodschap heeft gezien. Met de juiste formats en specs voorkom je dat.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Welke videoformats bestaan er op Meta?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Meta laat video's zien op Facebook en Instagram, en binnen elk platform op meerdere plekken. Denk aan de feed, Stories, Reels en in-stream video. Elke plek heeft een eigen kijkgedrag: in Stories tik je snel door, in de feed scrol je rustiger, in Reels verwacht iemand entertainment.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Daarom is een video die overal hetzelfde is, zelden de beste video. Je kiest eerst waar je doelgroep je advertentie vooral ziet, en bouwt je creatie vanuit die plek. Laat je Meta automatisch plaatsen, dan moet je video op alle plekken die het systeem kiest overeind blijven.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">De specs die je echt moet kennen</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Het belangrijkste is de beeldverhouding. Voor Reels en Stories gebruik je 9:16, op 1080 bij 1920 pixels. Voor de feed is 4:5 (1080 bij 1350) meestal de sterkste keuze omdat je advertentie dan veel van het scherm inneemt, en 1:1 is een nette middenweg.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Lever je video aan als MP4 of MOV, in een resolutie van minimaal 1080 pixels breed, met een bestandsgrootte die ruim onder de limiet van Meta blijft (die ligt rond de 4 GB). Houd het bestand liever klein. Een zware video laadt trager, en trage video's worden eerder weggescrold.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Over de maximale lengte per plaatsing zijn de bronnen het niet altijd eens, en Meta past de limieten aan. Controleer daarom de actuele specs in de Meta Ads Guide of in de preview van Ads Manager voordat je een hele batch produceert.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Safe zones: waar tekst en logo niet mogen staan</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            In Stories en Reels leggen Instagram en Facebook hun eigen interface over je video. Bovenaan staat de profielnaam, onderaan je beschrijving, de knop en de reactiebalk. Alles wat daar achter valt, wordt afgedekt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Houd de bovenrand en vooral de onderkant dus vrij van belangrijke tekst, prijzen en logo's. Zet je boodschap in het midden en gebruik de preview per plaatsing om te controleren. Wie dit overslaat, ziet zijn aanbod verdwijnen achter een knop.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">De eerste drie seconden bepalen alles</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een kijker besluit razendsnel of hij blijft hangen. Begin daarom met het probleem of het resultaat, en nooit met een logo of een rustige intro. De uitleg komt daarna.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een voorbeeld: stel dat je een webshop in sportvoeding hebt. Een video die opent met 'Waarom krijg je nooit genoeg eiwit binnen?' houdt mensen langer vast dan een shot van je pakhuis met muziek eronder. Laat het product pas zien als de kijker weet waarom het voor hem telt.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Geluid uit, ondertiteling aan</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een groot deel van de mensen bekijkt video's zonder geluid, zeker onderweg. Je boodschap moet het dus zonder audio overleven. Voeg ondertiteling toe en zet de kernzin ook als tekst in beeld.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Met geluid aan mag je het natuurlijk beter maken. Een echte stem of het achtergrondgeluid van je werkplek voelt eerlijker dan een stockmuziekje. Zorg alleen dat de video zonder die laag nog steeds klopt.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Kies de video bij het doel van je campagne</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Voor bereik en naamsbekendheid werkt een korte, pakkende video die in een paar seconden een idee neerzet. Voor overweging mag je uitleggen: een demo, een voor-en-na of een klantverhaal. Voor conversie wil je mensen die je al kennen een laatste duw geven met bewijs, een aanbod en een duidelijke knop.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Dat betekent ook dat je niet één video voor je hele funnel gebruikt. Een koude kijker heeft iets anders nodig dan iemand die gisteren je productpagina bezocht. Meer over wat in de praktijk werkt, lees je in ons artikel over <Link to="/blogs/social-ads/winnende-meta-ads-video-2026" className="text-accent hover:underline">winnende Meta Ads video's</Link>.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Reels, Stories of feed: waar plaats je wat?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Reels vragen om een tempo en toon die lijkt op organische content. Minder gladde commercial, meer mens en beweging. Hoe je dat aanpakt, staat in <Link to="/blogs/social-ads/meta-ads-reels-advertenties-effectief" className="text-accent hover:underline">effectieve Reels-advertenties</Link>.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Stories zijn korter en directer, met een duidelijke actie aan het eind. Daarover meer in <Link to="/blogs/social-ads/instagram-stories-ads-converteren-formules" className="text-accent hover:underline">Instagram Stories-advertenties die converteren</Link>. De feed is het rustigste kanaal en geschikt voor wat langere uitleg, zolang de opening sterk blijft.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Hoe lang moet je video zijn?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een vaste ideale lengte bestaat niet. Voor een koude doelgroep houd je het kort, want je moet binnen een paar seconden laten zien waarom iemand moet blijven kijken. Wie al interesse heeft getoond, kijkt ook een langere uitleg uit.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een slimme vuistregel: zeg wat je te zeggen hebt en stop dan. Een video van twaalf seconden die zijn punt maakt, verslaat een video van veertig seconden met vulling. Kijk in je cijfers waar mensen afhaken en kort daar in.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Houd ook rekening met de plek waar mensen daarna terechtkomen. Een sterke video die naar een trage of rommelige pagina leidt, verspilt zijn werk. Zorg dat de belofte uit je video terugkomt op de landingspagina, in dezelfde woorden en met hetzelfde beeld.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Testen zonder dat je budget wegloopt</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Test één ding tegelijk: de opening of de call-to-action. Maak van dezelfde video twee varianten met een andere eerste seconde en laat Meta beide draaien. Kijk niet alleen naar klikken, maar naar kosten per resultaat en hoe lang mensen blijven kijken.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Wie structureel wil testen, vindt een vaste aanpak in <Link to="/blogs/social-ads/meta-ads-creative-testing-weet" className="text-accent hover:underline">creatives testen in Meta Ads</Link>. Geef elke variant genoeg budget en tijd om te leren voordat je een winnaar kiest. Te vroeg stoppen leidt vooral tot verkeerde conclusies.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Fouten die we steeds terugzien</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            De grootste fout is een liggende video in een verticale plek, waardoor je een klein beeld krijgt met zwarte randen. Daarna volgen tekst in de onderste rand, een trage opening en een video zonder ondertiteling. Allemaal goedkoop te herstellen, maar ze drukken je resultaat elke dag.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Ook gebeurt het dat een winnende video te lang blijft draaien. Na een tijd raakt je publiek eraan gewend en lopen de kosten op. Houd daarom altijd een nieuwe variant klaar.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Liever uitbesteden? Ontdek wat <Link to="/meta-ads" className="text-accent hover:underline">Meta Ads uitbesteden</Link> bij Empowers inhoudt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Wil je dat iemand meekijkt naar jouw video-advertenties? Plan een gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>. We kijken samen wat het snelst oplevert.
                        </p>
                    </div>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Veelgestelde vragen</h2>
                        <div className="space-y-6 not-prose">
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Welke afmeting moet een video-advertentie op Meta hebben?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Voor Reels en Stories gebruik je 9:16 (1080 bij 1920 pixels). Voor de feed werkt 4:5 (1080 bij 1350 pixels) goed omdat het veel schermruimte inneemt, en 1:1 is een veilige tussenvorm. Controleer altijd de actuele specs in Meta Ads Manager, want die kunnen wijzigen.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Hoe lang mag een video-advertentie op Meta zijn?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Dat verschilt per plaatsing, en Meta past de limieten regelmatig aan. Kijk in de preview van Ads Manager wat voor jouw plaatsing geldt. In de praktijk werken korte video's, vaak onder de 30 seconden, het best voor koude doelgroepen.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Moet ik voor elke plaatsing een aparte video maken?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Niet per se, maar een verticale 9:16-video die de randen vrijhoudt voor tekst en knoppen werkt op de meeste plaatsingen. Wil je het maximale uit de feed halen, maak dan daarnaast een 4:5-versie. Zo voorkom je dat Meta je video zelf bijsnijdt.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Is ondertiteling echt nodig in Meta-video's?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Ja, want een groot deel van de mensen kijkt zonder geluid. Zonder ondertiteling mis je dan je boodschap in de eerste seconden. Zet de kern van je verhaal daarom altijd ook als tekst in beeld.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Wat is beter voor Meta Ads: video of een enkele afbeelding?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Geen van beide wint altijd. Video helpt om uit te leggen, te laten zien en vertrouwen te bouwen, een afbeelding is sneller te maken en te testen. Test beide naast elkaar op jouw doelgroep en kijk naar kosten per resultaat.</p>
                            </div>
                        </div>
                    </section>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h3 className="text-xl font-bold text-primary mb-6">Lees ook</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Link to="/blogs/social-ads/winnende-meta-ads-video-2026" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Winnende Meta video's</h3>
                                <p className="text-primary/60 text-sm">Wat werkt in video-advertenties.</p>
                            </Link>
                            <Link to="/blogs/social-ads/meta-ads-reels-advertenties-effectief" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Reels-advertenties</h3>
                                <p className="text-primary/60 text-sm">Zo maak je Reels die presteren.</p>
                            </Link>
                            <Link to="/blogs/social-ads/meta-ads-creative-testing-weet" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Creatives testen</h3>
                                <p className="text-primary/60 text-sm">Vind sneller je winnende creative.</p>
                            </Link>
                        </div>
                    </section>

                </div>
            </article>

            <section className="w-full pb-32 px-6">
                <div className="max-w-4xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="relative z-10 font-drama italic text-background text-3xl sm:text-4xl md:text-5xl mb-6">
                        Video die wel converteert?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We kijken samen naar jouw video-advertenties en bouwen een plan dat past bij jouw omzetdoel.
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
