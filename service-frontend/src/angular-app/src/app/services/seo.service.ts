import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';

type PortfolioPageMetadata = {
  title: string;
  description: string;
  path: string;
  imagePath: string;
};

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly siteUrl = 'https://filippogelmetti.com';

  updatePortfolioPage(metadata: PortfolioPageMetadata): void {
    const canonicalUrl = new URL(metadata.path, this.siteUrl).href;
    const imageUrl = new URL(metadata.imagePath, this.siteUrl).href;

    this.meta.updateTag({
      name: 'description',
      content: metadata.description,
    });
    this.meta.updateTag({ property: 'og:type', content: 'article' });
    this.meta.updateTag({ property: 'og:title', content: metadata.title });
    this.meta.updateTag({
      property: 'og:description',
      content: metadata.description,
    });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: imageUrl });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: metadata.title });
    this.meta.updateTag({
      name: 'twitter:description',
      content: metadata.description,
    });
    this.meta.updateTag({ name: 'twitter:image', content: imageUrl });

    let canonicalLink =
      this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = this.document.createElement('link');
      canonicalLink.rel = 'canonical';
      this.document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;
  }
}
