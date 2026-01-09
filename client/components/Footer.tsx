export default function Footer() {
  return (
    <footer id="kontakt" className="w-full bg-leo-navy text-white scroll-mt-[62px]">
      <div className="max-w-[1280px] mx-auto px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <address>
            <h3 className="font-jura text-[32px] mb-4 text-center lg:text-left">
              Adresse
            </h3>
            <p className="text-base text-center lg:text-left not-italic">
              Find os her:
              <br />
              <br />
              Maldive rd. 22,
              <br />
              Seychelle Islands
            </p>
          </address>

          <address>
            <h3 className="font-jura text-[32px] mb-4 text-center lg:text-left">
              Kontakt
            </h3>
            <p className="text-base text-center lg:text-left not-italic">
              Kontakt os her:
              <br />
              <br />
              <a href="mailto:email@mail.dk" className="hover:underline">email@mail.dk</a>
              <br />
              <a href="tel:01923023" className="hover:underline">Tlf: 0192 3023</a>
            </p>
          </address>

          <nav>
            <h3 className="font-jura text-[32px] mb-4 text-center lg:text-left">
              Politik
            </h3>
            <p className="text-base text-center lg:text-left">
              Vores politikker:
              <br />
              <br />
              Privatlivspolitik
              <br />
              Cookiepolitik
              <br />
              Generalle betingelse
            </p>
          </nav>

          <nav>
            <h3 className="font-jura text-[32px] mb-4 text-center lg:text-left">
              Sociale medier
            </h3>
            <div className="flex gap-4 justify-center lg:justify-start mt-8">
              <a href="#" aria-label="Facebook">
                <img
                  src="/assets/images/LeoLovSocialMediaIcons/Facebook.png"
                  alt="Facebook"
                  className="w-[43px] h-[41px] object-contain"
                />
              </a>
              <a href="#" aria-label="LinkedIn">
                <img
                  src="/assets/images/LeoLovSocialMediaIcons/LinkedIn"
                  alt="LinkedIn"
                  className="w-[43px] h-[41px] object-contain"
                />
              </a>
            </div>
          </nav>
        </div>
      </div>
    </footer>
  );
}
