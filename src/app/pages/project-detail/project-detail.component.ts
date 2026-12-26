import { AfterViewInit, Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import gsap from 'gsap';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { ProjectItem, SELECTED_PROJECTS } from '../../core/data/portfolio.data';
import { ThemeService } from '../../core/services/theme.service';
import { SoundService } from '../../core/services/sound.service';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent],
  template: `
    <app-navbar [breadcrumb]="'PROJECTS / ' + (project()?.title?.toUpperCase() || 'WORK')" />

    <main class="page-main">
      @if (project(); as p) {
        <section class="container project-hero">
          <div class="hero-meta">
            <span class="h2-tag">{{ p.category }}</span>
            <span class="h2-tag">{{ p.status }} · {{ p.year }}</span>
          </div>

          <h1 class="project-h1">{{ p.title }}</h1>
          <p class="project-sub">{{ p.subtitle }}</p>

          @if (p.url) {
            <a [href]="p.url" target="_blank" rel="noopener" class="btn-primary" (mouseenter)="sound.playHover()">
              Visit {{ p.url }}
            </a>
          }
        </section>

        <section class="container showcase-banner">
          @if (p.image) {
            <div class="banner-image-wrap">
              <img [src]="p.image" [alt]="p.title + ' live website screenshot'" class="banner-img" />
            </div>
          } @else {
            <div class="banner-box" [style.backgroundColor]="p.bgColor" [style.color]="p.accentColor">
              <span class="h2-tag">{{ p.type }} · {{ p.status }}</span>
              <h2 class="banner-title">{{ p.title }}</h2>
              <span class="h2-tag">{{ p.url || 'IN ACTIVE DEVELOPMENT' }}</span>
            </div>
          }
        </section>

        <section class="container pad-120 detail-grid">
          <div class="detail-left">
            <span class="h2-tag">( OVERVIEW )</span>
            <p class="overview-copy">{{ p.overview }}</p>

            <span class="h2-tag block-label">( KEY HIGHLIGHTS )</span>
            <ul class="highlights-list">
              @for (h of p.highlights; track h) {
                <li>{{ h }}</li>
              }
            </ul>
          </div>

          <div class="detail-right">
            <div class="spec-box">
              <span class="h2-tag">DELIVERABLES</span>
              <ul>
                @for (d of p.deliverables; track d) {
                  <li>{{ d }}</li>
                }
              </ul>
            </div>
            <div class="spec-box">
              <span class="h2-tag">TECH STACK</span>
              <ul>
                @for (s of p.stack; track s) {
                  <li>{{ s }}</li>
                }
              </ul>
            </div>
          </div>
        </section>

        @if (nextProject(); as next) {
          <section class="container up-next-sec">
            <a [routerLink]="['/projects', next.slug]" class="up-next-link" (mouseenter)="sound.playHover()">
              <div class="marquee-wrap" aria-hidden="true">
                <div class="marquee-track h2-tag">
                  <span>( UP NEXT ) KEEP SCROLLING · ( UP NEXT ) KEEP SCROLLING · ( UP NEXT ) KEEP SCROLLING ·&nbsp;</span>
                  <span>( UP NEXT ) KEEP SCROLLING · ( UP NEXT ) KEEP SCROLLING · ( UP NEXT ) KEEP SCROLLING ·&nbsp;</span>
                </div>
              </div>
              <span class="up-next-title">{{ next.title }} →</span>
            </a>
          </section>
        }
      }
    </main>

    <app-footer />
  `,
  styles: [`
    .page-main { padding-top: calc(var(--nav-height) + 2rem); }
    .project-hero { padding-bottom: 3rem; }
    .hero-meta {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1.5rem;
    }
    .project-h1 { margin-bottom: 1rem; }
    .project-sub {
      font-family: var(--font-display);
      font-size: clamp(1.5rem, 2.5vw, 2.25rem);
      margin-bottom: 2rem;
      opacity: 0.85;
    }
    .banner-image-wrap {
      aspect-ratio: 16 / 10;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      overflow: hidden;
      background: #0e0e0e;
    }
    .banner-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: center;
      display: block;
    }
    .banner-box {
      aspect-ratio: 16 / 7;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      padding: 2.5rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      text-align: center;
    }
    .banner-title {
      font-size: clamp(3rem, 7vw, 6.5rem);
    }
    .detail-grid {
      display: grid;
      grid-template-columns: 1.6fr 1fr;
      gap: 4rem;
    }
    .overview-copy {
      font-family: var(--font-display);
      font-size: 1.75rem;
      line-height: 1.35;
      margin-block: 1.25rem 3rem;
    }
    .block-label { display: block; margin-bottom: 1rem; }
    .highlights-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }
    .highlights-list li {
      padding-left: 1.25rem;
      position: relative;
      line-height: 1.5;
    }
    .highlights-list li::before {
      content: '→';
      position: absolute;
      left: 0;
      font-family: var(--font-mono);
    }
    .detail-right {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    .spec-box {
      padding: 1.5rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      background: var(--color-box);
    }
    .spec-box ul {
      list-style: none;
      margin-top: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .up-next-sec {
      padding-block: 4rem;
      border-top: 1px solid var(--color-border);
      overflow: hidden;
    }
    .marquee-wrap {
      overflow: hidden;
      width: 100%;
    }
    .marquee-track {
      display: flex;
      width: max-content;
      animation: marquee 18s linear infinite;
    }
    .up-next-link {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .up-next-title {
      font-family: var(--font-display);
      font-size: clamp(2.5rem, 6vw, 5rem);
      font-weight: 200;
    }
    @media (max-width: 768px) {
      .detail-grid { grid-template-columns: 1fr; gap: 2.5rem; }
    }
  `],
})
export class ProjectDetailComponent implements OnInit, AfterViewInit {
  private readonly route = inject(ActivatedRoute);
  private readonly theme = inject(ThemeService);
  readonly sound = inject(SoundService);

  readonly project = signal<ProjectItem | undefined>(undefined);
  readonly nextProject = signal<ProjectItem | undefined>(undefined);

  ngOnInit(): void {
    this.theme.setTheme('theme-1');
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      const idx = SELECTED_PROJECTS.findIndex((p) => p.slug === slug);
      if (idx >= 0) {
        this.project.set(SELECTED_PROJECTS[idx]);
        this.nextProject.set(SELECTED_PROJECTS[(idx + 1) % SELECTED_PROJECTS.length]);
      } else {
        this.project.set(SELECTED_PROJECTS[0]);
        this.nextProject.set(SELECTED_PROJECTS[1]);
      }
    });
  }

  ngAfterViewInit(): void {
    gsap.from('.project-h1, .banner-box', {
      y: 32,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: 'power3.out',
    });
  }
}
