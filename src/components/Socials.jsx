import github from "../img/github_2504911.png";
import style from "../styles/Socials.module.scss";

function Socials() {
  return (
    <header className={style.header}>
      <div className={style.div}>
        <a href="https://github.com/serchristof" target="_blank" rel="noopener noreferrer">
          <img src={github} alt="github" className={style.icon} />
        </a>
      </div>
    </header>
  );
}

export default Socials;
