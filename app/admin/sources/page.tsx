'use client';

import { useState, useEffect } from 'react';

interface Source {
    id: number;
    name: string;
    url: string;
    createdAt: string;
}

export default function SourcesPage() {
    const [sources, setSources] = useState<Source[]>([]);
    const [name, setName] = useState('');
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    useEffect(() => {
        fetchSources();
    }, []);

    const fetchSources = async () => {
        try {
            const res = await fetch('/api/sources');
            const data = await res.json();
            setSources(data);
        } catch (error) {
            console.error('Error fetching sources:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            const res = await fetch('/api/sources', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, url }),
            });

            if (res.ok) {
                setMessage({ type: 'success', text: 'Source added successfully!' });
                setName('');
                setUrl('');
                fetchSources();
            } else {
                const error = await res.json();
                setMessage({ type: 'error', text: error.error || 'Failed to add source' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Network error' });
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this source?')) return;

        try {
            const res = await fetch(`/api/sources?id=${id}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                setMessage({ type: 'success', text: 'Source deleted successfully!' });
                fetchSources();
            } else {
                setMessage({ type: 'error', text: 'Failed to delete source' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Network error' });
        }
    };

    const handleRunScraper = async () => {
        setLoading(true);
        setMessage(null);

        try {
            const res = await fetch('/api/scrape', {
                method: 'POST',
            });

            const data = await res.json();

            if (res.ok) {
                setMessage({
                    type: 'success',
                    text: `Scraper completed! Added ${data.articlesAdded} articles in ${data.duration}`,
                });
            } else {
                setMessage({ type: 'error', text: data.error || 'Scraper failed' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Network error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">Source Management</h1>
                    <p className="text-gray-300">Add and manage your news sources</p>
                </div>

                {message && (
                    <div
                        className={`mb-6 p-4 rounded-lg ${message.type === 'success'
                                ? 'bg-green-500/20 border border-green-500 text-green-100'
                                : 'bg-red-500/20 border border-red-500 text-red-100'
                            }`}
                    >
                        {message.text}
                    </div>
                )}

                {/* Add Source Form */}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8 border border-white/20">
                    <h2 className="text-2xl font-semibold text-white mb-4">Add New Source</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-200 mb-2">
                                Source Name
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g., TechCrunch"
                                required
                                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-200 mb-2">
                                Website URL
                            </label>
                            <input
                                type="url"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                placeholder="https://techcrunch.com"
                                required
                                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>
                        <div className="flex gap-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Adding...' : 'Add Source'}
                            </button>
                            <button
                                type="button"
                                onClick={handleRunScraper}
                                disabled={loading || sources.length === 0}
                                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Running...' : 'Run Scraper Now'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Sources List */}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                    <h2 className="text-2xl font-semibold text-white mb-4">
                        Current Sources ({sources.length})
                    </h2>
                    {sources.length === 0 ? (
                        <p className="text-gray-400">No sources added yet. Add your first source above!</p>
                    ) : (
                        <div className="space-y-3">
                            {sources.map((source) => (
                                <div
                                    key={source.id}
                                    className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
                                >
                                    <div>
                                        <h3 className="text-lg font-semibold text-white">{source.name}</h3>
                                        <a
                                            href={source.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-purple-300 hover:text-purple-200 hover:underline"
                                        >
                                            {source.url}
                                        </a>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(source.id)}
                                        className="px-4 py-2 bg-red-500/20 text-red-300 rounded-lg hover:bg-red-500/30 transition-colors"
                                    >
                                        Delete
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
