import { AfterViewInit, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { COLLECTION_ITEMS } from '../../core/data/portfolio.data';
import { ThemeService } from '../../core/services/theme.service';
import { SoundService } from '../../core/services/sound.service';

@Component({
  selector: 'app-collection',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent],
  template: `
    <app-navbar breadcrumb="COLLECTION" />

    <main class="page-main container">
      <section class="collection-hero">
        <span class="h2-tag">( 04 . COLLECTION )</span>
        <h1 class="collection-h1">Collection</h1>
        <p class="collection-sub">
          Notes, experiments, tutorials, and thoughts beyond client work.
        </p>
      </section>

      <section class="collection-grid pad-120">
        @for (item of items; track item.slug) {
          <a
            [routerLink]="['/collection', item.slug]"
            class="collection-card"
            (mouseenter)="sound.playHover()"
          >
            <div class="card-top">
              <span class="h2-tag">{{ item.tag }}</span>
              <span class="h2-tag">{{ item.category }}</span>
            </div>
            <h2 class="card-title">{{ item.title }}</h2>
            <p class="card-summary">{{ item.summary }}</p>
            <span class="h2-tag read-more">READ NOTE ↗</span>
          </a>
        }
      </section>
    </main>

    <app-footer />
  `,
  styles: [`
    .page-main { padding-top: var(--nav-height); }
    .collection-hero { padding-top: 3rem; }
    .collection-h1 { margin-block: 1rem; }
    .collection-sub {
      font-family: var(--font-display);
      font-size: clamp(1.35rem, 2.2vw, 2rem);
      max-width: 42ch;
      opacity: 0.85;
    }
    .collection-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }
    .collection-card {
      padding: 2rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      background: var(--color-box);
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      transition: transform 0.35s var(--ease-out), background-color 0.3s var(--ease-out);
    }
    .collection-card:hover {
      transform: translateY(-4px);
    }
    .card-top {
      display: flex;
      justify-content: space-between;
    }
    .card-title {
      font-size: 1.85rem;
      line-height: 1.2;
    }
    .card-summary {
      opacity: 0.78;
      line-height: 1.5;
      flex: 1;
    }
  `],
})
export class CollectionComponent implements OnInit, AfterViewInit {
  private readonly theme = inject(ThemeService);
  readonly sound = inject(SoundService);
  readonly items = COLLECTION_ITEMS;

  ngOnInit(): void {
    this.theme.setTheme('theme-1');
  }

  ngAfterViewInit(): void {
    gsap.from('.collection-card', {
      y: 36,
      opacity: 0,
      duration: 0.75,
      stagger: 0.1,
      ease: 'power3.out',
    });
  }
}
