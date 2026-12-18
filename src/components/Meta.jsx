import { useEffect } from 'react';

const Meta = ({ title, description, image, url, type = 'website', schemaData }) => {
  useEffect(() => {
    // Update standard meta tags
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.content = description || '';

    // Update title
    document.title = title || document.title;

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = title || '';

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = description || '';

    const ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg && image) ogImg.content = image;

    // Update structured data if provided
    if (schemaData) {
      let scriptEl = document.querySelector('script[type="application/ld+json"]');
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(schemaData);
    }
  }, [title, description, image, url, type, schemaData]);

  return null;
};

export default Meta;