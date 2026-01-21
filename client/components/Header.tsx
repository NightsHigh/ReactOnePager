import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="w-full bg-leo-bg shadow-md sticky top-0 z-50">
      <nav className="w-full h-[55px] flex items-center justify-between px-4 md:px-8 lg:px-11">
        <ul className="text-[10px] md:text-xs text-leo-blue font-normal flex flex-wrap gap-1">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `hover:underline cursor-pointer ${
                  isActive ? "font-semibold text-leo-navy" : ""
                }`
              }
            >
              Hjem
            </NavLink>
          </li>
          <li className="hidden sm:inline"> | </li>
          <li>
            <NavLink
              to="/koncepter"
              className={({ isActive }) =>
                `hover:underline cursor-pointer ${
                  isActive ? "font-semibold text-leo-navy" : ""
                }`
              }
            >
              Koncepter
            </NavLink>
          </li>
          <li className="hidden sm:inline"> | </li>
          <li>
            <NavLink
              to="/om"
              className={({ isActive }) =>
                `hover:underline cursor-pointer ${
                  isActive ? "font-semibold text-leo-navy" : ""
                }`
              }
            >
              Om
            </NavLink>
          </li>
          <li className="hidden sm:inline"> | </li>
          <li>
            <NavLink
              to="/kontakt"
              className={({ isActive }) =>
                `hover:underline cursor-pointer ${
                  isActive ? "font-semibold text-leo-navy" : ""
                }`
              }
            >
              Kontakt os
            </NavLink>
          </li>
        </ul>
        <NavLink
          to="/"
          end
          className="font-jura text-[24px] md:text-[28px] lg:text-[32px] leading-none cursor-pointer"
        >
          <span className="text-leo-blue">Leo</span>
          <span className="text-leo-black">-Lov</span>
        </NavLink>
      </nav>
      <hr className="w-full h-[7px] bg-leo-blue border-0" />
    </header>
  );
}
