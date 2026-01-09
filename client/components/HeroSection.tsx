export default function HeroSection() {
  return (
    <section id="hjem" className="relative w-full h-[742px] overflow-hidden scroll-mt-[62px]">
      <img
        src="/assets/images/BigImages/Header.jpg"
        alt="Office meeting room"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 flex flex-col items-end justify-start text-right px-4 pt-8 md:pt-12 md:pr-12">
        <h1 className="font-jura text-[80px] md:text-[128px] leading-none mb-4">
          <span className="text-leo-blue">Leo</span>
          <span className="text-white">-Lov</span>
        </h1>
        <p className="text-white text-base md:text-lg max-w-md">
          Lov og ret kan være et plaster! Hvis du ellers har knaster!
        </p>
      </div>
    </section>
  );
}

