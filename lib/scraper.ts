import { chromium } from 'playwright';
import { prisma } from './db';
import { generateSnippet } from './gemini';

interface Article {
    title: string;
    url: string;
    content: string;
}

// Social media domains to exclude
const SOCIAL_MEDIA_DOMAINS = [
    'twitter.com',
    'x.com',
    'facebook.com',
    'linkedin.com',
    'instagram.com',
    'reddit.com',
    'tiktok.com',
    'youtube.com',
];

function isSocialMedia(url: string): boolean {
    try {
        const urlObj = new URL(url);
        return SOCIAL_MEDIA_DOMAINS.some(domain => urlObj.hostname.includes(domain));
    } catch {
        return false;
    }
}

async function extractArticlesFromPage(page: any, sourceUrl: string): Promise<Article[]> {
    const articles: Article[] = [];

    try {
        // Wait for page to load
        await page.waitForLoadState('networkidle', { timeout: 10000 });

        // Extract all links that might be articles
        const links = await page.evaluate(() => {
            const articleLinks: { title: string; url: string }[] = [];

            // Look for common article selectors
            const selectors = [
                'article a[href]',
                '.post a[href]',
                '.article a[href]',
                '.story a[href]',
                'h1 a[href]',
                'h2 a[href]',
                'h3 a[href]',
                '[class*="headline"] a[href]',
                '[class*="title"] a[href]',
            ];

            const foundLinks = new Set<string>();

            selectors.forEach(selector => {
                const elements = document.querySelectorAll(selector);
                elements.forEach((el: any) => {
                    const href = el.href;
                    const title = el.textContent?.trim() || el.getAttribute('title') || '';

                    if (href && title && title.length > 10 && !foundLinks.has(href)) {
                        foundLinks.add(href);
                        articleLinks.push({ title, url: href });
                    }
                });
            });

            return articleLinks.slice(0, 10); // Limit to 10 most recent
        });

        // Filter out social media and invalid links
        const validLinks = links.filter((link: { title: string; url: string }) => {
            try {
                const url = new URL(link.url);
                return !isSocialMedia(link.url) && (url.protocol === 'http:' || url.protocol === 'https:');
            } catch {
                return false;
            }
        });

        // Extract content from each article
        for (const link of validLinks.slice(0, 5)) { // Process top 5 articles
            try {
                const articlePage = await page.context().newPage();
                await articlePage.goto(link.url, { timeout: 15000, waitUntil: 'domcontentloaded' });

                // Extract article content
                const content = await articlePage.evaluate(() => {
                    // Try to find the main content
                    const selectors = [
                        'article',
                        '[role="main"]',
                        '.post-content',
                        '.article-content',
                        '.entry-content',
                        'main',
                    ];

                    for (const selector of selectors) {
                        const element = document.querySelector(selector);
                        if (element) {
                            return element.textContent?.trim() || '';
                        }
                    }

                    // Fallback: get all paragraphs
                    const paragraphs = Array.from(document.querySelectorAll('p'));
                    return paragraphs.map(p => p.textContent?.trim()).filter(Boolean).join(' ');
                });

                await articlePage.close();

                if (content && content.length > 100) {
                    articles.push({
                        title: link.title,
                        url: link.url,
                        content: content.slice(0, 5000), // Limit content size
                    });
                }
            } catch (error) {
                console.error(`Error extracting article ${link.url}:`, error);
            }
        }
    } catch (error) {
        console.error(`Error extracting articles from ${sourceUrl}:`, error);
    }

    return articles;
}

export async function runScraper(): Promise<{ success: boolean; articlesAdded: number; errors: string[] }> {
    const errors: string[] = [];
    let articlesAdded = 0;

    let browser;

    try {
        // Fetch all sources
        const sources = await prisma.source.findMany();

        if (sources.length === 0) {
            return { success: true, articlesAdded: 0, errors: ['No sources configured'] };
        }

        // Launch browser
        browser = await chromium.launch({ headless: true });
        const context = await browser.newContext({
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        });

        // Process each source
        for (const source of sources) {
            try {
                console.log(`Scraping ${source.name} (${source.url})...`);

                const page = await context.newPage();
                await page.goto(source.url, { timeout: 30000, waitUntil: 'domcontentloaded' });

                // Extract articles
                const articles = await extractArticlesFromPage(page, source.url);
                await page.close();

                console.log(`Found ${articles.length} articles from ${source.name}`);

                // Process each article
                for (const article of articles) {
                    try {
                        // Check if article already exists (deduplication)
                        const existing = await prisma.news.findUnique({
                            where: { url: article.url },
                        });

                        if (existing) {
                            console.log(`Article already exists: ${article.title}`);
                            continue;
                        }

                        // Generate snippet using Gemini
                        const snippet = await generateSnippet(article.content);

                        // Save to database
                        await prisma.news.create({
                            data: {
                                title: article.title,
                                url: article.url,
                                snippet,
                                sourceName: source.name,
                                sourceUrl: source.url,
                                content: article.content,
                                publishedAt: new Date(),
                            },
                        });

                        articlesAdded++;
                        console.log(`Added article: ${article.title}`);
                    } catch (error: any) {
                        const errorMsg = `Error processing article ${article.title}: ${error.message}`;
                        console.error(errorMsg);
                        errors.push(errorMsg);
                    }
                }
            } catch (error: any) {
                const errorMsg = `Error scraping ${source.name}: ${error.message}`;
                console.error(errorMsg);
                errors.push(errorMsg);
            }
        }

        await context.close();

    } catch (error: any) {
        const errorMsg = `Scraper error: ${error.message}`;
        console.error(errorMsg);
        errors.push(errorMsg);
        return { success: false, articlesAdded, errors };
    } finally {
        if (browser) {
            await browser.close();
        }
    }

    return { success: true, articlesAdded, errors };
}
