import Link from 'next/link';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div>
            <nav className="bg-black/50 backdrop-blur-lg border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-8">
                            <Link href="/" className="text-white font-bold text-xl">
                                TechMeHigh
                            </Link>
                            <Link
                                href="/admin/sources"
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                Sources
                            </Link>
                        </div>
                        <Link
                            href="/"
                            className="text-gray-300 hover:text-white transition-colors text-sm"
                        >
                            ← Back to Feed
                        </Link>
                    </div>
                </div>
            </nav>
            {children}
        </div>
    );
}
