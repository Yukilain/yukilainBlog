import { getSortedPostsData } from '@/lib/posts';
import Link from 'next/link';

export default function Home() {
  const allPostsData = getSortedPostsData();

  return (
    <main className="flex min-h-screen flex-col items-center p-8 sm:p-12 md:p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          My Awesome Blog
        </h1>
      </div>

      <section className="mt-16 w-full max-w-5xl">
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 border-t border-gray-200 pt-12 sm:pt-16 lg:grid-cols-2 lg:gap-y-16">
          {allPostsData.map(({ id, date, title, excerpt, tags }) => (
            <article key={id} className="flex max-w-xl flex-col items-start justify-between">
              <div className="flex items-center gap-x-4 text-xs">
                <time dateTime={date} className="text-gray-500">
                  {date}
                </time>
                {tags.map(tag => (
                   <span key={tag} className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">
                     {tag}
                   </span>
                ))}
              </div>
              <div className="group relative">
                <h3 className="mt-3 text-2xl font-semibold leading-8 text-gray-900 group-hover:text-gray-600">
                  <Link href={`/posts/${id}`}>
                    <span className="absolute inset-0" />
                    {title}
                  </Link>
                </h3>
                <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
