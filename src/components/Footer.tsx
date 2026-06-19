// Footer全体。ロゴ、ナビ、補足文、コピーライトを中央揃えでまとめる
import "./Footer.css";

export default function Footer() {
    return (
        <footer className="siteFooter">
            {/* 背景装飾。青い光だけを置いて主張しすぎない見た目にする */}
            <div className="siteFooter__bg" aria-hidden="true">
                <span className="siteFooter__glow siteFooter__glow--1" />
                <span className="siteFooter__glow siteFooter__glow--2" />
            </div>

            <div className="siteFooter__inner">
                {/* ページ先頭へ戻るロゴ */}
                <a href="#top" className="siteFooter__logo">
                    SLATE
                </a>

                {/* フッターナビ。Headerと同じ導線を下にも置く */}
                <nav className="siteFooter__nav" aria-label="フッターナビゲーション">
                    <a href="#top" className="siteFooter__link">
                        Home
                    </a>
                    <a href="#about" className="siteFooter__link">
                        About
                    </a>
                    <a href="#contact" className="siteFooter__link">
                        Contact
                    </a>
                </nav>

                {/* 補足コピー */}
                <p className="siteFooter__description">
                    Simple contact experience for modern web projects.
                </p>

                {/* コピーライト */}
                <p className="siteFooter__copyright">© 2026 Ashida Rina</p>
            </div>
        </footer>
    );
}
