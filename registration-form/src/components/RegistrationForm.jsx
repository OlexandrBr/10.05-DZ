import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z
    .object({
        username: z.string().min(3, { message: 'Мінімум 3 символи' }),
        email: z.string().email({ message: 'Невірний формат email' }),
        phone: z
            .string()
            .regex(/^\+380\d{9}$/, { message: 'Формат: +380XXXXXXXXX' }),
        password: z
            .string()
            .min(8, { message: 'Мінімум 8 символів' })
            .regex(/[A-Z]/, { message: 'Потрібна хоча б одна велика літера' })
            .regex(/\d/, { message: 'Потрібна хоча б одна цифра' }),
        confirmPassword: z.string().min(1, { message: 'Підтвердіть пароль' }),
        terms: z.literal(true, {
            errorMap: () => ({ message: 'Необхідно погодитись з умовами' }),
        }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Паролі не збігаються',
        path: ['confirmPassword'],
    });

const RegistrationForm = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data) => {
        await new Promise((resolve) => setTimeout(resolve, 800));
        console.log('Form submitted:', data);
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div style={styles.successBox}>
                <div style={styles.successIcon}>✓</div>
                <h3 style={styles.successTitle}>Реєстрація успішна!</h3>
                <p style={styles.successText}>Дані передано. Перевірте консоль.</p>
            </div>
        );
    }

    return (
        <div style={styles.wrapper}>
            <h2 style={styles.title}>Реєстрація</h2>
            <p style={styles.subtitle}>Заповніть всі поля для створення акаунту</p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* Username */}
                <Field label="Ім'я користувача" error={errors.username}>
                    <input
                        style={inputStyle(errors.username)}
                        placeholder="мінімум 3 символи"
                        {...register('username')}
                    />
                </Field>

                {/* Email */}
                <Field label="Електронна пошта" error={errors.email}>
                    <input
                        type="email"
                        style={inputStyle(errors.email)}
                        placeholder="name@example.com"
                        {...register('email')}
                    />
                </Field>

                {/* Phone */}
                <Field label="Номер телефону" error={errors.phone}>
                    <input
                        style={inputStyle(errors.phone)}
                        placeholder="+380XXXXXXXXX"
                        {...register('phone')}
                    />
                </Field>

                {/* Password */}
                <Field label="Пароль" error={errors.password}>
                    <div style={styles.inputWrap}>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            style={{ ...inputStyle(errors.password), paddingRight: '40px' }}
                            placeholder="мін. 8 символів, 1 велика, 1 цифра"
                            {...register('password')}
                        />
                        <button
                            type="button"
                            style={styles.eyeBtn}
                            onClick={() => setShowPassword((v) => !v)}
                            aria-label="Показати/приховати пароль"
                        >
                            {showPassword ? '🙈' : '👁'}
                        </button>
                    </div>
                </Field>

                {/* Confirm Password */}
                <Field label="Підтвердження пароля" error={errors.confirmPassword}>
                    <div style={styles.inputWrap}>
                        <input
                            type={showConfirm ? 'text' : 'password'}
                            style={{ ...inputStyle(errors.confirmPassword), paddingRight: '40px' }}
                            placeholder="повторіть пароль"
                            {...register('confirmPassword')}
                        />
                        <button
                            type="button"
                            style={styles.eyeBtn}
                            onClick={() => setShowConfirm((v) => !v)}
                            aria-label="Показати/приховати пароль"
                        >
                            {showConfirm ? '🙈' : '👁'}
                        </button>
                    </div>
                </Field>

                <hr style={styles.divider} />

                {/* Terms */}
                <div style={styles.checkRow}>
                    <input type="checkbox" id="terms" {...register('terms')} />
                    <label htmlFor="terms" style={styles.checkLabel}>
                        Я погоджуюсь з умовами використання та політикою конфіденційності
                    </label>
                </div>
                {errors.terms && <p style={styles.errMsg}>{errors.terms.message}</p>}

                <button type="submit" style={styles.submitBtn} disabled={isSubmitting}>
                    {isSubmitting ? 'Надсилаємо...' : 'Зареєструватись'}
                </button>
            </form>
        </div>
    );
};

const Field = ({ label, error, children }) => (
    <div style={{ marginBottom: '1rem' }}>
        <label style={styles.label}>{label}</label>
        {children}
        {error && <p style={styles.errMsg}>{error.message}</p>}
    </div>
);

const inputStyle = (error) => ({
    width: '100%',
    padding: '9px 12px',
    fontSize: '14px',
    border: `1px solid ${error ? '#e24b4a' : '#ccc'}`,
    borderRadius: '8px',
    outline: 'none',
    boxSizing: 'border-box',
});

const styles = {
    wrapper: {
        maxWidth: '440px',
        margin: '2rem auto',
        padding: '2rem',
        border: '1px solid #e5e5e5',
        borderRadius: '12px',
        fontFamily: 'sans-serif',
    },
    title: { fontSize: '22px', fontWeight: 500, marginBottom: '4px' },
    subtitle: { fontSize: '13px', color: '#888', marginBottom: '1.5rem' },
    label: { display: 'block', fontSize: '13px', fontWeight: 500, color: '#555', marginBottom: '5px' },
    errMsg: { color: '#e24b4a', fontSize: '12px', marginTop: '4px' },
    inputWrap: { position: 'relative' },
    eyeBtn: {
        position: 'absolute', right: '10px', top: '50%',
        transform: 'translateY(-50%)', background: 'none',
        border: 'none', cursor: 'pointer', fontSize: '16px', padding: '2px',
    },
    checkRow: { display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '1rem' },
    checkLabel: { fontSize: '13px', color: '#555', lineHeight: 1.4 },
    divider: { border: 'none', borderTop: '1px solid #eee', margin: '1.25rem 0' },
    submitBtn: {
        width: '100%', padding: '10px', fontSize: '15px', fontWeight: 500,
        background: '#534ab7', color: '#fff', border: 'none',
        borderRadius: '8px', cursor: 'pointer',
    },
    successBox: { textAlign: 'center', padding: '3rem 1rem', fontFamily: 'sans-serif' },
    successIcon: { fontSize: '48px', color: '#3b6d11', marginBottom: '1rem' },
    successTitle: { fontSize: '20px', fontWeight: 500, marginBottom: '0.5rem' },
    successText: { fontSize: '13px', color: '#888' },
};

export default RegistrationForm;
