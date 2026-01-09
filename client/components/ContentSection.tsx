interface ContentSectionProps {
  title: string;
  paragraphs: string[];
  imageSrc: string;
  imagePosition?: "left" | "right";
}

export default function ContentSection({
  title,
  paragraphs,
  imageSrc,
  imagePosition = "right"
}: ContentSectionProps) {
  const isImageLeft = imagePosition === "left";
  const imageOrder = isImageLeft ? "order-2 lg:order-1" : "order-1 lg:order-2";
  const textOrder = isImageLeft ? "order-1 lg:order-2" : "order-2 lg:order-1";
  const backgroundPosition = imageSrc.includes("Section1.jpg") ? "center 65%" : "center";
  
  return (
    <section className="mb-16 px-4 md:px-12 lg:px-[20px]">
      <article className="grid grid-cols-1 lg:grid-cols-2 border-8 border-leo-navy w-full lg:w-[1816px] mx-auto">
        <figure 
          className={`${imageOrder} h-[300px] md:h-[400px] lg:h-[900px] w-full lg:w-[900px] bg-cover bg-no-repeat`}
          style={{ backgroundImage: `url(${imageSrc})`, backgroundPosition }}
        />
        <div className={`${textOrder} min-h-[300px] lg:h-[900px] w-full lg:w-[900px] bg-leo-bg p-4 md:p-8 lg:p-12 flex flex-col justify-center`}>
          <h2 className="font-jura text-[24px] md:text-[28px] lg:text-[32px] text-leo-blue text-center mb-4 md:mb-6 lg:mb-8">
            {title}
          </h2>
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="text-base md:text-lg text-leo-black leading-relaxed">
              {paragraph}
              {index < paragraphs.length - 1 && <><br /><br /></>}
            </p>
          ))}
        </div>
      </article>
    </section>
  );
}

