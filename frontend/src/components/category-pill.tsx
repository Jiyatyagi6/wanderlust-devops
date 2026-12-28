import { getCategoryColors } from '@/utils/category-colors';
import { twMerge } from 'tailwind-merge';

interface CategoryPillProps extends React.HTMLAttributes<HTMLSpanElement> {
  category: string;
  selected?: boolean;
  disabled?: boolean;
}

export default function CategoryPill({
  category,
  disabled,
  selected = false,
  className,
}: CategoryPillProps) {
  const disabledColor: string =
    'opacity-50 bg-light-primary/10 dark:bg-dark-primary/10 dark:text-dark-primary/50 cursor-not-allowed';

  const [defaultColor, selectedColor]: [string, string] = getCategoryColors(category);

  const getSelectedColor = (selected: boolean): string => {
    return selected ? selectedColor : defaultColor;
  };

  return (
    <span
      className={twMerge(
        'inline-block rounded-3xl px-3 py-1 text-xs font-medium text-light-primary/90 dark:text-dark-primary/90',
        disabled ? disabledColor : getSelectedColor(selected),
        className
      )}
    >
      {category}
    </span>
  );
}
