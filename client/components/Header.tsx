export default function Header() {
  return (
    <header className="w-full bg-leo-bg shadow-md sticky top-0 z-50">
      <nav className="w-full h-[55px] flex items-center justify-between px-4 md:px-8 lg:px-11">
        <ul className="text-[10px] md:text-xs text-leo-blue font-normal flex flex-wrap gap-1">
          <li><a href="#hjem" className="hover:underline cursor-pointer">Hjem</a></li>
          <li className="hidden sm:inline"> | </li>
          <li><a href="#advokaterne" className="hover:underline cursor-pointer">Advokaterne</a></li>
          <li className="hidden sm:inline"> | </li>
          <li><a href="#om-leolov" className="hover:underline cursor-pointer">Om LeoLov</a></li>
          <li className="hidden sm:inline"> | </li>
          <li><a href="#kontakt" className="hover:underline cursor-pointer">Kontakt</a></li>
        </ul>
        <a href="#hjem" className="font-jura text-[24px] md:text-[28px] lg:text-[32px] leading-none cursor-pointer">
          <span className="text-leo-blue">Leo</span>
          <span className="text-leo-black">-Lov</span>
        </a>
      </nav>
      <hr className="w-full h-[7px] bg-leo-blue border-0" />
    </header>
  );
}
