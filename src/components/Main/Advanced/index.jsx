import style from "./advanced.module.css";

export default function Advanced() {
  return (
    <section className={style.section}>
      <div className="container" id={style.container}>
        <div className={style.advancedInfo}>
          <h2 className={style.title}>Advanced Statistics</h2>
          <p className={style.desc}>
            Track how your links are performing across the web with our advanced
            statistics dashboard.
          </p>
        </div>
        <div className={style.cardContainer}>
          <div className={style.card}>
            <div className={style.imgBox}>
              <img
                src="./recognition.svg"
                alt="Brand Recognition"
                className={style.cardImg}
              />
            </div>
            <div className={style.cardInfo}>
              <h4 className={style.cardTitle}>Brand Recognition</h4>
              <p className={style.cardDesc}>
                Boost your brand recognition with each click. Generic links
                don’t mean a thing. Branded links help instil confidence in your
                content.
              </p>
            </div>
          </div>
          <div className={style.card}>
            <div className={style.imgBox}>
              <img
                src="./recognition.svg"
                alt="Brand Recognition"
                className={style.cardImg}
              />
            </div>
            <div className={style.cardInfo}>
              <h4 className={style.cardTitle}>Detailed Records</h4>
              <p className={style.cardDesc}>
                Gain insights into who is clicking your links. Knowing when and
                where people engage with your content helps inform better
                decisions.
              </p>
            </div>
          </div>
          <div className={style.card}>
            <div className={style.imgBox}>
              <img
                src="./customizable.svg"
                alt="Brand Recognition"
                className={style.cardImg}
              />
            </div>
            <div className={style.cardInfo}>
              <h4 className={style.cardTitle}>Fully Customizable</h4>
              <p className={style.cardDesc}>
                Improve brand awareness and content discoverability through
                customizable links, supercharging audience engagement.
              </p>
            </div>
          </div>
          <div className={style.row}></div>
        </div>
      </div>
    </section>
  );
}
