import Link from 'next/link';
import ArticleCard from '@/components/ArticleCard';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

async function getArticles() {
  try {
    const articles = await prisma.news.findMany({
      orderBy: { publishedAt: 'desc' },
      take: 50,
    });
    return articles;
  } catch (error) {
    console.error('Error fetching articles:', error);
    return [];
  }
}

export default async function Home() {
  const articles = await getArticles();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/50 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                TechMeHigh
              </h1>
              <span className="text-gray-400 text-sm hidden sm:inline">
                AI-Powered Tech News Aggregator
              </span>
            </div>
            <Link
              href="/admin/sources"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors text-sm font-medium"
            >
              Admin
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {articles.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-12 border border-white/10 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-4">
                No Articles Yet
              </h2>
              <p className="text-gray-300 mb-8">
                Get started by adding news sources in the admin panel, then run the scraper to fetch the latest tech news.
              </p>
              <Link
                href="/admin/sources"
                className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
              >
                Add Sources
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Latest News</h2>
              <p className="text-gray-400">
                {articles.length} article{articles.length !== 1 ? 's' : ''} from your sources
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article: any) => (
                <ArticleCard
                  key={article.id}
                  title={article.title}
                  snippet={article.snippet}
                  url={article.url}
                  sourceName={article.sourceName}
                  sourceUrl={article.sourceUrl}
                  publishedAt={article.publishedAt.toISOString()}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/10 bg-black/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-400 text-sm">
            Powered by Gemini AI • Built with Next.js & Playwright
          </p>
        </div>
      </footer>
    </div>
  );
}
