import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const faqs = [
    {
        q: 'Is hergebruiken van content slecht voor mijn SEO?',
        a: `Niet als je de vorm en de tekst aanpast per kanaal. Problemen ontstaan wanneer je dezelfde tekst woordelijk op meerdere pagina's van je eigen site of op andere sites plaatst. Op social media en in je nieuwsbrief speelt dat niet.`,
    },
    {
        q: 'Hoeveel kanalen moet ik tegelijk bedienen?',
        a: `Begin met twee of drie waar je doelgroep echt zit, bijvoorbeeld je site, LinkedIn en je nieuwsbrief. Liever drie goed dan zes half. Breid pas uit als het ritme staat.`,
    },
    {
        q: 'Welke content leent zich het best voor hergebruik?',
        a: `Tijdloze content met een duidelijk kernidee: stappenplannen, uitleg, vergelijkingen en antwoorden op veelgestelde vragen. Nieuws en tijdgebonden stukken verouderen te snel.`,
    },
    {
        q: 'Hoeveel tijd kost het om een blog te hergebruiken?',
        a: `Reken ongeveer een tot twee uur voor een LinkedIn-post, een nieuwsbriefversie en een korte clip, als je de blog goed kent. Dat is minder dan een nieuw artikel van nul schrijven.`,
    },
    {
        q: 'Hoe weet ik welke vorm het best werkt?',
        a: `Vergelijk per kanaal wat je krijgt aan bereik, reacties en bezoek naar je site. Herhaal na een paar weken de vormen die opvallen en laat de rest vallen.`,
    },
];

export default function BlogPostHergebruikBestaandeContentMeerdereKanalen() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>Content hergebruiken op meerdere kanalen: aanpak | Empowers</title>
                <meta name="description" content="Hoe hergebruik je bestaande content op meerdere kanalen? Zo maak je van één blog een LinkedIn-post, nieuwsbrief, korte video en visual, zonder te kopiëren." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/strategie/hergebruik-bestaande-content-meerdere-kanalen" />
                <meta property="og:title" content="Content hergebruiken op meerdere kanalen: zo pak je het aan" />
                <meta property="og:description" content="Van één goede blog naar een week aan content. Zo hergebruik je je teksten op LinkedIn, in je nieuwsbrief en als video, zonder copy-paste." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/strategie/hergebruik-bestaande-content-meerdere-kanalen" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/hergebruik-bestaande-content-meerdere-kanalen.jpg" />
                <meta property="article:published_time" content="2026-10-06T12:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="Strategie" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Content hergebruiken op meerdere kanalen: zo pak je het aan" />
                <meta name="twitter:description" content="Van één goede blog naar een week aan content. Zo hergebruik je je teksten op LinkedIn, in je nieuwsbrief en als video, zonder copy-paste." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "Content hergebruiken op meerdere kanalen: zo pak je het aan",
                                "description": "Hoe hergebruik je bestaande content op meerdere kanalen? Zo maak je van één blog een LinkedIn-post, nieuwsbrief, korte video en visual, zonder te kopiëren.",
                                "image": "https://www.empowers.nl/images/blogs/hergebruik-bestaande-content-meerdere-kanalen.jpg",
                                "datePublished": "2026-10-06T12:00:00+02:00",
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
                                    { "@type": "ListItem", "position": 3, "name": "Strategie", "item": "https://www.empowers.nl/blogs/strategie" },
                                    { "@type": "ListItem", "position": 4, "name": "Content hergebruiken", "item": "https://www.empowers.nl/blogs/strategie/hergebruik-bestaande-content-meerdere-kanalen" }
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
                        <Link to="/blogs/strategie" className="hover:text-accent transition-colors">Strategie</Link>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-primary truncate">Content hergebruiken</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            Strategie
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            Hoe hergebruik je bestaande content op meerdere kanalen?
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>6 oktober 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>7 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/hergebruik-bestaande-content-meerdere-kanalen.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            Eén goede blog is genoeg stof voor een week aan content, als je hem slim hergebruikt. Hergebruiken is geen kopiëren. Je haalt het kernidee eruit en geeft het een vorm die past bij het kanaal en de lezer die daar zit.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Waarom hergebruiken meer oplevert dan steeds nieuw maken</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            De meeste ondernemers maken te weinig content en laten de content die ze wel hebben te snel liggen. Een blog krijgt in de eerste week aandacht en verdwijnt dan naar de achtergrond. Terwijl de meeste van je volgers en abonnees hem nooit hebben gezien.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Hergebruik bespaart tijd, houdt je boodschap consistent en vergroot je bereik, want niet iedereen leest blogs. Sommigen zien je alleen op LinkedIn, anderen alleen in hun inbox. Hetzelfde idee in een andere vorm bereikt ze allemaal.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Kies eerst de content die het waard is</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Niet elk stuk verdient een tweede leven. Zoek in Search Console en je analytics naar pagina's die goed bezocht worden, lang gelezen worden of tot een aanvraag leiden. Dat zijn de kandidaten. Tijdloze onderwerpen werken het best, zoals uitleg, stappenplannen en veelgestelde vragen. Over het verschil lees je in <Link to="/blogs/strategie/evergreen-content-vs-actuele-content" className="text-accent hover:underline">evergreen versus actuele content</Link>.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Weet je niet welke pagina's dat zijn? Een <Link to="/blogs/strategie/content-audit-uitvoeren-gids" className="text-accent hover:underline">content audit</Link> geeft in een middag een lijst met winnaars en met stukken die een update nodig hebben.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Van blog naar LinkedIn-post</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Pak één inzicht uit de blog, niet de hele samenvatting. Begin met een zin die tot doorlezen dwingt, geef in een paar korte alinea's de kern en sluit af met een vraag of een link. Zo'n post is rond de honderdvijftig woorden en heeft een andere toon dan het artikel: persoonlijker en directer.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Test daarbij twee openingszinnen en bewaar wat beter werkt. Zo leer je per kanaal welke toon aanslaat, en dat neem je mee naar de volgende blog die je hergebruikt.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Van blog naar nieuwsbrief</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            In je nieuwsbrief mag je een stap verder gaan. Schrijf een korte versie met de belangrijkste les, voeg iets toe dat alleen abonnees krijgen, zoals een checklist of een voorbeeld, en verwijs naar de volledige blog. Wil je weten hoe nieuwsbrief en social zich tot elkaar verhouden? Lees <Link to="/blogs/strategie/email-nieuwsbrief-vs-social-media" className="text-accent hover:underline">e-mail nieuwsbrief vs social media</Link>.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Van blog naar korte video</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Kies één vraag uit je blog en beantwoord die in een minuut, recht in de camera. Een telefoon, daglicht en een korte tekst op een stuk papier zijn genoeg. Laat de ondertiteling aan, want veel mensen kijken zonder geluid. Eén blog levert zo vaak drie of vier clips op, elk met een andere vraag.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Van blog naar visual en FAQ</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Heeft je blog een stappenplan, een vergelijking of een paar cijfers? Dan is dat een visual, een carrousel of een infographic. Hoe je dat aanpakt, lees je in <Link to="/blogs/strategie/infographics-maken-content-strategie" className="text-accent hover:underline">infographics maken</Link>. Vragen uit de blog kun je ook als aparte FAQ op je site zetten, en als antwoord gebruiken wanneer iemand die vraag in een groep of onder een post stelt.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Houd het volgbaar met een vast ritme</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zonder systeem gebeurt het hergebruiken niet. Schrijf per blog meteen op welke drie of vier vormen je gaat maken en plan ze in over de weken erna. Een eenvoudige <Link to="/blogs/strategie/contentkalender-maken-volhouden" className="text-accent hover:underline">contentkalender</Link> volstaat, zolang je hem bijhoudt.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Een voorbeeld: één blog, een week aan content</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Stel: je hebt een blog over de vijf meest gemaakte fouten bij een offerte. Op maandag zet je hem op je site. Dinsdag deel je op LinkedIn de belangrijkste fout, met een eigen voorbeeld erbij en een link naar de blog.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Woensdag neem je een korte video op waarin je de tweede fout uitlegt. Donderdag stuur je een nieuwsbrief met de volledige les en een gratis offertesjabloon. Vrijdag maak je van de vijf fouten een carrousel die je ook in een groep of onder een relevante post kunt delen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Je hebt één keer diep nagedacht en vijf keer iets gepubliceerd, steeds in een andere vorm. Over drie maanden kun je het hele traject nog eens doen met een bijgewerkte versie.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wat meet je om te zien of het loont?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Houd het simpel. Kijk per kanaal naar bereik, reacties en het aantal bezoekers dat via dat kanaal op je site komt. Gebruik daarvoor een link met een herkenbare tag, zodat je in je analytics ziet waar bezoek vandaan komt. Een post met weinig likes die veel bezoekers oplevert, is waardevoller dan een populaire post zonder klikken.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wanneer is hergebruik niet de beste keuze?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Als de oorspronkelijke content niet goed is. Hergebruik maakt een zwak stuk niet sterker, het verspreidt het alleen. Ook als je boodschap niet meer klopt, bijvoorbeeld omdat je aanbod of prijzen zijn veranderd, werk je eerst de bron bij. Daarna pas deel je hem opnieuw.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Welke tools helpen je daarbij?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Je hebt geen dure software nodig. Een gedeeld document met per blog de kernpunten, een planningstool voor social media en een eenvoudig programma voor ondertitels op video zijn voldoende om te starten. Veel teams gebruiken ook gewoon een spreadsheet met per blog de vormen en de datum waarop ze live gingen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Belangrijker dan de tool is wie het doet. Leg vast wie na publicatie de vervolgvormen maakt en wanneer. Zonder eigenaar blijft het bij goede voornemens, en dan ligt je beste blog over een maand weer stil.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Fouten die je beter vermijdt</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            De eerste: dezelfde tekst overal plakken. Elk kanaal heeft zijn eigen toon en lengte, en copy-paste valt direct op. De tweede: vergeten terug te linken. Een post zonder route naar je site levert zichtbaarheid op maar geen bezoek. De derde: oude content hergebruiken zonder te controleren of de feiten nog kloppen. Werk de blog zelf eerst bij en verspreid pas daarna.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een uitgebreider overzicht van de aanpak staat in <Link to="/blogs/strategie/content-repurposing-across-kanalen" className="text-accent hover:underline">content repurposing across kanalen</Link>. Kies deze week één blog die goed presteert, zet er drie vormen naast en kijk wat het oplevert.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Hulp nodig bij het opzetten van je contentstrategie? Plan een gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>. We kijken samen welke content je al hebt en hoe je er meer uit haalt.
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
                            <Link to="/blogs/strategie/content-repurposing-across-kanalen" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Content repurposing across kanalen</h3>
                                <p className="text-primary/60 text-sm">De basis van hergebruik uitgelegd.</p>
                            </Link>
                            <Link to="/blogs/strategie/contentkalender-maken-volhouden" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Contentkalender maken en volhouden</h3>
                                <p className="text-primary/60 text-sm">Een ritme dat je kunt bijhouden.</p>
                            </Link>
                            <Link to="/blogs/strategie/content-audit-uitvoeren-gids" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Content audit uitvoeren</h3>
                                <p className="text-primary/60 text-sm">Ontdek welke content je opnieuw kunt inzetten.</p>
                            </Link>
                        </div>
                    </section>

                </div>
            </article>

            <section className="w-full pb-32 px-6">
                <div className="max-w-4xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="relative z-10 font-drama italic text-background text-3xl sm:text-4xl md:text-5xl mb-6">
                        Meer uit je content halen?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We kijken samen welke content je al hebt en hoe je er op meer kanalen resultaat uit haalt.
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
