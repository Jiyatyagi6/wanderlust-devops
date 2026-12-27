import { Link, useNavigate } from 'react-router-dom';
import AddGoogleIcon from '@/assets/svg/google-color-icon.svg';
import AddGithubIcon from '@/assets/svg/github-icon.svg';
import { useForm } from 'react-hook-form';
import type { FieldValues } from 'react-hook-form';
import { TSignUpSchema, signUpSchema } from '@/lib/types';
import 'react-toastify/dist/ReactToastify.css';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';

function signin() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<TSignUpSchema>({ resolver: zodResolver(signUpSchema) });

  const onSubmit = async (data: FieldValues) => {
    if (data.email === 'abc@gamil.com') {
      toast.error('Submitting form is failed');
      return;
    }

    // TODO: Server-side validation
    await new Promise((resolve) => setTimeout(resolve, 1000));

    reset();
    navigate('/');
  };

  return (
    <div className="glass m-4 w-11/12 max-w-3xl flex-grow cursor-default self-center rounded-2xl px-2 py-8 text-light-primary dark:text-dark-primary">
      <div className="mb-4 flex justify-center">
        <div className="flex w-full items-center justify-center">
          <h2 className="w-3/4 text-center text-lg font-bold sm:text-xl">Sign up to WanderLust</h2>
        </div>
      </div>
      <div className="m-2 mt-8 flex flex-col items-center justify-center gap-2">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full md:w-3/4">
          <div className="mb-2">
            <input
              {...register('username')}
              type="text"
              placeholder="Username"
              className="w-full rounded-lg bg-white/70 p-3 font-normal outline-none ring-coral-500 placeholder:text-sm placeholder:text-neutral-600 focus:ring-2 dark:bg-night-900/70 dark:placeholder:text-neutral-400"
            />
            {errors.username && (
              <p className="p-3 text-xs text-red-700 dark:text-red-400">{`${errors.username.message}`}</p>
            )}
          </div>

          <div className="mb-2">
            <input
              {...register('email')}
              type="email"
              placeholder="Email"
              className="w-full rounded-lg bg-white/70 p-3 font-normal outline-none ring-coral-500 placeholder:text-sm placeholder:text-neutral-600 focus:ring-2 dark:bg-night-900/70 dark:placeholder:text-neutral-400"
            />
            {errors.email && (
              <p className="p-3 text-xs text-red-700 dark:text-red-400">{`${errors.email.message}`}</p>
            )}
          </div>

          <div className="mb-2">
            <input
              {...register('password')}
              type="password"
              placeholder="Password"
              className="w-full rounded-lg bg-white/70 p-3 font-normal outline-none ring-coral-500 placeholder:text-sm placeholder:text-neutral-600 focus:ring-2 dark:bg-night-900/70 dark:placeholder:text-neutral-400"
            />
            {errors.password && (
              <p className="p-3 text-xs text-red-700 dark:text-red-400">{`${errors.password.message}`}</p>
            )}
          </div>

          <div className="mb-4">
            <input
              {...register('confirmPassword')}
              type="password"
              placeholder="Confirm Password"
              className="w-full rounded-lg bg-white/70 p-3 font-normal outline-none ring-coral-500 placeholder:text-sm placeholder:text-neutral-600 focus:ring-2 dark:bg-night-900/70 dark:placeholder:text-neutral-400"
            />
            {errors.confirmPassword && (
              <p className="p-3 text-xs text-red-700 dark:text-red-400">{`${errors.confirmPassword.message}`}</p>
            )}
          </div>

          <button
            disabled={isSubmitting}
            type="submit"
            className="btn-brand flex w-full items-center justify-center rounded-lg p-3 text-base font-medium disabled:opacity-60 sm:text-lg sm:font-semibold"
          >
            Sign Up
          </button>
        </form>
        <div className="mt-2 flex w-5/6 flex-col items-center justify-center gap-4 text-center text-sm font-normal sm:text-base">
          <p>
            Already have an account?
            <Link
              to={'/signin'}
              className="font-semibold text-coral-700 hover:underline dark:text-coral-400"
            >
              {' '}
              Log in now
            </Link>
          </p>

          <span>OR</span>
        </div>

        <Link
          to={'/google-auth'}
          className="flex w-full items-center justify-center space-x-2 rounded-lg border-2 border-b-4  border-night-400/50 bg-white/70 p-3 text-center text-night-900 hover:bg-white md:w-3/4"
        >
          <img className="h-4 w-6 pl-1 sm:h-5 sm:w-10" src={AddGoogleIcon} />
          <span className="text-sm sm:text-base">Continue with Google</span>
        </Link>

        <Link
          to={'/github-auth'}
          className="flex w-full items-center justify-center space-x-2 rounded-lg border-2 border-b-4 border-night-400/50 bg-white/70 p-3 text-center text-night-900 hover:bg-white md:w-3/4"
        >
          <img className="h-4 w-6 sm:h-5 sm:w-10" src={AddGithubIcon} />
          <span className="text-sm sm:text-base">Continue with Github</span>
        </Link>
      </div>
    </div>
  );
}

export default signin;
