import React, { Suspense } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

import Home from './pages/Home';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Diensten from './pages/Diensten';
import About from './pages/About';
import Nieuws from './pages/Nieuws';
import BlogCategory from './pages/BlogCategory';
import GeoPage from './pages/GeoPage';
import SeoPage from './pages/SeoPage';
import GoogleAdsPage from './pages/GoogleAdsPage';
import MetaAdsPage from './pages/MetaAdsPage';
import LinkedInAdsPage from './pages/LinkedInAdsPage';
import TikTokAdsPage from './pages/TikTokAdsPage';
import LandingspaginaPage from './pages/LandingspaginaPage';
import AlgemeneVoorwaarden from './pages/AlgemeneVoorwaarden';
import PrivacyPolicy from './pages/PrivacyPolicy';
import NotFound from './pages/NotFound';
const BlogPostGeo = React.lazy(() => import('./pages/BlogPostGeo'));
const BlogPostMetaAds = React.lazy(() => import('./pages/BlogPostMetaAds'));
const BlogPostTikTokAds = React.lazy(() => import('./pages/BlogPostTikTokAds'));
const BlogPostTracking = React.lazy(() => import('./pages/BlogPostTracking'));
const BlogPostSeo = React.lazy(() => import('./pages/BlogPostSeo'));
const BlogPostGoogleAds = React.lazy(() => import('./pages/BlogPostGoogleAds'));
const BlogPostStrategie = React.lazy(() => import('./pages/BlogPostStrategie'));
const BlogPostAlgemeen = React.lazy(() => import('./pages/BlogPostAlgemeen'));
const BlogPostGoogleAdsVsSeoWerkt = React.lazy(() => import('./pages/BlogPostGoogleAdsVsSeoWerkt'));
const BlogPostWaaromGoogleAdsKlikkenConverteren = React.lazy(() => import('./pages/BlogPostWaaromGoogleAdsKlikkenConverteren'));
const BlogPostOptimaliseerContentGoogleAiOverviews = React.lazy(() => import('./pages/BlogPostOptimaliseerContentGoogleAiOverviews'));
const BlogPostVerbeterenGoogleAiOverviewsCtr = React.lazy(() => import('./pages/BlogPostVerbeterenGoogleAiOverviewsCtr'));
const BlogPostSchrijfBetereGoogleAdsAi = React.lazy(() => import('./pages/BlogPostSchrijfBetereGoogleAdsAi'));
const BlogPostLookalikeAudiencesMetaAdsGids = React.lazy(() => import('./pages/BlogPostLookalikeAudiencesMetaAdsGids'));
const BlogPostSeoStrategieVervangenDoorGeo = React.lazy(() => import('./pages/BlogPostSeoStrategieVervangenDoorGeo'));
const BlogPostUtmParametersGebruikenAlleMarketingkanalen = React.lazy(() => import('./pages/BlogPostUtmParametersGebruikenAlleMarketingkanalen'));
const BlogPostAiDigitaleMarketing = React.lazy(() => import('./pages/BlogPostAiDigitaleMarketing'));
const BlogPostAiMarketingwereldVerandert2025 = React.lazy(() => import('./pages/BlogPostAiMarketingwereldVerandert2025'));
const BlogPostHoeLangDuurtSeo = React.lazy(() => import('./pages/BlogPostHoeLangDuurtSeo'));
const BlogPostGoogleAdsUitbesteden = React.lazy(() => import('./pages/BlogPostGoogleAdsUitbesteden'));
const BlogPostMetaAds2025Privacywijzigingen = React.lazy(() => import('./pages/BlogPostMetaAds2025Privacywijzigingen'));
const BlogPostChatgptBedrijfAanbeveelt = React.lazy(() => import('./pages/BlogPostChatgptBedrijfAanbeveelt'));
const BlogPostGoogleTagManagerBeginners = React.lazy(() => import('./pages/BlogPostGoogleTagManagerBeginners'));
const BlogPostConversieratioBenchmarksPerBranche = React.lazy(() => import('./pages/BlogPostConversieratioBenchmarksPerBranche'));
const BlogPostOnlineMarketingBureau = React.lazy(() => import('./pages/BlogPostOnlineMarketingBureau'));
const BlogPostFacebookVsInstagramAdverteren = React.lazy(() => import('./pages/BlogPostFacebookVsInstagramAdverteren'));
const BlogPostMetaPixelInstellen = React.lazy(() => import('./pages/BlogPostMetaPixelInstellen'));
const BlogPostTechnischeSeoChecklist = React.lazy(() => import('./pages/BlogPostTechnischeSeoChecklist'));
const BlogPostGeoVsSeo = React.lazy(() => import('./pages/BlogPostGeoVsSeo'));
const BlogPostSeaUitbesteden = React.lazy(() => import('./pages/BlogPostSeaUitbesteden'));
const BlogPostSeaUitbestedenFreelancerOfBureau = React.lazy(() => import('./pages/BlogPostSeaUitbestedenFreelancerOfBureau'));
const BlogPostZoekmachineOptimalisatieBureauResultatenWanneer = React.lazy(() => import('./pages/BlogPostZoekmachineOptimalisatieBureauResultatenWanneer'));
const BlogPostGoogleAdsSpecialistCheckenGoedWerk = React.lazy(() => import('./pages/BlogPostGoogleAdsSpecialistCheckenGoedWerk'));
const BlogPostGoogleAdsBureauResultatenRendement = React.lazy(() => import('./pages/BlogPostGoogleAdsBureauResultatenRendement'));
const BlogPostGoogleAdsSpecialistVindenTesten = React.lazy(() => import('./pages/BlogPostGoogleAdsSpecialistVindenTesten'));
const BlogPostB2bMarketingBureauVsZelf = React.lazy(() => import('./pages/BlogPostB2bMarketingBureauVsZelf'));
const BlogPostOnlineMarketingStrategieB2bVsB2c = React.lazy(() => import('./pages/BlogPostOnlineMarketingStrategieB2bVsB2c'));
const BlogPostAiSeo2025 = React.lazy(() => import('./pages/BlogPostAiSeo2025'));
const BlogPostSeoUitbestedenZelfEerlijkAntwoord = React.lazy(() => import('./pages/BlogPostSeoUitbestedenZelfEerlijkAntwoord'));
const BlogPostKiesJuisteOnlineMarketingBureau = React.lazy(() => import('./pages/BlogPostKiesJuisteOnlineMarketingBureau'));
const BlogPostMetaAdsUitbesteden = React.lazy(() => import('./pages/BlogPostMetaAdsUitbesteden'));
const BlogPostSmartBiddingUitgelegd = React.lazy(() => import('./pages/BlogPostSmartBiddingUitgelegd'));
const BlogPostSeoMarketingBureauKiezen = React.lazy(() => import('./pages/BlogPostSeoMarketingBureauKiezen'));
const BlogPostAiZoekmachinesVsGoogle = React.lazy(() => import('./pages/BlogPostAiZoekmachinesVsGoogle'));
const BlogPostLinkedInAdsBeginners = React.lazy(() => import('./pages/BlogPostLinkedInAdsBeginners'));
const BlogPostLinkedInAdverterenGoogleAds = React.lazy(() => import('./pages/BlogPostLinkedInAdverterenGoogleAds'));
const BlogPostLandingspaginaWaaromAnders = React.lazy(() => import('./pages/BlogPostLandingspaginaWaaromAnders'));
const BlogPostLandingspaginaSchrijvenConverteert = React.lazy(() => import('./pages/BlogPostLandingspaginaSchrijvenConverteert'));
const BlogPostAiGoogleAdsAdvertentietekstVerbeteren = React.lazy(() => import('./pages/BlogPostAiGoogleAdsAdvertentietekstVerbeteren'));
const BlogPostLongTailKeywordsGoogleAds = React.lazy(() => import('./pages/BlogPostLongTailKeywordsGoogleAds'));
const BlogPostGoogleAdsQualityScoreVerhogen = React.lazy(() => import('./pages/BlogPostGoogleAdsQualityScoreVerhogen'));
const BlogPostRetargetingMetaAdsHaalVerloren = React.lazy(() => import('./pages/BlogPostRetargetingMetaAdsHaalVerloren'));
const BlogPostMeestVoorkomendeProblemenGoogleAds = React.lazy(() => import('./pages/BlogPostMeestVoorkomendeProblemenGoogleAds'));
const BlogPostWinnendeMetaAdsVideo2026 = React.lazy(() => import('./pages/BlogPostWinnendeMetaAdsVideo2026'));
const BlogPostLinkedInSponsoredContentVsMessage = React.lazy(() => import('./pages/BlogPostLinkedInSponsoredContentVsMessage'));
const BlogPostContentStructurerenAi = React.lazy(() => import('./pages/BlogPostContentStructurerenAi'));
const BlogPostMeetRoiGoogleAdsCampagne = React.lazy(() => import('./pages/BlogPostMeetRoiGoogleAdsCampagne'));
const BlogPostVerlaagCpcGoogleAdsMinder = React.lazy(() => import('./pages/BlogPostVerlaagCpcGoogleAdsMinder'));
const BlogPostTikTokAdverterenViralTeHoeven = React.lazy(() => import('./pages/BlogPostTikTokAdverterenViralTeHoeven'));
const BlogPostMetaAdsWebshopsVerhoogOmzet = React.lazy(() => import('./pages/BlogPostMetaAdsWebshopsVerhoogOmzet'));
const BlogPostOffPageSeo = React.lazy(() => import('./pages/BlogPostOffPageSeo'));
const BlogPostNegatieveZoekwoordenGoogleAds = React.lazy(() => import('./pages/BlogPostNegatieveZoekwoordenGoogleAds'));
const BlogPostSchrijfContentAiToolsCiteren = React.lazy(() => import('./pages/BlogPostSchrijfContentAiToolsCiteren'));
const BlogPostGoogleAdsDisplayVsSearch = React.lazy(() => import('./pages/BlogPostGoogleAdsDisplayVsSearch'));
const BlogPostTikTokSparkAdsVsReguliere = React.lazy(() => import('./pages/BlogPostTikTokSparkAdsVsReguliere'));
const BlogPostGoogleAdsLokaleBedrijven = React.lazy(() => import('./pages/BlogPostGoogleAdsLokaleBedrijven'));
const BlogPostSchrijfGoogleAdsAdvertentieGeklikt = React.lazy(() => import('./pages/BlogPostSchrijfGoogleAdsAdvertentieGeklikt'));
const BlogPostGoedeCtrGoogleAdsBenchmarks = React.lazy(() => import('./pages/BlogPostGoedeCtrGoogleAdsBenchmarks'));
const BlogPostMetaAdsDoelgroepenInstellen = React.lazy(() => import('./pages/BlogPostMetaAdsDoelgroepenInstellen'));
const BlogPostBacklinksOpbouwen = React.lazy(() => import('./pages/BlogPostBacklinksOpbouwen'));
const BlogPostGoogleAdsCommerceVerhoogRoas = React.lazy(() => import('./pages/BlogPostGoogleAdsCommerceVerhoogRoas'));
const BlogPostPerformanceMaxGoogleAdsWeten = React.lazy(() => import('./pages/BlogPostPerformanceMaxGoogleAdsWeten'));
const BlogPostGoogleAdsCampagneStructuur = React.lazy(() => import('./pages/BlogPostGoogleAdsCampagneStructuur'));
const BlogPostLinkedInLeadGenFormsWaarom = React.lazy(() => import('./pages/BlogPostLinkedInLeadGenFormsWaarom'));
const BlogPostChatgptWebsiteCiteren = React.lazy(() => import('./pages/BlogPostChatgptWebsiteCiteren'));
const BlogPostAiZoekmachinesBronnen = React.lazy(() => import('./pages/BlogPostAiZoekmachinesBronnen'));
const BlogPostGoogleAdsAutomatiseren = React.lazy(() => import('./pages/BlogPostGoogleAdsAutomatiseren'));
const BlogPostGoogleShopping = React.lazy(() => import('./pages/BlogPostGoogleShopping'));
const BlogPostZoekwoordenonderzoek2026 = React.lazy(() => import('./pages/BlogPostZoekwoordenonderzoek2026'));
const BlogPostAbTestenBeginners = React.lazy(() => import('./pages/BlogPostAbTestenBeginners'));
const BlogPostGoogleAdsB2b = React.lazy(() => import('./pages/BlogPostGoogleAdsB2b'));
const BlogPostZoekintentieGoogleAds = React.lazy(() => import('./pages/BlogPostZoekintentieGoogleAds'));
const BlogPostGoogleAdsSchalen = React.lazy(() => import('./pages/BlogPostGoogleAdsSchalen'));
const BlogPostMetaAdsFunnel = React.lazy(() => import('./pages/BlogPostMetaAdsFunnel'));
const BlogPostConversieApiMeta = React.lazy(() => import('./pages/BlogPostConversieApiMeta'));
const BlogPostAiContentSeo = React.lazy(() => import('./pages/BlogPostAiContentSeo'));
const BlogPostGoogleAdsDienstenbedrijven = React.lazy(() => import('./pages/BlogPostGoogleAdsDienstenbedrijven'));
const BlogPostAboveTheFold = React.lazy(() => import('./pages/BlogPostAboveTheFold'));
const BlogPostCoreWebVitalsVerbeteren = React.lazy(() => import('./pages/BlogPostCoreWebVitalsVerbeteren'));
const BlogPostLinkedInAdsUitbestedenWanneerMoeite = React.lazy(() => import('./pages/BlogPostLinkedInAdsUitbestedenWanneerMoeite'));
const BlogPostGoogleAdsExtensies = React.lazy(() => import('./pages/BlogPostGoogleAdsExtensies'));
const BlogPostContentAudit = React.lazy(() => import('./pages/BlogPostContentAudit'));
const BlogPostTiktokAdsUitbestedenBureau = React.lazy(() => import('./pages/BlogPostTiktokAdsUitbestedenBureau'));
const BlogPostVerlaagGoogleAdsCpc2026 = React.lazy(() => import('./pages/BlogPostVerlaagGoogleAdsCpc2026'));
const BlogPostAdvantageShoppingCampagnes = React.lazy(() => import('./pages/BlogPostAdvantageShoppingCampagnes'));
const BlogPostThoughtLeaderAdsLinkedIn = React.lazy(() => import('./pages/BlogPostThoughtLeaderAdsLinkedIn'));
const BlogPostGoedeRoasMetaAdsBenchmarks = React.lazy(() => import('./pages/BlogPostGoedeRoasMetaAdsBenchmarks'));
const BlogPostFullServiceMarketingBureauSpecialist = React.lazy(() => import('./pages/BlogPostFullServiceMarketingBureauSpecialist'));
const BlogPostTechnischeSeoAudit = React.lazy(() => import('./pages/BlogPostTechnischeSeoAudit'));
const BlogPostLlmZichtbaarheidMeten = React.lazy(() => import('./pages/BlogPostLlmZichtbaarheidMeten'));
const BlogPostMetaAdsCreativeTesting = React.lazy(() => import('./pages/BlogPostMetaAdsCreativeTesting'));
const BlogPostSchemaMarkup = React.lazy(() => import('./pages/BlogPostSchemaMarkup'));
const BlogPostCtaTekstSchrijven = React.lazy(() => import('./pages/BlogPostCtaTekstSchrijven'));
const BlogPostLokaleSeoMkb = React.lazy(() => import('./pages/BlogPostLokaleSeoMkb'));
const BlogPostSeaBureauNederland = React.lazy(() => import('./pages/BlogPostSeaBureauNederland'));
const BlogPostSeaBureauWisselen = React.lazy(() => import('./pages/BlogPostSeaBureauWisselen'));
const BlogPostConversieOptimalisatieQuickWins = React.lazy(() => import('./pages/BlogPostConversieOptimalisatieQuickWins'));
const BlogPostConversieOptimalisatieWebshops = React.lazy(() => import('./pages/BlogPostConversieOptimalisatieWebshops'));
const BlogPostResponsiveSearchAds = React.lazy(() => import('./pages/BlogPostResponsiveSearchAds'));
const BlogPostMetaAdsIos14Veranderd = React.lazy(() => import('./pages/BlogPostMetaAdsIos14Veranderd'));
const BlogPostGoogleAdsDataOmSeo = React.lazy(() => import('./pages/BlogPostGoogleAdsDataOmSeo'));
const BlogPostRankChatgptKomAiAntwoorden = React.lazy(() => import('./pages/BlogPostRankChatgptKomAiAntwoorden'));
const BlogPostGoogleAiOverviewsBetekenenVerkeer = React.lazy(() => import('./pages/BlogPostGoogleAiOverviewsBetekenenVerkeer'));
const BlogPostSchaalGoogleAdsBudgetTe = React.lazy(() => import('./pages/BlogPostSchaalGoogleAdsBudgetTe'));
const BlogPostYoutubeAdverterenGoogleAds = React.lazy(() => import('./pages/BlogPostYoutubeAdverterenGoogleAds'));
const BlogPostSemantischeSeo = React.lazy(() => import('./pages/BlogPostSemantischeSeo'));
const BlogPostBrandedVsNonBrandedCampagnes = React.lazy(() => import('./pages/BlogPostBrandedVsNonBrandedCampagnes'));
const BlogPostMetaAdsCatalogProductenAutomatisch = React.lazy(() => import('./pages/BlogPostMetaAdsCatalogProductenAutomatisch'));
const BlogPostGoogleAdsRapportageMetricsEcht = React.lazy(() => import('./pages/BlogPostGoogleAdsRapportageMetricsEcht'));
const BlogPostInstagramAdverteren2026CompleteGids = React.lazy(() => import('./pages/BlogPostInstagramAdverteren2026CompleteGids'));
const BlogPostInstagramReelsAdvertentiesBereikMeer = React.lazy(() => import('./pages/BlogPostInstagramReelsAdvertentiesBereikMeer'));
const BlogPostInstagramStoriesAdsConverterenFormules = React.lazy(() => import('./pages/BlogPostInstagramStoriesAdsConverterenFormules'));
const BlogPostInstagramAdverterenKostenCpmBudget2026 = React.lazy(() => import('./pages/BlogPostInstagramAdverterenKostenCpmBudget2026'));
const BlogPostInstagramReelsAdsConverterenCaseStudies = React.lazy(() => import('./pages/BlogPostInstagramReelsAdsConverterenCaseStudies'));
const BlogPostInstagramAdsDoelgroepenLookalikeCustomAdvantage = React.lazy(() => import('./pages/BlogPostInstagramAdsDoelgroepenLookalikeCustomAdvantage'));
const BlogPostInstagramAdverterenWebshopsShoppingAankoop = React.lazy(() => import('./pages/BlogPostInstagramAdverterenWebshopsShoppingAankoop'));
const BlogPostAndromedaAlgoritme2026Instagram = React.lazy(() => import('./pages/BlogPostAndromedaAlgoritme2026Instagram'));
const BlogPostMetaAdsVeilingAlgoritme = React.lazy(() => import('./pages/BlogPostMetaAdsVeilingAlgoritme'));
const BlogPostChatgptAdsSelfServePlatformOpenai = React.lazy(() => import('./pages/BlogPostChatgptAdsSelfServePlatformOpenai'));
const BlogPostOpenaiAdsManagerAdverterenChatgpt = React.lazy(() => import('./pages/BlogPostOpenaiAdsManagerAdverterenChatgpt'));
const BlogPostTiktokAdsDoelgroepenBereikPrecies = React.lazy(() => import('./pages/BlogPostTiktokAdsDoelgroepenBereikPrecies'));
const BlogPostInfluencerContentTiktokAds = React.lazy(() => import('./pages/BlogPostInfluencerContentTiktokAds'));
const BlogPostTiktokAdsB2bOnverwachtEffectief = React.lazy(() => import('./pages/BlogPostTiktokAdsB2bOnverwachtEffectief'));
const BlogPostGoedeCpmTiktokBenchmarks = React.lazy(() => import('./pages/BlogPostGoedeCpmTiktokBenchmarks'));
const BlogPostRankGoogleAiMode = React.lazy(() => import('./pages/BlogPostRankGoogleAiMode'));
const BlogPostRankMetaAi = React.lazy(() => import('./pages/BlogPostRankMetaAi'));
const BlogPostGeoBezigSeoTeVervangen = React.lazy(() => import('./pages/BlogPostGeoBezigSeoTeVervangen'));
const BlogPostContentonderdelenAiCitaties = React.lazy(() => import('./pages/BlogPostContentonderdelenAiCitaties'));
const BlogPostZichtbaarWordenAiZoekmachines = React.lazy(() => import('./pages/BlogPostZichtbaarWordenAiZoekmachines'));
const BlogPostAiVerwijzingenTrackenZonderDureTools = React.lazy(() => import('./pages/BlogPostAiVerwijzingenTrackenZonderDureTools'));
const BlogPostVerandertAiZoekgedragConsumenten = React.lazy(() => import('./pages/BlogPostVerandertAiZoekgedragConsumenten'));
const BlogPostGeoMkbNodigKunWachten = React.lazy(() => import('./pages/BlogPostGeoMkbNodigKunWachten'));
const BlogPostBesteGeoTool2026 = React.lazy(() => import('./pages/BlogPostBesteGeoTool2026'));
const BlogPostGeoOptimalisatieVerschijnenAiAntwoorden = React.lazy(() => import('./pages/BlogPostGeoOptimalisatieVerschijnenAiAntwoorden'));
const BlogPostGeoOptimalisatieMkbStappenplan = React.lazy(() => import('./pages/BlogPostGeoOptimalisatieMkbStappenplan'));
const BlogPostGeoOptimalisatieUitbesteden = React.lazy(() => import('./pages/BlogPostGeoOptimalisatieUitbesteden'));
const BlogPostGenerativeEngineOptimizationCompleteGids2026 = React.lazy(() => import('./pages/BlogPostGenerativeEngineOptimizationCompleteGids2026'));
const BlogPostGenerativeEngineOptimizationWebshops = React.lazy(() => import('./pages/BlogPostGenerativeEngineOptimizationWebshops'));
const BlogPostGenerativeEngineOptimizationUitbesteden = React.lazy(() => import('./pages/BlogPostGenerativeEngineOptimizationUitbesteden'));
const BlogPostSocialMediaAdverterenUitbestedenGidsMkb = React.lazy(() => import('./pages/BlogPostSocialMediaAdverterenUitbestedenGidsMkb'));
const BlogPostSocialMediaAdverterenUitbestedenMetenResultaat = React.lazy(() => import('./pages/BlogPostSocialMediaAdverterenUitbestedenMetenResultaat'));
const BlogPostWebsiteVerschijnenChatgptAntwoorden = React.lazy(() => import('./pages/BlogPostWebsiteVerschijnenChatgptAntwoorden'));
const BlogPost96ContentGeenOrganischVerkeer = React.lazy(() => import('./pages/BlogPost96ContentGeenOrganischVerkeer'));
const BlogPostSnellereWebsiteMeerKlanten = React.lazy(() => import('./pages/BlogPostSnellereWebsiteMeerKlanten'));
const BlogPostPerfecteHeroSectie = React.lazy(() => import('./pages/BlogPostPerfecteHeroSectie'));
const BlogPostMobileFirstLandingspaginas = React.lazy(() => import('./pages/BlogPostMobileFirstLandingspaginas'));
const BlogPostStemLandingspaginaAfGoogleAds = React.lazy(() => import('./pages/BlogPostStemLandingspaginaAfGoogleAds'));
const BlogPostVideoLandingspaginasVerhoogtConversie = React.lazy(() => import('./pages/BlogPostVideoLandingspaginasVerhoogtConversie'));
const BlogPostHeatmapsLandingspaginaVerbeteren = React.lazy(() => import('./pages/BlogPostHeatmapsLandingspaginaVerbeteren'));
const BlogPostInteractieveContentMeerLeads = React.lazy(() => import('./pages/BlogPostInteractieveContentMeerLeads'));
const BlogPostMeetRoiOnlineMarketing = React.lazy(() => import('./pages/BlogPostMeetRoiOnlineMarketing'));
const BlogPostContentMarketingVsBetaaldeAdvertenties = React.lazy(() => import('./pages/BlogPostContentMarketingVsBetaaldeAdvertenties'));
const BlogPostStraftGoogleAiGegenereerdeContent = React.lazy(() => import('./pages/BlogPostStraftGoogleAiGegenereerdeContent'));
const BlogPostDataBetereMarketingbeslissingen = React.lazy(() => import('./pages/BlogPostDataBetereMarketingbeslissingen'));
const BlogPostBrandmonitoringHouOverGezegd = React.lazy(() => import('./pages/BlogPostBrandmonitoringHouOverGezegd'));
const BlogPostKlantretentieBehoudenGoedkoperNieuweKlanten = React.lazy(() => import('./pages/BlogPostKlantretentieBehoudenGoedkoperNieuweKlanten'));
const BlogPostZetKlantreviewsMarketingtool = React.lazy(() => import('./pages/BlogPostZetKlantreviewsMarketingtool'));
const BlogPostToonStemBepalenKlinktMerk = React.lazy(() => import('./pages/BlogPostToonStemBepalenKlinktMerk'));
const BlogPostBouwSterkeMerkidentiteitOnline = React.lazy(() => import('./pages/BlogPostBouwSterkeMerkidentiteitOnline'));
const BlogPostGoogleAdsDemandGen = React.lazy(() => import('./pages/BlogPostGoogleAdsDemandGen'));
const BlogPostMaximaliseerConversiesVsDoelCpa = React.lazy(() => import('./pages/BlogPostMaximaliseerConversiesVsDoelCpa'));
const BlogPostAudienceTargetingGoogleAds = React.lazy(() => import('./pages/BlogPostAudienceTargetingGoogleAds'));
const BlogPostVerlaagBounceRateBetereGoogle = React.lazy(() => import('./pages/BlogPostVerlaagBounceRateBetereGoogle'));
const BlogPostMetaAdsFrequencyVoorkomAdvertentiemoeheid = React.lazy(() => import('./pages/BlogPostMetaAdsFrequencyVoorkomAdvertentiemoeheid'));
const BlogPostInstagramStoriesEffectiefAdvertenties = React.lazy(() => import('./pages/BlogPostInstagramStoriesEffectiefAdvertenties'));
const BlogPostOnlineMarketingUitbestedenBureauResultaat = React.lazy(() => import('./pages/BlogPostOnlineMarketingUitbestedenBureauResultaat'));
const BlogPostSeaUitbestedenWebshopEcommerceBureau = React.lazy(() => import('./pages/BlogPostSeaUitbestedenWebshopEcommerceBureau'));
const BlogPostSeaUitbestedenValkuilenMkb = React.lazy(() => import('./pages/BlogPostSeaUitbestedenValkuilenMkb'));
const BlogPostSeaUitbesteden2026AiAutomatisering = React.lazy(() => import('./pages/BlogPostSeaUitbesteden2026AiAutomatisering'));
const BlogPostOnlineMarketingUitbestedenOfZelfDoen = React.lazy(() => import('./pages/BlogPostOnlineMarketingUitbestedenOfZelfDoen'));
const BlogPostOnlineMarketingStrategieWebshopsOmzet = React.lazy(() => import('./pages/BlogPostOnlineMarketingStrategieWebshopsOmzet'));
const BlogPostSeaUitbestedenVragenVoordatJeTekent = React.lazy(() => import('./pages/BlogPostSeaUitbestedenVragenVoordatJeTekent'));
const BlogPostZoekmachineOptimalisatieBureauKiezenGids = React.lazy(() => import('./pages/BlogPostZoekmachineOptimalisatieBureauKiezenGids'));
const BlogPostZoekmachineOptimalisatieBureauGeenResultaatMis = React.lazy(() => import('./pages/BlogPostZoekmachineOptimalisatieBureauGeenResultaatMis'));
const BlogPostGoogleAdsSpecialistResultaten90Dagen = React.lazy(() => import('./pages/BlogPostGoogleAdsSpecialistResultaten90Dagen'));
const BlogPostGoogleAdsSpecialistVsBureauFreelancer = React.lazy(() => import('./pages/BlogPostGoogleAdsSpecialistVsBureauFreelancer'));
const BlogPostSeaBureauBeoordelenCampagnesBeheer = React.lazy(() => import('./pages/BlogPostSeaBureauBeoordelenCampagnesBeheer'));
const BlogPostConversieOptimalisatieBureauNodig = React.lazy(() => import('./pages/BlogPostConversieOptimalisatieBureauNodig'));
const BlogPostConversieOptimalisatieBureauResultatenHerkennen = React.lazy(() => import('./pages/BlogPostConversieOptimalisatieBureauResultatenHerkennen'));
const BlogPostGoogleAdsBureauVragenEersteGesprek = React.lazy(() => import('./pages/BlogPostGoogleAdsBureauVragenEersteGesprek'));
const BlogPostGoogleAdsBureauRedFlagsTekenen = React.lazy(() => import('./pages/BlogPostGoogleAdsBureauRedFlagsTekenen'));
const BlogPostOnlineMarketingStrategie2026Kanalen = React.lazy(() => import('./pages/BlogPostOnlineMarketingStrategie2026Kanalen'));
const BlogPostChatgptAdsSectorenProfiteren = React.lazy(() => import('./pages/BlogPostChatgptAdsSectorenProfiteren'));
const BlogPostGoogleAdsBeheerChecklistBureauControleren = React.lazy(() => import('./pages/BlogPostGoogleAdsBeheerChecklistBureauControleren'));
const BlogPostTiktokAdverteren2026CompleteGidsBeginners = React.lazy(() => import('./pages/BlogPostTiktokAdverteren2026CompleteGidsBeginners'));
const BlogPostMetaAdsCampagnestructuur = React.lazy(() => import('./pages/BlogPostMetaAdsCampagnestructuur'));
const BlogPostAttributionModellenLastClickDataDriven = React.lazy(() => import('./pages/BlogPostAttributionModellenLastClickDataDriven'));
const BlogPostTiktokPixelInstellen = React.lazy(() => import('./pages/BlogPostTiktokPixelInstellen'));
const BlogPostSeoDoodEvolueert2026 = React.lazy(() => import('./pages/BlogPostSeoDoodEvolueert2026'));
const BlogPostMetaAdsLokaleBedrijven = React.lazy(() => import('./pages/BlogPostMetaAdsLokaleBedrijven'));
const BlogPostMetaAdsB2bWerkt = React.lazy(() => import('./pages/BlogPostMetaAdsB2bWerkt'));
const BlogPostEeatBelangrijkVoorSeo = React.lazy(() => import('./pages/BlogPostEeatBelangrijkVoorSeo'));
const BlogPostTiktokAdsVsMetaAds = React.lazy(() => import('./pages/BlogPostTiktokAdsVsMetaAds'));
const BlogPostLinkedinAdsVsGoogleAds = React.lazy(() => import('./pages/BlogPostLinkedinAdsVsGoogleAds'));
const BlogPostLinkedinAdsRetargetingBereikWarme = React.lazy(() => import('./pages/BlogPostLinkedinAdsRetargetingBereikWarme'));
const BlogPostSeaBureauVergelijkenResultaten = React.lazy(() => import('./pages/BlogPostSeaBureauVergelijkenResultaten'));
const BlogPostSeaVsSeoStrategieBudgetDoel = React.lazy(() => import('./pages/BlogPostSeaVsSeoStrategieBudgetDoel'));
const BlogPostSeaCpcBenchmarksPerBranche = React.lazy(() => import('./pages/BlogPostSeaCpcBenchmarksPerBranche'));
const BlogPostOnlineMarketingMkb5KanalenWerken2026 = React.lazy(() => import('./pages/BlogPostOnlineMarketingMkb5KanalenWerken2026'));
const BlogPostMarketingUitbestedenMkbZelfDoen = React.lazy(() => import('./pages/BlogPostMarketingUitbestedenMkbZelfDoen'));
const BlogPostOnPageVsOffPageSeo = React.lazy(() => import('./pages/BlogPostOnPageVsOffPageSeo'));
const BlogPostContentStructurerenAiZoekmachines = React.lazy(() => import('./pages/BlogPostContentStructurerenAiZoekmachines'));
const BlogPostGoogleAdsSeizoensgebondenAdverteren = React.lazy(() => import('./pages/BlogPostGoogleAdsSeizoensgebondenAdverteren'));
const BlogPostUgcMetaAds = React.lazy(() => import('./pages/BlogPostUgcMetaAds'));
const BlogPostMetaAdsReelsAdvertentiesEffectief = React.lazy(() => import('./pages/BlogPostMetaAdsReelsAdvertentiesEffectief'));
const BlogPostMetaAdsAutomatischePlaatsingenVsHandmatig = React.lazy(() => import('./pages/BlogPostMetaAdsAutomatischePlaatsingenVsHandmatig'));
const BlogPostDynamicAdsMetaAutomatischAdverteren = React.lazy(() => import('./pages/BlogPostDynamicAdsMetaAutomatischAdverteren'));
const BlogPostLinkedinConversationAdsWerken = React.lazy(() => import('./pages/BlogPostLinkedinConversationAdsWerken'));
const BlogPostLinkedinAbmAccountBasedMarketing = React.lazy(() => import('./pages/BlogPostLinkedinAbmAccountBasedMarketing'));
const BlogPostLinkedinAdsOptimaliserenStapStap = React.lazy(() => import('./pages/BlogPostLinkedinAdsOptimaliserenStapStap'));
const BlogPostLinkedinAdsRapportageMetricsEcht = React.lazy(() => import('./pages/BlogPostLinkedinAdsRapportageMetricsEcht'));
const BlogPostTiktokVsInstagramReelsAdverteren = React.lazy(() => import('./pages/BlogPostTiktokVsInstagramReelsAdverteren'));
const BlogPostTiktokAdsWebshopsBoostSales = React.lazy(() => import('./pages/BlogPostTiktokAdsWebshopsBoostSales'));
const BlogPostTiktokShopAdverterenVerkopenPlatform = React.lazy(() => import('./pages/BlogPostTiktokShopAdverterenVerkopenPlatform'));
const BlogPostTiktokAdsVideoConverteert = React.lazy(() => import('./pages/BlogPostTiktokAdsVideoConverteert'));
const BlogPostTiktokSmartCampagnesUitgelegd = React.lazy(() => import('./pages/BlogPostTiktokSmartCampagnesUitgelegd'));
const BlogPostFullServiceMarketingBureauJuisteFase = React.lazy(() => import('./pages/BlogPostFullServiceMarketingBureauJuisteFase'));
const BlogPostOnlineMarketingUitbestedenWebshop = React.lazy(() => import('./pages/BlogPostOnlineMarketingUitbestedenWebshop'));
const BlogPostOnlineMarketingUitbestedenFoutenMkb = React.lazy(() => import('./pages/BlogPostOnlineMarketingUitbestedenFoutenMkb'));
const BlogPostGoogleAdsBureauWisselenZonderDataverlies = React.lazy(() => import('./pages/BlogPostGoogleAdsBureauWisselenZonderDataverlies'));
const BlogPostGenerativeEngineOptimizationTools2026 = React.lazy(() => import('./pages/BlogPostGenerativeEngineOptimizationTools2026'));
const BlogPostGenerativeEngineOptimizationChecklist = React.lazy(() => import('./pages/BlogPostGenerativeEngineOptimizationChecklist'));
const BlogPostSocialMediaAdverterenBureauVsFreelancer = React.lazy(() => import('./pages/BlogPostSocialMediaAdverterenBureauVsFreelancer'));
const BlogPostSocialMediaAdverterenUitbestedenWebshop = React.lazy(() => import('./pages/BlogPostSocialMediaAdverterenUitbestedenWebshop'));
const BlogPostFullServiceMarketingBureauWebshops = React.lazy(() => import('./pages/BlogPostFullServiceMarketingBureauWebshops'));
const BlogPostFullServiceMarketingBureauNederlandKeuze = React.lazy(() => import('./pages/BlogPostFullServiceMarketingBureauNederlandKeuze'));
const BlogPostGeoOptimalisatieChecklist = React.lazy(() => import('./pages/BlogPostGeoOptimalisatieChecklist'));
const BlogPostGeoOptimalisatieDienstverleners = React.lazy(() => import('./pages/BlogPostGeoOptimalisatieDienstverleners'));
const BlogPostXmlSitemapNodig = React.lazy(() => import('./pages/BlogPostXmlSitemapNodig'));
const BlogPostRobotstxtUitgelegd = React.lazy(() => import('./pages/BlogPostRobotstxtUitgelegd'));
const BlogPostGoogleSearchConsoleEffectief = React.lazy(() => import('./pages/BlogPostGoogleSearchConsoleEffectief'));
const BlogPostLinkedinAdsBudgetMinimaal = React.lazy(() => import('./pages/BlogPostLinkedinAdsBudgetMinimaal'));
const BlogPostTiktokTrendsAdvertenties = React.lazy(() => import('./pages/BlogPostTiktokTrendsAdvertenties'));
const BlogPostMeetSuccesTiktokAds = React.lazy(() => import('./pages/BlogPostMeetSuccesTiktokAds'));
const BlogPostPagespeedInsightsGebruik = React.lazy(() => import('./pages/BlogPostPagespeedInsightsGebruik'));
const BlogPostInterpreteerSeoDataGa4 = React.lazy(() => import('./pages/BlogPostInterpreteerSeoDataGa4'));
const BlogPostVerschilDomeinautoriteitTopicalAuthority = React.lazy(() => import('./pages/BlogPostVerschilDomeinautoriteitTopicalAuthority'));
const BlogPostGoogleAiModeWerkt = React.lazy(() => import('./pages/BlogPostGoogleAiModeWerkt'));
const BlogPostBeinvloedenGoogleAiOverviewsLokale = React.lazy(() => import('./pages/BlogPostBeinvloedenGoogleAiOverviewsLokale'));
const BlogPostBouwTopischeAutoriteitBetereGeo = React.lazy(() => import('./pages/BlogPostBouwTopischeAutoriteitBetereGeo'));
const BlogPostFaqSectiesOmBeterGevonden = React.lazy(() => import('./pages/BlogPostFaqSectiesOmBeterGevonden'));
const BlogPostRolGeoBouwVertrouwenAi = React.lazy(() => import('./pages/BlogPostRolGeoBouwVertrouwenAi'));
const BlogPostStatistiekenDataOmAiCitaties = React.lazy(() => import('./pages/BlogPostStatistiekenDataOmAiCitaties'));
const BlogPostGeoEcommerceWordAanbevolenAiShoppers = React.lazy(() => import('./pages/BlogPostGeoEcommerceWordAanbevolenAiShoppers'));
const BlogPostSchemaMarkupBetereAiZichtbaarheid = React.lazy(() => import('./pages/BlogPostSchemaMarkupBetereAiZichtbaarheid'));
const BlogPostSocialProofEffectiefWebsite = React.lazy(() => import('./pages/BlogPostSocialProofEffectiefWebsite'));
const BlogPostPopUpsLandingspaginasHelpenSchaden = React.lazy(() => import('./pages/BlogPostPopUpsLandingspaginasHelpenSchaden'));
const BlogPostOptimaliseerLandingspaginaMobiel = React.lazy(() => import('./pages/BlogPostOptimaliseerLandingspaginaMobiel'));
const BlogPostKleurpsychologieLandingspaginaConversie = React.lazy(() => import('./pages/BlogPostKleurpsychologieLandingspaginaConversie'));
const BlogPostEffectieveBedankpaginaNaConversie = React.lazy(() => import('./pages/BlogPostEffectieveBedankpaginaNaConversie'));
const BlogPostLandingspaginaLeadgeneratieMaximaliseerAanmeldingen = React.lazy(() => import('./pages/BlogPostLandingspaginaLeadgeneratieMaximaliseerAanmeldingen'));
const BlogPostSqueezePageWanneerGebruiken = React.lazy(() => import('./pages/BlogPostSqueezePageWanneerGebruiken'));
const BlogPostLookerStudioMarketingrapporten = React.lazy(() => import('./pages/BlogPostLookerStudioMarketingrapporten'));
const BlogPostOfflineConversiesOnlineAdvertenties = React.lazy(() => import('./pages/BlogPostOfflineConversiesOnlineAdvertenties'));
const BlogPostMarketingDashboardEchtNuttig = React.lazy(() => import('./pages/BlogPostMarketingDashboardEchtNuttig'));
const BlogPostMaakContentstrategieNul = React.lazy(() => import('./pages/BlogPostMaakContentstrategieNul'));
const BlogPostUserGeneratedContentKlantenContentmakers = React.lazy(() => import('./pages/BlogPostUserGeneratedContentKlantenContentmakers'));
const BlogPostSchrijfContentAutoriteitUitstraalt = React.lazy(() => import('./pages/BlogPostSchrijfContentAutoriteitUitstraalt'));
const BlogPostVerschilTussenSeoSea = React.lazy(() => import('./pages/BlogPostVerschilTussenSeoSea'));
const BlogPostWerktAlgoritmeGoogle2026 = React.lazy(() => import('./pages/BlogPostWerktAlgoritmeGoogle2026'));
const BlogPostPerformanceMarketingVerschiltTraditioneleMarketing = React.lazy(() => import('./pages/BlogPostPerformanceMarketingVerschiltTraditioneleMarketing'));
const BlogPostGebruikNeuromarketingAdvertenties = React.lazy(() => import('./pages/BlogPostGebruikNeuromarketingAdvertenties'));
const BlogPostCustomerJourneyUitgelegdOnbekendeKlant = React.lazy(() => import('./pages/BlogPostCustomerJourneyUitgelegdOnbekendeKlant'));
const BlogPostMarketingFunnelVsFlywheelVerschil = React.lazy(() => import('./pages/BlogPostMarketingFunnelVsFlywheelVerschil'));
const BlogPostBuyerPersonasMarketingcampagnes = React.lazy(() => import('./pages/BlogPostBuyerPersonasMarketingcampagnes'));
const BlogPostCplVsCpaVsRoas = React.lazy(() => import('./pages/BlogPostCplVsCpaVsRoas'));
const BlogPostBesteMarketingToolsMkb2026 = React.lazy(() => import('./pages/BlogPostBesteMarketingToolsMkb2026'));
const BlogPostGoogleTrendsMarketingbeslissingen = React.lazy(() => import('./pages/BlogPostGoogleTrendsMarketingbeslissingen'));
const BlogPostBouwVertrouwenNieuweWebsiteBezoekers = React.lazy(() => import('./pages/BlogPostBouwVertrouwenNieuweWebsiteBezoekers'));
const BlogPostMaakMarketingplan7Stappen = React.lazy(() => import('./pages/BlogPostMaakMarketingplan7Stappen'));
const BlogPostRemarketingMeerdereKanalen = React.lazy(() => import('./pages/BlogPostRemarketingMeerdereKanalen'));
const BlogPostZeroClickSearchesStrategie = React.lazy(() => import('./pages/BlogPostZeroClickSearchesStrategie'));
const BlogPostKlantdataBetereAdvertenties = React.lazy(() => import('./pages/BlogPostKlantdataBetereAdvertenties'));
const BlogPostMarketingKpisWekelijksBijhouden = React.lazy(() => import('./pages/BlogPostMarketingKpisWekelijksBijhouden'));
const BlogPostLeadopvolgingAutomatiseren = React.lazy(() => import('./pages/BlogPostLeadopvolgingAutomatiseren'));
const BlogPostKlantloyaliteitMeerOmzet = React.lazy(() => import('./pages/BlogPostKlantloyaliteitMeerOmzet'));
const BlogPostPsychologieEffectieveAdvertenties = React.lazy(() => import('./pages/BlogPostPsychologieEffectieveAdvertenties'));
const BlogPostStorytellingMarketingcampagnes = React.lazy(() => import('./pages/BlogPostStorytellingMarketingcampagnes'));
const BlogPostDarkSocialMeten = React.lazy(() => import('./pages/BlogPostDarkSocialMeten'));
const BlogPostKlantinterviewsBetereMarketing = React.lazy(() => import('./pages/BlogPostKlantinterviewsBetereMarketing'));
const BlogPostNpsMetenVerbeteren = React.lazy(() => import('./pages/BlogPostNpsMetenVerbeteren'));
const BlogPostDynamicCreativeOptimizationMetaAds = React.lazy(() => import('./pages/BlogPostDynamicCreativeOptimizationMetaAds'));
const BlogPostMetaAdsVsGoogleAds = React.lazy(() => import('./pages/BlogPostMetaAdsVsGoogleAds'));
const BlogPostMetaBusinessSuiteVsAdsManager = React.lazy(() => import('./pages/BlogPostMetaBusinessSuiteVsAdsManager'));
const BlogPostCustomAudiencesMetaAdsSegmenteren = React.lazy(() => import('./pages/BlogPostCustomAudiencesMetaAdsSegmenteren'));
const BlogPostMetaAdsEcommerceStrategieFases = React.lazy(() => import('./pages/BlogPostMetaAdsEcommerceStrategieFases'));
const BlogPostBroadTargetingMetaAds2026 = React.lazy(() => import('./pages/BlogPostBroadTargetingMetaAds2026'));
const BlogPostLinkedinAdsUitbestedenB2bResultaten = React.lazy(() => import('./pages/BlogPostLinkedinAdsUitbestedenB2bResultaten'));
const BlogPostLinkedinAdsItBedrijvenSoftwareLeads = React.lazy(() => import('./pages/BlogPostLinkedinAdsItBedrijvenSoftwareLeads'));
const BlogPostAccountBasedMarketingLinkedinAds = React.lazy(() => import('./pages/BlogPostAccountBasedMarketingLinkedinAds'));
const BlogPostLinkedinAdsTargetingBeslissersBereiken = React.lazy(() => import('./pages/BlogPostLinkedinAdsTargetingBeslissersBereiken'));
const BlogPostLinkedinAlgoritmeAdvertentiesUitleg = React.lazy(() => import('./pages/BlogPostLinkedinAlgoritmeAdvertentiesUitleg'));
const BlogPostLinkedinAdsWebinarAanmeldingen = React.lazy(() => import('./pages/BlogPostLinkedinAdsWebinarAanmeldingen'));
const BlogPostLinkedinRetargetingCampagneOpzetten = React.lazy(() => import('./pages/BlogPostLinkedinRetargetingCampagneOpzetten'));
const BlogPostLinkedinAdsFrequentiecapAdvertentiemoeheid = React.lazy(() => import('./pages/BlogPostLinkedinAdsFrequentiecapAdvertentiemoeheid'));
const BlogPostLinkedinInsightTagCorrectInstellen = React.lazy(() => import('./pages/BlogPostLinkedinInsightTagCorrectInstellen'));
const BlogPostLinkedinAdsKpiResultatenMeten = React.lazy(() => import('./pages/BlogPostLinkedinAdsKpiResultatenMeten'));
const BlogPostLinkedinAdsFormatenVergelijking = React.lazy(() => import('./pages/BlogPostLinkedinAdsFormatenVergelijking'));
const BlogPostTiktokAdsUitbestedenWatWeten = React.lazy(() => import('./pages/BlogPostTiktokAdsUitbestedenWatWeten'));
const BlogPostTiktokCreatorKiezenAdvertenties = React.lazy(() => import('./pages/BlogPostTiktokCreatorKiezenAdvertenties'));
const BlogPostTiktokSparkAdsOrganischeContent = React.lazy(() => import('./pages/BlogPostTiktokSparkAdsOrganischeContent'));
const BlogPostTiktokShoppingAdsEcommerce = React.lazy(() => import('./pages/BlogPostTiktokShoppingAdsEcommerce'));
const BlogPostTiktokInFeedAdsVsTopviewVergelijking = React.lazy(() => import('./pages/BlogPostTiktokInFeedAdsVsTopviewVergelijking'));
const BlogPostTiktokCreatorMarketplaceInfluencersAdvertenties = React.lazy(() => import('./pages/BlogPostTiktokCreatorMarketplaceInfluencersAdvertenties'));
const BlogPostTiktokAdsRapportageStatistieken = React.lazy(() => import('./pages/BlogPostTiktokAdsRapportageStatistieken'));
const BlogPostTiktokAdvertentiescriptConverteert = React.lazy(() => import('./pages/BlogPostTiktokAdvertentiescriptConverteert'));
const BlogPostTiktokAdsWebshopZichtbaarheidVerkoop = React.lazy(() => import('./pages/BlogPostTiktokAdsWebshopZichtbaarheidVerkoop'));
const BlogPostTiktokAdverterenTrends2026 = React.lazy(() => import('./pages/BlogPostTiktokAdverterenTrends2026'));
const BlogPostTiktokLeadGenerationCampagne = React.lazy(() => import('./pages/BlogPostTiktokLeadGenerationCampagne'));
const BlogPostMetaAdsLeadgeneratie = React.lazy(() => import('./pages/BlogPostMetaAdsLeadgeneratie'));
const BlogPostContentMarketingStrategieOpzetten = React.lazy(() => import('./pages/BlogPostContentMarketingStrategieOpzetten'));
const BlogPostEvergreenContentVsActueleContent = React.lazy(() => import('./pages/BlogPostEvergreenContentVsActueleContent'));
const BlogPostContentkalenderMakenVolhouden = React.lazy(() => import('./pages/BlogPostContentkalenderMakenVolhouden'));
const BlogPostContentRepurposingAcrossKanalen = React.lazy(() => import('./pages/BlogPostContentRepurposingAcrossKanalen'));
const BlogPostEmailNieuwsbriefVsSocialMedia = React.lazy(() => import('./pages/BlogPostEmailNieuwsbriefVsSocialMedia'));
const BlogPostVideoContentStrategieBedrijven = React.lazy(() => import('./pages/BlogPostVideoContentStrategieBedrijven'));
const BlogPostUserGeneratedContentMarketing = React.lazy(() => import('./pages/BlogPostUserGeneratedContentMarketing'));
const BlogPostInfographicsMakenContentStrategie = React.lazy(() => import('./pages/BlogPostInfographicsMakenContentStrategie'));
const BlogPostThoughtLeadershipContentExpertWorden = React.lazy(() => import('./pages/BlogPostThoughtLeadershipContentExpertWorden'));
const BlogPostSeoCopywritingSchrijvenGoogleLezer = React.lazy(() => import('./pages/BlogPostSeoCopywritingSchrijvenGoogleLezer'));
const BlogPostPillarPagesTopicClustersAutoriteit = React.lazy(() => import('./pages/BlogPostPillarPagesTopicClustersAutoriteit'));
const BlogPostContentMarketingSuccesMetenKpi = React.lazy(() => import('./pages/BlogPostContentMarketingSuccesMetenKpi'));
const BlogPostGoogleTagManagerVsHardcodedTags = React.lazy(() => import('./pages/BlogPostGoogleTagManagerVsHardcodedTags'));
const BlogPostContentAuditUitvoerenGids = React.lazy(() => import('./pages/BlogPostContentAuditUitvoerenGids'));
const BlogPostSchrijvenVoorAiZoekmachinesGeciteerd = React.lazy(() => import('./pages/BlogPostSchrijvenVoorAiZoekmachinesGeciteerd'));
const BlogPostGoogleTagManagerTriggersVariabelenInstellen = React.lazy(() => import('./pages/BlogPostGoogleTagManagerTriggersVariabelenInstellen'));
const BlogPostMarketingMixModelingGebruik = React.lazy(() => import('./pages/BlogPostMarketingMixModelingGebruik'));
const BlogPostMaakAangepastGa4RapportBusiness = React.lazy(() => import('./pages/BlogPostMaakAangepastGa4RapportBusiness'));
const BlogPostConversiewaardenInstellenGoogleAds = React.lazy(() => import('./pages/BlogPostConversiewaardenInstellenGoogleAds'));
const BlogPostHeatmapsSessieOpnamesInzichten = React.lazy(() => import('./pages/BlogPostHeatmapsSessieOpnamesInzichten'));
const BlogPostGa4ConversiedoelInstellenHandleiding = React.lazy(() => import('./pages/BlogPostGa4ConversiedoelInstellenHandleiding'));
const BlogPostConsentModeV2VeranderingenMarketeers = React.lazy(() => import('./pages/BlogPostConsentModeV2VeranderingenMarketeers'));
const BlogPostMicroConversiesTrackenStappen = React.lazy(() => import('./pages/BlogPostMicroConversiesTrackenStappen'));
const BlogPostFirstPartyDataStrategieOpbouwen = React.lazy(() => import('./pages/BlogPostFirstPartyDataStrategieOpbouwen'));
const BlogPostHeadlineLandingspaginaSchrijvenOvertuigend = React.lazy(() => import('./pages/BlogPostHeadlineLandingspaginaSchrijvenOvertuigend'));
const BlogPostLandingspaginaStructuurConverterenElementen = React.lazy(() => import('./pages/BlogPostLandingspaginaStructuurConverterenElementen'));
const BlogPostAbTestenLandingspaginaStapVoorStap = React.lazy(() => import('./pages/BlogPostAbTestenLandingspaginaStapVoorStap'));
const BlogPostCtaKnopLandingspaginaKleurTekstPositie = React.lazy(() => import('./pages/BlogPostCtaKnopLandingspaginaKleurTekstPositie'));
const BlogPostLandingspaginaLaadtijdVerbeterenConversies = React.lazy(() => import('./pages/BlogPostLandingspaginaLaadtijdVerbeterenConversies'));
const BlogPostSocialProofLandingspaginaTrustSignals = React.lazy(() => import('./pages/BlogPostSocialProofLandingspaginaTrustSignals'));
const BlogPostLandingspaginaVsHomepageVerschil = React.lazy(() => import('./pages/BlogPostLandingspaginaVsHomepageVerschil'));
const BlogPostLandingspaginaGoogleAdsAansluiting = React.lazy(() => import('./pages/BlogPostLandingspaginaGoogleAdsAansluiting'));
const BlogPostGoogleAdsLokaleBedrijvenLocatieExtensies = React.lazy(() => import('./pages/BlogPostGoogleAdsLokaleBedrijvenLocatieExtensies'));
const BlogPostGoogleAdsKwaliteitsscoreUitlegBelang = React.lazy(() => import('./pages/BlogPostGoogleAdsKwaliteitsscoreUitlegBelang'));
const BlogPostGoogleAdsBodstrategieHandmatigAutomatisch = React.lazy(() => import('./pages/BlogPostGoogleAdsBodstrategieHandmatigAutomatisch'));
const BlogPostGoogleShoppingAdsInstellenWebshop = React.lazy(() => import('./pages/BlogPostGoogleShoppingAdsInstellenWebshop'));
const BlogPostGoogleAdsDienstverlenersStrategie = React.lazy(() => import('./pages/BlogPostGoogleAdsDienstverlenersStrategie'));
const BlogPostGeoUitbestedenBureauInschakelen = React.lazy(() => import('./pages/BlogPostGeoUitbestedenBureauInschakelen'));
const BlogPostEeatGeoAiZoekmachinesExpertise = React.lazy(() => import('./pages/BlogPostEeatGeoAiZoekmachinesExpertise'));
const BlogPostStructuredDataSchemaMarkupGeo = React.lazy(() => import('./pages/BlogPostStructuredDataSchemaMarkupGeo'));
const BlogPostFaqContentSchrijvenAiGeciteerd = React.lazy(() => import('./pages/BlogPostFaqContentSchrijvenAiGeciteerd'));
const BlogPostBrandMentionsGeoVermeldWorden = React.lazy(() => import('./pages/BlogPostBrandMentionsGeoVermeldWorden'));
const BlogPostGeoSuccesMetenToolsMetrics = React.lazy(() => import('./pages/BlogPostGeoSuccesMetenToolsMetrics'));
const BlogPostKlantpersonasMakenDoelgroepbeschrijving = React.lazy(() => import('./pages/BlogPostKlantpersonasMakenDoelgroepbeschrijving'));
const BlogPostGoogleAdsEvenementLanceringPromoten = React.lazy(() => import('./pages/BlogPostGoogleAdsEvenementLanceringPromoten'));
const BlogPostTopicalAuthorityDiepgangBeterWerkt = React.lazy(() => import('./pages/BlogPostTopicalAuthorityDiepgangBeterWerkt'));
const BlogPostEntitySeoGoogleDenktEntiteiten = React.lazy(() => import('./pages/BlogPostEntitySeoGoogleDenktEntiteiten'));
const BlogPostRichSnippetsValZoekresultaten = React.lazy(() => import('./pages/BlogPostRichSnippetsValZoekresultaten'));
const BlogPostStructuredDataVsRichSnippets = React.lazy(() => import('./pages/BlogPostStructuredDataVsRichSnippets'));
const BlogPostSnelCrawltGoogleWebsite = React.lazy(() => import('./pages/BlogPostSnelCrawltGoogleWebsite'));
const BlogPostWebCrawlerUitgelegdGoogleSite = React.lazy(() => import('./pages/BlogPostWebCrawlerUitgelegdGoogleSite'));
const BlogPostCanonicalTagsGebruik = React.lazy(() => import('./pages/BlogPostCanonicalTagsGebruik'));
const BlogPostControleerWebsiteSeoVriendelijk = React.lazy(() => import('./pages/BlogPostControleerWebsiteSeoVriendelijk'));
const BlogPostPagespeedVerbeterenLaadtWebsiteSneller = React.lazy(() => import('./pages/BlogPostPagespeedVerbeterenLaadtWebsiteSneller'));
const BlogPostDuplicateContentVoorkomen = React.lazy(() => import('./pages/BlogPostDuplicateContentVoorkomen'));
const BlogPostBrokenLinksOpsporenRepareren = React.lazy(() => import('./pages/BlogPostBrokenLinksOpsporenRepareren'));
const BlogPostSeoChecklistBeginners15Dingen = React.lazy(() => import('./pages/BlogPostSeoChecklistBeginners15Dingen'));
const BlogPostContentClusterOpbouwen = React.lazy(() => import('./pages/BlogPostContentClusterOpbouwen'));
const BlogPostContentClustersVsTraditioneleSeo = React.lazy(() => import('./pages/BlogPostContentClustersVsTraditioneleSeo'));
const BlogPostSeoContentAudit = React.lazy(() => import('./pages/BlogPostSeoContentAudit'));
const BlogPostContentPruningVerouderdeContentVerwijderen = React.lazy(() => import('./pages/BlogPostContentPruningVerouderdeContentVerwijderen'));
const BlogPostSeoStrategieOpbouwenVanafNul = React.lazy(() => import('./pages/BlogPostSeoStrategieOpbouwenVanafNul'));
const BlogPostVeelgemaakteFoutenZoekwoordenonderzoek = React.lazy(() => import('./pages/BlogPostVeelgemaakteFoutenZoekwoordenonderzoek'));
const BlogPostZoekintentieBasisGoedeSeoContent = React.lazy(() => import('./pages/BlogPostZoekintentieBasisGoedeSeoContent'));
const BlogPostIdentificeerZoekintentieAchterKeyword = React.lazy(() => import('./pages/BlogPostIdentificeerZoekintentieAchterKeyword'));
const BlogPostBrandedZoekvolumeMetenBekendMerk = React.lazy(() => import('./pages/BlogPostBrandedZoekvolumeMetenBekendMerk'));
const BlogPostVindOngelinkteMerkvermeldingen = React.lazy(() => import('./pages/BlogPostVindOngelinkteMerkvermeldingen'));
const BlogPostBacklinksVsInterneLinksWaardevoller = React.lazy(() => import('./pages/BlogPostBacklinksVsInterneLinksWaardevoller'));
const BlogPostStrategieenKwalitatieveBacklinks = React.lazy(() => import('./pages/BlogPostStrategieenKwalitatieveBacklinks'));
const BlogPostHoeLangDuurtLinkbuildingResultaat = React.lazy(() => import('./pages/BlogPostHoeLangDuurtLinkbuildingResultaat'));
const BlogPostSpammyLinksHerkennenVerwijderen = React.lazy(() => import('./pages/BlogPostSpammyLinksHerkennenVerwijderen'));
const BlogPostVerschillendeSoortenBacklinksUitgelegd = React.lazy(() => import('./pages/BlogPostVerschillendeSoortenBacklinksUitgelegd'));
const BlogPostGastbloggenSeoLoont = React.lazy(() => import('./pages/BlogPostGastbloggenSeoLoont'));
const BlogPostDigitalPrSeoScoorBacklinks = React.lazy(() => import('./pages/BlogPostDigitalPrSeoScoorBacklinks'));
const BlogPostSocialMediaBijdraagtOffPage = React.lazy(() => import('./pages/BlogPostSocialMediaBijdraagtOffPage'));
const BlogPostSeoWebshops10BelangrijksteRegels = React.lazy(() => import('./pages/BlogPostSeoWebshops10BelangrijksteRegels'));
const BlogPostVerlorenOrganischVerkeerTerugwinnenGoogleUpdate = React.lazy(() => import('./pages/BlogPostVerlorenOrganischVerkeerTerugwinnenGoogleUpdate'));
const BlogPostTiktokRetargetingVerlorenBezoekersTerugwinnen = React.lazy(() => import('./pages/BlogPostTiktokRetargetingVerlorenBezoekersTerugwinnen'));
const BlogPostUgcTiktokAdsAuthentiekeAdvertenties = React.lazy(() => import('./pages/BlogPostUgcTiktokAdsAuthentiekeAdvertenties'));
const BlogPostRankPerplexityAi = React.lazy(() => import('./pages/BlogPostRankPerplexityAi'));
const BlogPostAiZoekstrategieVeranderen2026 = React.lazy(() => import('./pages/BlogPostAiZoekstrategieVeranderen2026'));
const BlogPostAiContentVertrouwen = React.lazy(() => import('./pages/BlogPostAiContentVertrouwen'));
const BlogPostReviewsLogosLandingspagina = React.lazy(() => import('./pages/BlogPostReviewsLogosLandingspagina'));
const BlogPostFormulierenLandingspaginasSimpelEffectief = React.lazy(() => import('./pages/BlogPostFormulierenLandingspaginasSimpelEffectief'));
const BlogPostLandingspaginaTestenWeinigVerkeer = React.lazy(() => import('./pages/BlogPostLandingspaginaTestenWeinigVerkeer'));
const BlogPostKoppenLandingspaginaMeerKlikken = React.lazy(() => import('./pages/BlogPostKoppenLandingspaginaMeerKlikken'));
const BlogPostGeenContentInspiratieTips = React.lazy(() => import('./pages/BlogPostGeenContentInspiratieTips'));
const BlogPostMetaAdsCoachesTrainersLeads = React.lazy(() => import('./pages/BlogPostMetaAdsCoachesTrainersLeads'));
const BlogPostConcurrentieanalyseOnlineCheckConcurrent = React.lazy(() => import('./pages/BlogPostConcurrentieanalyseOnlineCheckConcurrent'));
const BlogPostLinkGoogleAdsGoogleAnalytics = React.lazy(() => import('./pages/BlogPostLinkGoogleAdsGoogleAnalytics'));
const BlogPostCallOnlyCampagnesGoogleAds = React.lazy(() => import('./pages/BlogPostCallOnlyCampagnesGoogleAds'));
const BlogPostGoedeConversieratioGoogleAds = React.lazy(() => import('./pages/BlogPostGoedeConversieratioGoogleAds'));
const BlogPostGeoTargetingGoogleAds = React.lazy(() => import('./pages/BlogPostGeoTargetingGoogleAds'));
const BlogPostConcurrentendataSeoVerbeteren = React.lazy(() => import('./pages/BlogPostConcurrentendataSeoVerbeteren'));
const BlogPostSeoRankingFactorenVaakGemist = React.lazy(() => import('./pages/BlogPostSeoRankingFactorenVaakGemist'));
const BlogPostSemrushVsAhrefsSeoTool = React.lazy(() => import('./pages/BlogPostSemrushVsAhrefsSeoTool'));
const BlogPostVerbeterSeoNieuweWebsite = React.lazy(() => import('./pages/BlogPostVerbeterSeoNieuweWebsite'));
const BlogPostLlmstxtZouWebsiteHebben = React.lazy(() => import('./pages/BlogPostLlmstxtZouWebsiteHebben'));
const BlogPostVerschilTussenGeoTraditioneleSeo = React.lazy(() => import('./pages/BlogPostVerschilTussenGeoTraditioneleSeo'));
const BlogPostHergebruikBestaandeContentMeerdereKanalen = React.lazy(() => import('./pages/BlogPostHergebruikBestaandeContentMeerdereKanalen'));
const BlogPostBouwMaillijstContentMarketing = React.lazy(() => import('./pages/BlogPostBouwMaillijstContentMarketing'));
const BlogPostSchrijfOvertuigendeAdvertentieteksten = React.lazy(() => import('./pages/BlogPostSchrijfOvertuigendeAdvertentieteksten'));
const BlogPostDalendOrganischBereikSocialMedia = React.lazy(() => import('./pages/BlogPostDalendOrganischBereikSocialMedia'));
const BlogPostVideoAdvertentiesMetaFormatsSpecs = React.lazy(() => import('./pages/BlogPostVideoAdvertentiesMetaFormatsSpecs'));
const BlogPostCatalogusadvertentiesMetaAdsWebshop = React.lazy(() => import('./pages/BlogPostCatalogusadvertentiesMetaAdsWebshop'));
const BlogPostChatgptAdsVsGoogleAdsVsMetaAds = React.lazy(() => import('./pages/BlogPostChatgptAdsVsGoogleAdsVsMetaAds'));
const BlogPostChatgptAdsUitbestedenBureau = React.lazy(() => import('./pages/BlogPostChatgptAdsUitbestedenBureau'));
const BlogPostAiAdsStrategie2026GoogleMetaChatgpt = React.lazy(() => import('./pages/BlogPostAiAdsStrategie2026GoogleMetaChatgpt'));
const BlogPostChatgptAdsConversietrackingAttributie = React.lazy(() => import('./pages/BlogPostChatgptAdsConversietrackingAttributie'));
const BlogPostChatgptAdsAdvertentietekstenConverteren = React.lazy(() => import('./pages/BlogPostChatgptAdsAdvertentietekstenConverteren'));
const BlogPostChatgptAdsLokaleBedrijvenMkb = React.lazy(() => import('./pages/BlogPostChatgptAdsLokaleBedrijvenMkb'));
const BlogPostChatgptAdsB2bLeadgeneratie = React.lazy(() => import('./pages/BlogPostChatgptAdsB2bLeadgeneratie'));
const BlogPostChatgptAdsKostenCpcCpmBudget = React.lazy(() => import('./pages/BlogPostChatgptAdsKostenCpcCpmBudget'));
const BlogPostAdverterenChatgptEersteCampagne = React.lazy(() => import('./pages/BlogPostAdverterenChatgptEersteCampagne'));
const BlogPostChatgptAdsTargetingDoelgroepOpties = React.lazy(() => import('./pages/BlogPostChatgptAdsTargetingDoelgroepOpties'));
const BlogPostChatgptAdsEcommerceProductadvertenties = React.lazy(() => import('./pages/BlogPostChatgptAdsEcommerceProductadvertenties'));
const BlogPostMetaAdsConversieCampagneOpzetten = React.lazy(() => import('./pages/BlogPostMetaAdsConversieCampagneOpzetten'));
const BlogPostPasContentstrategieAiZoekgedrag = React.lazy(() => import('./pages/BlogPostPasContentstrategieAiZoekgedrag'));
const BlogPostAiSystemenWebsiteInhoudBegrijpen = React.lazy(() => import('./pages/BlogPostAiSystemenWebsiteInhoudBegrijpen'));
const BlogPostGeoVriendelijkeBlogposts = React.lazy(() => import('./pages/BlogPostGeoVriendelijkeBlogposts'));

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Helmet>
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Empowers",
            "url": "https://www.empowers.nl",
            "logo": "https://www.empowers.nl/empowers-logo-color.svg",
            "email": "info@empowers.nl",
            "description": "Empowers is een online marketingbureau gespecialiseerd in Google Ads, Meta Ads, LinkedIn Ads, TikTok Ads, SEO en GEO voor MKB-bedrijven en webshops in heel Nederland.",
            "areaServed": {
              "@type": "Country",
              "name": "Nederland"
            },
            "knowsAbout": ["Google Ads", "Meta Ads", "LinkedIn Ads", "TikTok Ads", "SEO", "GEO", "Generative Engine Optimization", "Online Marketing", "Performance Marketing"]
          }`}
        </script>
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Empowers",
            "url": "https://www.empowers.nl",
            "description": "Advertenties die groeien. Resultaten die tellen. Empowers verzorgt Google Ads, Meta Ads, SEO en GEO voor bedrijven in heel Nederland.",
            "inLanguage": "nl-NL",
            "publisher": {
              "@type": "Organization",
              "name": "Empowers",
              "url": "https://www.empowers.nl"
            }
          }`}
        </script>
        <meta property="og:site_name" content="Empowers" />
        <meta property="og:locale" content="nl_NL" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@empowersnl" />
      </Helmet>
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/diensten" element={<Diensten />} />
          <Route path="/over-ons" element={<About />} />
          <Route path="/nieuws" element={<Nieuws />} />
          {/* Old /blog/ routes → redirect naar /blogs/ (met s) */}
          <Route path="/blog/wat-is-geo-generative-engine-optimization" element={<Navigate to="/blogs/geo/wat-is-geo-generative-engine-optimization" replace />} />
          <Route path="/blog/waarom-meta-ads-niet-converteren" element={<Navigate to="/blogs/social-ads/waarom-meta-ads-niet-converteren" replace />} />
          <Route path="/blog/tiktok-ads-voor-bedrijven" element={<Navigate to="/blogs/social-ads/tiktok-ads-voor-bedrijven" replace />} />
          <Route path="/blog/marketing-tracking-conversies-meten" element={<Navigate to="/blogs/tracking/marketing-tracking-conversies-meten" replace />} />
          {/* New category-based blog routes (7 categorieën) */}
          <Route path="/blogs/geo/wat-is-geo-generative-engine-optimization" element={<BlogPostGeo />} />
          <Route path="/blogs/social-ads/waarom-meta-ads-niet-converteren" element={<BlogPostMetaAds />} />
          <Route path="/blogs/social-ads/tiktok-ads-voor-bedrijven" element={<BlogPostTikTokAds />} />
          <Route path="/blogs/tracking/marketing-tracking-conversies-meten" element={<BlogPostTracking />} />
          <Route path="/blogs/seo/seo-voor-mkb-google-positie-verbeteren" element={<BlogPostSeo />} />
          <Route path="/blogs/google-ads/google-ads-voor-mkb-campagne-instellen" element={<BlogPostGoogleAds />} />
          <Route path="/blogs/strategie/online-marketing-strategie-mkb" element={<BlogPostStrategie />} />
          <Route path="/blogs/strategie/online-marketing-strategie-b2b-vs-b2c" element={<BlogPostOnlineMarketingStrategieB2bVsB2c />} />
          <Route path="/blogs/algemeen/zelf-adverteren-of-uitbesteden" element={<BlogPostAlgemeen />} />
          <Route path="/blogs/google-ads/waarom-google-ads-klikken-converteren" element={<BlogPostWaaromGoogleAdsKlikkenConverteren />} />
          <Route path="/blogs/algemeen/google-ads-vs-seo-werkt" element={<BlogPostGoogleAdsVsSeoWerkt />} />
          <Route path="/blogs/geo/optimaliseer-content-google-ai-overviews" element={<BlogPostOptimaliseerContentGoogleAiOverviews />} />
          <Route path="/blogs/seo/verbeteren-google-ai-overviews-ctr" element={<BlogPostVerbeterenGoogleAiOverviewsCtr />} />
          <Route path="/blogs/google-ads/schrijf-betere-google-ads-ai" element={<BlogPostSchrijfBetereGoogleAdsAi />} />
          <Route path="/blogs/social-ads/lookalike-audiences-meta-ads-gids" element={<BlogPostLookalikeAudiencesMetaAdsGids />} />
          <Route path="/blogs/geo/seo-strategie-vervangen-door-geo" element={<BlogPostSeoStrategieVervangenDoorGeo />} />
          <Route path="/blogs/tracking/utm-parameters-gebruiken-alle-marketingkanalen" element={<BlogPostUtmParametersGebruikenAlleMarketingkanalen />} />
          <Route path="/blogs/strategie/ai-digitale-marketing" element={<BlogPostAiDigitaleMarketing />} />
          <Route path="/blogs/algemeen/ai-marketingwereld-verandert-2025" element={<BlogPostAiMarketingwereldVerandert2025 />} />
          <Route path="/blogs/seo/lang-duurt-seo-realistische-verwachtingen" element={<BlogPostHoeLangDuurtSeo />} />
          <Route path="/blogs/google-ads/google-ads-uitbesteden-wanneer-zelf" element={<BlogPostGoogleAdsUitbesteden />} />
          <Route path="/blogs/social-ads/meta-ads-2025-werkt-na" element={<BlogPostMetaAds2025Privacywijzigingen />} />
          <Route path="/blogs/social-ads/meta-ads-2026-werkt-na" element={<Navigate to="/blogs/social-ads/meta-ads-2025-werkt-na" replace />} />
          <Route path="/blogs/geo/chatgpt-bedrijf-aanbeveelt" element={<BlogPostChatgptBedrijfAanbeveelt />} />
          <Route path="/blogs/tracking/google-tag-manager-beginners" element={<BlogPostGoogleTagManagerBeginners />} />
          <Route path="/blogs/strategie/goede-conversieratio-benchmarks-per-branche" element={<BlogPostConversieratioBenchmarksPerBranche />} />
          <Route path="/blogs/algemeen/online-marketing-bureau" element={<BlogPostOnlineMarketingBureau />} />
          <Route path="/blogs/social-ads/facebook-vs-instagram-adverteren-welk" element={<BlogPostFacebookVsInstagramAdverteren />} />
          <Route path="/blogs/social-ads/meta-pixel-instellen-stap-stap" element={<BlogPostMetaPixelInstellen />} />
          <Route path="/blogs/seo/technische-seo-checklist-2025-website" element={<BlogPostTechnischeSeoChecklist />} />
          <Route path="/blogs/seo/technische-seo-audit" element={<BlogPostTechnischeSeoAudit />} />
          <Route path="/blogs/geo/geo-vs-seo-verschil-heb" element={<BlogPostGeoVsSeo />} />
          <Route path="/blogs/google-ads/sea-uitbesteden-weten-voordat-kiest" element={<BlogPostSeaUitbesteden />} />
          <Route path="/blogs/google-ads/sea-uitbesteden-freelancer-of-bureau" element={<BlogPostSeaUitbestedenFreelancerOfBureau />} />
          <Route path="/blogs/seo/zoekmachine-optimalisatie-bureau-resultaten-wanneer" element={<BlogPostZoekmachineOptimalisatieBureauResultatenWanneer />} />
          <Route path="/blogs/google-ads/google-ads-specialist-checken-goed-werk" element={<BlogPostGoogleAdsSpecialistCheckenGoedWerk />} />
          <Route path="/blogs/google-ads/google-ads-bureau-resultaten-rendement" element={<BlogPostGoogleAdsBureauResultatenRendement />} />
          <Route path="/blogs/google-ads/google-ads-bureau-wisselen-zonder-dataverlies" element={<BlogPostGoogleAdsBureauWisselenZonderDataverlies />} />
          <Route path="/blogs/geo/generative-engine-optimization-tools-2026" element={<BlogPostGenerativeEngineOptimizationTools2026 />} />
          <Route path="/blogs/geo/generative-engine-optimization-checklist" element={<BlogPostGenerativeEngineOptimizationChecklist />} />
          <Route path="/blogs/social-ads/social-media-adverteren-bureau-vs-freelancer" element={<BlogPostSocialMediaAdverterenBureauVsFreelancer />} />
          <Route path="/blogs/social-ads/social-media-adverteren-uitbesteden-webshop" element={<BlogPostSocialMediaAdverterenUitbestedenWebshop />} />
          <Route path="/blogs/algemeen/full-service-marketing-bureau-webshops" element={<BlogPostFullServiceMarketingBureauWebshops />} />
          <Route path="/blogs/algemeen/full-service-marketing-bureau-nederland-keuze" element={<BlogPostFullServiceMarketingBureauNederlandKeuze />} />
          <Route path="/blogs/geo/geo-optimalisatie-checklist-gevonden-ai" element={<BlogPostGeoOptimalisatieChecklist />} />
          <Route path="/blogs/geo/geo-optimalisatie-dienstverleners-chatgpt" element={<BlogPostGeoOptimalisatieDienstverleners />} />
          <Route path="/blogs/seo/xml-sitemap-heb-hem-nodig" element={<BlogPostXmlSitemapNodig />} />
          <Route path="/blogs/seo/robotstxt-uitgelegd-mag-mag-gecrawled" element={<BlogPostRobotstxtUitgelegd />} />
          <Route path="/blogs/seo/google-search-console-effectief" element={<BlogPostGoogleSearchConsoleEffectief />} />
          <Route path="/blogs/social-ads/linkedin-ads-budget-hoeveel-minimaal" element={<BlogPostLinkedinAdsBudgetMinimaal />} />
          <Route path="/blogs/social-ads/tiktok-trends-advertenties" element={<BlogPostTiktokTrendsAdvertenties />} />
          <Route path="/blogs/social-ads/meet-succes-tiktok-ads-campagne" element={<BlogPostMeetSuccesTiktokAds />} />
          <Route path="/blogs/seo/pagespeed-insights-gebruik" element={<BlogPostPagespeedInsightsGebruik />} />
          <Route path="/blogs/seo/interpreteer-seo-data-google-analytics" element={<BlogPostInterpreteerSeoDataGa4 />} />
          <Route path="/blogs/seo/verschil-tussen-domeinautoriteit-topical-authority" element={<BlogPostVerschilDomeinautoriteitTopicalAuthority />} />
          <Route path="/blogs/seo/google-ai-mode-werkt" element={<BlogPostGoogleAiModeWerkt />} />
          <Route path="/blogs/seo/beinvloeden-google-ai-overviews-lokale" element={<BlogPostBeinvloedenGoogleAiOverviewsLokale />} />
          <Route path="/blogs/geo/bouw-topische-autoriteit-betere-geo" element={<BlogPostBouwTopischeAutoriteitBetereGeo />} />
          <Route path="/blogs/geo/faq-secties-om-beter-gevonden" element={<BlogPostFaqSectiesOmBeterGevonden />} />
          <Route path="/blogs/geo/rol-geo-bouw-vertrouwen-ai" element={<BlogPostRolGeoBouwVertrouwenAi />} />
          <Route path="/blogs/geo/statistieken-data-om-ai-citaties" element={<BlogPostStatistiekenDataOmAiCitaties />} />
          <Route path="/blogs/geo/geo-e-commerce-word-aanbevolen-ai-shoppers" element={<BlogPostGeoEcommerceWordAanbevolenAiShoppers />} />
          <Route path="/blogs/geo/schema-markup-betere-ai-zichtbaarheid" element={<BlogPostSchemaMarkupBetereAiZichtbaarheid />} />
          <Route path="/blogs/strategie/social-proof-effectief-website" element={<BlogPostSocialProofEffectiefWebsite />} />
          <Route path="/blogs/strategie/pop-ups-landingspaginas-helpen-schaden" element={<BlogPostPopUpsLandingspaginasHelpenSchaden />} />
          <Route path="/blogs/strategie/optimaliseer-landingspagina-mobiel" element={<BlogPostOptimaliseerLandingspaginaMobiel />} />
          <Route path="/blogs/strategie/kleurpsychologie-landingspagina-conversie" element={<BlogPostKleurpsychologieLandingspaginaConversie />} />
          <Route path="/blogs/strategie/effectieve-bedankpagina-na-conversie" element={<BlogPostEffectieveBedankpaginaNaConversie />} />
          <Route path="/blogs/strategie/landingspagina-leadgeneratie-maximaliseer-aanmeldingen" element={<BlogPostLandingspaginaLeadgeneratieMaximaliseerAanmeldingen />} />
          <Route path="/blogs/strategie/squeeze-page-wanneer-gebruiken" element={<BlogPostSqueezePageWanneerGebruiken />} />
          <Route path="/blogs/tracking/google-looker-studio-marketingrapporten" element={<BlogPostLookerStudioMarketingrapporten />} />
          <Route path="/blogs/tracking/offline-conversies-online-advertenties" element={<BlogPostOfflineConversiesOnlineAdvertenties />} />
          <Route path="/blogs/tracking/marketing-dashboard-echt-nuttig" element={<BlogPostMarketingDashboardEchtNuttig />} />
          <Route path="/blogs/google-ads/google-ads-specialist-vinden-testen" element={<BlogPostGoogleAdsSpecialistVindenTesten />} />
          <Route path="/blogs/algemeen/b2b-marketing-bureau-vs-zelf" element={<BlogPostB2bMarketingBureauVsZelf />} />
          <Route path="/blogs/seo/ai-seo-2025-verandert-kunstmatige" element={<BlogPostAiSeo2025 />} />
          <Route path="/blogs/seo/seo-uitbesteden-zelf-eerlijk-antwoord" element={<BlogPostSeoUitbestedenZelfEerlijkAntwoord />} />
          <Route path="/blogs/algemeen/kies-juiste-online-marketing-bureau" element={<BlogPostKiesJuisteOnlineMarketingBureau />} />
          <Route path="/blogs/social-ads/meta-ads-uitbesteden-bureau-jou" element={<BlogPostMetaAdsUitbesteden />} />
          <Route path="/blogs/google-ads/smart-bidding-uitgelegd-wanneer-wanneer" element={<BlogPostSmartBiddingUitgelegd />} />
          <Route path="/blogs/seo/seo-marketing-bureau-kiezen-waar" element={<BlogPostSeoMarketingBureauKiezen />} />
          <Route path="/blogs/geo/ai-zoekmachines-vs-google-overal" element={<BlogPostAiZoekmachinesVsGoogle />} />
          <Route path="/blogs/social-ads/linkedin-ads-beginners-eerste-b2b" element={<BlogPostLinkedInAdsBeginners />} />
          <Route path="/blogs/social-ads/linkedin-adverteren-google-ads-werkt" element={<BlogPostLinkedInAdverterenGoogleAds />} />
          <Route path="/blogs/strategie/landingspagina-waarom-hij-anders-homepage" element={<BlogPostLandingspaginaWaaromAnders />} />
          <Route path="/blogs/strategie/landingspagina-schrijven-converteert" element={<BlogPostLandingspaginaSchrijvenConverteert />} />
          <Route path="/blogs/google-ads/ai-google-ads-advertentietekst-verbeteren" element={<BlogPostAiGoogleAdsAdvertentietekstVerbeteren />} />
          <Route path="/blogs/google-ads/long-tail-keywords-google-ads" element={<BlogPostLongTailKeywordsGoogleAds />} />
          <Route path="/blogs/google-ads/google-ads-quality-score-verhogen" element={<BlogPostGoogleAdsQualityScoreVerhogen />} />
          <Route path="/blogs/social-ads/retargeting-meta-ads-haal-verloren" element={<BlogPostRetargetingMetaAdsHaalVerloren />} />
          <Route path="/blogs/google-ads/meest-voorkomende-problemen-google-ads" element={<BlogPostMeestVoorkomendeProblemenGoogleAds />} />
          <Route path="/blogs/social-ads/winnende-meta-ads-video-2026" element={<BlogPostWinnendeMetaAdsVideo2026 />} />
          <Route path="/blogs/social-ads/linkedin-sponsored-content-vs-message" element={<BlogPostLinkedInSponsoredContentVsMessage />} />
          <Route path="/blogs/geo/content-structureren-ai" element={<BlogPostContentStructurerenAi />} />
          <Route path="/blogs/geo/content-structureren-ai-zoekmachines" element={<BlogPostContentStructurerenAiZoekmachines />} />
          <Route path="/blogs/google-ads/meet-roi-google-ads-campagne" element={<BlogPostMeetRoiGoogleAdsCampagne />} />
          <Route path="/blogs/google-ads/verlaag-cpc-google-ads-minder" element={<BlogPostVerlaagCpcGoogleAdsMinder />} />
          <Route path="/blogs/social-ads/tiktok-adverteren-viral-te-hoeven" element={<BlogPostTikTokAdverterenViralTeHoeven />} />
          <Route path="/blogs/social-ads/meta-ads-webshops-verhoog-omzet" element={<BlogPostMetaAdsWebshopsVerhoogOmzet />} />
          <Route path="/blogs/seo/off-page-seo" element={<BlogPostOffPageSeo />} />
          <Route path="/blogs/google-ads/negatieve-zoekwoorden-google-ads" element={<BlogPostNegatieveZoekwoordenGoogleAds />} />
          <Route path="/blogs/geo/schrijf-content-ai-tools-citeren" element={<BlogPostSchrijfContentAiToolsCiteren />} />
          <Route path="/blogs/geo/chatgpt-website-citeren" element={<BlogPostChatgptWebsiteCiteren />} />
          <Route path="/blogs/geo/ai-zoekmachines-bronnen" element={<BlogPostAiZoekmachinesBronnen />} />
          <Route path="/blogs/google-ads/google-ads-automatiseren-tijdwinst-kwaliteitsverlies" element={<BlogPostGoogleAdsAutomatiseren />} />
          <Route path="/blogs/google-ads/google-shopping-adverteren-campagne" element={<BlogPostGoogleShopping />} />
          <Route path="/blogs/seo/zoekwoordenonderzoek-2026-complete-gids" element={<BlogPostZoekwoordenonderzoek2026 />} />
          <Route path="/blogs/strategie/a-b-testen-beginners-verhoog" element={<BlogPostAbTestenBeginners />} />
          <Route path="/blogs/google-ads/google-ads-b2b-bereik-zakelijke" element={<BlogPostGoogleAdsB2b />} />
          <Route path="/blogs/google-ads/zoekintentie-targeten-google-ads-goed" element={<BlogPostZoekintentieGoogleAds />} />
          <Route path="/blogs/google-ads/google-ads-schalen-zonder-budget" element={<BlogPostGoogleAdsSchalen />} />
          <Route path="/blogs/social-ads/effectieve-meta-ads-funnel" element={<BlogPostMetaAdsFunnel />} />
          <Route path="/blogs/social-ads/conversie-api-meta-naast-pixel" element={<BlogPostConversieApiMeta />} />
          <Route path="/blogs/seo/ai-content-seo-werkt-meer" element={<BlogPostAiContentSeo />} />
          <Route path="/blogs/google-ads/google-ads-dienstenbedrijven-werkt-anders" element={<BlogPostGoogleAdsDienstenbedrijven />} />
          <Route path="/blogs/strategie/above-the-fold-waarom-eerste" element={<BlogPostAboveTheFold />} />
          <Route path="/blogs/seo/core-web-vitals-verbeteren-scoort" element={<BlogPostCoreWebVitalsVerbeteren />} />
          <Route path="/blogs/social-ads/linkedin-ads-uitbesteden-wanneer-moeite" element={<BlogPostLinkedInAdsUitbestedenWanneerMoeite />} />
          <Route path="/blogs/google-ads/google-ads-display-vs-search" element={<BlogPostGoogleAdsDisplayVsSearch />} />
          <Route path="/blogs/social-ads/tiktok-spark-ads-vs-reguliere" element={<BlogPostTikTokSparkAdsVsReguliere />} />
          <Route path="/blogs/google-ads/google-ads-lokale-bedrijven" element={<BlogPostGoogleAdsLokaleBedrijven />} />
          <Route path="/blogs/google-ads/schrijf-google-ads-advertentie-geklikt" element={<BlogPostSchrijfGoogleAdsAdvertentieGeklikt />} />
          <Route path="/blogs/google-ads/goede-ctr-google-ads-benchmarks" element={<BlogPostGoedeCtrGoogleAdsBenchmarks />} />
          <Route path="/blogs/social-ads/meta-ads-doelgroepen" element={<BlogPostMetaAdsDoelgroepenInstellen />} />
          <Route path="/blogs/seo/backlinks-opbouwen" element={<BlogPostBacklinksOpbouwen />} />
          <Route path="/blogs/google-ads/google-ads-commerce-verhoog-roas" element={<BlogPostGoogleAdsCommerceVerhoogRoas />} />
          <Route path="/blogs/google-ads/performance-max-google-ads-weten" element={<BlogPostPerformanceMaxGoogleAdsWeten />} />
          <Route path="/blogs/google-ads/google-ads-campagne-structuur" element={<BlogPostGoogleAdsCampagneStructuur />} />
          <Route path="/blogs/social-ads/linkedin-lead-gen-forms-waarom" element={<BlogPostLinkedInLeadGenFormsWaarom />} />
          <Route path="/blogs/google-ads/google-ads-extensies-altijd-gebruiken" element={<BlogPostGoogleAdsExtensies />} />
          <Route path="/blogs/seo/content-audit" element={<BlogPostContentAudit />} />
          <Route path="/blogs/social-ads/tiktok-ads-uitbesteden-bureau-jou" element={<BlogPostTiktokAdsUitbestedenBureau />} />
          <Route path="/blogs/google-ads/verlaag-google-ads-cpc-2026" element={<BlogPostVerlaagGoogleAdsCpc2026 />} />
          <Route path="/blogs/social-ads/advantage-shopping-campagnes" element={<BlogPostAdvantageShoppingCampagnes />} />
          <Route path="/blogs/social-ads/thought-leader-ads-linkedin-vergroot" element={<BlogPostThoughtLeaderAdsLinkedIn />} />
          <Route path="/blogs/social-ads/goede-roas-meta-ads-benchmarks" element={<BlogPostGoedeRoasMetaAdsBenchmarks />} />
          <Route path="/blogs/algemeen/full-service-marketing-bureau-specialist" element={<BlogPostFullServiceMarketingBureauSpecialist />} />
          <Route path="/blogs/geo/llm-zichtbaarheid-meten-ai-ziet" element={<BlogPostLlmZichtbaarheidMeten />} />
          <Route path="/blogs/social-ads/meta-ads-creative-testing-weet" element={<BlogPostMetaAdsCreativeTesting />} />
          <Route path="/blogs/seo/schema-markup-instelt" element={<BlogPostSchemaMarkup />} />
          <Route path="/blogs/strategie/cta-tekst-schrijven-mensen-aanzet" element={<BlogPostCtaTekstSchrijven />} />
          <Route path="/blogs/seo/lokale-seo-mkb-word-gevonden" element={<BlogPostLokaleSeoMkb />} />
          <Route path="/blogs/google-ads/responsive-search-ads-uitgelegd-effectief" element={<BlogPostResponsiveSearchAds />} />
          <Route path="/blogs/social-ads/meta-ads-ios-14-veranderd" element={<BlogPostMetaAdsIos14Veranderd />} />
          <Route path="/blogs/google-ads/youtube-adverteren-google-ads-werkt" element={<BlogPostYoutubeAdverterenGoogleAds />} />
          <Route path="/blogs/seo/semantische-seo-begrijpt-google-content" element={<BlogPostSemantischeSeo />} />
          <Route path="/blogs/google-ads/branded-vs-non-branded-campagnes" element={<BlogPostBrandedVsNonBrandedCampagnes />} />
          <Route path="/blogs/social-ads/meta-ads-catalog-producten-automatisch" element={<BlogPostMetaAdsCatalogProductenAutomatisch />} />
          <Route path="/blogs/google-ads/google-ads-rapportage-metrics-echt" element={<BlogPostGoogleAdsRapportageMetricsEcht />} />
          <Route path="/blogs/social-ads/instagram-adverteren-2026-complete-gids" element={<BlogPostInstagramAdverteren2026CompleteGids />} />
          <Route path="/blogs/social-ads/instagram-reels-advertenties-bereik-meer" element={<BlogPostInstagramReelsAdvertentiesBereikMeer />} />
          <Route path="/blogs/social-ads/instagram-stories-ads-converteren-formules" element={<BlogPostInstagramStoriesAdsConverterenFormules />} />
          <Route path="/blogs/social-ads/instagram-adverteren-kosten-cpm-budget-2026" element={<BlogPostInstagramAdverterenKostenCpmBudget2026 />} />
          <Route path="/blogs/social-ads/instagram-reels-ads-converteren-case-studies" element={<BlogPostInstagramReelsAdsConverterenCaseStudies />} />
          <Route path="/blogs/social-ads/instagram-ads-doelgroepen-lookalike-custom-advantage" element={<BlogPostInstagramAdsDoelgroepenLookalikeCustomAdvantage />} />
          <Route path="/blogs/social-ads/instagram-adverteren-webshops-shopping-aankoop" element={<BlogPostInstagramAdverterenWebshopsShoppingAankoop />} />
          <Route path="/blogs/social-ads/andromeda-algoritme-2026-instagram" element={<BlogPostAndromedaAlgoritme2026Instagram />} />
          <Route path="/blogs/social-ads/meta-ads-veiling-algoritme-uitleg" element={<BlogPostMetaAdsVeilingAlgoritme />} />
          <Route path="/blogs/google-ads/google-ads-beheer-checklist-bureau-controleren" element={<BlogPostGoogleAdsBeheerChecklistBureauControleren />} />
          <Route path="/blogs/social-ads/tiktok-adverteren-2026-complete-gids-beginners" element={<BlogPostTiktokAdverteren2026CompleteGidsBeginners />} />
          <Route path="/blogs/social-ads/meta-ads-campagnestructuur-bouw-goed" element={<BlogPostMetaAdsCampagnestructuur />} />
          <Route path="/blogs/tracking/attribution-modellen-uitgelegd-last-click" element={<BlogPostAttributionModellenLastClickDataDriven />} />
          <Route path="/blogs/social-ads/tiktok-pixel-instellen-stap-stap" element={<BlogPostTiktokPixelInstellen />} />
          <Route path="/blogs/algemeen/seo-dood-evolueert-2026" element={<BlogPostSeoDoodEvolueert2026 />} />
          <Route path="/blogs/social-ads/meta-ads-lokale-bedrijven-bereik" element={<BlogPostMetaAdsLokaleBedrijven />} />
          <Route path="/blogs/social-ads/meta-ads-b2b-werkt" element={<BlogPostMetaAdsB2bWerkt />} />
          <Route path="/blogs/seo/eeat-belangrijk-voor-seo" element={<BlogPostEeatBelangrijkVoorSeo />} />
          <Route path="/blogs/social-ads/tiktok-ads-vs-meta-ads" element={<BlogPostTiktokAdsVsMetaAds />} />
          <Route path="/blogs/social-ads/linkedin-ads-vs-google-ads" element={<BlogPostLinkedinAdsVsGoogleAds />} />
          <Route path="/blogs/social-ads/linkedin-ads-retargeting-bereik-warme" element={<BlogPostLinkedinAdsRetargetingBereikWarme />} />
          <Route path="/blogs/google-ads/sea-bureau-vergelijken-resultaten-rapportages" element={<BlogPostSeaBureauVergelijkenResultaten />} />
          <Route path="/blogs/algemeen/sea-vs-seo-strategie-budget-doel" element={<BlogPostSeaVsSeoStrategieBudgetDoel />} />
          <Route path="/blogs/google-ads/sea-cpc-benchmarks-per-branche-nederland" element={<BlogPostSeaCpcBenchmarksPerBranche />} />
          <Route path="/blogs/algemeen/online-marketing-mkb-5-kanalen-werken-2026" element={<BlogPostOnlineMarketingMkb5KanalenWerken2026 />} />
          <Route path="/blogs/algemeen/marketing-uitbesteden-mkb-zelf-doen" element={<BlogPostMarketingUitbestedenMkbZelfDoen />} />
          <Route path="/blogs/seo/on-page-vs-off-page" element={<BlogPostOnPageVsOffPageSeo />} />
          <Route path="/blogs/google-ads/google-ads-data-om-seo" element={<BlogPostGoogleAdsDataOmSeo />} />
          <Route path="/blogs/geo/rank-chatgpt-kom-ai-antwoorden" element={<BlogPostRankChatgptKomAiAntwoorden />} />
          <Route path="/blogs/geo/google-ai-overviews-betekenen-verkeer" element={<BlogPostGoogleAiOverviewsBetekenenVerkeer />} />
          <Route path="/blogs/google-ads/google-ads-schalen-zonder-budget-verdubbelen" element={<BlogPostSchaalGoogleAdsBudgetTe />} />
          <Route path="/blogs/google-ads/google-ads-seizoensgebonden-adverteren-speel" element={<BlogPostGoogleAdsSeizoensgebondenAdverteren />} />
          <Route path="/blogs/social-ads/ugc-meta-ads" element={<BlogPostUgcMetaAds />} />
          <Route path="/blogs/social-ads/meta-ads-reels-advertenties-effectief" element={<BlogPostMetaAdsReelsAdvertentiesEffectief />} />
          <Route path="/blogs/social-ads/meta-ads-automatische-plaatsingen-vs-handmatig" element={<BlogPostMetaAdsAutomatischePlaatsingenVsHandmatig />} />
          <Route path="/blogs/social-ads/dynamic-ads-meta-automatisch-adverteren" element={<BlogPostDynamicAdsMetaAutomatischAdverteren />} />
          <Route path="/blogs/social-ads/linkedin-conversation-ads-werken" element={<BlogPostLinkedinConversationAdsWerken />} />
          <Route path="/blogs/social-ads/linkedin-abm-account-based-marketing" element={<BlogPostLinkedinAbmAccountBasedMarketing />} />
          <Route path="/blogs/social-ads/linkedin-ads-optimaliseren-stap-stap" element={<BlogPostLinkedinAdsOptimaliserenStapStap />} />
          <Route path="/blogs/social-ads/linkedin-ads-rapportage-metrics-echt" element={<BlogPostLinkedinAdsRapportageMetricsEcht />} />
          <Route path="/blogs/social-ads/tiktok-vs-instagram-reels-adverteren" element={<BlogPostTiktokVsInstagramReelsAdverteren />} />
          <Route path="/blogs/social-ads/tiktok-ads-webshops-boost-sales" element={<BlogPostTiktokAdsWebshopsBoostSales />} />
          <Route path="/blogs/social-ads/tiktok-shop-adverteren-verkopen-platform" element={<BlogPostTiktokShopAdverterenVerkopenPlatform />} />
          <Route path="/blogs/social-ads/tiktok-ads-video-converteert" element={<BlogPostTiktokAdsVideoConverteert />} />
          <Route path="/blogs/social-ads/tiktok-smart-campagnes-uitgelegd" element={<BlogPostTiktokSmartCampagnesUitgelegd />} />
          <Route path="/blogs/ai-ads/chatgpt-ads-self-serve-platform-openai" element={<BlogPostChatgptAdsSelfServePlatformOpenai />} />
          <Route path="/blogs/ai-ads/openai-ads-manager-adverteren-chatgpt" element={<BlogPostOpenaiAdsManagerAdverterenChatgpt />} />
          <Route path="/blogs/social-ads/tiktok-ads-doelgroepen-bereik-precies" element={<BlogPostTiktokAdsDoelgroepenBereikPrecies />} />
          <Route path="/blogs/social-ads/influencer-content-tiktok-ads" element={<BlogPostInfluencerContentTiktokAds />} />
          <Route path="/blogs/social-ads/tiktok-ads-b2b-onverwacht-effectief" element={<BlogPostTiktokAdsB2bOnverwachtEffectief />} />
          <Route path="/blogs/social-ads/goede-cpm-tiktok-benchmarks" element={<BlogPostGoedeCpmTiktokBenchmarks />} />
          <Route path="/blogs/geo/rank-google-ai-mode" element={<BlogPostRankGoogleAiMode />} />
          <Route path="/blogs/geo/rank-meta-ai" element={<BlogPostRankMetaAi />} />
          <Route path="/blogs/ai-ads/chatgpt-ads-sectoren-profiteren" element={<BlogPostChatgptAdsSectorenProfiteren />} />
          <Route path="/blogs/geo/geo-bezig-seo-te-vervangen" element={<BlogPostGeoBezigSeoTeVervangen />} />
          <Route path="/blogs/geo/contentonderdelen-zorgen-meer-ai-citaties" element={<BlogPostContentonderdelenAiCitaties />} />
          <Route path="/blogs/geo/zichtbaar-worden-ai-zoekmachines" element={<BlogPostZichtbaarWordenAiZoekmachines />} />
          <Route path="/blogs/geo/ai-verwijzingen-tracken-zonder-dure-tools" element={<BlogPostAiVerwijzingenTrackenZonderDureTools />} />
          <Route path="/blogs/geo/verandert-ai-zoekgedrag-consumenten" element={<BlogPostVerandertAiZoekgedragConsumenten />} />
          <Route path="/blogs/geo/geo-mkb-nodig-kun-wachten" element={<BlogPostGeoMkbNodigKunWachten />} />
          <Route path="/blogs/geo/beste-geo-tool-2026" element={<BlogPostBesteGeoTool2026 />} />
          <Route path="/blogs/geo/geo-optimalisatie-verschijnen-ai-antwoorden" element={<BlogPostGeoOptimalisatieVerschijnenAiAntwoorden />} />
          <Route path="/blogs/geo/geo-optimalisatie-mkb-stappenplan" element={<BlogPostGeoOptimalisatieMkbStappenplan />} />
          <Route path="/blogs/geo/geo-optimalisatie-uitbesteden" element={<BlogPostGeoOptimalisatieUitbesteden />} />
          <Route path="/blogs/geo/geo-uitbesteden-bureau-inschakelen" element={<BlogPostGeoUitbestedenBureauInschakelen />} />
          <Route path="/blogs/geo/eeat-geo-ai-zoekmachines-expertise" element={<BlogPostEeatGeoAiZoekmachinesExpertise />} />
          <Route path="/blogs/geo/structured-data-schema-markup-geo" element={<BlogPostStructuredDataSchemaMarkupGeo />} />
          <Route path="/blogs/geo/faq-content-schrijven-ai-geciteerd" element={<BlogPostFaqContentSchrijvenAiGeciteerd />} />
          <Route path="/blogs/geo/brand-mentions-geo-vermeld-worden" element={<BlogPostBrandMentionsGeoVermeldWorden />} />
          <Route path="/blogs/geo/geo-succes-meten-tools-metrics" element={<BlogPostGeoSuccesMetenToolsMetrics />} />
          <Route path="/blogs/algemeen/klantpersonas-maken-doelgroepbeschrijving" element={<BlogPostKlantpersonasMakenDoelgroepbeschrijving />} />
          <Route path="/blogs/google-ads/google-ads-evenement-lancering-promoten" element={<BlogPostGoogleAdsEvenementLanceringPromoten />} />
          <Route path="/blogs/seo/topical-authority-diepgang-beter-werkt" element={<BlogPostTopicalAuthorityDiepgangBeterWerkt />} />
          <Route path="/blogs/seo/entity-seo-google-denkt-entiteiten" element={<BlogPostEntitySeoGoogleDenktEntiteiten />} />
          <Route path="/blogs/seo/rich-snippets-val-zoekresultaten" element={<BlogPostRichSnippetsValZoekresultaten />} />
          <Route path="/blogs/seo/structured-data-vs-rich-snippets" element={<BlogPostStructuredDataVsRichSnippets />} />
          <Route path="/blogs/seo/snel-crawlt-google-website" element={<BlogPostSnelCrawltGoogleWebsite />} />
          <Route path="/blogs/seo/web-crawler-uitgelegd-google-site" element={<BlogPostWebCrawlerUitgelegdGoogleSite />} />
          <Route path="/blogs/seo/canonical-tags-gebruik" element={<BlogPostCanonicalTagsGebruik />} />
          <Route path="/blogs/seo/controleer-website-seo-vriendelijk" element={<BlogPostControleerWebsiteSeoVriendelijk />} />
          <Route path="/blogs/seo/pagespeed-verbeteren-laadt-website-sneller" element={<BlogPostPagespeedVerbeterenLaadtWebsiteSneller />} />
          <Route path="/blogs/seo/duplicate-content-voorkomen" element={<BlogPostDuplicateContentVoorkomen />} />
          <Route path="/blogs/seo/broken-links-opsporen-repareren" element={<BlogPostBrokenLinksOpsporenRepareren />} />
          <Route path="/blogs/seo/seo-checklist-beginners-15-dingen" element={<BlogPostSeoChecklistBeginners15Dingen />} />
          <Route path="/blogs/seo/content-cluster-opbouwen" element={<BlogPostContentClusterOpbouwen />} />
          <Route path="/blogs/seo/content-clusters-vs-traditionele-seo" element={<BlogPostContentClustersVsTraditioneleSeo />} />
          <Route path="/blogs/seo/seo-content-audit" element={<BlogPostSeoContentAudit />} />
          <Route path="/blogs/seo/content-pruning-verouderde-content-verwijderen" element={<BlogPostContentPruningVerouderdeContentVerwijderen />} />
          <Route path="/blogs/seo/seo-strategie-opbouwen-vanaf-nul" element={<BlogPostSeoStrategieOpbouwenVanafNul />} />
          <Route path="/blogs/seo/veelgemaakte-fouten-zoekwoordenonderzoek" element={<BlogPostVeelgemaakteFoutenZoekwoordenonderzoek />} />
          <Route path="/blogs/seo/zoekintentie-basis-goede-seo-content" element={<BlogPostZoekintentieBasisGoedeSeoContent />} />
          <Route path="/blogs/seo/identificeer-zoekintentie-achter-keyword" element={<BlogPostIdentificeerZoekintentieAchterKeyword />} />
          <Route path="/blogs/seo/branded-zoekvolume-meten-bekend-merk" element={<BlogPostBrandedZoekvolumeMetenBekendMerk />} />
          <Route path="/blogs/seo/vind-ongelinkte-merkvermeldingen" element={<BlogPostVindOngelinkteMerkvermeldingen />} />
          <Route path="/blogs/seo/backlinks-vs-interne-links-waardevoller" element={<BlogPostBacklinksVsInterneLinksWaardevoller />} />
          <Route path="/blogs/seo/strategieen-kwalitatieve-backlinks" element={<BlogPostStrategieenKwalitatieveBacklinks />} />
          <Route path="/blogs/seo/hoe-lang-duurt-linkbuilding-resultaat" element={<BlogPostHoeLangDuurtLinkbuildingResultaat />} />
          <Route path="/blogs/seo/spammy-links-herkennen-verwijderen" element={<BlogPostSpammyLinksHerkennenVerwijderen />} />
          <Route path="/blogs/seo/verschillende-soorten-backlinks-uitgelegd" element={<BlogPostVerschillendeSoortenBacklinksUitgelegd />} />
          <Route path="/blogs/seo/gastbloggen-seo-loont" element={<BlogPostGastbloggenSeoLoont />} />
          <Route path="/blogs/seo/digital-pr-seo-scoor-backlinks" element={<BlogPostDigitalPrSeoScoorBacklinks />} />
          <Route path="/blogs/seo/social-media-bijdraagt-off-page" element={<BlogPostSocialMediaBijdraagtOffPage />} />
          <Route path="/blogs/seo/seo-webshops-10-belangrijkste-regels" element={<BlogPostSeoWebshops10BelangrijksteRegels />} />
          <Route path="/blogs/seo/verloren-organisch-verkeer-terugwinnen-google-update" element={<BlogPostVerlorenOrganischVerkeerTerugwinnenGoogleUpdate />} />
          <Route path="/blogs/social-ads/tiktok-retargeting-verloren-bezoekers-terugwinnen" element={<BlogPostTiktokRetargetingVerlorenBezoekersTerugwinnen />} />
          <Route path="/blogs/social-ads/ugc-tiktok-ads-authentieke-advertenties" element={<BlogPostUgcTiktokAdsAuthentiekeAdvertenties />} />
          <Route path="/blogs/geo/rank-perplexity-ai" element={<BlogPostRankPerplexityAi />} />
          <Route path="/blogs/geo/ai-zoekstrategie-veranderen-2026" element={<BlogPostAiZoekstrategieVeranderen2026 />} />
          <Route path="/blogs/geo/ai-content-vertrouwen" element={<BlogPostAiContentVertrouwen />} />
          <Route path="/blogs/strategie/reviews-logos-landingspagina" element={<BlogPostReviewsLogosLandingspagina />} />
          <Route path="/blogs/strategie/formulieren-landingspaginas-simpel-effectief" element={<BlogPostFormulierenLandingspaginasSimpelEffectief />} />
          <Route path="/blogs/strategie/landingspagina-testen-weinig-verkeer" element={<BlogPostLandingspaginaTestenWeinigVerkeer />} />
          <Route path="/blogs/strategie/koppen-landingspagina-meer-klikken" element={<BlogPostKoppenLandingspaginaMeerKlikken />} />
          <Route path="/blogs/strategie/geen-content-inspiratie-tips" element={<BlogPostGeenContentInspiratieTips />} />
          <Route path="/blogs/social-ads/meta-ads-coaches-trainers-leads" element={<BlogPostMetaAdsCoachesTrainersLeads />} />
          <Route path="/blogs/algemeen/concurrentieanalyse-online-check-concurrent" element={<BlogPostConcurrentieanalyseOnlineCheckConcurrent />} />
          <Route path="/blogs/google-ads/link-google-ads-google-analytics" element={<BlogPostLinkGoogleAdsGoogleAnalytics />} />
          <Route path="/blogs/google-ads/call-only-campagnes-google-ads" element={<BlogPostCallOnlyCampagnesGoogleAds />} />
          <Route path="/blogs/google-ads/goede-conversieratio-google-ads" element={<BlogPostGoedeConversieratioGoogleAds />} />
          <Route path="/blogs/google-ads/geo-targeting-google-ads-regionaal" element={<BlogPostGeoTargetingGoogleAds />} />
          <Route path="/blogs/seo/concurrentendata-om-seo-te-verbeteren" element={<BlogPostConcurrentendataSeoVerbeteren />} />
          <Route path="/blogs/seo/seo-ranking-factoren-vaak-gemist" element={<BlogPostSeoRankingFactorenVaakGemist />} />
          <Route path="/blogs/seo/semrush-vs-ahrefs-seo-tool" element={<BlogPostSemrushVsAhrefsSeoTool />} />
          <Route path="/blogs/seo/verbeter-seo-nieuwe-website" element={<BlogPostVerbeterSeoNieuweWebsite />} />
          <Route path="/blogs/geo/llmstxt-zou-website-hebben" element={<BlogPostLlmstxtZouWebsiteHebben />} />
          <Route path="/blogs/geo/verschil-tussen-geo-traditionele-seo" element={<BlogPostVerschilTussenGeoTraditioneleSeo />} />
          <Route path="/blogs/strategie/hergebruik-bestaande-content-meerdere-kanalen" element={<BlogPostHergebruikBestaandeContentMeerdereKanalen />} />
          <Route path="/blogs/strategie/bouw-maillijst-content-marketing" element={<BlogPostBouwMaillijstContentMarketing />} />
          <Route path="/blogs/algemeen/schrijf-overtuigende-advertentieteksten" element={<BlogPostSchrijfOvertuigendeAdvertentieteksten />} />
          <Route path="/blogs/algemeen/dalend-organisch-bereik-social-media" element={<BlogPostDalendOrganischBereikSocialMedia />} />
          <Route path="/blogs/social-ads/video-advertenties-meta-formats-specs" element={<BlogPostVideoAdvertentiesMetaFormatsSpecs />} />
          <Route path="/blogs/social-ads/catalogusadvertenties-meta-ads-webshop" element={<BlogPostCatalogusadvertentiesMetaAdsWebshop />} />
          <Route path="/blogs/social-ads/meta-ads-conversie-campagne-opzetten" element={<BlogPostMetaAdsConversieCampagneOpzetten />} />
          <Route path="/blogs/ai-ads/chatgpt-ads-vs-google-ads-vs-meta-ads" element={<BlogPostChatgptAdsVsGoogleAdsVsMetaAds />} />
          <Route path="/blogs/ai-ads/chatgpt-ads-uitbesteden-bureau" element={<BlogPostChatgptAdsUitbestedenBureau />} />
          <Route path="/blogs/ai-ads/chatgpt-ads-b2b-leadgeneratie" element={<BlogPostChatgptAdsB2bLeadgeneratie />} />
          <Route path="/blogs/ai-ads/chatgpt-ads-kosten-cpc-cpm-budget" element={<BlogPostChatgptAdsKostenCpcCpmBudget />} />
          <Route path="/blogs/ai-ads/adverteren-chatgpt-eerste-campagne" element={<BlogPostAdverterenChatgptEersteCampagne />} />
          <Route path="/blogs/ai-ads/chatgpt-ads-targeting-doelgroep-opties" element={<BlogPostChatgptAdsTargetingDoelgroepOpties />} />
          <Route path="/blogs/ai-ads/chatgpt-ads-ecommerce-productadvertenties" element={<BlogPostChatgptAdsEcommerceProductadvertenties />} />
          <Route path="/blogs/ai-ads/ai-ads-strategie-2026-google-meta-chatgpt" element={<BlogPostAiAdsStrategie2026GoogleMetaChatgpt />} />
          <Route path="/blogs/ai-ads/chatgpt-ads-conversietracking-attributie" element={<BlogPostChatgptAdsConversietrackingAttributie />} />
          <Route path="/blogs/ai-ads/chatgpt-ads-advertentieteksten-converteren" element={<BlogPostChatgptAdsAdvertentietekstenConverteren />} />
          <Route path="/blogs/ai-ads/chatgpt-ads-lokale-bedrijven-mkb" element={<BlogPostChatgptAdsLokaleBedrijvenMkb />} />
          <Route path="/blogs/geo/pas-contentstrategie-ai-zoekgedrag" element={<BlogPostPasContentstrategieAiZoekgedrag />} />
          <Route path="/blogs/geo/ai-systemen-website-inhoud-begrijpen" element={<BlogPostAiSystemenWebsiteInhoudBegrijpen />} />
          <Route path="/blogs/geo/geo-vriendelijke-blogposts" element={<BlogPostGeoVriendelijkeBlogposts />} />
          <Route path="/blogs/geo/generative-engine-optimization-complete-gids-2026" element={<BlogPostGenerativeEngineOptimizationCompleteGids2026 />} />
          <Route path="/blogs/geo/generative-engine-optimization-webshops" element={<BlogPostGenerativeEngineOptimizationWebshops />} />
          <Route path="/blogs/geo/generative-engine-optimization-uitbesteden" element={<BlogPostGenerativeEngineOptimizationUitbesteden />} />
          <Route path="/blogs/social-ads/social-media-adverteren-uitbesteden-gids-mkb" element={<BlogPostSocialMediaAdverterenUitbestedenGidsMkb />} />
          <Route path="/blogs/social-ads/social-media-adverteren-uitbesteden-meten-resultaat" element={<BlogPostSocialMediaAdverterenUitbestedenMetenResultaat />} />
          <Route path="/blogs/geo/website-verschijnen-chatgpt-antwoorden" element={<BlogPostWebsiteVerschijnenChatgptAntwoorden />} />
          <Route path="/blogs/geo/96-content-geen-organisch-verkeer" element={<BlogPost96ContentGeenOrganischVerkeer />} />
          <Route path="/blogs/strategie/snellere-website-meer-klanten" element={<BlogPostSnellereWebsiteMeerKlanten />} />
          <Route path="/blogs/strategie/perfecte-hero-sectie-beste-eerste" element={<BlogPostPerfecteHeroSectie />} />
          <Route path="/blogs/strategie/mobile-first-landingspaginas-geen-optie" element={<BlogPostMobileFirstLandingspaginas />} />
          <Route path="/blogs/strategie/stem-landingspagina-af-google-ads" element={<BlogPostStemLandingspaginaAfGoogleAds />} />
          <Route path="/blogs/strategie/video-landingspaginas-verhoogt-conversie" element={<BlogPostVideoLandingspaginasVerhoogtConversie />} />
          <Route path="/blogs/strategie/heatmaps-om-landingspagina-te-verbeteren" element={<BlogPostHeatmapsLandingspaginaVerbeteren />} />
          <Route path="/blogs/strategie/interactieve-content-meer-leads" element={<BlogPostInteractieveContentMeerLeads />} />
          <Route path="/blogs/tracking/meet-roi-online-marketing" element={<BlogPostMeetRoiOnlineMarketing />} />
          <Route path="/blogs/strategie/content-marketing-vs-betaalde-advertenties" element={<BlogPostContentMarketingVsBetaaldeAdvertenties />} />
          <Route path="/blogs/strategie/content-marketing-strategie-opzetten" element={<BlogPostContentMarketingStrategieOpzetten />} />
          <Route path="/blogs/strategie/evergreen-content-vs-actuele-content" element={<BlogPostEvergreenContentVsActueleContent />} />
          <Route path="/blogs/strategie/contentkalender-maken-volhouden" element={<BlogPostContentkalenderMakenVolhouden />} />
          <Route path="/blogs/strategie/content-repurposing-across-kanalen" element={<BlogPostContentRepurposingAcrossKanalen />} />
          <Route path="/blogs/strategie/email-nieuwsbrief-vs-social-media" element={<BlogPostEmailNieuwsbriefVsSocialMedia />} />
          <Route path="/blogs/strategie/video-content-strategie-bedrijven" element={<BlogPostVideoContentStrategieBedrijven />} />
          <Route path="/blogs/strategie/user-generated-content-marketing" element={<BlogPostUserGeneratedContentMarketing />} />
          <Route path="/blogs/strategie/infographics-maken-content-strategie" element={<BlogPostInfographicsMakenContentStrategie />} />
          <Route path="/blogs/strategie/thought-leadership-content-expert-worden" element={<BlogPostThoughtLeadershipContentExpertWorden />} />
          <Route path="/blogs/strategie/seo-copywriting-schrijven-google-lezer" element={<BlogPostSeoCopywritingSchrijvenGoogleLezer />} />
          <Route path="/blogs/strategie/pillar-pages-topic-clusters-autoriteit" element={<BlogPostPillarPagesTopicClustersAutoriteit />} />
          <Route path="/blogs/strategie/content-marketing-succes-meten-kpi" element={<BlogPostContentMarketingSuccesMetenKpi />} />
          <Route path="/blogs/tracking/google-tag-manager-vs-hardcoded-tags" element={<BlogPostGoogleTagManagerVsHardcodedTags />} />
          <Route path="/blogs/strategie/content-audit-uitvoeren-gids" element={<BlogPostContentAuditUitvoerenGids />} />
          <Route path="/blogs/strategie/schrijven-voor-ai-zoekmachines-geciteerd" element={<BlogPostSchrijvenVoorAiZoekmachinesGeciteerd />} />
          <Route path="/blogs/tracking/google-tag-manager-triggers-variabelen-instellen" element={<BlogPostGoogleTagManagerTriggersVariabelenInstellen />} />
          <Route path="/blogs/tracking/marketing-mix-modeling-gebruik" element={<BlogPostMarketingMixModelingGebruik />} />
          <Route path="/blogs/tracking/maak-aangepast-ga4-rapport-business" element={<BlogPostMaakAangepastGa4RapportBusiness />} />
          <Route path="/blogs/tracking/conversiewaarden-instellen-google-ads" element={<BlogPostConversiewaardenInstellenGoogleAds />} />
          <Route path="/blogs/tracking/heatmaps-sessie-opnames-inzichten" element={<BlogPostHeatmapsSessieOpnamesInzichten />} />
          <Route path="/blogs/tracking/ga4-conversiedoel-instellen-handleiding" element={<BlogPostGa4ConversiedoelInstellenHandleiding />} />
          <Route path="/blogs/tracking/consent-mode-v2-veranderingen-marketeers" element={<BlogPostConsentModeV2VeranderingenMarketeers />} />
          <Route path="/blogs/tracking/micro-conversies-tracken-stappen" element={<BlogPostMicroConversiesTrackenStappen />} />
          <Route path="/blogs/tracking/first-party-data-strategie-opbouwen" element={<BlogPostFirstPartyDataStrategieOpbouwen />} />
          <Route path="/blogs/strategie/headline-landingspagina-schrijven-overtuigend" element={<BlogPostHeadlineLandingspaginaSchrijvenOvertuigend />} />
          <Route path="/blogs/strategie/landingspagina-structuur-converteren-elementen" element={<BlogPostLandingspaginaStructuurConverterenElementen />} />
          <Route path="/blogs/strategie/ab-testen-landingspagina-stap-voor-stap" element={<BlogPostAbTestenLandingspaginaStapVoorStap />} />
          <Route path="/blogs/strategie/cta-knop-landingspagina-kleur-tekst-positie" element={<BlogPostCtaKnopLandingspaginaKleurTekstPositie />} />
          <Route path="/blogs/strategie/landingspagina-laadtijd-verbeteren-conversies" element={<BlogPostLandingspaginaLaadtijdVerbeterenConversies />} />
          <Route path="/blogs/strategie/social-proof-landingspagina-trust-signals" element={<BlogPostSocialProofLandingspaginaTrustSignals />} />
          <Route path="/blogs/strategie/landingspagina-vs-homepage-verschil" element={<BlogPostLandingspaginaVsHomepageVerschil />} />
          <Route path="/blogs/strategie/landingspagina-google-ads-aansluiting" element={<BlogPostLandingspaginaGoogleAdsAansluiting />} />
          <Route path="/blogs/google-ads/google-ads-lokale-bedrijven-locatie-extensies" element={<BlogPostGoogleAdsLokaleBedrijvenLocatieExtensies />} />
          <Route path="/blogs/google-ads/google-ads-kwaliteitsscore-uitleg-belang" element={<BlogPostGoogleAdsKwaliteitsscoreUitlegBelang />} />
          <Route path="/blogs/google-ads/google-ads-bodstrategie-handmatig-automatisch" element={<BlogPostGoogleAdsBodstrategieHandmatigAutomatisch />} />
          <Route path="/blogs/google-ads/google-shopping-ads-instellen-webshop" element={<BlogPostGoogleShoppingAdsInstellenWebshop />} />
          <Route path="/blogs/google-ads/google-ads-dienstverleners-strategie" element={<BlogPostGoogleAdsDienstverlenersStrategie />} />
          <Route path="/blogs/strategie/straft-google-ai-gegenereerde-content" element={<BlogPostStraftGoogleAiGegenereerdeContent />} />
          <Route path="/blogs/algemeen/data-betere-marketingbeslissingen" element={<BlogPostDataBetereMarketingbeslissingen />} />
          <Route path="/blogs/algemeen/brandmonitoring-hou-over-gezegd" element={<BlogPostBrandmonitoringHouOverGezegd />} />
          <Route path="/blogs/algemeen/klantretentie-behouden-goedkoper-nieuwe-klanten" element={<BlogPostKlantretentieBehoudenGoedkoperNieuweKlanten />} />
          <Route path="/blogs/algemeen/zet-klantreviews-marketingtool" element={<BlogPostZetKlantreviewsMarketingtool />} />
          <Route path="/blogs/algemeen/tone-of-voice-bepalen-klinkt-merk" element={<BlogPostToonStemBepalenKlinktMerk />} />
          <Route path="/blogs/algemeen/toon-stem-bepalen-klinkt-merk" element={<Navigate to="/blogs/algemeen/tone-of-voice-bepalen-klinkt-merk" replace />} />
          <Route path="/blogs/algemeen/bouw-sterke-merkidentiteit-online" element={<BlogPostBouwSterkeMerkidentiteitOnline />} />
          <Route path="/blogs/google-ads/google-ads-demand-gen" element={<BlogPostGoogleAdsDemandGen />} />
          <Route path="/blogs/google-ads/maximaliseer-conversies-vs-doel-cpa" element={<BlogPostMaximaliseerConversiesVsDoelCpa />} />
          <Route path="/blogs/google-ads/audience-targeting-google-ads" element={<BlogPostAudienceTargetingGoogleAds />} />
          <Route path="/blogs/google-ads/verlaag-bounce-rate-betere-google" element={<BlogPostVerlaagBounceRateBetereGoogle />} />
          <Route path="/blogs/social-ads/meta-ads-frequency-voorkom-advertentiemoeheid" element={<BlogPostMetaAdsFrequencyVoorkomAdvertentiemoeheid />} />
          <Route path="/blogs/social-ads/instagram-stories-effectief-advertenties" element={<BlogPostInstagramStoriesEffectiefAdvertenties />} />
          <Route path="/blogs/algemeen/online-marketing-uitbesteden-bureau-resultaat" element={<BlogPostOnlineMarketingUitbestedenBureauResultaat />} />
          <Route path="/blogs/google-ads/sea-uitbesteden-webshop-ecommerce-bureau" element={<BlogPostSeaUitbestedenWebshopEcommerceBureau />} />
          <Route path="/blogs/google-ads/sea-uitbesteden-valkuilen-mkb" element={<BlogPostSeaUitbestedenValkuilenMkb />} />
          <Route path="/blogs/google-ads/sea-uitbesteden-2026-ai-automatisering" element={<BlogPostSeaUitbesteden2026AiAutomatisering />} />
          <Route path="/blogs/algemeen/online-marketing-uitbesteden-of-zelf-doen" element={<BlogPostOnlineMarketingUitbestedenOfZelfDoen />} />
          <Route path="/blogs/algemeen/full-service-marketing-bureau-juiste-fase" element={<BlogPostFullServiceMarketingBureauJuisteFase />} />
          <Route path="/blogs/algemeen/online-marketing-uitbesteden-webshop" element={<BlogPostOnlineMarketingUitbestedenWebshop />} />
          <Route path="/blogs/algemeen/online-marketing-uitbesteden-fouten-mkb" element={<BlogPostOnlineMarketingUitbestedenFoutenMkb />} />
          <Route path="/blogs/strategie/online-marketing-strategie-webshops-omzet" element={<BlogPostOnlineMarketingStrategieWebshopsOmzet />} />
          <Route path="/blogs/google-ads/sea-uitbesteden-vragen-voordat-je-tekent" element={<BlogPostSeaUitbestedenVragenVoordatJeTekent />} />
          <Route path="/blogs/seo/zoekmachine-optimalisatie-bureau-kiezen-gids" element={<BlogPostZoekmachineOptimalisatieBureauKiezenGids />} />
          <Route path="/blogs/seo/zoekmachine-optimalisatie-bureau-geen-resultaat-mis" element={<BlogPostZoekmachineOptimalisatieBureauGeenResultaatMis />} />
          <Route path="/blogs/google-ads/google-ads-specialist-resultaten-90-dagen" element={<BlogPostGoogleAdsSpecialistResultaten90Dagen />} />
          <Route path="/blogs/google-ads/google-ads-specialist-vs-bureau-freelancer" element={<BlogPostGoogleAdsSpecialistVsBureauFreelancer />} />
          <Route path="/blogs/google-ads/sea-bureau-beoordelen-campagnes-beheer" element={<BlogPostSeaBureauBeoordelenCampagnesBeheer />} />
          <Route path="/blogs/google-ads/sea-bureau-nederland-selectiecriteria" element={<BlogPostSeaBureauNederland />} />
          <Route path="/blogs/google-ads/sea-bureau-wisselen-overstappen" element={<BlogPostSeaBureauWisselen />} />
          <Route path="/blogs/strategie/conversie-optimalisatie-quick-wins" element={<BlogPostConversieOptimalisatieQuickWins />} />
          <Route path="/blogs/strategie/conversie-optimalisatie-webshops-bezoekers-kopers" element={<BlogPostConversieOptimalisatieWebshops />} />
          <Route path="/blogs/strategie/conversie-optimalisatie-bureau-nodig" element={<BlogPostConversieOptimalisatieBureauNodig />} />
          <Route path="/blogs/strategie/conversie-optimalisatie-bureau-resultaten-herkennen" element={<BlogPostConversieOptimalisatieBureauResultatenHerkennen />} />
          <Route path="/blogs/google-ads/google-ads-bureau-vragen-eerste-gesprek" element={<BlogPostGoogleAdsBureauVragenEersteGesprek />} />
          <Route path="/blogs/google-ads/google-ads-bureau-red-flags-tekenen" element={<BlogPostGoogleAdsBureauRedFlagsTekenen />} />
          <Route path="/blogs/strategie/online-marketing-strategie-2026-kanalen" element={<BlogPostOnlineMarketingStrategie2026Kanalen />} />
          <Route path="/blogs/strategie/maak-contentstrategie-nul" element={<BlogPostMaakContentstrategieNul />} />
          <Route path="/blogs/strategie/user-generated-content-klanten-contentmakers" element={<BlogPostUserGeneratedContentKlantenContentmakers />} />
          <Route path="/blogs/strategie/schrijf-content-autoriteit-uitstraalt" element={<BlogPostSchrijfContentAutoriteitUitstraalt />} />
          <Route path="/blogs/algemeen/verschil-tussen-seo-sea" element={<BlogPostVerschilTussenSeoSea />} />
          <Route path="/blogs/algemeen/werkt-algoritme-google-2026" element={<BlogPostWerktAlgoritmeGoogle2026 />} />
          <Route path="/blogs/algemeen/performance-marketing-verschilt-traditionele-marketing" element={<BlogPostPerformanceMarketingVerschiltTraditioneleMarketing />} />
          <Route path="/blogs/algemeen/gebruik-neuromarketing-advertenties" element={<BlogPostGebruikNeuromarketingAdvertenties />} />
          <Route path="/blogs/algemeen/customer-journey-uitgelegd-onbekende-klant" element={<BlogPostCustomerJourneyUitgelegdOnbekendeKlant />} />
          <Route path="/blogs/algemeen/marketing-funnel-vs-flywheel-verschil" element={<BlogPostMarketingFunnelVsFlywheelVerschil />} />
          <Route path="/blogs/algemeen/buyer-personas-marketingcampagnes-echt-verbeteren" element={<BlogPostBuyerPersonasMarketingcampagnes />} />
          <Route path="/blogs/algemeen/cpl-vs-cpa-vs-roas" element={<BlogPostCplVsCpaVsRoas />} />
          <Route path="/blogs/algemeen/beste-marketing-tools-mkb-2026" element={<BlogPostBesteMarketingToolsMkb2026 />} />
          <Route path="/blogs/algemeen/google-trends-betere-marketingbeslissingen" element={<BlogPostGoogleTrendsMarketingbeslissingen />} />
          <Route path="/blogs/algemeen/bouw-vertrouwen-nieuwe-website-bezoekers" element={<BlogPostBouwVertrouwenNieuweWebsiteBezoekers />} />
          <Route path="/blogs/algemeen/maak-marketingplan-7-stappen" element={<BlogPostMaakMarketingplan7Stappen />} />
          <Route path="/blogs/algemeen/remarketing-effectief-over-meerdere-kanalen" element={<BlogPostRemarketingMeerdereKanalen />} />
          <Route path="/blogs/algemeen/zero-click-searches-pas-strategie" element={<BlogPostZeroClickSearchesStrategie />} />
          <Route path="/blogs/algemeen/gebruik-klantdata-betere-advertenties-maken" element={<BlogPostKlantdataBetereAdvertenties />} />
          <Route path="/blogs/algemeen/marketing-kpis-wekelijks-bijhouden" element={<BlogPostMarketingKpisWekelijksBijhouden />} />
          <Route path="/blogs/algemeen/leadopvolging-automatiseren-crm" element={<BlogPostLeadopvolgingAutomatiseren />} />
          <Route path="/blogs/algemeen/klantloyaliteit-om-meer-omzet" element={<BlogPostKlantloyaliteitMeerOmzet />} />
          <Route path="/blogs/algemeen/psychologie-achter-effectieve-advertenties" element={<BlogPostPsychologieEffectieveAdvertenties />} />
          <Route path="/blogs/algemeen/gebruik-storytelling-marketingcampagnes" element={<BlogPostStorytellingMarketingcampagnes />} />
          <Route path="/blogs/algemeen/dark-social-meet" element={<BlogPostDarkSocialMeten />} />
          <Route path="/blogs/algemeen/gebruik-klantinterviews-betere-marketing-maken" element={<BlogPostKlantinterviewsBetereMarketing />} />
          <Route path="/blogs/algemeen/nps-meten-verbeteren-meer-promotors" element={<BlogPostNpsMetenVerbeteren />} />
          <Route path="/blogs/social-ads/dynamic-creative-optimization-meta-ads" element={<BlogPostDynamicCreativeOptimizationMetaAds />} />
          <Route path="/blogs/social-ads/meta-ads-vs-google-ads-vergelijking" element={<BlogPostMetaAdsVsGoogleAds />} />
          <Route path="/blogs/social-ads/meta-business-suite-vs-ads-manager" element={<BlogPostMetaBusinessSuiteVsAdsManager />} />
          <Route path="/blogs/social-ads/custom-audiences-meta-ads-segmenteren" element={<BlogPostCustomAudiencesMetaAdsSegmenteren />} />
          <Route path="/blogs/social-ads/meta-ads-e-commerce-strategie-fases" element={<BlogPostMetaAdsEcommerceStrategieFases />} />
          <Route path="/blogs/social-ads/broad-targeting-meta-ads-2026" element={<BlogPostBroadTargetingMetaAds2026 />} />
          <Route path="/blogs/social-ads/linkedin-ads-uitbesteden-b2b-resultaten" element={<BlogPostLinkedinAdsUitbestedenB2bResultaten />} />
          <Route path="/blogs/social-ads/linkedin-ads-it-bedrijven-software-leads" element={<BlogPostLinkedinAdsItBedrijvenSoftwareLeads />} />
          <Route path="/blogs/social-ads/account-based-marketing-linkedin-ads" element={<BlogPostAccountBasedMarketingLinkedinAds />} />
          <Route path="/blogs/social-ads/linkedin-ads-targeting-beslissers-bereiken" element={<BlogPostLinkedinAdsTargetingBeslissersBereiken />} />
          <Route path="/blogs/social-ads/linkedin-algoritme-advertenties-uitleg" element={<BlogPostLinkedinAlgoritmeAdvertentiesUitleg />} />
          <Route path="/blogs/social-ads/linkedin-ads-webinar-aanmeldingen" element={<BlogPostLinkedinAdsWebinarAanmeldingen />} />
          <Route path="/blogs/social-ads/linkedin-retargeting-campagne-opzetten" element={<BlogPostLinkedinRetargetingCampagneOpzetten />} />
          <Route path="/blogs/social-ads/linkedin-ads-frequentiecap-advertentiemoeheid" element={<BlogPostLinkedinAdsFrequentiecapAdvertentiemoeheid />} />
          <Route path="/blogs/social-ads/linkedin-insight-tag-correct-instellen" element={<BlogPostLinkedinInsightTagCorrectInstellen />} />
          <Route path="/blogs/social-ads/linkedin-ads-kpi-resultaten-meten" element={<BlogPostLinkedinAdsKpiResultatenMeten />} />
          <Route path="/blogs/social-ads/linkedin-ads-formaten-vergelijking" element={<BlogPostLinkedinAdsFormatenVergelijking />} />
          <Route path="/blogs/social-ads/tiktok-ads-uitbesteden-wat-weten" element={<BlogPostTiktokAdsUitbestedenWatWeten />} />
          <Route path="/blogs/social-ads/tiktok-creator-kiezen-advertenties" element={<BlogPostTiktokCreatorKiezenAdvertenties />} />
          <Route path="/blogs/social-ads/tiktok-spark-ads-organische-content" element={<BlogPostTiktokSparkAdsOrganischeContent />} />
          <Route path="/blogs/social-ads/tiktok-shopping-ads-e-commerce" element={<BlogPostTiktokShoppingAdsEcommerce />} />
          <Route path="/blogs/social-ads/tiktok-in-feed-ads-vs-topview-vergelijking" element={<BlogPostTiktokInFeedAdsVsTopviewVergelijking />} />
          <Route path="/blogs/social-ads/tiktok-creator-marketplace-influencers-advertenties" element={<BlogPostTiktokCreatorMarketplaceInfluencersAdvertenties />} />
          <Route path="/blogs/social-ads/tiktok-ads-rapportage-statistieken" element={<BlogPostTiktokAdsRapportageStatistieken />} />
          <Route path="/blogs/social-ads/tiktok-advertentiescript-converteert" element={<BlogPostTiktokAdvertentiescriptConverteert />} />
          <Route path="/blogs/social-ads/tiktok-ads-webshop-zichtbaarheid-verkoop" element={<BlogPostTiktokAdsWebshopZichtbaarheidVerkoop />} />
          <Route path="/blogs/social-ads/tiktok-adverteren-trends-2026" element={<BlogPostTiktokAdverterenTrends2026 />} />
          <Route path="/blogs/social-ads/tiktok-lead-generation-campagne" element={<BlogPostTiktokLeadGenerationCampagne />} />
          <Route path="/blogs/social-ads/meta-ads-leadgeneratie-kwalitatieve-leads" element={<BlogPostMetaAdsLeadgeneratie />} />

          {/* /blogs/ redirect naar /nieuws */}
          <Route path="/blogs" element={<Navigate to="/nieuws" replace />} />
          {/* Categorie overzichtspagina's — /blogs/:category */}
          <Route path="/blogs/:category" element={<BlogCategory />} />
          {/* Oude routes — backwards compatibility */}
          <Route path="/blogs/meta-ads/waarom-meta-ads-niet-converteren" element={<Navigate to="/blogs/social-ads/waarom-meta-ads-niet-converteren" replace />} />
          <Route path="/blogs/tiktok-ads/tiktok-ads-voor-bedrijven" element={<Navigate to="/blogs/social-ads/tiktok-ads-voor-bedrijven" replace />} />
          <Route path="/geo" element={<GeoPage />} />
          <Route path="/seo" element={<SeoPage />} />
          <Route path="/google-ads" element={<GoogleAdsPage />} />
          <Route path="/meta-ads" element={<MetaAdsPage />} />
          <Route path="/linkedin-ads" element={<LinkedInAdsPage />} />
          <Route path="/tiktok-ads" element={<TikTokAdsPage />} />
          <Route path="/landingspagina" element={<LandingspaginaPage />} />
          <Route path="/algemene-voorwaarden" element={<AlgemeneVoorwaarden />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
    </>
  );
}

export default App;
