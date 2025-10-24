import style from "./Cta.module.css";

export default function cta() {
  return (
    <section className={style.section}>
      <div className="container" id={style.container}>
        <h2 className={style.title}>Boost your links today</h2>
        <button className={style.btn}>Get Started</button>
      </div>
    </section>
  );
}
