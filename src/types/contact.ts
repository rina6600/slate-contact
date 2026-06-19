// セクション見出し用の props 型
export type SectionTitleProps = {
    label: string
    title: string
    description?: string
}

// 特徴カード用の props 型
export type FeatureCardProps = {
    number: string
    title: string
    description: string
}

// お問い合わせフォームの入力データ型
export type ContactFormData = {
    name: string
    email: string
    subject: string
    message: string
}

// フォームの各項目ごとのエラー内容を管理する型
export type FormErrors = {
    name?: string
    email?: string
    subject?: string
    message?: string
}

// メール送信状態を表す型
export type EmailStatus = 'idle' | 'loading' | 'success' | 'error'
