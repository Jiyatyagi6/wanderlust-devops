import axios from 'axios';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { zodResolver } from '@hookform/resolvers/zod';
import FormField from '@/components/form-field';
import PageLayout from '@/layouts/page-layout';
import { TSignInSchema, signInSchema } from '@/lib/types';
import { apiUrl, errorMessage } from '@/utils/api';

export default function SignIn() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TSignInSchema>({ resolver: zodResolver(signInSchema) });

  const signIn = async (data: TSignInSchema) => {
    try {
      const response = await axios.post(apiUrl('/api/auth/email-password/signin'), data);
      toast.success(`Welcome back, ${response.data.user.name}!`);
      navigate('/');
    } catch (reason) {
      toast.error(errorMessage(reason));
    }
  };

  return (
    <PageLayout
      narrow
      title="Sign in"
      intro="An account is optional: you can read and write stories without one."
    >
      <form
        noValidate
        onSubmit={handleSubmit(signIn)}
        className="glass space-y-5 rounded-3xl p-6 md:p-10"
      >
        <FormField label="Email" error={errors.email?.message}>
          {(field) => <input {...field} {...register('email')} type="email" autoComplete="email" />}
        </FormField>
        <FormField label="Password" error={errors.password?.message}>
          {(field) => (
            <input
              {...field}
              {...register('password')}
              type="password"
              autoComplete="current-password"
            />
          )}
        </FormField>
        <button type="submit" disabled={isSubmitting} className="btn-brand btn disabled:opacity-60">
          {isSubmitting ? 'Signing in…' : 'Sign in'}
        </button>
        <p className="text-light-description dark:text-dark-description">
          No account yet?{' '}
          <Link to="/signup" className="text-link">
            Create one
          </Link>
        </p>
      </form>
    </PageLayout>
  );
}
