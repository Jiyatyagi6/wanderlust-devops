import axios from 'axios';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { zodResolver } from '@hookform/resolvers/zod';
import FormField from '@/components/form-field';
import PageLayout from '@/layouts/page-layout';
import { TSignUpSchema, signUpSchema } from '@/lib/types';
import { apiUrl, errorMessage } from '@/utils/api';

export default function SignUp() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TSignUpSchema>({ resolver: zodResolver(signUpSchema) });

  const signUp = async ({ username, email, password }: TSignUpSchema) => {
    try {
      await axios.post(apiUrl('/api/auth/email-password/signup'), {
        name: username,
        email,
        password,
      });
      toast.success('Your account is ready.');
      navigate('/');
    } catch (reason) {
      toast.error(errorMessage(reason));
    }
  };

  return (
    <PageLayout
      narrow
      title="Create an account"
      intro="This is a demo website. Please use a password that you do not use anywhere else."
    >
      <form
        noValidate
        onSubmit={handleSubmit(signUp)}
        className="glass space-y-5 rounded-3xl p-6 md:p-10"
      >
        <FormField label="Username" hint="At least 5 characters." error={errors.username?.message}>
          {(field) => <input {...field} {...register('username')} autoComplete="username" />}
        </FormField>
        <FormField label="Email" error={errors.email?.message}>
          {(field) => <input {...field} {...register('email')} type="email" autoComplete="email" />}
        </FormField>
        <FormField label="Password" hint="At least 8 characters." error={errors.password?.message}>
          {(field) => (
            <input
              {...field}
              {...register('password')}
              type="password"
              autoComplete="new-password"
            />
          )}
        </FormField>
        <FormField label="Repeat the password" error={errors.confirmPassword?.message}>
          {(field) => (
            <input
              {...field}
              {...register('confirmPassword')}
              type="password"
              autoComplete="new-password"
            />
          )}
        </FormField>
        <button type="submit" disabled={isSubmitting} className="btn-brand btn disabled:opacity-60">
          {isSubmitting ? 'Creating…' : 'Create account'}
        </button>
        <p className="text-light-description dark:text-dark-description">
          Already have an account?{' '}
          <Link to="/signin" className="text-link">
            Sign in
          </Link>
        </p>
      </form>
    </PageLayout>
  );
}
