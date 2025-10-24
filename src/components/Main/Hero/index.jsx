import style from "./hero.module.css";

export default function Hero() {
  return (
    <section className={style.section}>
      <div id={style.container}>
        <div className={style.left}>
          <div className={style.info}>
            <h1 className={style.title}>More than just shorter links</h1>
            <p className={style.desc}>
              Build your brand’s recognition and get detailed insights on how
              your links are performing.
            </p>
          </div>
          <button className={style.btn}>Get Started</button>
        </div>
        <img
          src="./working_with_computer.png"
          alt="Hero Logo"
          className={style.img}
        />
      </div>
    </section>
  );
}
