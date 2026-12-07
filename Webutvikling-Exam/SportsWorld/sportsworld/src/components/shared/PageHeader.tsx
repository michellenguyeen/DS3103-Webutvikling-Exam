import { Link } from "react-router-dom";

const PageHeader = () => {
  return (
    <header className="bg-black px-4 md:px-6 lg:px-10 py-4 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
      <Link
        to="/"
        style={{ fontFamily: "Bangers" }}
        className="text-2xl md:text-3xl lg:text-4xl tracking-wider rounded-lg bg-yellow-300 px-4 md:px-5 lg:px-6 py-2 md:py-2.5 lg:py-3"
      >
        SportsWorld
      </Link>
      <nav className="align-items-center">
        <ul className="flex gap-4">
          <li>
            <Link
              to="/"
              className="px-3 md:px-3.5 lg:px-4 py-1.5 md:py-2 text-sm md:text-base lg:text-lg text-white font-medium hover:text-yellow-300 transition-colors duration-300"
            >
              HOME
            </Link>
          </li>
          <li>
            <Link
              to="admin"
              className="px-3 md:px-3.5 lg:px-4 py-1.5 md:py-2 text-sm md:text-base lg:text-lg text-white font-medium hover:text-yellow-300 transition-colors duration-300"
            >
              ADMINISTER
            </Link>
          </li>
          <li>
            <Link
              to="register"
              className="px-3 md:px-3.5 lg:px-4 py-1.5 md:py-2 text-sm md:text-base lg:text-lg text-white font-medium hover:text-yellow-300 transition-colors duration-300"
            >
              REGISTER
            </Link>
          </li>
          <li>
            <Link
              to="finances"
              className="px-3 md:px-3.5 lg:px-4 py-1.5 md:py-2 text-sm md:text-base lg:text-lg text-white font-medium hover:text-yellow-300 transition-colors duration-300"
            >
              FINANCE
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default PageHeader;
