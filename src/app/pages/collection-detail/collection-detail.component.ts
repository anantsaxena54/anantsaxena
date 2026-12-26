import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { COLLECTION_ITEMS, CollectionItem } from '../../core/data/portfolio.data';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-collection-detail',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent],
  template: `
    <app-navbar [breadcrumb]="'COLLECTION / ' + (article()?.category?.toUpperCase() || 'NOTE')" />

    <main class="page-main container pad-120">
      @if (article(); as item) {
        <article class="article-wrap">
          <div class="article-meta">
            <span class="h2-tag">{{ item.tag }}</span>
            <span class="h2-tag">{{ item.category }}</span>
          </div>
          <h1 class="article-h1">{{ item.title }}</h1>
          <p class="article-lead">{{ item.summary }}</p>

          <div class="article-body">
            @for (para of item.body; track $index) {
              <p>{{ para }}</p>
            }
          </div>

          <a routerLink="/collection" class="btn-primary back-link">Back to Collection</a>
        </article>
      } @else {
        <p class="h2-tag">Article not found.</p>
        <a routerLink="/collection" class="btn-primary">Back to Collection</a>
      }
    </main>

    <app-footer />
  `,
  styles: [`
    .page-main { padding-top: calc(var(--nav-height) + 2rem); }
    .article-wrap { max-width: 760px; }
    .article-meta {
      display: flex;
      gap: 1.5rem;
      margin-bottom: 1.25rem;
    }
    .article-h1 {
      font-size: clamp(2.25rem, 4.5vw, 4rem);
      line-height: 1.08;
      margin-bottom: 1.5rem;
    }
    .article-lead {
      font-family: var(--font-display);
      font-size: 1.65rem;
      line-height: 1.3;
      margin-bottom: 2.5rem;
      opacity: 0.85;
    }
    .article-body {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      font-size: 1.05rem;
      line-height: 1.65;
      margin-bottom: 3rem;
    }
  `],
})
export class CollectionDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly theme = inject(ThemeService);
  readonly article = signal<CollectionItem | undefined>(undefined);

  ngOnInit(): void {
    this.theme.setTheme('theme-1');
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      this.article.set(COLLECTION_ITEMS.find((i) => i.slug === slug));
    });
  }
}
