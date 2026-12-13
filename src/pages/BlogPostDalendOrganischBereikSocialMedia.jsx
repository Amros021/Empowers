import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, User } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const faqs = [
    {
        q: `Waarom daalt mijn organische bereik op social media?`,
        a: `Meestal komt het door een combinatie van factoren: platforms tonen steeds meer content van accounts die mensen niet volgen, de concurrentie om aandacht groeit en jouw content sluit minder goed aan bij wat je publiek op dat moment wil zien. Kijk daarom eerst naar je eigen cijfers voordat je het algoritme de schuld geeft.`,
    },
    {
        q: `Is organisch bereik op social media dood?`,
        a: `Nee, maar het werkt anders dan een paar jaar geleden. Bereik is minder vanzelfsprekend en hangt sterker af van hoe mensen op je content reageren. Wie relevante, herkenbare content blijft maken, bereikt nog steeds mensen zonder daarvoor te betalen.`,
    },
    {
        q: `Hoe vaak moet ik posten om mijn bereik te herstellen?`,
        a: `Er bestaat geen magisch aantal. Vaker posten helpt alleen als de kwaliteit gelijk blijft. Begin met een ritme dat je kunt volhouden en kijk welke posts de meeste reacties en opslagen krijgen. Maak daar meer van.`,
    },
    {
        q: `Wanneer moet ik betaald gaan adverteren in plaats van organisch posten?`,
        a: `Zodra je een bericht hebt dat organisch al goed werkt en je wilt dat meer van de juiste mensen het zien. Betaald is ook handig als je een vaste omzetdoelstelling hebt, want organisch bereik is niet te plannen.`,
    },
    {
        q: `Welke cijfers moet ik bijhouden bij dalend bereik?`,
        a: `Kijk naar bereik, het aantal opslagen en deelacties, reacties, bekeken tijd bij video en klikken naar je website. Bereik alleen zegt weinig. De combinatie laat zien of mensen echt iets met je content doen.`,
    },
];

export default function BlogPostDalendOrganischBereikSocialMedia() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen selection:bg-accent/30 selection:text-dark flex flex-col bg-background">
            <Helmet>
                <title>Dalend bereik op social media? Stappenplan | Empowers</title>
                <meta name="description" content="Zakt je organische bereik op social media in? Zo zoek je de oorzaak, pas je je content aan en vul je het gat op met een slimme mix van organisch en betaald." />
                <link rel="canonical" href="https://www.empowers.nl/blogs/algemeen/dalend-organisch-bereik-social-media" />
                <meta property="og:title" content="Dalend organisch bereik op social media: zo pak je het aan" />
                <meta property="og:description" content="Minder bereik zonder dat je iets anders deed? Zo vind je de oorzaak en bouw je een aanpak die weer mensen bereikt die kopen." />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="https://www.empowers.nl/blogs/algemeen/dalend-organisch-bereik-social-media" />
                <meta property="og:image" content="https://www.empowers.nl/images/blogs/dalend-organisch-bereik-social-media.jpg" />
                <meta property="article:published_time" content="2026-10-09T12:00:00+02:00" />
                <meta property="article:author" content="Empowers" />
                <meta property="article:section" content="Algemeen" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Dalend organisch bereik op social media: zo pak je het aan" />
                <meta name="twitter:description" content="Minder bereik zonder dat je iets anders deed? Zo vind je de oorzaak en bouw je een aanpak die weer mensen bereikt die kopen." />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Article",
                                "headline": "Dalend organisch bereik op social media: zo pak je het aan",
                                "description": "Zakt je organische bereik op social media in? Zo zoek je de oorzaak, pas je je content aan en vul je het gat op met een slimme mix van organisch en betaald.",
                                "image": "https://www.empowers.nl/images/blogs/dalend-organisch-bereik-social-media.jpg",
                                "datePublished": "2026-10-09T12:00:00+02:00",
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
                                    { "@type": "ListItem", "position": 4, "name": "Dalend organisch bereik", "item": "https://www.empowers.nl/blogs/algemeen/dalend-organisch-bereik-social-media" }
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
                        <span className="text-primary truncate">Dalend organisch bereik</span>
                    </nav>

                    <header className="mb-16">
                        <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest rounded-full mb-6">
                            Algemeen
                        </div>
                        <h1 className="font-sans font-bold text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-8">
                            Hoe pak je een dalend organisch bereik aan op social media?
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm font-sans text-primary/60 border-y border-primary/10 py-6">
                            <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>Empowers Redactie</span></div>
                            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>9 oktober 2026</span></div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>6 minuten leestijd</span></div>
                        </div>
                    </header>

                    <figure className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden mb-16 relative bg-primary">
                        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: "url('/images/blogs/dalend-organisch-bereik-social-media.jpg')"}}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </figure>

                    <div className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-a:text-accent prose-a:underline hover:prose-a:text-accent/80">
                        <p className="text-xl leading-relaxed text-primary/80 font-medium mb-6">
                            Je plaatst nog steeds net zo vaak als vorig jaar, maar de cijfers zakken. Minder weergaven, minder reacties. Dat is vervelend, maar het is meestal op te lossen als je weet waar je moet kijken.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Eerst meten: is het echt een daling, of een dip?</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Voordat je je hele aanpak omgooit, kijk je over een langere periode. Een slechte week zegt weinig, een kwartaal dat steeds lager uitkomt wel. Vergelijk ook op bericht-niveau: zakt alles, of werkt een bepaald type post nog prima?
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Let daarbij op het verschil tussen bereik en wat mensen ermee doen. Een post met veel weergaven en geen enkele reactie is minder waard dan een post die minder mensen bereikt en tot een vraag in je inbox leidt. Zonder dat onderscheid optimaliseer je op het verkeerde getal.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Bij een webshop die je zelf runt is dit extra pijnlijk. Zonder bereik komen er minder bezoekers, en minder bezoekers betekent minder omzet. Reden genoeg om het patroon serieus te nemen in plaats van er maar mee te leven.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Waarom organisch bereik zakt</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Er is zelden één oorzaak. Platforms laten steeds meer content zien van accounts die iemand niet volgt, waardoor jouw volgers geen vaste voorrang meer hebben. Tegelijk groeit het aanbod: er wordt meer geplaatst dan mensen kunnen bekijken.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Dan is er nog de kant waar je zelf invloed op hebt. Content die alleen over jouw bedrijf gaat, posts die op elkaar lijken en onderwerpen waar je publiek niet meer op reageert, vallen sneller weg. Platforms meten vooral of mensen blijven kijken, reageren of de post bewaren. Doen ze dat niet, dan krijgt de volgende post minder duw.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Kijk naar de signalen die het platform zelf gebruikt</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Je hoeft het algoritme niet te kennen om de richting te zien. Posts die worden opgeslagen, gedeeld of tot het einde bekeken, doen het over het algemeen beter dan posts die alleen een duimpje krijgen. Kijk in je analytics welke berichten van de afgelopen twee maanden het hoogst scoren op die signalen en bekijk wat ze gemeen hebben.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Vaak zie je een patroon dat je niet had verwacht. Een praktische tip scoort beter dan een bedrijfsupdate, of een korte video wint van een mooie foto. Gebruik dat als uitgangspunt voor wat je de komende weken plaatst.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Maak content waar je publiek iets mee wil doen</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Content die bereik haalt, geeft de kijker iets. Een antwoord op een vraag, bijvoorbeeld, of een probleem dat hij meteen herkent. Begin je post daarom met de vraag of het probleem van je doelgroep, niet met jezelf. De eerste seconde of de eerste regel bepaalt of iemand blijft.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Wissel ook je vorm af. Vandaag een korte video, morgen een carrousel, daarna een eerlijke blik achter de schermen. Zo ontdek je wat bij jouw publiek werkt en voorkom je dat je volgers je feed als vaste kost gaan overslaan.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Let ook op de eerste drie seconden van een video. Begint die met een logo of een lange intro, dan scrollt een kijker door voordat je iets hebt gezegd. Start met het resultaat of de vraag en laat de uitleg daarna volgen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Plaats niet alleen over wat je verkoopt. Laat zien hoe je werkt, beantwoord vragen die klanten echt stellen en geef eerlijk toe waar iets niet lukte. Zulke posts krijgen vaker een reactie, en reacties zijn precies de beweging die een platform wil zien.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Haal meer uit wat je al hebt</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Niet elke post hoeft nieuw te zijn. Een blog, een klantvraag of een presentatie kan het uitgangspunt zijn voor meerdere posts in verschillende vormen. Hoe je dat aanpakt, lees je in <Link to="/blogs/strategie/hergebruik-bestaande-content-meerdere-kanalen" className="text-accent hover:underline">bestaande content hergebruiken op meerdere kanalen</Link>.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Plaats ook op de momenten dat jouw publiek online is, en reageer binnen een uur op reacties onder je post. Een gesprek onder je bericht laat het platform zien dat de post leeft, en het laat je volgers zien dat er iemand thuis is.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Bouw bereik op dat niet van één platform afhangt</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Wie alles op één platform zet, is kwetsbaar voor elke aanpassing. Gebruik social als etalage, maar zorg dat mensen ook via je website, je zoekresultaten of een e-maillijst bij je terechtkomen. Hoe die kanalen elkaar versterken, lees je in <Link to="/blogs/seo/social-media-bijdraagt-off-page" className="text-accent hover:underline">hoe social media bijdraagt aan off-page SEO</Link> en in <Link to="/blogs/strategie/email-nieuwsbrief-vs-social-media" className="text-accent hover:underline">nieuwsbrief versus social media</Link>.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Een e-maillijst is daarbij het meest betrouwbare bezit. Jij bepaalt wanneer je een bericht stuurt, en geen algoritme zit ertussen. Zet daarom onder je beste posts een duidelijke stap om je in te schrijven of door te klikken.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Check ook of je profiel zelf nog klopt. Een bio die niet meer past bij je aanbod, een link die niet werkt of een vastgezette post van twee jaar geleden kost je klikken die je organisch wel had verdiend.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Wanneer betaald de logische aanvulling is</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Organisch bereik is niet te plannen, en dat is precies waar een omzetdoel mee in botsing komt. Zodra je een post hebt die organisch goed werkt, is het slim om daar budget achter te zetten. Je zet dan in op iets dat al bewezen heeft dat het aanslaat, en je bepaalt zelf wie het te zien krijgt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Stel dat een korte uitlegvideo van je nieuwe dienst organisch ruim boven je gemiddelde uitkomt. Dan is dat een goede kandidaat voor een kleine campagne op een lookalike of op mensen die je site bezochten. Zo vul je het gat op dat organisch achterlaat, zonder dat je je hele strategie hoeft te veranderen.
                        </p>
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Een plan voor de komende vier weken</h2>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Week een is voor meten: haal je cijfers van de afgelopen twee maanden op en markeer je drie beste en drie slechtste posts. Week twee gebruik je om op basis daarvan een nieuwe aanpak te kiezen en minder van wat niet werkt te plaatsen.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            In week drie test je twee nieuwe formats en reageer je actief op elke reactie. In week vier kijk je opnieuw naar je cijfers. Je behoudt wat werkt, schrapt de rest en kiest welke post budget verdient. Meer is het niet, maar je moet het wel volhouden.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Zelf geen tijd voor? Bekijk wat <Link to="/meta-ads" className="text-accent hover:underline">Meta Ads uitbesteden</Link> bij Empowers inhoudt.
                        </p>
                        <p className="text-primary/80 leading-relaxed mb-6">
                            Wil je dat iemand meekijkt naar jouw bereik en je advertenties? Plan een gesprek via onze <Link to="/contact" className="text-accent hover:underline">contactpagina</Link>. We pakken het samen op.
                        </p>
                    </div>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h2 className="text-3xl font-bold text-primary mt-16 mb-6">Veelgestelde vragen</h2>
                        <div className="space-y-6 not-prose">
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Waarom daalt mijn organische bereik op social media?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Meestal komt het door een combinatie van factoren: platforms tonen steeds meer content van accounts die mensen niet volgen, de concurrentie om aandacht groeit en jouw content sluit minder goed aan bij wat je publiek op dat moment wil zien. Kijk daarom eerst naar je eigen cijfers voordat je het algoritme de schuld geeft.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Is organisch bereik op social media dood?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Nee, maar het werkt anders dan een paar jaar geleden. Bereik is minder vanzelfsprekend en hangt sterker af van hoe mensen op je content reageren. Wie relevante, herkenbare content blijft maken, bereikt nog steeds mensen zonder daarvoor te betalen.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Hoe vaak moet ik posten om mijn bereik te herstellen?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Er bestaat geen magisch aantal. Vaker posten helpt alleen als de kwaliteit gelijk blijft. Begin met een ritme dat je kunt volhouden en kijk welke posts de meeste reacties en opslagen krijgen. Maak daar meer van.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Wanneer moet ik betaald gaan adverteren in plaats van organisch posten?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Zodra je een bericht hebt dat organisch al goed werkt en je wilt dat meer van de juiste mensen het zien. Betaald is ook handig als je een vaste omzetdoelstelling hebt, want organisch bereik is niet te plannen.</p>
                            </div>
                            <div className="border border-primary/10 rounded-xl p-6">
                                <h3 className="font-sans font-semibold text-primary text-lg mb-3">Welke cijfers moet ik bijhouden bij dalend bereik?</h3>
                                <p className="font-sans text-primary/70 leading-relaxed">Kijk naar bereik, het aantal opslagen en deelacties, reacties, bekeken tijd bij video en klikken naar je website. Bereik alleen zegt weinig. De combinatie laat zien of mensen echt iets met je content doen.</p>
                            </div>
                        </div>
                    </section>

                    <section className="mt-16 pt-12 border-t border-primary/10">
                        <h3 className="text-xl font-bold text-primary mb-6">Lees ook</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Link to="/blogs/strategie/hergebruik-bestaande-content-meerdere-kanalen" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Content hergebruiken</h3>
                                <p className="text-primary/60 text-sm">Meer uit je bestaande content halen.</p>
                            </Link>
                            <Link to="/blogs/seo/social-media-bijdraagt-off-page" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Social media en SEO</h3>
                                <p className="text-primary/60 text-sm">Hoe social je vindbaarheid versterkt.</p>
                            </Link>
                            <Link to="/blogs/strategie/email-nieuwsbrief-vs-social-media" className="group p-6 rounded-xl border border-primary/10 hover:border-accent/30 transition-all">
                                <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">Nieuwsbrief of social?</h3>
                                <p className="text-primary/60 text-sm">Waar steek je je tijd in?</p>
                            </Link>
                        </div>
                    </section>

                </div>
            </article>

            <section className="w-full pb-32 px-6">
                <div className="max-w-4xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="relative z-10 font-drama italic text-background text-3xl sm:text-4xl md:text-5xl mb-6">
                        Weer bereik dat oplevert?
                    </h2>
                    <p className="relative z-10 font-sans text-background/70 text-lg mb-10 max-w-xl mx-auto">
                        We kijken samen naar jouw cijfers en bouwen een plan dat past bij jouw omzetdoel.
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
