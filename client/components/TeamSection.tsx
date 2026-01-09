interface TeamMember {
  name: string;
  image: string;
  quote: string;
}

export default function TeamSection() {
  const members: TeamMember[] = [
    {
      name: "John Harbinger",
      image: "/assets/images/Leo-lov-icons/Ellipse 1.png",
      quote: '"Jeg er den mest successfulde advokat i firmaet. I hvert fald mere end Peter."'
    },
    {
      name: "Peter Parker",
      image: "/assets/images/Leo-lov-icons/Ellipse 2.png",
      quote: '"Jeg holder af kaffe og så er jeg helt enormt succesfuld. Meget mere end John"'
    },
    {
      name: "Elise Li",
      image: "/assets/images/Leo-lov-icons/Ellipse 3.png",
      quote: '"Uden ret og lov, kunne vi ligeså godt bo i en skov. Sådan har jeg altid sagt."'
    },
    {
      name: "Morten Nate",
      image: "/assets/images/Leo-lov-icons/Ellipse 4.png",
      quote: '"Jeg er født på landet. På landet er der ingen ret og lov. Det er det vilde vest derude."'
    }
  ];

  return (
    <section className="px-4 md:px-12 lg:px-16 xl:px-24 mb-16">
      <h2 className="font-jura text-[32px] md:text-[40px] lg:text-[48px] text-leo-blue text-center mb-8 md:mb-10 lg:mb-12">
        MØD HOLDET
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 max-w-[1400px] mx-auto">
        {members.map((member, index) => (
          <article key={index} className="flex flex-col items-center text-center h-full">
            <figure className="w-[240px] h-[240px] rounded-full overflow-hidden border-8 border-leo-navy mb-6">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </figure>
            <h3 className="text-leo-blue text-base font-semibold mb-4">
              {member.name}
            </h3>
            <blockquote className="text-base text-leo-black leading-relaxed max-w-[250px] flex-grow mb-6">
              {member.quote}
            </blockquote>
            <hr className="w-full h-[4px] bg-leo-navy border-0 mt-auto" />
          </article>
        ))}
      </div>
    </section>
  );
}

