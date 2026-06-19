// セクション共通見出し。label / title / description を受け取って再利用する
import type { SectionTitleProps } from '../types/contact'

function SectionTitle({ label, title, description }: SectionTitleProps) {
    return (
        <div className="section-title">
            {/* 小見出しラベル */}
            <p className="section-title__label">{label}</p>

            {/* セクションの主見出し */}
            <h2 className="section-title__heading">{title}</h2>

            {/* 説明文があるときだけ表示する */}
            {description && <p className="section-title__description">{description}</p>}
        </div>
    )
}

export default SectionTitle
