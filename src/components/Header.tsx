// Header全体。スクロール時の背景変化と、スマホ用メニュー開閉を管理する
import { useEffect, useState } from "react";
import "./Header.css";

export default function Header() {
    // スクロール後の見た目切り替え用
    const [isScrolled, setIsScrolled] = useState(false);

    // モバイルメニュー開閉用
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // 一定量スクロールしたらヘッダー背景を付ける
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // モバイルメニュー中は背景ページをスクロールできないようにする
    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMenuOpen]);

    // メニューを閉じる処理をまとめておく
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <>
            <header className={`siteHeader ${isScrolled ? "is-scrolled" : ""}`}>
                <div className="siteHeader__inner">
                    {/* 左上ロゴ。押すとページ上部へ戻る */}
                    <a href="#top" className="siteHeader__logo" onClick={closeMenu}>
                        SLATE
                    </a>

                    {/* PC用ナビ */}
                    <nav className="siteHeader__nav" aria-label="グローバルナビゲーション">
                        <a href="#top" className="siteHeader__link">
                            Home
                        </a>
                        <span className="siteHeader__divider" aria-hidden="true">
                            /
                        </span>
                        <a href="#about" className="siteHeader__link">
                            About
                        </a>
                        <span className="siteHeader__divider" aria-hidden="true">
                            /
                        </span>
                        <a href="#contact" className="siteHeader__link">
                            Contact
                        </a>
                    </nav>

                    {/* スマホ用メニューボタン */}
                    <button
                        type="button"
                        className={`siteHeader__menuButton ${isMenuOpen ? "is-open" : ""}`}
                        aria-label={isMenuOpen ? "メニューを閉じる" : "メニューを開く"}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                    >
                        <span className="siteHeader__menuIcon" />
                    </button>
                </div>
            </header>

            {/* スマホ用メニュー本体。右上に細いパネルだけ表示する */}
            <div
                className={`mobileMenu ${isMenuOpen ? "is-open" : ""}`}
                id="mobile-navigation"
            >
                <div className="mobileMenu__inner">
                    <button
                        type="button"
                        className="mobileMenu__close"
                        aria-label="メニューを閉じる"
                        onClick={closeMenu}
                    >
                        ˄
                    </button>

                    <nav className="mobileMenu__nav" aria-label="モバイルナビゲーション">
                        <a href="#top" className="mobileMenu__link" onClick={closeMenu}>
                            Home
                        </a>
                        <a href="#about" className="mobileMenu__link" onClick={closeMenu}>
                            About
                        </a>
                        <a href="#contact" className="mobileMenu__link" onClick={closeMenu}>
                            Contact
                        </a>
                    </nav>
                </div>
            </div>
        </>
    );
}
