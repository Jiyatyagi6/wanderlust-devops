import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import CategoryPill from '@/components/category-pill';
import Notice from '@/components/notice';
import SiteMenu from '@/components/site-menu';
import { Skeleton } from '@/components/ui/skeleton';
import PageLayout from '@/layouts/page-layout';
import Post from '@/types/post-type';
import { apiUrl, errorMessage } from '@/utils/api';
import formatPostTime from '@/utils/format-post-time';
import { readingMinutes, splitPost } from '@/utils/post-text';
import { createSlug } from '@/utils/slug-generator';
import usePageTitle from '@/utils/use-page-title';

// Other posts, with the most shared topics first
function relatedPosts(post: Post, all: Post[]) {
  const shared = (other: Post) =>
    other.categories.filter((category) => post.categories.includes(category)).length;
  return all
    .filter((other) => other._id !== post._id && shared(other) > 0)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, 3);
}

function RelatedPosts({ post }: { post: Post }) {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    // Extra content: without it the page still works, so an error stays silent
    axios
      .get(apiUrl('/api/posts'))
      .then((response) => setPosts(relatedPosts(post, response.data)))
      .catch(() => setPosts([]));
  }, [post]);

  if (posts.length === 0) return null;
  return (
    <section className="page-width pb-20">
      <h2 className="mb-6 font-display text-3xl text-light-title dark:text-dark-title">
        Related stories
      </h2>
      <div className="grid gap-5 md:grid-cols-3">
        {posts.map((other) => (
          <Link
            key={other._id}
            to={`/details-page/${createSlug(other.title)}/${other._id}`}
            state={{ post: other }}
            className="glass group overflow-hidden rounded-2xl transition-shadow hover:shadow-xl"
          >
            <img
              src={other.imageLink}
              alt=""
              loading="lazy"
              className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="p-4">
              <h3 className="line-clamp-2 font-semibold text-light-title dark:text-dark-title">
                {other.title}
              </h3>
              <p className="mt-2 text-sm text-light-info dark:text-dark-info">
                {other.authorName} · {readingMinutes(other.description)} min read
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function DetailsPage() {
  const { state } = useLocation();
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | undefined>(state?.post);
  const [error, setError] = useState('');
  usePageTitle(post?.title ?? 'Story');

  useEffect(() => {
    if (post) return;
    axios
      .get(apiUrl(`/api/posts/${postId}`))
      .then((response) => setPost(response.data))
      .catch((reason) => {
        const found = axios.isAxiosError(reason) && reason.response;
        setError(found ? 'This story does not exist, or it was removed.' : errorMessage(reason));
      });
  }, [post, postId]);

  if (error) {
    return (
      <PageLayout narrow title="We could not open this story">
        <Notice
          title="Nothing to read here"
          action={{ label: 'See all stories', onClick: () => navigate('/#stories') }}
        >
          {error}
        </Notice>
      </PageLayout>
    );
  }

  if (!post) {
    return (
      <main className="flex-grow" aria-busy="true" aria-label="Loading story">
        <SiteMenu />
        <Skeleton className="h-[26rem] w-full rounded-none bg-night-300 dark:bg-night-800" />
        <div className="page-width !max-w-3xl space-y-4 py-12">
          {['w-full', 'w-11/12', 'w-full', 'w-2/3'].map((width, index) => (
            <Skeleton key={index} className={`h-5 bg-night-300 dark:bg-night-700 ${width}`} />
          ))}
        </div>
      </main>
    );
  }

  const parts = splitPost(post.description);
  const headings = parts.filter(({ type }) => type === 'heading');
  const hasContents = headings.length > 1;

  return (
    <main className="flex-grow">
      <SiteMenu />
      <header className="relative flex min-h-[26rem] items-end bg-night-950 pb-10 pt-36 text-night-50 md:min-h-[32rem]">
        <img
          src={post.imageLink}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/60 to-night-950/30" />
        <div className="page-width relative !max-w-5xl">
          <Link to="/#stories" className="text-sm text-night-200 hover:text-coral-300">
            ← All stories
          </Link>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.categories.map((category) => (
              <CategoryPill key={category} category={category} />
            ))}
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-3xl leading-tight md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-night-200 md:text-base">
            By <strong className="text-night-50">{post.authorName}</strong> ·{' '}
            <time dateTime={post.timeOfPost}>{formatPostTime(post.timeOfPost)}</time> ·{' '}
            {readingMinutes(post.description)} min read
          </p>
        </div>
      </header>

      <div
        className={`page-width grid gap-10 py-12 ${
          hasContents ? '!max-w-5xl lg:grid-cols-[1fr_3fr]' : '!max-w-3xl'
        }`}
      >
        {hasContents && (
          <nav aria-label="Contents" className="h-fit text-sm lg:sticky lg:top-8">
            <h2 className="mb-3 font-semibold text-light-title dark:text-dark-title">
              In this story
            </h2>
            <ul className="space-y-2 border-l-2 border-coral-500 pl-4">
              {headings.map(({ id, text }) => (
                <li key={id}>
                  <button
                    type="button"
                    className="text-left text-light-description hover:text-coral-600 dark:text-dark-description dark:hover:text-coral-300"
                    onClick={() =>
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    {text}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <article className="space-y-5 text-lg leading-8 text-light-description dark:text-dark-description">
          {parts.map(({ type, text, id }) =>
            type === 'heading' ? (
              <h2
                key={id}
                id={id}
                className="scroll-mt-8 pt-4 font-display text-2xl text-light-title dark:text-dark-title md:text-3xl"
              >
                {text}
              </h2>
            ) : (
              <p key={id}>{text}</p>
            )
          )}
        </article>
      </div>
      <RelatedPosts post={post} />
    </main>
  );
}
