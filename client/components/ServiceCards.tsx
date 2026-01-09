interface Service {
  title: string;
  description: string;
}

export default function ServiceCards() {
  const services: Service[] = [
    {
      title: "Familieret",
      description: "Familieret er en ret alle har. Har du en familie har du sikkert ret til familieret. Medmindre du altid er den der tror du har ret. Så kan vi desværre ikke hjælpe dig."
    },
    {
      title: "Ejendomsret",
      description: "Har du købt et hus og fortrudt eller er du blevet svindlet? Fortvivl ej. Vi kan hjælpe dig med at komme af med huset, eller eventuelt sagsøge vedkommende der solgte dig det."
    },
    {
      title: "Konkurs",
      description: "Er du gået konkurs ville vi rigtig gerne hjælpe, men det kan vi desværre ikke. Vi er alle advokater med fede biler her så har du ingen penge får du ingen hjælp"
    },
    {
      title: "Selskabsret",
      description: "Selskabsret. Ved du heller aldrig hvilken ret du skal servere til et stort selskab? Heller ikke os. Heldigvis har vi en mand i udlandet der ved en masse om dette så henvend dig i dag."
    }
  ];

  return (
    <section id="advokaterne" className="relative -mt-32 px-4 md:px-12 lg:px-[20px] mb-16 scroll-mt-[62px]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-12 max-w-[1816px] mx-auto">
        {services.map((service, index) => (
          <article
            key={index}
            className="bg-leo-bg rounded-lg shadow-lg p-4 md:p-6 flex flex-col min-h-[200px] md:min-h-[280px]"
          >
            <h2 className="font-jura text-[32px] md:text-[40px] lg:text-[48px] text-leo-blue text-center mb-6 md:mb-16 lg:mb-32">
              {service.title}
            </h2>
            <p className="text-base md:text-lg text-leo-black leading-relaxed mb-0 md:mb-8 lg:mb-16">
              {service.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

