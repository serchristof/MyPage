import { Link } from "react-router-dom";
import classes from "../styles/Header.module.scss";
// import DropDownList from "./DropDownList";
import Socials from "./Socials";
import logo from "../img/logo-header.png";
import cv from "../data/cv.json";

function Header() {
  return (
    <div className="no-print">
      <header className={`hero ${classes.header}`}>
        <Link to="/">
          <img src={logo} className={classes.logo} alt="Logo" />
        </Link>
        <Link to="/" className={classes.name}>
          {cv.imie} {cv.nazwisko}
        </Link>
        <Socials />
        {/* <DropDownList /> */}
      </header>
    </div>
  );
}
export default Header;
