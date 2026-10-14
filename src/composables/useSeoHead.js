/**
 * src/composables/useSeoHead.js
 * SEO composable adapted for Octavio Miranda site
 */

import { useHead } from '@vueuse/head';

// Configuración base
const BASE_URL = 'https://octaviomiranda.com';
const DEFAULT_TITLE = 'Octavio Miranda - Las luces de Palpanuma';
const DEFAULT_DESCRIPTION = 'Nazca, una chica de catorce años, emprende un peligroso viaje en busca de las misteriosas luces de la montaña Palpanuma.';
const DEFAULT_IMAGE = 'https://octaviomiranda.com/og-default.jpg';

export function useHomeSeo() {
  const seoData = {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    image: DEFAULT_IMAGE,
    url: BASE_URL,
  };

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Octavio Miranda',
    description: DEFAULT_DESCRIPTION,
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    image: DEFAULT_IMAGE,
    sameAs: [BASE_URL],
  };

  useHead(() => ({
    title: seoData.title,
    meta: [
      { name: 'description', content: seoData.description },
      { name: 'keywords', content: 'libros, narrativa, Las luces de Palpanuma, Octavio Miranda' },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: seoData.title },
      { property: 'og:description', content: seoData.description },
      { property: 'og:image', content: seoData.image },
      { property: 'og:url', content: seoData.url },
      { property: 'og:locale', content: 'es_PE' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: seoData.title },
      { name: 'twitter:description', content: seoData.description },
      { name: 'twitter:image', content: seoData.image },
    ],
    link: [
      { rel: 'canonical', href: seoData.url },
    ],
    script: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(homeJsonLd),
      },
    ],
  }));
}

export function useStaticPageSeo(title, description, page) {
  const pageTitle = `${title} | Octavio Miranda`;
  const pageUrl = `${BASE_URL}/${page}`;

  useHead(() => ({
    title: pageTitle,
    meta: [
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: pageTitle },
      { property: 'og:description', content: description },
      { property: 'og:image', content: DEFAULT_IMAGE },
      { property: 'og:url', content: pageUrl },
      { property: 'og:locale', content: 'es_PE' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    link: [
      { rel: 'canonical', href: pageUrl },
    ],
  }));
}

export function useProductSeo(product, images = []) {
  if (!product) return;

  const seoTitle = `${product.name} | Octavio Miranda`;
  const seoDescription = product.shortDescription || product.longDescription?.slice(0, 155) || DEFAULT_DESCRIPTION;
  const seoImage = images[0] || DEFAULT_IMAGE;
  const seoUrl = `${BASE_URL}/product/${product.id}`;

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.longDescription || product.shortDescription || '',
    image: images,
    category: product.category || undefined,
    sku: product.product_code || undefined,
    offers: {
      '@type': 'Offer',
      url: seoUrl,
      priceCurrency: 'PEN',
      price: product.price?.toFixed(2),
      availability: 'https://schema.org/InStock',
    },
  };

  useHead(() => ({
    title: seoTitle,
    meta: [
      { name: 'description', content: seoDescription },
      { property: 'og:type', content: 'product' },
      { property: 'og:title', content: seoTitle },
      { property: 'og:description', content: seoDescription },
      { property: 'og:image', content: seoImage },
      { property: 'og:url', content: seoUrl },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    link: [
      { rel: 'canonical', href: seoUrl },
    ],
    script: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(productJsonLd),
      },
    ],
  }));
}

export function useBreadcrumbSeo(category = '', subcategory = '') {
  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Inicio',
      item: BASE_URL,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Libros',
      item: `${BASE_URL}/Storie-item`,
    },
  ];

  let position = 3;
  if (category && category !== 'Todos') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position,
      name: category,
      item: `${BASE_URL}/Storie-item?category=${encodeURIComponent(category)}`,
    });
    position++;
  }

  if (subcategory) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position,
      name: subcategory,
      item: `${BASE_URL}/Storie-item?category=${encodeURIComponent(category)}&subcategory=${encodeURIComponent(subcategory)}`,
    });
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  useHead(() => ({
    script: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(breadcrumbJsonLd),
      },
    ],
  }));
}

export function useDefaultSeo() {
  useHead(() => ({
    title: DEFAULT_TITLE,
    meta: [
      { name: 'description', content: DEFAULT_DESCRIPTION },
      { property: 'og:title', content: DEFAULT_TITLE },
      { property: 'og:description', content: DEFAULT_DESCRIPTION },
      { property: 'og:image', content: DEFAULT_IMAGE },
    ],
  }));
}
