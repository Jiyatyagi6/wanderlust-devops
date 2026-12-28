type CategoryColors = Map<string, [string, string]>;

const selected = 'bg-coral-500 text-night-950 dark:text-night-950 ring-2 ring-coral-300';

const categoryColors: CategoryColors = new Map([
  ['Travel', ['bg-coral-200 dark:bg-coral-900', selected]],
  ['Nature', ['bg-night-300 dark:bg-night-700', selected]],
  ['City', ['bg-spark-200 dark:bg-spark-800', selected]],
  ['Adventure', ['bg-coral-300 dark:bg-coral-800', selected]],
  ['Beaches', ['bg-night-300 dark:bg-night-600', selected]],
  ['Mountains', ['bg-spark-200 dark:bg-spark-800', selected]],
  ['Landmarks', ['bg-night-400/70 dark:bg-night-600', selected]],
]);

export const categories: string[] = Array.from(categoryColors.keys());

export function getCategoryColors(category: string): [string, string] {
  const colorTuple: [string, string] | undefined = categoryColors.get(category);
  return colorTuple ?? ['bg-night-300 dark:bg-night-700', selected];
}
