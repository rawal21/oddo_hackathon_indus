import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useGetProfileQuery, useUpdateProfileMutation, useChangePasswordMutation } from '../features/user/userApi';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Skeleton from '../components/common/Skeleton';
import { toast } from 'react-hot-toast';

const profileSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Current password is required to save changes'),
});

const passwordSchema = z.object({
    oldPassword: z.string().min(1, 'Old password is required'),
    newPassword: z.string().min(6, 'New password must be at least 6 characters'),
    confirmPassword: z.string().min(6, 'Confirm password is required'),
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

type ProfileFormData = z.infer<typeof profileSchema>;
type PasswordFormData = z.infer<typeof passwordSchema>;

const ProfilePage = () => {
    const { data: profile, isLoading } = useGetProfileQuery({});
    const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
    const [changePassword, { isLoading: isChangingPassword }] = useChangePasswordMutation();

    const {
        register: registerProfile,
        handleSubmit: handleProfileSubmit,
        formState: { errors: profileErrors },
        reset: resetProfile,
    } = useForm<ProfileFormData>({
        resolver: zodResolver(profileSchema),
        values: profile ? { name: profile.name, email: profile.email, password: '' } : undefined,
    });

    const {
        register: registerPassword,
        handleSubmit: handlePasswordSubmit,
        formState: { errors: passwordErrors },
        reset: resetPassword,
    } = useForm<PasswordFormData>({
        resolver: zodResolver(passwordSchema),
    });

    const onUpdateProfile = async (data: ProfileFormData) => {
        try {
            await updateProfile(data).unwrap();
            toast.success('Profile updated successfully');
            resetProfile({ ...data, password: '' });
        } catch (err) { }
    };

    const onChangePassword = async (data: PasswordFormData) => {
        try {
            await changePassword(data).unwrap();
            toast.success('Password changed successfully');
            resetPassword();
        } catch (err) { }
    };

    if (isLoading) {
        return (
            <div className="max-w-4xl mx-auto py-8 px-4">
                <Skeleton className="h-8 w-48 mb-6" />
                <div className="bg-white shadow rounded-lg p-6 space-y-6">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-8">My Profile</h1>

            <div className="grid grid-cols-1 gap-8">
                {/* Profile Info */}
                <section className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">Profile Information</h2>
                    <form onSubmit={handleProfileSubmit(onUpdateProfile)} className="space-y-4">
                        <Input
                            label="Name"
                            {...registerProfile('name')}
                            error={profileErrors.name}
                        />
                        <Input
                            label="Email"
                            type="email"
                            {...registerProfile('email')}
                            error={profileErrors.email}
                        />
                        <Input
                            label="Current Password"
                            type="password"
                            placeholder="Enter password to confirm changes"
                            {...registerProfile('password')}
                            error={profileErrors.password}
                        />
                        <Button type="submit" isLoading={isUpdating}>
                            Save Changes
                        </Button>
                    </form>
                </section>

                {/* Change Password */}
                <section className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">Change Password</h2>
                    <form onSubmit={handlePasswordSubmit(onChangePassword)} className="space-y-4">
                        <Input
                            label="Old Password"
                            type="password"
                            {...registerPassword('oldPassword')}
                            error={passwordErrors.oldPassword}
                        />
                        <Input
                            label="New Password"
                            type="password"
                            {...registerPassword('newPassword')}
                            error={passwordErrors.newPassword}
                        />
                        <Input
                            label="Confirm New Password"
                            type="password"
                            {...registerPassword('confirmPassword')}
                            error={passwordErrors.confirmPassword}
                        />
                        <Button type="submit" isLoading={isChangingPassword} variant="secondary">
                            Update Password
                        </Button>
                    </form>
                </section>
            </div>
        </div>
    );
};

export default ProfilePage;
