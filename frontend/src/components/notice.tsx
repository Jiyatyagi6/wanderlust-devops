import { ReactNode } from 'react';

interface NoticeProps {
  title: string;
  children: ReactNode;
  action?: { label: string; onClick: () => void };
}

// Shown when there is nothing to show, or when something went wrong
export default function Notice({ title, children, action }: NoticeProps) {
  return (
    <div role="status" className="glass rounded-2xl p-8 text-center">
      <h3 className="text-lg font-semibold text-light-title dark:text-dark-title">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-light-description dark:text-dark-description">
        {children}
      </p>
      {action && (
        <button type="button" className="btn-brand btn mt-5" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}
