import React, { useState } from 'react';
import { useLogin } from '../../../api/generated/authentication/authentication';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import PasswordInput from '../../../components/ui/PasswordInput';
import Label from '../../../components/ui/Label';

export const LoginForm = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { mutate: login, isPending } = useLogin({
        mutation: {
            onSuccess: (data) => {
                localStorage.setItem('token', (data.token as string) || '');
                localStorage.setItem('userId', (data.userId as string) || '');
                localStorage.setItem('username', formData.username);
                queryClient.invalidateQueries();
                // Dispatch custom event to notify auth state change
                window.dispatchEvent(new Event('auth-change'));
                navigate('/');
            },
        },
    });

    const validateForm = () => {
        const newErrors: { username?: string; password?: string } = {};

        if (!formData.username.trim()) {
            newErrors.username = 'Necesita rellenar este campo';
        }

        if (!formData.password.trim()) {
            newErrors.password = 'Necesita rellenar este campo';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            login({ data: formData });
        }
    };

    return (
        <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
                <Label htmlFor="username">Username</Label>
                <Input
                    id="username"
                    fullWidth
                    value={formData.username}
                    onChange={(e) => {
                        setFormData({ ...formData, username: e.target.value });
                        if (errors.username) setErrors({ ...errors, username: undefined });
                    }}
                />
                {errors.username && (
                    <p className="text-error text-sm mt-1">{errors.username}</p>
                )}
            </div>
            <div>
                <Label htmlFor="password">Password</Label>
                <PasswordInput
                    id="password"
                    fullWidth
                    value={formData.password}
                    onChange={(e) => {
                        setFormData({ ...formData, password: e.target.value });
                        if (errors.password) setErrors({ ...errors, password: undefined });
                    }}
                />
                {errors.password && (
                    <p className="text-error text-sm mt-1">{errors.password}</p>
                )}
            </div>
            <Button type="submit" fullWidth disabled={isPending}>
                {isPending ? 'Signing in...' : 'Sign in'}
            </Button>
        </form>
    );
};
