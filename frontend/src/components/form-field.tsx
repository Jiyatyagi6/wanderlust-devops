import { ReactNode, useId } from 'react';

interface FormFieldProps {
  label: string;
  hint?: string;
  error?: string;
  children: (props: {
    id: string;
    className: string;
    'aria-invalid': boolean;
    'aria-describedby': string;
  }) => ReactNode;
}

// A label, an input, a hint, and the error message right below the input
export default function FormField({ label, hint, error, children }: FormFieldProps) {
  const id = useId();
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block font-medium text-light-title dark:text-dark-title"
      >
        {label}
      </label>
      {children({
        id,
        className: `input ${error ? 'ring-2 ring-coral-600' : ''}`,
        'aria-invalid': Boolean(error),
        'aria-describedby': `${id}-note`,
      })}
      <p
        id={`${id}-note`}
        className={`mt-1.5 text-sm ${
          error
            ? 'font-medium text-coral-700 dark:text-coral-300'
            : 'text-light-info dark:text-dark-info'
        }`}
      >
        {error ?? hint}
      </p>
    </div>
  );
}
