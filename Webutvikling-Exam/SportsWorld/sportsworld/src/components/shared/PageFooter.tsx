import { Link } from "react-router-dom";

const PageFooter = () => {
  return (
    <footer className="pt-10 bg-purple-900 text-white mt-5">
      <div className="px-4 md:px-18 py-8 text-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
          <div>
            <h3 className="text-l font-bold mb-2 text-yellow-300">
              CONTACT US
            </h3>
            <div className="space-y-4 text-white text-sm">
              <p>SportsWorld BA Arena, Court Street 44</p>
              <p>Las Vegas, NV</p>
              <p>+1 775 345-678</p>
              <p>support@sportsworldbasketball.com</p>
              <p>Open hours: Mon-Fri 8:00 am - 6:00 pm</p>
            </div>
          </div>

          <div>
            <h3 className="text-l font-bold mb-2 text-yellow-300">PAGES</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/" className="text-white hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-white hover:underline">
                  Administer athletes
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-white hover:underline">
                  Register new athletes
                </Link>
              </li>
              <li>
                <Link to="/finances" className="text-white hover:underline">
                  Finance
                </Link>
              </li>
              <li>
                <a href="#" className="text-white hover:underline">
                  About us
                </a>
              </li>
              <li>
                <a href="#" className="text-white hover:underline">
                  Privacy policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-l font-bold mb-2 text-yellow-300">
              SOCIAL MEDIA
            </h3>
            <div className="space-y-4 flex flex-col text-sm">
              <a href="#" className="text-white hover:underline">
                Facebook
              </a>
              <a href="#" className="text-white hover:underline">
                Instagram
              </a>
              <a href="#" className="text-white hover:underline">
                X
              </a>
              <a href="#" className="text-white hover:underline">
                Youtube
              </a>
              <a href="#" className="text-white hover:underline">
                Tik Tok
              </a>
              <a href="#" className="text-white hover:underline">
                Snapchat
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-yellow-300 mt-10 pt-10 text-center text-white text-sm">
          <p>© 2025 SportsWorld Basketball. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default PageFooter;
