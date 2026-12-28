import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Reveal from '@/components/reveal';
import linkIcon from '@/assets/svg/link.svg';
import Post from '@/types/post-type';
import formatPostTime from '@/utils/format-post-time';
import CategoryPill from '@/components/category-pill';
import { createSlug } from '@/utils/slug-generator';
import { TestProps } from '@/types/test-props';

export default function LatestPostCard({
  post,
  testId = 'latestpostcards',
}: { post: Post } & TestProps) {
  const navigate = useNavigate();
  const slug = createSlug(post.title);
  return (
    <Reveal from="right" testId={testId}>
      <motion.div
        className="glass glass-shine cursor-pointer rounded-2xl p-3 transition-shadow duration-300 hover:shadow-xl hover:shadow-coral-500/40"
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        role="link"
        tabIndex={0}
        onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.click()}
        onClick={() => navigate(`/details-page/${slug}/${post._id}`, { state: { post } })}
      >
        <div className="flex">
          <div className="mb-2 flex flex-1 flex-wrap gap-2">
            {post.categories.map((category, index) => (
              <CategoryPill key={`${category}-${index}`} category={category} />
            ))}
          </div>
          <img src={linkIcon} alt={post.title} className="h-3 w-3 dark:invert" />
        </div>
        <div className="mb-2 line-clamp-1 font-semibold text-light-title dark:text-dark-title">
          {post.title}
        </div>
        <div className="text-xs text-light-info dark:text-dark-info">
          {post.authorName} • {formatPostTime(post.timeOfPost)}
        </div>
      </motion.div>
    </Reveal>
  );
}
