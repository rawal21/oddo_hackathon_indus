import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import {
    useForgotPasswordMutation,
    useVerifyOtpMutation,
    useResetPasswordMutation
} from './authApi';
import { toast } from 'react-toastify';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const emailSchema = yup.object({
    email: yup.string().email('Invalid email').required('Email is required'),
});

const otpSchema = yup.object({
    otp: yup.string().length(6, 'OTP must be 6 digits').required('OTP is required'),
});

const resetSchema = yup.object({
    password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    confirmPassword: yup.string().oneOf([yup.ref('password')], 'Passwords must match'),
});

const ForgotPassword = () => {
    const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: Reset
    const [email, setEmail] = useState('');
    const [resetToken, setResetToken] = useState('');
    const navigate = useNavigate();

    const [forgotPassword, { isLoading: isForgotLoading }] = useForgotPasswordMutation();
    const [verifyOtp, { isLoading: isVerifyLoading }] = useVerifyOtpMutation();
    const [resetPassword, { isLoading: isResetLoading }] = useResetPasswordMutation();

    const handleEmailSubmit = async (data: { email: string }) => {
        try {
            await forgotPassword(data).unwrap();
            setEmail(data.email);
            setStep(2);
            toast.info('OTP sent to your email');
        } catch (err: any) {
            toast.error(err?.data?.message || 'Failed to send OTP');
        }
    };

    const handleOtpSubmit = async (data: { otp: string }) => {
        try {
            const response = await verifyOtp({ email, otp: data.otp }).unwrap();
            // result is { success, message, data: { resetToken } }
            setResetToken(response.data.resetToken);
            setStep(3);
            toast.success('OTP verified');
        } catch (err: any) {
            toast.error(err?.data?.message || 'Invalid OTP');
        }
    };

    const handleResetSubmit = async (data: any) => {
        try {
            await resetPassword({ resetToken, newPassword: data.password }).unwrap();
            toast.success('Password reset successfully! Please login.');
            navigate('/auth/login');
        } catch (err: any) {
            toast.error(err?.data?.message || 'Failed to reset password');
        }
    };

    return (
        <div className="max-w-md w-full space-y-8">
            <div>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    {step === 1 && 'Reset your password'}
                    {step === 2 && 'Enter Security Code'}
                    {step === 3 && 'Create New Password'}
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    {step === 1 && "Enter your email address and we'll send you an OTP."}
                    {step === 2 && `We sent a 6-digit code to ${email}`}
                    {step === 3 && 'Your new password must be different from previous passwords.'}
                </p>
            </div>

            {step === 1 && <EmailForm onSubmit={handleEmailSubmit} isLoading={isForgotLoading} />}
            {step === 2 && <OtpForm onSubmit={handleOtpSubmit} isLoading={isVerifyLoading} onBack={() => setStep(1)} />}
            {step === 3 && <ResetForm onSubmit={handleResetSubmit} isLoading={isResetLoading} />}

            <div className="mt-6 text-center text-sm">
                <Link to="/auth/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                    Back to login
                </Link>
            </div>
        </div>
    );
};

const EmailForm = ({ onSubmit, isLoading }: any) => {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(emailSchema),
    });
    return (
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <Input label="Email address" {...register('email')} error={errors.email as any} />
            <Button type="submit" isLoading={isLoading}>Send Reset Link</Button>
        </form>
    );
};

const OtpForm = ({ onSubmit, isLoading, onBack }: any) => {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(otpSchema),
    });
    return (
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <Input label="OTP Code" placeholder="6-digit code" {...register('otp')} error={errors.otp as any} />
            <div className="flex gap-4">
                <Button type="button" variant="secondary" onClick={onBack}>Back</Button>
                <Button type="submit" isLoading={isLoading}>Verify Code</Button>
            </div>
        </form>
    );
};

const ResetForm = ({ onSubmit, isLoading }: any) => {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(resetSchema),
    });
    return (
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <Input label="New Password" type="password" {...register('password')} error={errors.password as any} />
            <Input label="Confirm New Password" type="password" {...register('confirmPassword')} error={errors.confirmPassword as any} />
            <Button type="submit" isLoading={isLoading}>Reset Password</Button>
        </form>
    );
};

export default ForgotPassword;
