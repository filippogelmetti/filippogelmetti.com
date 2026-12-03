import { ResolveFn, Routes } from '@angular/router';
import { portfolioData } from '@data/_portfolio-data';
import { HomePageComponent } from '@pages/home-page/home-page.component';
import { AboutPageComponent } from '@pages/about-page/about-page.component';
import { ClientsPageComponent } from '@pages/clients-page/clients-page.component';
import { NotFoundPageComponent } from '@pages/not-found-page/not-found-page.component';
import { ContactPageComponent } from '@pages/contact-page/contact-page.component';
import { HonorsPageComponent } from '@pages/honors-page/honors-page.component';
import { PortfolioPageComponent } from '@pages/portfolio-page/portfolio-page.component';
import { PortfolioItemComponent } from '@pages/portfolio-item/portfolio-item.component';
import { ServicesPageComponent } from '@pages/services-page/services-page.component';

const portfolioItemTitle: ResolveFn<string> = (route) => {
  const slug = route.paramMap.get('slug');
  const item = portfolioData.find((project) => project.slug === slug);

  return item
    ? `${item.name} | Portfolio | Filippo Gelmetti`
    : 'Project not found | Filippo Gelmetti';
};

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    title: 'Filippo Gelmetti | Full-Stack Developer',
  },
  {
    path: 'about',
    component: AboutPageComponent,
    title: 'About | Filippo Gelmetti',
  },
  {
    path: 'clients',
    component: ClientsPageComponent,
    title: 'Clients | Filippo Gelmetti',
  },
  {
    path: 'contact',
    component: ContactPageComponent,
    title: 'Contact | Filippo Gelmetti',
  },
  {
    path: 'honors',
    component: HonorsPageComponent,
    title: 'Honors | Filippo Gelmetti',
  },
  {
    path: 'portfolio',
    component: PortfolioPageComponent,
    title: 'Portfolio | Filippo Gelmetti',
  },
  {
    path: 'services',
    component: ServicesPageComponent,
    title: 'Services | Filippo Gelmetti',
  },
  {
    path: 'portfolio/:slug',
    component: PortfolioItemComponent,
    title: portfolioItemTitle,
  },
  {
    path: '**',
    component: NotFoundPageComponent,
    title: 'Page not found | Filippo Gelmetti',
  },
];
