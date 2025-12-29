interface ArticleCardProps {
    title: string;
    snippet: string;
    url: string;
    sourceName: string;
    sourceUrl: string;
    publishedAt: string;
}

export default function ArticleCard({
    title,
    snippet,
    url,
    sourceName,
    sourceUrl,
    publishedAt,
}: ArticleCardProps) {
    const timeAgo = (date: string) => {
        const now = new Date();
        const published = new Date(date);
        const diffMs = now.getTime() - published.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        return `${diffDays}d ago`;
    };

    return (
        <article className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
            <div className="flex flex-col space-y-3">
                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl font-semibold text-white hover:text-purple-300 transition-colors line-clamp-2"
                >
                    {title}
                </a>

                <p className="text-gray-300 leading-relaxed line-clamp-3">
                    {snippet}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <a
                        href={sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors"
                    >
                        {sourceName}
                    </a>
                    <span className="text-xs text-gray-500">
                        {timeAgo(publishedAt)}
                    </span>
                </div>
            </div>
        </article>
    );
}
