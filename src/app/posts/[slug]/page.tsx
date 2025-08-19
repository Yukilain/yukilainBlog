import { getAllPostIds, getPostData } from '@/lib/posts';
import { notFound } from 'next/navigation';
import Link from 'next/link';

type Params = {
  slug: string
}

type Props = {
  params: Params
}

// Generate static paths for all posts
export async function generateStaticParams() {
  const paths = getAllPostIds();
  // The paths should be an array of objects, where each object has a `slug` property
  // e.g. [{ slug: 'getting-started-with-nextjs' }, { slug: 'exploring-tailwind-css' }]
  return paths.map(path => ({
    slug: path.params.id
  }));
}

export default async function Post({ params }: Props) {
  const { slug } = params;
  let post;

  try {
    post = await getPostData(slug);
  } catch (error) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-8 sm:p-12 md:p-24">
      <div className="w-full max-w-4xl">
         <Link href="/" className="text-blue-600 hover:underline mb-8 block">
          &larr; Back to home
        </Link>
        <article className="prose lg:prose-xl dark:prose-invert">
          <h1>{post.title}</h1>
          <div className="text-gray-500 dark:text-gray-400 text-sm mb-4">
            <time dateTime={post.date}>{post.date}</time>
          </div>
          <div dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
        </article>
      </div>
    </main>
  );
}
