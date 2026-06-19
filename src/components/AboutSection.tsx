import "./AboutSection.css";

const aboutItems = [
    {
        number: "01",
        title: "Clear Design",
        text: "余白と情報整理を大切にし、見やすく伝わるUIを設計します。",
    },
    {
        number: "02",
        title: "Quick Response",
        text: "ご相談内容を確認し、1〜2営業日以内を目安にご連絡します。",
    },
    {
        number: "03",
        title: "Flexible Support",
        text: "LP制作、Web改善、UI相談まで、目的に合わせて柔軟に対応します。",
    },
];

export default function AboutSection() {
    return (
        <section className="aboutSection" id="about">
            <div className="aboutSection__bg" aria-hidden="true">
                <span className="aboutSection__glow aboutSection__glow--1" />
                <span className="aboutSection__glow aboutSection__glow--2" />

                <span className="aboutSection__arc aboutSection__arc--1" />
                <span className="aboutSection__arc aboutSection__arc--2" />

                <span className="aboutSection__dots aboutSection__dots--1" />
                <span className="aboutSection__dots aboutSection__dots--2" />
            </div>

            <div className="aboutSection__inner">
                <div className="aboutSection__intro">
                    <p className="aboutSection__label">About</p>

                    <h2 className="aboutSection__title">
                        シンプルで、
                        <br />
                        相談しやすい制作体験を・・・
                    </h2>

                    <p className="aboutSection__lead">
                        見た目の美しさだけでなく、
                        <br />
                        使いやすさも大切にしています。
                    </p>
                </div>

                <div className="aboutSection__cards">
                    {aboutItems.map((item) => (
                        <article className="aboutCard" key={item.number}>
                            <p className="aboutCard__number">{item.number},</p>
                            <span className="aboutCard__line" aria-hidden="true" />
                            <h3 className="aboutCard__title">{item.title}</h3>
                            <p className="aboutCard__text">{item.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
