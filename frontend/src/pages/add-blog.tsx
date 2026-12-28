import axios from 'axios';
import { ChangeEvent, FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CategoryPill from '@/components/category-pill';
import FormField from '@/components/form-field';
import ModalComponent from '@/components/modal';
import PageLayout from '@/layouts/page-layout';
import { apiUrl, errorMessage } from '@/utils/api';
import { categories } from '@/utils/category-colors';
import { readingMinutes } from '@/utils/post-text';

const MAX_CATEGORIES = 3;

const emptyPost = {
  title: '',
  authorName: '',
  imageLink: '',
  categories: [] as string[],
  description: '',
  isFeaturedPost: false,
};

type FormData = typeof emptyPost;
type Errors = Partial<Record<keyof FormData, string>>;

function findErrors(post: FormData): Errors {
  const errors: Errors = {};
  if (!post.title.trim()) errors.title = 'Write a title.';
  if (!post.description.trim()) errors.description = 'Write your story.';
  if (!post.authorName.trim()) errors.authorName = 'Write your name or a pen name.';
  if (!/^https?:\/\/.+\.(jpg|jpeg|png|webp)$/i.test(post.imageLink)) {
    errors.imageLink = 'Use an image link that ends with .jpg, .jpeg, .png or .webp.';
  }
  if (post.categories.length === 0) errors.categories = 'Choose at least one topic.';
  return errors;
}

export default function AddBlog() {
  const navigate = useNavigate();
  const [post, setPost] = useState<FormData>(emptyPost);
  const [checked, setChecked] = useState(false); // errors show after the first try to publish
  const [sending, setSending] = useState(false);
  const [modal, setModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');
  const errors: Errors = checked ? findErrors(post) : {};

  const change = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setPost({ ...post, [event.target.name]: event.target.value });

  const toggleCategory = (category: string) =>
    setPost({
      ...post,
      categories: post.categories.includes(category)
        ? post.categories.filter((name) => name !== category)
        : [...post.categories, category],
    });

  const publish = async (event: FormEvent) => {
    event.preventDefault();
    setChecked(true);
    if (Object.keys(findErrors(post)).length > 0) {
      toast.error('Some fields need your attention.');
      return;
    }
    setSending(true);
    try {
      await axios.post(apiUrl('/api/posts/'), post);
      toast.success('Your story is published!');
      navigate('/#stories');
    } catch (reason) {
      toast.error(errorMessage(reason));
      setSending(false);
    }
  };

  return (
    <PageLayout
      narrow
      title="Write a story"
      intro="Share a place, a route or something that you learned on the way. Everyone who opens this website can read it."
    >
      <form noValidate onSubmit={publish} className="glass space-y-6 rounded-3xl p-6 md:p-10">
        <FormField label="Title" error={errors.title}>
          {(field) => (
            <input
              {...field}
              name="title"
              autoComplete="off"
              placeholder="Three quiet days in the mountains"
              value={post.title}
              onChange={change}
            />
          )}
        </FormField>

        <FormField
          label="Your story"
          error={errors.description}
          hint={
            post.description.trim()
              ? `${readingMinutes(
                  post.description
                )} min read. Start a line with ## to make a heading.`
              : 'Start a line with ## to make a heading. Two or more headings also make a list of contents.'
          }
        >
          {(field) => (
            <textarea
              {...field}
              name="description"
              rows={10}
              placeholder="Where did you go, and what should others know?"
              value={post.description}
              onChange={change}
            />
          )}
        </FormField>

        <FormField label="Author name" error={errors.authorName}>
          {(field) => (
            <input
              {...field}
              name="authorName"
              autoComplete="name"
              value={post.authorName}
              onChange={change}
            />
          )}
        </FormField>

        <FormField
          label="Cover image"
          error={errors.imageLink}
          hint="Paste a link to an image that you may use, or choose one of ours."
        >
          {(field) => (
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                {...field}
                type="url"
                name="imageLink"
                autoComplete="off"
                placeholder="https://"
                value={post.imageLink}
                onChange={change}
              />
              <button
                type="button"
                className="btn-quiet btn shrink-0"
                onClick={() => setModal(true)}
              >
                Pick image
              </button>
            </div>
          )}
        </FormField>
        {post.imageLink && !findErrors(post).imageLink && (
          <img
            src={post.imageLink}
            alt="Preview of the cover"
            className="h-48 w-full rounded-2xl object-cover"
          />
        )}

        <fieldset>
          <legend className="mb-2 font-medium text-light-title dark:text-dark-title">
            Topics (up to {MAX_CATEGORIES})
          </legend>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const selected = post.categories.includes(category);
              const disabled = !selected && post.categories.length >= MAX_CATEGORIES;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  disabled={disabled}
                  onClick={() => toggleCategory(category)}
                >
                  <CategoryPill
                    category={category}
                    selected={selected}
                    disabled={disabled}
                    className="px-4 py-2 text-sm"
                  />
                </button>
              );
            })}
          </div>
          {errors.categories && (
            <p className="mt-2 text-sm font-medium text-coral-700 dark:text-coral-300">
              {errors.categories}
            </p>
          )}
        </fieldset>

        <label className="flex items-center gap-3 text-light-title dark:text-dark-title">
          <input
            type="checkbox"
            className="h-5 w-5 accent-coral-500"
            checked={post.isFeaturedPost}
            onChange={() => setPost({ ...post, isFeaturedPost: !post.isFeaturedPost })}
          />
          Show this story in the featured list
        </label>

        <div className="flex flex-wrap gap-3 border-t border-night-500/20 pt-6">
          <button type="submit" disabled={sending} className="btn-brand btn disabled:opacity-60">
            {sending ? 'Publishing…' : 'Publish story'}
          </button>
          <button type="button" className="btn-quiet btn" onClick={() => navigate(-1)}>
            Cancel
          </button>
        </div>
      </form>
      <ModalComponent
        selectedImage={selectedImage}
        handleImageSelect={setSelectedImage}
        handleSelector={() => {
          setPost({ ...post, imageLink: selectedImage });
          setModal(false);
        }}
        setModal={setModal}
        modal={modal}
      />
    </PageLayout>
  );
}
