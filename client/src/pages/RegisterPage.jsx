import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { authApi } from '../api/auth.js';
import { getApiError } from '../api/http.js';
import { useAuth } from '../features/auth/useAuth.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import AuthLayout from '../components/AuthLayout.jsx';
import TextField from '../components/TextField.jsx';
import PasswordField from '../components/PasswordField.jsx';
import Button from '../components/Button.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';

const FIELDS = ['name', 'email', 'password'];

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be at most 50 characters'),
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(72, 'Password must be at most 72 characters'),
});

export default function RegisterPage() {
  usePageTitle('Create account');
  const { setUser } = useAuth();
  const [formError, setFormError] = useState(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', password: '' },
  });

  const signUp = useMutation({
    mutationFn: authApi.register,
    onSuccess: setUser,
    onError: (err) => {
      const apiError = getApiError(err);

      if (apiError.code === 'CONFLICT') {
        setError('email', { type: 'server', message: 'Email already in use' });
        return;
      }
      const fieldErrors = apiError.details.filter((d) => FIELDS.includes(d.field));
      if (fieldErrors.length > 0) {
        fieldErrors.forEach((d) => setError(d.field, { type: 'server', message: d.message }));
        return;
      }
      setFormError(apiError.message);
    },
  });

  const onSubmit = (values) => {
    setFormError(null);
    signUp.mutate(values);
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Keep your tasks private, organized, and accessible anywhere."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="text-label-lg text-primary hover:underline">
            Log in
          </Link>
        </>
      }
    >
      {formError && <ErrorBanner message={formError} />}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-gutter-md">
        <TextField
          label="Full name"
          autoComplete="name"
          placeholder="Ahmed Ali"
          error={errors.name?.message}
          {...register('name')}
        />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="ahmed@taskmanager.app"
          error={errors.email?.message}
          {...register('email')}
        />
        <PasswordField
          label="Password"
          autoComplete="new-password"
          placeholder="Create a password"
          hint="Minimum 8 characters"
          error={errors.password?.message}
          {...register('password')}
        />
        <Button type="submit" loading={signUp.isPending} className="mt-gutter-xs w-full">
          Create account
        </Button>
      </form>
    </AuthLayout>
  );
}
