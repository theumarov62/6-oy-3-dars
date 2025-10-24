import style from "./footer.module.css";

export default function Footer() {
  return (
    <footer>
      <div className="container" id={style.container}>
        <img src="./footer-logo.svg" alt="" />
        <div>
          <div className={style.socials}>
            <ul className={style.ul}>
              <li className={style.socialsTitle}>Features</li>
              <li className={style.links}>
                <a className={style.link} href="#">
                  Link Shortening
                </a>
              </li>
              <li className={style.links}>
                <a className={style.link} href="#">
                  Branded Links
                </a>
              </li>
              <li className={style.links}>
                <a className={style.link} href="#">
                  Analytics
                </a>
              </li>
            </ul>
            <ul className={style.ul}>
              <li className={style.socialsTitle}>Features</li>
              <li className={style.links}>
                <a className={style.link} href="#">
                  Blog
                </a>
              </li>
              <li className={style.links}>
                <a className={style.link} href="#">
                  Developers
                </a>
              </li>
              <li className={style.links}>
                <a className={style.link} href="#">
                  Support
                </a>
              </li>
            </ul>
            <ul className={style.ul}>
              <li className={style.socialsTitle}>Features</li>
              <li className={style.links}>
                <a className={style.link} href="#">
                  About
                </a>
              </li>
              <li className={style.links}>
                <a className={style.link} href="#">
                  Our Team
                </a>
              </li>
              <li className={style.links}>
                <a className={style.link} href="#">
                  Careers
                </a>
              </li>
              <li className={style.links}>
                <a className={style.link} href="#">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
