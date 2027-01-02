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

const schema = z.object({
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export default function LoginPage() {
  usePageTitle('Log in');
  const { setUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { email: '', password: '' },
  });

  const login = useMutation({ mutationFn: authApi.login, onSuccess: setUser });
  const apiError = login.error ? getApiError(login.error) : null;

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to access your tasks and deadlines."
      footer={
        <>
          No account?{' '}
          <Link to="/register" className="text-label-lg text-primary hover:underline">
            Register
          </Link>
        </>
      }
    >
      {apiError && <ErrorBanner message={apiError.message} />}

      <form
        onSubmit={handleSubmit((values) => login.mutate(values))}
        noValidate
        className="flex flex-col gap-gutter-md"
      >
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
          autoComplete="current-password"
          placeholder="Enter your password"
          error={errors.password?.message}
          {...register('password')}
        />
        <Button type="submit" loading={login.isPending} className="mt-gutter-xs w-full">
          Log in
        </Button>
      </form>
    </AuthLayout>
  );
}
