import { useEffect } from 'react';
import { COMPANY } from '../data/company';

export function useDocumentTitle(title, description) {
  useEffect(() => {
    document.title = title || COMPANY.homepageTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}
