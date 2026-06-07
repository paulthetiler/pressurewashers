const base = 'https://rapidpressurewasherrepairs.co.uk';

export default function sitemap() {
  return [
    { url: base, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/pressure-washer-repairs-liverpool`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/karcher-pressure-washer-repairs-liverpool`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/service-maintenance`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/contact`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.7 },
  ];
}
