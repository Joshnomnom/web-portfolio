import type { MetadataRoute } from 'next';
import { projects, siteUrl } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: siteUrl, priority: 1 },
        { url: `${siteUrl}/profile`, priority: 0.8 },
        ...projects.map((project) => ({
            url: `${siteUrl}/projects/${project.slug}`,
            priority: 0.7,
        })),
    ];
}
