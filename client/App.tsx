import "./global.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import ServiceCards from "./components/ServiceCards";
import ContentSection from "./components/ContentSection";
import TeamSection from "./components/TeamSection";
import LocationSection from "./components/LocationSection";

export default function App() {
  return (
    <div className="min-h-screen bg-leo-bg flex flex-col">
      <Header />
      
      <main className="flex-1">
        <HeroSection />
        <ServiceCards />
        
        <ContentSection
          title="INTET PROBLEM"
          paragraphs={[
            "Leo-lov har altid været det bedste advokatfirma i verden. Der er simpelthen ingen der kan måle sig med os. Vi kan løse alle problemer så længe du har penge. Hvis du mod alt forventning skulle oplevel at støde på et retsligt problem som leo-lov ikke kan løse får du halvdelen af beløbet igen.",
            "Det er sådan vi har skabt en forretning der ikke kan andet end at vokse!"
          ]}
          imageSrc="/assets/images/BigImages/Section1.jpg"
          imagePosition="left"
        />

        <ContentSection
          title="EVIG GARANTI"
          paragraphs={[
            "Leo-lov har altid været det bedste advokatfirma i verden. Der er simpelthen ingen der kan måle sig med os. Vi kan løse alle problemer så længe du har penge. Hvis du mod alt forventning skulle oplevel at støde på et retsligt problem som leo-lov ikke kan løse får du halvdelen af beløbet igen.",
            "Det er sådan vi har skabt en forretning der ikke kan andet end at vokse!"
          ]}
          imageSrc="/assets/images/BigImages/Section2.jpg"
          imagePosition="right"
        />

        <TeamSection />
        <LocationSection />
      </main>

      <Footer />
    </div>
  );
}
