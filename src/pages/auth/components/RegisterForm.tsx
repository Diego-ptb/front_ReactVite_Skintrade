import React, { useState } from 'react';
import { useRegister } from '../../../api/generated/authentication/authentication';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import PasswordInput from '../../../components/ui/PasswordInput';
import Label from '../../../components/ui/Label';

export const RegisterForm = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        fullName: '',
        password: '',
    });
    const [errors, setErrors] = useState<{
        username?: string;
        email?: string;
        fullName?: string;
        password?: string;
    }>({});
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { mutate: register, isPending } = useRegister({
        mutation: {
            onSuccess: (data) => {
                localStorage.setItem('token', data.token || '');
                localStorage.setItem('userId', data.userId || '');
                localStorage.setItem('username', formData.username);
                queryClient.invalidateQueries();
                window.dispatchEvent(new Event('auth-change'));
                navigate('/');
            },
        },
    });

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validateForm = () => {
        const newErrors: {
            username?: string;
            email?: string;
            fullName?: string;
            password?: string;
        } = {};

        if (!formData.username.trim()) {
            newErrors.username = 'Necesita rellenar este campo';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Necesita rellenar este campo';
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Tiene que ser tipo correo (ejemplo@dominio.com)';
        }

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Necesita rellenar este campo';
        }

        if (!formData.password.trim()) {
            newErrors.password = 'Necesita rellenar este campo';
        } else if (formData.password.length < 6) {
            newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            register({ data: formData });
        }
    };

    return (
        <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
                <Label htmlFor="reg-username">Username</Label>
                <Input
                    id="reg-username"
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
                <Label htmlFor="reg-email">Email</Label>
                <Input
                    id="reg-email"
                    type="email"
                    fullWidth
                    value={formData.email}
                    onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                />
                {errors.email && (
                    <p className="text-error text-sm mt-1">{errors.email}</p>
                )}
            </div>
            <div>
                <Label htmlFor="reg-fullname">Full Name</Label>
                <Input
                    id="reg-fullname"
                    fullWidth
                    value={formData.fullName}
                    onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                />
                {errors.fullName && (
                    <p className="text-error text-sm mt-1">{errors.fullName}</p>
                )}
            </div>
            <div>
                <Label htmlFor="reg-password">Password</Label>
                <PasswordInput
                    id="reg-password"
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
                {isPending ? 'Creating account...' : 'Sign up'}
            </Button>
        </form>
    );
};
