interface DotsProps {
  labels: string[]; // one dot for each name
  active: number;
  onSelect: (index: number) => void;
}

// Small dots under a slider. The dots look small, but the area to tap is much larger.
export default function Dots({ labels, active, onSelect }: DotsProps) {
  return (
    <div className="flex flex-wrap justify-center">
      {labels.map((label, index) => (
        <button
          key={index}
          type="button"
          aria-label={`Show ${label}`}
          aria-current={index === active}
          className="group grid h-11 w-7 place-items-center"
          onClick={() => onSelect(index)}
        >
          <span
            className={`h-2 w-2 rounded-full transition duration-300 ${
              index === active
                ? 'scale-150 bg-coral-500'
                : 'bg-night-400 group-hover:bg-coral-300 dark:bg-night-300/60'
            }`}
          />
        </button>
      ))}
    </div>
  );
}
