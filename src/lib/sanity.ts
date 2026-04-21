import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const client = createClient({
    projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'vn2ena2o',
    dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
    apiVersion: import.meta.env.VITE_SANITY_API_VERSION || '2023-05-03',
    useCdn: true, // `false` if you want to ensure fresh data
    token: import.meta.env.VITE_SANITY_API_TOKEN, // Optional, only if you need to bypass CORS or write
});

const builder = imageUrlBuilder(client);

export function urlFor(source: any) {
    return builder.image(source);
}

// Helper function to fetch data with GROQ
export async function getSanityData(query: string, params = {}) {
    try {
        return await client.fetch(query, params);
    } catch (error) {
        console.error('Sanity fetch error:', error);
        return null;
    }
}
