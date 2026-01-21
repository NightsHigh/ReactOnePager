import "./global.css";
import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import ServiceCards from "./components/ServiceCards";
import ContentSection from "./components/ContentSection";
import TeamSection from "./components/TeamSection";
import LocationSection from "./components/LocationSection";
import NoPage from "./components/pages/NoPage";

function usePageTitle() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    let title = "Hjem";

    if (path === "/") {
      title = "Hjem";
    } else if (path ===  "/koncepter") {
      title = "Koncepter";
    } else if (path === "/om") {
      title = "Om";
    } else if (path === "/kontakt") {
      title = "Kontakt os";
    } else {
      title = "404 Not Found";
    }

    document.title = title;
  }, [location.pathname]);
}

export default function App() {
  usePageTitle();

  return (
    <>
      <Header />
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <ServiceCards />
                <ContentSection
                  title="EVIG GARANTI"
                  paragraphs={[
                    "Leo-lov har altid været det bedste advokatfirma i verden. Der er simpelthen ingen der kan måle sig med os. Vi kan løse alle problemer så længe du har penge. Hvis du mod alt forventning skulle oplevel at støde på et retsligt problem som leo-lov ikke kan løse får du halvdelen af beløbet igen.",
                    "Det er sådan vi har skabt en forretning der ikke kan andet end at vokse!"
                  ]}
                  imageSrc="/assets/images/BigImages/Section2.jpg"
                  imagePosition="right"
                />
                <ContentSection
                  title="INTET PROBLEM"
                  paragraphs={[
                    "Leo-lov har altid været det bedste advokatfirma i verden. Der er simpelthen ingen der kan måle sig med os. Vi kan løse alle problemer så længe du har penge. Hvis du mod alt forventning skulle oplevel at støde på et retsligt problem som leo-lov ikke kan løse får du halvdelen af beløbet igen."
                  ]}
                  imageSrc="/assets/images/BigImages/Section1.jpg"
                  imagePosition="left"
                />
                <TeamSection />

                <LocationSection />
              </>
            }
          />

          <Route
            path="/koncepter"
            element={
              <>
                  <ContentSection
                    title="EVIG GARANTI"
                    paragraphs={[
                      "Leo-lov har altid været det bedste advokatfirma i verden. Der er simpelthen ingen der kan måle sig med os. Vi kan løse alle problemer så længe du har penge. Hvis du mod alt forventning skulle oplevel at støde på et retsligt problem som leo-lov ikke kan løse får du halvdelen af beløbet igen.",
                      "Det er sådan vi har skabt en forretning der ikke kan andet end at vokse!"
                    ]}
                    imageSrc="/assets/images/BigImages/Section2.jpg"
                    imagePosition="right"
                  />
                <ContentSection
                  title="Vores koncepter"
                  paragraphs={[
                    "Hos Leo-lov arbejder vi med en række faste koncepter, så du altid ved, hvad du får – og hvad det koster.",
                    "Uanset om du har brug for hjælp til familieret, ejendomsret, konkurs eller selskabsret, har vi et skræddersyet koncept klar til dig."
                  ]}
                  imageSrc="/assets/images/BigImages/Section1.jpg"
                  imagePosition="left"
                />
                <ServiceCards />
              </>
            }
          />

          <Route
            path="/om"
            element={
              <>
                <ContentSection
                  title="Om Leo-lov"
                  paragraphs={[
                    "Leo-lov er et advokatfirma, der tager både juraen og humoren alvorligt. Vi tror på, at komplicerede problemer bliver lettere at løse, når alle forstår, hvad der foregår.",
                    "Derfor arbejder vi tæt sammen med vores klienter, taler et sprog, der kan forstås, og leverer løsninger, der faktisk kan bruges i virkeligheden."
                  ]}
                  imageSrc="/assets/images/BigImages/Section2.jpg"
                  imagePosition="right"
                />
                <TeamSection />
              </>
            }
          />

          <Route
            path="/kontakt"
            element={
              <>
                <LocationSection />
              </>
            }
          />

          <Route path="*" element={<NoPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
