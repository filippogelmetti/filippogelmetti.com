import { Component, ChangeDetectionStrategy } from '@angular/core';
import { portfolioData } from '@data/_portfolio-data';
import { Portfolio } from '@domain/models/portfolio';
import { PortfolioCardComponent } from '@components/portfolio-card/portfolio-card.component';

@Component({
  selector: 'portfolio-page',
  imports: [PortfolioCardComponent],
  templateUrl: './portfolio-page.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './portfolio-page.component.scss',
})
export class PortfolioPageComponent {
  public portfolio: Portfolio[] = portfolioData;
}
