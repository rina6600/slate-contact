// Contactセクション本体。説明エリアとフォームを分けて、相談しやすい構成にする
import type { CSSProperties } from "react";
import "./ContactSection.css";
import { useEmail } from "../hooks/useEmail";

// 左側に出す「よくあるご相談」の一覧
const quickTopics = [
    "LP制作の相談",
    "UI/UX改善の相談",
    "Webサイトの見直し",
];

// バリデーションエラー文の共通スタイル
const fieldErrorStyle: CSSProperties = {
    margin: "6px 0 0",
    color: "#EF4444",
    fontSize: "0.85rem",
    lineHeight: 1.6,
};

export default function ContactSection() {
    // 入力状態・送信状態・送信処理はカスタムフックにまとめる
    const {
        formRef,
        formData,
        fieldErrors,
        status,
        isSubmitting,
        handleChange,
        handleSubmit,
    } = useEmail();

    return (
        <section className="contactSection" id="contact">
            {/* 背景装飾。Aboutと世界観を揃える */}
            <div className="contactSection__bg" aria-hidden="true">
                <span className="contactSection__glow contactSection__glow--1" />
                <span className="contactSection__glow contactSection__glow--2" />

                <span className="contactSection__arc contactSection__arc--1" />
                <span className="contactSection__arc contactSection__arc--2" />

                <span className="contactSection__dots contactSection__dots--1" />
                <span className="contactSection__dots contactSection__dots--2" />
            </div>

            <div className="contactSection__inner">
                {/* 左カラム。導入文や補足情報を表示 */}
                <div className="contactSection__info">
                    <p className="contactSection__label">Contact</p>

                    <h2 className="contactSection__title">ご相談・ご質問はこちらから</h2>

                    <p className="contactSection__lead">
                        制作や改善のご相談、サイト掲載のご質問など、
                        <br />
                        お気軽にお問い合わせください。
                    </p>

                    {/* 返信目安と個人情報利用についての補足 */}
                    <div className="contactSection__notes">
                        <p className="contactSection__note">
                            返信目安は <span>1〜2営業日</span> です。
                        </p>
                        <p className="contactSection__note">
                            内容<span>確認後、メール</span>でご連絡いたします。
                        </p>
                        <p className="contactSection__note">
                            ご入力内容は<span>お問い合わせ対応以外</span>には使用しません。
                        </p>
                    </div>

                    {/* よくある相談内容。問い合わせ前の導線として置く */}
                    <div className="contactTopics">
                        <p className="contactTopics__title">よくあるご相談</p>

                        <ul className="contactTopics__list">
                            {quickTopics.map((topic) => (
                                <li key={topic}>
                                    <a href="#contact" className="contactTopics__link">
                                        <span className="contactTopics__bullet" aria-hidden="true">
                                            ・
                                        </span>
                                        <span>{topic}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* 右カラム。実際に送信するフォーム */}
                <div className="contactFormCard">
                    <h3 className="contactFormCard__title">お問い合わせフォーム</h3>

                    <form ref={formRef} className="contactForm" onSubmit={handleSubmit}>
                        {/* お名前 */}
                        <div className="contactForm__group">
                            <label className="contactForm__label" htmlFor="contact-name">
                                お名前
                                <span className="contactForm__required">必須</span>
                            </label>
                            <input
                                className="contactForm__input"
                                id="contact-name"
                                name="user_name"
                                type="text"
                                placeholder="例：田中花子"
                                autoComplete="name"
                                value={formData.user_name}
                                onChange={handleChange}
                            />
                            {fieldErrors.user_name && (
                                <p style={fieldErrorStyle}>{fieldErrors.user_name}</p>
                            )}
                        </div>

                        {/* メールアドレス */}
                        <div className="contactForm__group">
                            <label className="contactForm__label" htmlFor="contact-email">
                                メールアドレス
                                <span className="contactForm__required">必須</span>
                            </label>
                            <input
                                className="contactForm__input"
                                id="contact-email"
                                name="user_email"
                                type="email"
                                placeholder="例：example@email.com"
                                autoComplete="email"
                                value={formData.user_email}
                                onChange={handleChange}
                            />
                            {fieldErrors.user_email && (
                                <p style={fieldErrorStyle}>{fieldErrors.user_email}</p>
                            )}
                        </div>

                        {/* 件名 */}
                        <div className="contactForm__group">
                            <label className="contactForm__label" htmlFor="contact-subject">
                                件名
                                <span className="contactForm__required">必須</span>
                            </label>
                            <input
                                className="contactForm__input"
                                id="contact-subject"
                                name="subject"
                                type="text"
                                placeholder="例：お問い合わせの件"
                                value={formData.subject}
                                onChange={handleChange}
                            />
                            {fieldErrors.subject && (
                                <p style={fieldErrorStyle}>{fieldErrors.subject}</p>
                            )}
                        </div>

                        {/* お問い合わせ内容 */}
                        <div className="contactForm__group">
                            <label className="contactForm__label" htmlFor="contact-message">
                                お問い合わせ内容
                                <span className="contactForm__required">必須</span>
                            </label>
                            <textarea
                                className="contactForm__textarea"
                                id="contact-message"
                                name="message"
                                placeholder="例：ご相談内容をご入力ください（10文字以上）"
                                rows={6}
                                value={formData.message}
                                onChange={handleChange}
                            />
                            {fieldErrors.message && (
                                <p style={fieldErrorStyle}>{fieldErrors.message}</p>
                            )}
                        </div>

                        {/* 送信ボタン。送信中は文言を切り替える */}
                        <button
                            className="contactForm__submit"
                            type="submit"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "送信中..." : "送信する"}
                        </button>

                        {/* 送信結果メッセージ */}
                        {status.type !== "idle" && (
                            <p
                                className={`contactForm__status contactForm__status--${status.type}`}
                                aria-live="polite"
                            >
                                {status.message}
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}
