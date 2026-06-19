// Heroセクション本体。最初に見えるコピーと背景装飾をまとめて表示する
import "./HeroSection.css";

export default function HeroSection() {
    return (
        <section className="heroSection" id="top">
            {/* 背景装飾。光・円弧・ドットでFigma寄りの印象を作る */}
            <div className="heroSection__bg" aria-hidden="true">
                <span className="heroSection__glow heroSection__glow--1" />
                <span className="heroSection__glow heroSection__glow--2" />
                <span className="heroSection__glow heroSection__glow--3" />

                <span className="heroSection__arc heroSection__arc--1" />
                <span className="heroSection__arc heroSection__arc--2" />
                <span className="heroSection__arc heroSection__arc--3" />

                <span className="heroSection__dots heroSection__dots--1" />
                <span className="heroSection__dots heroSection__dots--2" />
                <span className="heroSection__dots heroSection__dots--3" />
            </div>

            <div className="heroSection__inner">
                <div className="heroSection__content">
                    {/* メインコピー。2行で見せる前提なのでspanで明示的に分ける */}
                    <h1 className="heroSection__title">
                        <span>伝えたいこと、</span>
                        <span>迷わず届ける</span>
                    </h1>

                    {/* 英語の補助コピー */}
                    <p className="heroSection__subtitle">Simple contact experience</p>

                    {/* 説明文。崩したくない語句は keep クラスで改行を防ぐ */}
                    <p className="heroSection__description">
                        <span className="heroSection__keep">Web制作・LP制作・UI改善</span>
                        のご相談を、
                        <span className="heroSection__keep">やさしく、わかりやすく</span>
                        受け取るための
                        <span className="heroSection__keep">スタジオサイトです。</span>
                    </p>
                </div>
            </div>
        </section>
    );
}
