import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import emailjs from "@emailjs/browser";

// フォームで扱う入力値の型
export type ContactFormState = {
    user_name: string;
    user_email: string;
    subject: string;
    message: string;
};

// 各入力欄ごとのエラーメッセージ用の型
type FieldErrors = Partial<Record<keyof ContactFormState, string>>;

// 送信結果メッセージの状態管理用の型
type StatusState =
    | { type: "idle"; message: "" }
    | { type: "success"; message: "送信が完了しました" }
    | { type: "error"; message: "送信に失敗しました" };

// フォーム初期値
const initialFormState: ContactFormState = {
    user_name: "",
    user_email: "",
    subject: "",
    message: "",
};

// メールアドレス形式チェック用の正規表現
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// お問い合わせフォームの入力・送信・バリデーションをまとめたカスタムフック
export function useEmail() {
    // EmailJS の sendForm で使うフォーム参照
    const formRef = useRef<HTMLFormElement | null>(null);

    // 入力値管理
    const [formData, setFormData] = useState<ContactFormState>(initialFormState);

    // 入力エラー管理
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

    // 送信結果メッセージ管理
    const [status, setStatus] = useState<StatusState>({
        type: "idle",
        message: "",
    });

    // 送信中かどうかの状態
    const [isSubmitting, setIsSubmitting] = useState(false);

    // .env.local から EmailJS の設定値を取得
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // 入力欄の変更を state に反映し、該当エラーも消す
    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setFieldErrors((prev) => ({
            ...prev,
            [name]: "",
        }));

        // 入力し直したら送信結果メッセージをリセット
        if (status.type !== "idle") {
            setStatus({ type: "idle", message: "" });
        }
    };

    // フォーム入力値を課題仕様に合わせてチェック
    const validateForm = () => {
        const errors: FieldErrors = {};

        if (!formData.user_name.trim()) {
            errors.user_name = "お名前を入力してください。";
        }

        if (!formData.user_email.trim()) {
            errors.user_email = "メールアドレスを入力してください。";
        } else if (!emailPattern.test(formData.user_email.trim())) {
            errors.user_email = "メールアドレスの形式を確認してください。";
        }

        if (!formData.subject.trim()) {
            errors.subject = "件名を入力してください。";
        }

        if (!formData.message.trim()) {
            errors.message = "お問い合わせ内容を入力してください。";
        } else if (formData.message.trim().length < 10) {
            errors.message = "お問い合わせ内容は10文字以上で入力してください。";
        }

        return errors;
    };

    // 送信ボタン押下時の処理
    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // バリデーション実行
        const errors = validateForm();
        setFieldErrors(errors);

        // エラーがあれば送信しない
        if (Object.keys(errors).length > 0) {
            return;
        }

        // EmailJS 設定不足や formRef 未取得時のエラー処理
        if (!serviceId || !templateId || !publicKey || !formRef.current) {
            setStatus({
                type: "error",
                message: "送信に失敗しました",
            });
            return;
        }

        try {
            // 送信開始
            setIsSubmitting(true);
            setStatus({ type: "idle", message: "" });

            // EmailJS で実際にメール送信
            await emailjs.sendForm(serviceId, templateId, formRef.current, {
                publicKey,
            });

            // 成功時はメッセージ表示＋フォーム初期化
            setStatus({
                type: "success",
                message: "送信が完了しました",
            });
            setFormData(initialFormState);
            setFieldErrors({});
        } catch (error) {
            console.error("EmailJS send failed:", error);

            // 失敗時メッセージ
            setStatus({
                type: "error",
                message: "送信に失敗しました",
            });
        } finally {
            // 成功失敗に関わらず送信中状態を解除
            setIsSubmitting(false);
        }
    };

    // ContactSection 側で使う値と関数をまとめて返す
    return {
        formRef,
        formData,
        fieldErrors,
        status,
        isSubmitting,
        handleChange,
        handleSubmit,
    };
}
