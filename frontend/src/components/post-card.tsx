import { useNavigate } from 'react-router-dom';
import { motion, useSpring } from 'framer-motion';
import Post from '@/types/post-type';
import formatPostTime from '@/utils/format-post-time';
import CategoryPill from '@/components/category-pill';
import { createSlug } from '@/utils/slug-generator';
import { TestProps } from '@/types/test-props';

interface PostCardProps extends TestProps {
  post: Post;
  active: boolean; // true for the card in the centre of the carousel
  onSelect: () => void;
}

// One card of the carousel. The centre card opens its post, and a side card moves to the centre.
export default function PostCard({ post, active, onSelect, testId = 'postcard' }: PostCardProps) {
  const navigate = useNavigate();
  const slug = createSlug(post.title);
  // The centre card leans towards the mouse
  const rotateX = useSpring(0, { stiffness: 180, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 18 });
  const lieFlat = () => {
    rotateX.set(0);
    rotateY.set(0);
  };
  const open = () => navigate(`/details-page/${slug}/${post._id}`, { state: { post } });

  return (
    <div data-testid={testId}>
      <motion.div
        role="link"
        aria-label={post.title}
        tabIndex={active ? 0 : -1}
        className={`glass-shine card-depth group cursor-pointer rounded-3xl border bg-night-50 transition-colors duration-300 dark:bg-night-800 ${
          active ? 'border-coral-400' : 'border-white/60 dark:border-white/10'
        }`}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        onPointerMove={(event) => {
          if (!active || event.pointerType !== 'mouse') return;
          const box = event.currentTarget.getBoundingClientRect();
          rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 22);
          rotateX.set(((event.clientY - box.top) / box.height - 0.5) * -22);
        }}
        onPointerLeave={lieFlat}
        onClick={active ? open : onSelect}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && active) open();
        }}
      >
        <div className="h-52 w-full overflow-hidden rounded-t-3xl md:h-60">
          <img
            src={post.imageLink}
            alt={post.title}
            draggable={false}
            className={`h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110 ${
              active ? '' : 'grayscale'
            }`}
          />
        </div>
        <div className="p-4 md:p-5">
          <div className="mb-1 text-xs text-light-info dark:text-dark-info">
            {post.authorName} • {formatPostTime(post.timeOfPost)}
          </div>
          <h2 className="mb-2 line-clamp-1 text-lg font-semibold text-light-title dark:text-dark-title">
            {post.title}
          </h2>
          <p className="line-clamp-2 text-sm text-light-description dark:text-dark-description">
            {post.description}
          </p>
          <div className="mt-4 flex h-7 flex-wrap gap-2 overflow-hidden">
            {post.categories.map((category, index) => (
              <CategoryPill key={`${category}-${index}`} category={category} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
