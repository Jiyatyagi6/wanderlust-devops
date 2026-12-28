import { Link } from 'react-router-dom';
import { menuLinks } from '@/components/site-menu';
import PageLayout from '@/layouts/page-layout';

export default function NotFound() {
  return (
    <PageLayout
      narrow
      title="This page is not on our map"
      intro="The address may have a mistake, or the page may have moved."
    >
      <div className="glass rounded-3xl p-6 md:p-10">
        <h2 className="text-lg font-semibold text-light-title dark:text-dark-title">
          Try one of these instead
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {[{ label: 'Home', to: '/' }, ...menuLinks].map(({ label, to }) => (
            <li key={to}>
              <Link to={to} className="text-link">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageLayout>
  );
}
