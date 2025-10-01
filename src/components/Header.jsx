import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
const Header = () => {
  const [open, setOpen] = useState(false);
  const handleBers = () => {
    setOpen(!open);
  };
  useEffect(() => {
    const handleResize = () => {
      if (window.scrollY > 50) {
        setOpen(false);
      }
    };
    window.addEventListener("scroll", handleResize);
    return () => {
      window.removeEventListener("scroll", handleResize);
    };
  }, []);
  return (
    <>
      <div className="header">
        <div className="container">
          <header>
            <div className="logo">
              <h4>Logo</h4>
            </div>
            <nav className={open ? "open" : ""}>
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <Link to="/farming-guides">Farming</Link>
                </li>
                <li>
                  <Link to="/copy-information">Crop Details</Link>
                </li>
              </ul>
            </nav>

            <div className="bers">
              <span onClick={handleBers}>
                <i className="fa-solid fa-bars"></i>
              </span>
            </div>
          </header>
        </div>
      </div>
    </>
  );
};

export default Header;
