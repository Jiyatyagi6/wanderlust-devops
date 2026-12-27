type CategoryColors = Map<string, [string, string]>;

const selected = 'bg-orange-500 text-zinc-950 dark:text-zinc-950 ring-2 ring-orange-300';

const categoryColors: CategoryColors = new Map([
  ['Travel', ['bg-orange-200 dark:bg-orange-900', selected]],
  ['Nature', ['bg-zinc-300 dark:bg-zinc-700', selected]],
  ['City', ['bg-orange-100 dark:bg-amber-900', selected]],
  ['Adventure', ['bg-orange-300 dark:bg-orange-800', selected]],
  ['Beaches', ['bg-stone-300 dark:bg-stone-600', selected]],
  ['Landmarks', ['bg-zinc-400/70 dark:bg-zinc-600', selected]],
]);

export const categories: string[] = Array.from(categoryColors.keys());

export function getCategoryColors(category: string): [string, string] {
  const colorTuple: [string, string] | undefined = categoryColors.get(category);
  return colorTuple ?? ['bg-zinc-300 dark:bg-zinc-700', selected];
}
