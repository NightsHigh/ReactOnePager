export default function LocationSection() {
  return (
    <section id="om-leolov" className="mb-16 px-4 md:px-12 lg:px-[20px] scroll-mt-[62px]">
      <article className="grid grid-cols-1 lg:grid-cols-2 border-8 border-leo-navy w-full lg:w-[1816px] mx-auto">
        <figure className="h-[300px] md:h-[400px] lg:h-[900px] w-full lg:w-[900px] border-b-8 lg:border-b-0 lg:border-r-8 border-leo-navy">
          <iframe
            src="https://maps.google.com/maps?q=Maldive+rd.+22,+Seychelles&t=&z=16&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            referrerPolicy="no-referrer-when-downgrade"
            title="Leo-Lov ApS Location - Maldive rd. 22, Seychelles"
          ></iframe>
        </figure>
        <div className="min-h-[300px] lg:h-[900px] w-full lg:w-[900px] bg-leo-bg p-4 md:p-8 lg:p-12 flex flex-col justify-center">
          <h2 className="font-jura text-[24px] md:text-[28px] lg:text-[32px] text-leo-blue text-center mb-4 md:mb-6 lg:mb-8">
            HER BOR VI
          </h2>
          <p className="text-base md:text-lg text-leo-black leading-relaxed mb-3 md:mb-4">
            Vi har valgt at bosætte os i solen!
          </p>
          <p className="text-base md:text-lg text-leo-black leading-relaxed mb-3 md:mb-4">
            Her er dejlig varmt og ikke ret mange fattige mennesker. Det nyder vi rigtig meget.
          </p>
          <p className="text-base md:text-lg text-leo-black leading-relaxed mb-6 md:mb-8">
            "Hvis du har råd til at tage til Sechellerne har du råd til os". Det er et af vores utallige motto´er.
          </p>
          <address className="text-leo-navy font-jura text-base not-italic">
            <p>Leo-Lov ApS</p>
            <p>Maldive rd. 22</p>
            <p>Seychelles</p>
          </address>
        </div>
      </article>
    </section>
  );
}

