import {
  Component,
  DestroyRef,
  ElementRef,
  ViewChild,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { SnakeModalComponent } from '../../shared/components/snake-modal/snake-modal.component';
import { OdometerDirective } from '../../shared/animations/odometer.directive';
import { IconTileDirective } from '../../shared/animations/icon-tile.directive';
import { HiddenWordTileComponent } from '../../shared/animations/hidden-word-tile.component';
import { ProjectCardPreviewDirective } from '../../shared/animations/project-card-preview.directive';
import { ProjectListRowDirective } from '../../shared/animations/project-list-row.directive';
import { MORE_PROJECTS, SELECTED_PROJECTS } from '../../core/data/portfolio.data';
import { ThemeService } from '../../core/services/theme.service';
import { SoundService } from '../../core/services/sound.service';
import { LenisService } from '../../core/services/lenis.service';
import { ANIMATION_CONFIG } from '../../core/config/animation.config';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    NavbarComponent,
    FooterComponent,
    SnakeModalComponent,
    OdometerDirective,
    IconTileDirective,
    HiddenWordTileComponent,
    ProjectCardPreviewDirective,
    ProjectListRowDirective,
  ],
  template: `
    <app-navbar />

    <main class="page-main">
      <!-- HERO SECTION -->
      <section class="hero-sec container">
        <div class="hero-top">
          <div class="hero-top-left">
            <span class="h2-tag hero-badge">
              <span class="spin-star" aria-hidden="true">✳</span> DESIGN &amp; DEVELOPMENT
            </span>
            <span class="h2-tag availability-pill">
              <span class="avail-dot" aria-hidden="true"></span> AVAILABLE FOR PROJECTS
            </span>
          </div>
          <div class="hero-top-right">
            <span class="scroll-cue" aria-hidden="true"></span>
            <div
              appOdometer
              class="odometer"
              title="Hover to spin 2026"
              aria-label="2026"
            >
              @for (digit of odometerDigits; track $index) {
                <div class="odometer-reel-wrap">
                  <div class="odometer-reel" [attr.data-digit]="digit">
                    @for (n of odometerStrip; track $index) {
                      <span>{{ n }}</span>
                    }
                  </div>
                </div>
              }
            </div>
          </div>
        </div>

        <div class="hero-title-row">
          <div class="hero-name-wrap">
            <h1 class="hero-h1 hero-name-outline">Anant Saxena</h1>
            <span #heroFill class="hero-h1 hero-name-fill" aria-hidden="true">Anant Saxena</span>
          </div>
          <div class="hero-edition" aria-hidden="true">
            <span class="h2-tag">EDITION / 2026 · CREATIVE DEVELOPER</span>
          </div>
        </div>

        <div class="hero-grid">
          <div class="hero-lead-cell">
            <p class="hero-sub">
              Independent designer and developer specialised in websites &amp; webapps
            </p>
            <div class="hero-cta-row">
              <a routerLink="/contact" class="btn-primary" (mouseenter)="sound.playHover()">
                Start a project
              </a>
              <a routerLink="/" fragment="projects" class="h2-tag hero-secondary-link" (mouseenter)="sound.playHover()">
                View works ↓
              </a>
            </div>
          </div>

          <div class="hero-tiles-wrap">
            <!-- Hidden Word Tile (triggers Snake Game) -->
            <app-hidden-word-tile
              bgColor="#fef0f3"
              word="PLAY SNAKE"
              ariaLabel="Play Snake Game"
              (activated)="snakeOpen.set(true); sound.playClick()"
            />

            <!-- Social Icon Tiles -->
            <a
              appIconTile
              brandColor="#E1306C"
              href="https://www.instagram.com/anantsaxena._?bqrl=MTg0dGsybTRqNnNlYg=="
              target="_blank"
              rel="noopener"
              class="grid-box hero-tile tile-ig"
              aria-label="Instagram"
              (mouseenter)="sound.playHover()"
            >
              <span class="hero-tile-idx">01</span>
              <span class="social-icon" aria-hidden="true">IG</span>
            </a>

            <a
              appIconTile
              brandColor="#0A66C2"
              href="https://www.linkedin.com/in/anant-saxena1904/"
              target="_blank"
              rel="noopener"
              class="grid-box hero-tile tile-in"
              aria-label="LinkedIn"
              (mouseenter)="sound.playHover()"
            >
              <span class="hero-tile-idx">02</span>
              <span class="social-icon" aria-hidden="true">IN</span>
            </a>

            <a
              appIconTile
              brandColor="#90211d"
              href="mailto:anantsaxena54@gmail.com"
              class="grid-box hero-tile tile-mail"
              aria-label="Email"
              (mouseenter)="sound.playHover()"
            >
              <span class="hero-tile-idx">03</span>
              <span class="social-icon" aria-hidden="true">@</span>
            </a>
          </div>
        </div>

        <div class="hero-meta-strip">
          <span class="h2-tag">BASED IN INDIA · IST</span>
          <span class="h2-tag">06 SELECTED WORKS</span>
          <span class="h2-tag">SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <!-- SELECTED PROJECTS -->
      <section id="projects" class="projects-sec container pad-120">
        <div class="section-header">
          <h2 class="h2-tag">( SELECTED PROJECTS )</h2>
          <span class="h2-tag">06 WORKS · LIVE &amp; IN PROGRESS</span>
        </div>

        <div class="projects-grid">
          @for (project of projects; track project.slug) {
            <article class="project-card" appProjectCardPreview (mouseenter)="sound.playHover()">
              <a
                [routerLink]="['/projects', project.slug]"
                class="project-visual"
                [style.backgroundColor]="project.bgColor"
              >
                <div class="project-cover-layer">
                  <div class="project-visual-top">
                    <span class="h2-tag status-pill" [class.is-progress]="project.status === 'IN PROGRESS'">
                      {{ project.status }} · {{ project.type }}
                    </span>
                    <span class="h2-tag">{{ project.year }}</span>
                  </div>

                  <div class="project-preview-center" [style.color]="project.accentColor">
                    <span class="preview-domain h2-tag">{{ project.url || 'APP IN DEVELOPMENT' }}</span>
                    <h3 class="preview-title">{{ project.title }}</h3>
                  </div>

                  <div class="project-visual-bottom">
                    <span class="h2-tag">{{ project.category }}</span>
                    <span class="h2-tag">VIEW CASE STUDY ↗</span>
                  </div>
                </div>

                <!-- Inset Preview Window (real screenshot when available) -->
                <div class="card-inset-preview" [class.has-image]="!!project.image" aria-hidden="true">
                  @if (project.image) {
                    <img [src]="project.image" [alt]="project.title + ' preview'" class="inset-img" loading="lazy" />
                  } @else {
                    <span class="h2-tag inset-label">{{ project.status }} · {{ project.title }}</span>
                    <span class="inset-url">{{ project.url || 'elevate sports lab app' }}</span>
                  }
                </div>
              </a>

              <div class="project-meta">
                <div>
                  <h3 class="project-name">
                    <a [routerLink]="['/projects', project.slug]">{{ project.title }}</a>
                  </h3>
                  <p class="project-sub">{{ project.subtitle }}</p>
                </div>
                @if (project.url) {
                  <a
                    [href]="project.url"
                    target="_blank"
                    rel="noopener"
                    class="h2-tag live-link"
                    (click)="$event.stopPropagation()"
                  >
                    VISIT SITE ↗
                  </a>
                } @else {
                  <span class="h2-tag live-link is-muted">APP BUILD</span>
                }
              </div>
            </article>
          }
        </div>
      </section>

      <!-- MORE PROJECTS INDEX (LIGHT GREY HOVER + RIGHT THUMBNAIL) -->
      <section class="more-projects-sec container">
        <div class="section-header">
          <h2 class="h2-tag">( WORK INDEX )</h2>
          <span class="h2-tag">ALL WEBSITES &amp; APPS</span>
        </div>

        <div class="mp-list">
          @for (item of moreProjects; track item.name) {
            @if (item.url.startsWith('http')) {
              <a
                [href]="item.url"
                target="_blank"
                rel="noopener"
                class="mp-row"
                appProjectListRow
                (mouseenter)="sound.playHover()"
              >
                <span class="mp-bg-tile" aria-hidden="true"></span>
                <span class="mp-name">{{ item.name }}</span>
                <span class="h2-tag mp-tag">{{ item.tag }}</span>
                <div class="mp-thumb" aria-hidden="true">
                  @if (item.image) {
                    <img [src]="item.image" [alt]="item.name" class="mp-thumb-img" loading="lazy" />
                  } @else {
                    <span class="h2-tag">{{ item.name }}</span>
                  }
                </div>
                <span class="h2-tag mp-year">{{ item.year }} ↗</span>
              </a>
            } @else {
              <a
                [routerLink]="item.url"
                class="mp-row"
                appProjectListRow
                (mouseenter)="sound.playHover()"
              >
                <span class="mp-bg-tile" aria-hidden="true"></span>
                <span class="mp-name">{{ item.name }}</span>
                <span class="h2-tag mp-tag">{{ item.tag }}</span>
                <div class="mp-thumb" aria-hidden="true">
                  @if (item.image) {
                    <img [src]="item.image" [alt]="item.name" class="mp-thumb-img" loading="lazy" />
                  } @else {
                    <span class="h2-tag">{{ item.name }}</span>
                  }
                </div>
                <span class="h2-tag mp-year">{{ item.year }} →</span>
              </a>
            }
          }
        </div>
      </section>

      <!-- ABOUT ME SUMMARY -->
      <section class="about-sec pad-120">
        <div class="container about-layout">
          <h2 class="h2-tag about-tag">( ABOUT ME )</h2>
          <div class="about-copy-wrap">
            <p class="about-lead">
              UX/UI designer and creative developer crafting
              <span class="hl-slate">clean interfaces</span>,
              <span class="hl-crimson">thoughtful motion</span>,
              and <span class="hl-forest">scalable web experiences</span>.
              I partner with brands, studios, and product teams to translate ideas into high-performance websites and applications.
            </p>
            <a routerLink="/about" class="btn-primary" (mouseenter)="sound.playHover()">
              More about me
            </a>
          </div>
        </div>
      </section>

      <!-- PINNED HORIZONTAL 4-PANEL SERVICES SECTION -->
      <section #servicesSec class="services-sec">
        <div class="services-bg-grid" aria-hidden="true"></div>

        <div #servicesTrack class="services-track">
          <!-- Panel 1: Headline A -->
          <div class="service-panel panel-headline container">
            <span class="panel-watermark" aria-hidden="true">01</span>
            <div class="headline-split">
              <div class="headline-left">
                <div class="panel-kicker">
                  <span class="h2-tag">( DESIGN )</span>
                  <span class="h2-tag kicker-pill">CRAFT · SYSTEM · MOTION</span>
                </div>
                <h2 class="headline-big">
                  Solving problems through
                  <em>intuitive</em>
                  and delightful designs.
                </h2>
                <div class="headline-foot">
                  <span class="h2-tag">SCROLL HORIZONTALLY</span>
                  <span class="foot-arrow" aria-hidden="true">————→</span>
                </div>
              </div>

              <div class="artifact-card" aria-hidden="true">
                <div class="artifact-head">
                  <span class="h2-tag">BLUEPRINT // 01</span>
                  <span class="h2-tag">GRID 8×8</span>
                </div>
                <div class="artifact-canvas">
                  <div class="bp-grid">
                    <div class="bp-cell bp-accent bp-type">
                      <span class="bp-aa">Aa</span>
                      <span class="bp-cap">BRICOLAGE · 800</span>
                    </div>
                    <div class="bp-cell bp-spacing">
                      <span class="bp-cap">8PX SCALE</span>
                      <div class="bp-bars">
                        <span style="width: 24%"></span>
                        <span style="width: 48%"></span>
                        <span style="width: 72%"></span>
                        <span style="width: 96%"></span>
                      </div>
                    </div>
                    <div class="bp-cell bp-curve">
                      <svg viewBox="0 0 60 36" class="curve-svg" fill="none">
                        <path d="M4 32 C16 32, 16 4, 56 4" stroke="currentColor" stroke-width="1.6" />
                        <circle cx="4" cy="32" r="2.2" fill="currentColor" />
                        <circle cx="56" cy="4" r="2.2" fill="currentColor" />
                      </svg>
                      <span class="bp-cap">EASE-OUT</span>
                    </div>
                    <div class="bp-cell bp-wide bp-orbit-cell">
                      <div class="bp-orbit">
                        <span class="bp-orbit-ring"></span>
                        <span class="bp-circle"></span>
                        <span class="bp-dot"></span>
                      </div>
                      <div class="bp-orbit-meta">
                        <span class="bp-cap">SYSTEM.TOKENS</span>
                        <span class="bp-orbit-title">Editorial Grid</span>
                      </div>
                    </div>
                    <div class="bp-cell bp-radius">
                      <span class="bp-chip-row">
                        <span class="bp-r4"></span>
                        <span class="bp-rpill"></span>
                      </span>
                      <span class="bp-cap">R: 4 / 999</span>
                    </div>
                    <div class="bp-cell bp-line bp-flow">
                      <span class="bp-cap">01. WIREFRAME</span>
                      <span class="bp-flow-sep">→</span>
                      <span class="bp-cap">02. SYSTEM</span>
                      <span class="bp-flow-sep">→</span>
                      <span class="bp-cap">03. SHIP</span>
                    </div>
                  </div>
                </div>
                <div class="artifact-foot">
                  <span class="h2-tag">TYPE: EDITORIAL</span>
                  <div class="swatch-row">
                    <span style="background: #2b5164"></span>
                    <span style="background: #efeeeb"></span>
                    <span style="background: #030303"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Panel 2: Tile Grid A -->
          <div class="service-panel panel-grid container">
            <span class="panel-watermark" aria-hidden="true">02</span>
            <div class="panel-grid-layout">
              <div class="grid-title-col">
                <span class="h2-tag">( DESIGN DISCIPLINES )</span>
                <h2 class="service-heading">Design</h2>
                <p class="service-desc">
                  Thoughtful interfaces, scalable design systems, and tactile motion crafted for clarity.
                </p>
              </div>
              <div class="service-tiles main-grid-8">
                @for (tag of designSkills; track tag; let i = $index) {
                  <div class="grid-box skill-box is-white-cell">
                    <span class="tile-idx">0{{ i + 1 }}</span>
                    <span class="h2-tag">{{ tag }}</span>
                  </div>
                }
              </div>
            </div>
          </div>

          <!-- Panel 3: Headline B -->
          <div class="service-panel panel-headline container">
            <span class="panel-watermark" aria-hidden="true">03</span>
            <div class="headline-split">
              <div class="headline-left">
                <div class="panel-kicker">
                  <span class="h2-tag">( DEVELOPMENT )</span>
                  <span class="h2-tag kicker-pill">SPEED · MOTION · SCALE</span>
                </div>
                <h2 class="headline-big">
                  Complemented with
                  <em>clean</em>
                  and robust development.
                </h2>
                <div class="headline-foot">
                  <span class="h2-tag">NEXT: TECH STACK</span>
                  <span class="foot-arrow" aria-hidden="true">————→</span>
                </div>
              </div>

              <div class="artifact-card artifact-code" aria-hidden="true">
                <div class="artifact-head">
                  <span class="h2-tag">BUILD // 03</span>
                  <span class="h2-tag">60 FPS</span>
                </div>
                <div class="code-preview">
                  <div class="code-line"><span class="c-muted">01</span> <strong>stack</strong>: Angular 20 + TypeScript</div>
                  <div class="code-line"><span class="c-muted">02</span> <strong>motion</strong>: GSAP · ScrollTrigger</div>
                  <div class="code-line"><span class="c-muted">03</span> <strong>scroll</strong>: Lenis (smooth wheel)</div>
                  <div class="code-line"><span class="c-muted">04</span> <strong>perf</strong>: GPU transform / clip-path</div>
                  <div class="code-line"><span class="c-muted">05</span> <strong>a11y</strong>: reduced-motion ready</div>
                </div>
                <div class="artifact-foot">
                  <span class="h2-tag">STATUS: OPTIMIZED</span>
                  <div class="swatch-row">
                    <span style="background: #90211d"></span>
                    <span style="background: #f2ebde"></span>
                    <span style="background: #030303"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Panel 4: Tile Grid B -->
          <div class="service-panel panel-grid container">
            <span class="panel-watermark" aria-hidden="true">04</span>
            <div class="panel-grid-layout">
              <div class="grid-title-col">
                <span class="h2-tag">( ENGINEERING STACK )</span>
                <h2 class="service-heading">Development</h2>
                <p class="service-desc">
                  Clean architecture, accessible semantics, and buttery scroll choreography built to last.
                </p>
              </div>
              <div class="service-tiles main-grid-8">
                @for (tag of devSkills; track tag; let i = $index) {
                  <div class="grid-box skill-box is-white-cell">
                    <span class="tile-idx">0{{ i + 1 }}</span>
                    <span class="h2-tag">{{ tag }}</span>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>

        <div class="services-rail container">
          <div class="rail-labels">
            <button type="button" class="h2-tag rail-btn" (click)="scrollToPanel(0)">01 . DESIGN</button>
            <button type="button" class="h2-tag rail-btn" (click)="scrollToPanel(1)">02 . DISCIPLINES</button>
            <button type="button" class="h2-tag rail-btn" (click)="scrollToPanel(2)">03 . DEVELOPMENT</button>
            <button type="button" class="h2-tag rail-btn" (click)="scrollToPanel(3)">04 . STACK</button>
          </div>
          <div class="rail-track">
            <div #railFill class="rail-fill"></div>
          </div>
        </div>
      </section>
    </main>

    <app-footer />

    @if (snakeOpen()) {
      <app-snake-modal (close)="snakeOpen.set(false)" />
    }
  `,
  styles: [`
    .page-main {
      padding-top: var(--nav-height);
    }
    .hero-sec {
      padding-top: 2.5rem;
      padding-bottom: 3rem;
      position: relative;
      background-color: #faf9f6;
      background-image:
        radial-gradient(circle at 82% 18%, rgba(43, 81, 100, 0.08), transparent 42%),
        linear-gradient(to right, rgba(3, 3, 3, 0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(3, 3, 3, 0.03) 1px, transparent 1px);
      background-size: 100% 100%, var(--box-size) var(--box-size), var(--box-size) var(--box-size);
    }
    .hero-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 1.75rem;
    }
    .hero-top-left {
      display: flex;
      align-items: center;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: #2b5164;
    }
    .availability-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.28rem 0.75rem;
      border: 1px solid #b7dbb3;
      border-radius: var(--br-pill);
      background: #eef7ed;
      color: #244c20;
      font-size: 0.68rem;
    }
    .avail-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: #2f7928;
      box-shadow: 0 0 0 3px rgba(47, 121, 40, 0.2);
    }
    .spin-star {
      display: inline-block;
      color: #90211d;
      animation: spin 10s linear infinite;
    }
    .hero-top-right {
      display: flex;
      align-items: center;
      gap: 1.25rem;
    }
    .scroll-cue {
      width: 10px;
      height: 10px;
      border-top: 1.5px solid var(--color-primary);
      border-right: 1.5px solid var(--color-primary);
      animation: scrollDown 2.2s ease-in-out infinite;
    }
    .odometer {
      display: inline-flex;
      gap: 0.15rem;
      font-family: var(--font-mono);
      font-size: 1.1rem;
      cursor: pointer;
      padding: 0.4rem 0.75rem;
      border: 1px solid rgba(43, 81, 100, 0.28);
      border-radius: var(--br-sm);
      background: #efeeeb;
      color: #2b5164;
    }
    .odometer-reel-wrap {
      height: 1.25em;
      overflow: hidden;
      line-height: 1.25em;
    }
    .odometer-reel {
      display: flex;
      flex-direction: column;
      will-change: transform;
    }
    .hero-title-row {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 0.75rem;
      margin-bottom: 2.25rem;
    }
    .hero-name-wrap {
      position: relative;
      display: inline-block;
    }
    .hero-h1 {
      font-family: var(--font-display);
      font-weight: 800;
      margin: 0;
      text-align: center;
      font-size: clamp(3.25rem, 11.2vw, 10.75rem);
      line-height: 0.96;
      letter-spacing: -0.04em;
      white-space: nowrap;
    }
    .hero-name-outline {
      color: transparent;
      -webkit-text-stroke: 1.5px color-mix(in srgb, var(--color-primary) 30%, transparent);
    }
    .hero-name-fill {
      position: absolute;
      inset: 0;
      color: var(--color-primary);
      clip-path: inset(100% 0 0 0);
      will-change: clip-path;
    }
    .hero-edition {
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0.65;
    }
    .hero-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
      gap: 0;
      border: 1px solid var(--color-border);
      background: var(--color-white);
    }
    .hero-lead-cell {
      padding: 2.25rem;
      border-right: 1px solid var(--color-border);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 2rem;
    }
    .hero-sub {
      font-family: var(--font-display);
      font-size: clamp(1.5rem, 2.3vw, 2.15rem);
      font-weight: 200;
      line-height: 1.22;
      max-width: 28ch;
    }
    .hero-cta-row {
      display: flex;
      align-items: center;
      gap: 1.75rem;
      flex-wrap: wrap;
    }
    .hero-secondary-link {
      opacity: 0.65;
      padding-bottom: 0.15rem;
      border-bottom: 1px solid transparent;
    }
    .hero-secondary-link:hover {
      opacity: 1;
      border-color: var(--color-primary);
    }
    .hero-tiles-wrap {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
    .hero-tile {
      width: 100%;
      height: 100%;
      min-width: 0;
      aspect-ratio: 1;
      background: var(--color-box);
      position: relative;
      border-left: 1px solid var(--color-border-light);
      transition: background-color 0.25s ease;
    }
    .tile-ig {
      background: #fdf4f6;
    }
    .tile-ig:hover {
      background: #fce7ec;
    }
    .tile-in {
      background: #f1f6fa;
    }
    .tile-in:hover {
      background: #e3eef7;
    }
    .tile-mail {
      background: #f8f2e9;
    }
    .tile-mail:hover {
      background: #f2ebde;
    }
    .hero-tile-idx {
      position: absolute;
      top: 0.6rem;
      left: 0.65rem;
      font-family: var(--font-mono);
      font-size: 0.62rem;
      opacity: 0.42;
    }
    .hero-meta-strip {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      margin-top: 1.5rem;
      padding-top: 1rem;
      border-top: 1px solid var(--color-border);
      opacity: 0.6;
      flex-wrap: wrap;
    }
    .social-icon {
      font-family: var(--font-mono);
      font-size: 1.35rem;
      font-weight: 700;
      display: inline-block;
      will-change: transform;
    }
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid var(--color-border);
      margin-bottom: 2.5rem;
    }
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2.5rem 2rem;
    }
    .project-card {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .project-visual {
      position: relative;
      aspect-ratio: 4 / 3;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      overflow: hidden;
      display: block;
    }
    .project-cover-layer {
      height: 100%;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      will-change: opacity;
    }
    .card-inset-preview {
      position: absolute;
      left: 6%;
      right: 6%;
      top: 50%;
      aspect-ratio: 16 / 10;
      border-radius: var(--br-sm);
      background: #0e0e0e;
      color: #ffffff;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      opacity: 0;
      transform: translateY(-50%) scale(0.95);
      pointer-events: none;
      overflow: hidden;
      will-change: transform, opacity;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.28);
      border: 1px solid rgba(255, 255, 255, 0.14);
    }
    .card-inset-preview.has-image {
      padding: 0;
    }
    .inset-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: center;
      display: block;
      background: #0e0e0e;
    }
    .mp-thumb-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top center;
      display: block;
    }
    .inset-label {
      color: rgba(255, 255, 255, 0.72);
    }
    .inset-url {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-style: italic;
    }
    .project-visual-top,
    .project-visual-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
    }
    .status-pill {
      padding: 0.3rem 0.68rem;
      border: 1px solid #b7dbb3;
      border-radius: var(--br-pill);
      background: #eef7ed;
      color: #244c20;
    }
    .status-pill.is-progress {
      border-color: rgba(144, 33, 29, 0.35);
      background: #fef0f3;
      color: #90211d;
    }
    .project-preview-center {
      text-align: center;
      padding-block: 1rem;
    }
    .preview-domain {
      display: block;
      opacity: 0.65;
      margin-bottom: 0.5rem;
    }
    .preview-title {
      font-family: var(--font-display);
      font-size: clamp(2rem, 4vw, 3.5rem);
      font-weight: 200;
      line-height: 1.05;
    }
    .project-meta {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
    }
    .project-name {
      font-family: var(--font-display);
      font-size: 1.75rem;
      font-weight: 200;
    }
    .project-sub {
      opacity: 0.7;
      font-size: 0.95rem;
      margin-top: 0.25rem;
    }
    .live-link {
      padding: 0.4rem 0.75rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      white-space: nowrap;
    }
    .live-link:hover {
      background: var(--color-primary);
      color: var(--color-white);
    }
    .live-link.is-muted {
      opacity: 0.6;
    }
    .mp-list {
      display: flex;
      flex-direction: column;
    }
    .mp-row {
      position: relative;
      display: grid;
      grid-template-columns: 2fr 1fr 140px auto;
      align-items: center;
      gap: 1rem;
      padding: 1.35rem 1rem;
      border-bottom: 1px solid var(--color-border);
      overflow: hidden;
    }
    .mp-bg-tile {
      position: absolute;
      inset: 0;
      background: #f2ebde;
      opacity: 0;
      z-index: 0;
      pointer-events: none;
    }
    .mp-tag {
      padding: 0.25rem 0.65rem;
      border-radius: var(--br-pill);
      border: 1px solid rgba(43, 81, 100, 0.2);
      background: #efeeeb;
      color: #2b5164;
      width: fit-content;
    }
    .mp-row > *:not(.mp-bg-tile) {
      position: relative;
      z-index: 1;
    }
    .mp-thumb {
      width: 144px;
      height: 90px;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      background: #0e0e0e;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      opacity: 0;
      transform: scale(0.94);
      will-change: transform, opacity;
      pointer-events: none;
    }
    .mp-name {
      font-family: var(--font-display);
      font-size: 1.65rem;
      font-weight: 200;
    }
    .about-sec {
      background: #f6f5f4;
      border-top: 1px solid var(--color-border);
    }
    .about-tag {
      color: #2b5164;
    }
    .about-layout {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 2rem;
      align-items: start;
    }
    .about-lead {
      font-family: var(--font-display);
      font-size: clamp(1.75rem, 3vw, 2.75rem);
      font-weight: 200;
      line-height: 1.25;
      margin-bottom: 2rem;
    }
    .hl-slate {
      color: #2b5164;
      font-style: italic;
    }
    .hl-crimson {
      color: #90211d;
      font-style: italic;
    }
    .hl-forest {
      color: #244c20;
      font-style: italic;
    }
    /* PHASE 3: PINNED 4-PANEL HORIZONTAL SERVICES */
    .services-sec {
      position: relative;
      overflow: hidden;
      border-top: 1px solid var(--color-border);
      border-bottom: 1px solid var(--color-border);
      min-height: 100vh;
      display: flex;
      align-items: center;
    }
    .services-bg-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(to right, color-mix(in srgb, var(--color-primary) 5%, transparent) 1px, transparent 1px),
        linear-gradient(to bottom, color-mix(in srgb, var(--color-primary) 5%, transparent) 1px, transparent 1px);
      background-size: 96px 96px;
      pointer-events: none;
      z-index: 0;
    }
    .services-track {
      position: relative;
      z-index: 2;
      display: flex;
      width: 400vw;
      will-change: transform;
    }
    .service-panel {
      position: relative;
      width: 100vw;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding-block: 6rem 5rem;
    }
    .panel-watermark {
      position: absolute;
      right: var(--container-spacing);
      bottom: 3.5rem;
      font-family: var(--font-display);
      font-size: clamp(6rem, 15vw, 13rem);
      font-weight: 200;
      line-height: 0.85;
      color: color-mix(in srgb, var(--color-primary) 6%, transparent);
      pointer-events: none;
      user-select: none;
      z-index: 0;
    }
    .headline-split {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 4rem;
      align-items: center;
    }
    .panel-kicker {
      display: flex;
      align-items: center;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .kicker-pill {
      padding: 0.3rem 0.7rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-pill);
      background: rgba(255, 255, 255, 0.65);
    }
    .headline-big {
      font-family: var(--font-display);
      font-size: clamp(2.25rem, 4.4vw, 4.15rem);
      font-weight: 800;
      line-height: 1.02;
      letter-spacing: -0.03em;
      max-width: 15ch;
      margin-block: 1.5rem 2.25rem;
    }
    .headline-big em {
      font-style: normal;
      opacity: 0.72;
    }
    .headline-foot {
      display: flex;
      align-items: center;
      gap: 1rem;
      opacity: 0.68;
    }
    .foot-arrow {
      font-family: var(--font-mono);
      letter-spacing: -0.05em;
    }
    .artifact-card {
      width: 100%;
      max-width: 100%;
      overflow: hidden;
      border: 1px solid color-mix(in srgb, var(--color-primary) 16%, transparent);
      border-radius: var(--br-sm);
      background: rgba(255, 255, 255, 0.78);
      backdrop-filter: blur(8px);
      padding: 1.35rem;
      display: flex;
      flex-direction: column;
      gap: 1.1rem;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.06);
    }
    .artifact-head,
    .artifact-foot {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
    }
    .bp-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.6rem;
    }
    .bp-cell {
      min-width: 0;
      border: 1px solid color-mix(in srgb, var(--color-primary) 16%, transparent);
      border-radius: 3px;
      background: color-mix(in srgb, var(--color-primary) 3%, transparent);
      padding: 0.75rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 0.45rem;
    }
    .bp-cap {
      font-family: var(--font-mono);
      font-size: 0.62rem;
      letter-spacing: 0.02em;
      opacity: 0.7;
      white-space: nowrap;
    }
    .bp-accent {
      background: color-mix(in srgb, var(--color-primary) 10%, transparent);
    }
    .bp-aa {
      font-family: var(--font-display);
      font-size: 2rem;
      font-weight: 200;
      line-height: 0.95;
    }
    .bp-bars {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .bp-bars span {
      height: 4px;
      border-radius: 999px;
      background: var(--color-primary);
      opacity: 0.55;
    }
    .curve-svg {
      width: 100%;
      height: 30px;
      color: var(--color-primary);
    }
    .bp-wide {
      grid-column: span 2;
      flex-direction: row;
      align-items: center;
      justify-content: flex-start;
      gap: 1rem;
      padding: 0.95rem 1.1rem;
    }
    .bp-orbit {
      position: relative;
      width: 54px;
      height: 54px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .bp-orbit-ring {
      position: absolute;
      inset: 0;
      border-radius: 999px;
      border: 1px dashed color-mix(in srgb, var(--color-primary) 45%, transparent);
      animation: spin 14s linear infinite;
    }
    .bp-circle {
      width: 30px;
      height: 30px;
      border-radius: 999px;
      border: 1.5px solid var(--color-primary);
      opacity: 0.75;
    }
    .bp-dot {
      position: absolute;
      top: 0;
      left: 50%;
      width: 5px;
      height: 5px;
      border-radius: 999px;
      background: var(--color-primary);
      transform: translate(-50%, -50%);
    }
    .bp-orbit-meta {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
    }
    .bp-orbit-title {
      font-family: var(--font-display);
      font-size: 1.35rem;
      font-style: italic;
      line-height: 1.1;
    }
    .bp-radius {
      align-items: center;
      justify-content: center;
    }
    .bp-chip-row {
      display: flex;
      align-items: center;
      gap: 0.45rem;
    }
    .bp-r4 {
      width: 22px;
      height: 16px;
      border-radius: 4px;
      border: 1.5px solid var(--color-primary);
    }
    .bp-rpill {
      width: 28px;
      height: 14px;
      border-radius: 999px;
      background: var(--color-primary);
      opacity: 0.75;
    }
    .bp-line {
      grid-column: span 3;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      padding: 0.65rem 0.9rem;
      background: repeating-linear-gradient(
        -45deg,
        transparent,
        transparent 6px,
        color-mix(in srgb, var(--color-primary) 6%, transparent) 6px,
        color-mix(in srgb, var(--color-primary) 6%, transparent) 7px
      );
    }
    .bp-flow-sep {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      opacity: 0.55;
    }
    .code-preview {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      padding: 1.25rem;
      border-radius: 3px;
      border: 1px solid color-mix(in srgb, var(--color-primary) 12%, transparent);
      background: color-mix(in srgb, var(--color-primary) 4%, transparent);
      font-family: var(--font-mono);
      font-size: 0.8rem;
      line-height: 1.5;
    }
    .code-line {
      display: flex;
      gap: 0.75rem;
    }
    .c-muted {
      opacity: 0.45;
    }
    .swatch-row {
      display: flex;
      gap: 4px;
    }
    .swatch-row span {
      width: 14px;
      height: 14px;
      border-radius: 999px;
      border: 1px solid rgba(0, 0, 0, 0.12);
    }
    .panel-grid-layout {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: 1fr 1.5fr;
      gap: 3rem;
      align-items: center;
    }
    .grid-title-col {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .service-heading {
      font-size: clamp(3rem, 6vw, 5.5rem);
      line-height: 1;
    }
    .service-desc {
      font-size: 1.1rem;
      line-height: 1.5;
      max-width: 32ch;
      opacity: 0.8;
    }
    .skill-box {
      grid-column: span 2;
      padding: 1rem;
      text-align: center;
      position: relative;
    }
    .skill-box.is-white-cell {
      background: rgba(255, 255, 255, 0.82);
    }
    .tile-idx {
      position: absolute;
      top: 0.6rem;
      left: 0.7rem;
      font-family: var(--font-mono);
      font-size: 0.65rem;
      opacity: 0.45;
    }
    .services-rail {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 1.5rem;
      z-index: 25;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }
    .rail-labels {
      display: flex;
      justify-content: space-between;
    }
    .rail-btn {
      opacity: 0.6;
      transition: opacity 0.2s ease;
    }
    .rail-btn:hover {
      opacity: 1;
      text-decoration: underline;
    }
    .rail-track {
      width: 100%;
      height: 2px;
      background: color-mix(in srgb, var(--color-primary) 15%, transparent);
      overflow: hidden;
    }
    .rail-fill {
      width: 100%;
      height: 100%;
      background: var(--color-primary);
      transform-origin: left center;
      transform: scaleX(0);
    }
    :host-context(html[data-mode="dark"]) .hero-sec {
      background-color: #0c0c0d;
      background-image:
        radial-gradient(circle at 82% 18%, rgba(79, 140, 173, 0.1), transparent 42%),
        linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
      background-size: 100% 100%, var(--box-size) var(--box-size), var(--box-size) var(--box-size);
    }
    :host-context(html[data-mode="dark"]) .availability-pill {
      background: #132413;
      border-color: #2f5e2c;
      color: #9be096;
    }
    :host-context(html[data-mode="dark"]) .hero-badge,
    :host-context(html[data-mode="dark"]) .about-tag,
    :host-context(html[data-mode="dark"]) .hl-slate {
      color: #8cc2de;
    }
    :host-context(html[data-mode="dark"]) .hl-crimson {
      color: #e88b85;
    }
    :host-context(html[data-mode="dark"]) .hl-forest {
      color: #8ad484;
    }
    :host-context(html[data-mode="dark"]) .odometer {
      background: #151b20;
      border-color: rgba(140, 194, 222, 0.25);
      color: #d8e7ef;
    }
    :host-context(html[data-mode="dark"]) .hero-grid {
      background: #111113;
    }
    :host-context(html[data-mode="dark"]) .tile-ig,
    :host-context(html[data-mode="dark"]) .tile-in,
    :host-context(html[data-mode="dark"]) .tile-mail {
      background: #16161a;
    }
    :host-context(html[data-mode="dark"]) .project-visual {
      background-color: #16161a !important;
    }
    :host-context(html[data-mode="dark"]) .project-preview-center {
      color: #f4f2ee !important;
    }
    :host-context(html[data-mode="dark"]) .mp-bg-tile {
      background: #1b1917;
    }
    :host-context(html[data-mode="dark"]) .mp-tag {
      background: #172128;
      border-color: rgba(140, 194, 222, 0.22);
      color: #9fc3d6;
    }
    :host-context(html[data-mode="dark"]) .about-sec {
      background: #121215;
    }
    :host-context(html[data-mode="dark"]) .artifact-card,
    :host-context(html[data-mode="dark"]) .kicker-pill,
    :host-context(html[data-mode="dark"]) .skill-box.is-white-cell {
      background: rgba(25, 25, 30, 0.85);
    }
    @media (max-width: 960px) {
      .projects-grid,
      .about-layout,
      .panel-grid-layout,
      .headline-split,
      .hero-grid {
        grid-template-columns: 1fr;
        gap: 2.5rem;
      }
      .hero-grid {
        gap: 0;
      }
      .hero-lead-cell {
        border-right: none;
        border-bottom: 1px solid var(--color-border);
        padding: 1.75rem;
      }
      .hero-edition {
        display: none;
      }
    }
    @media (max-width: 768px) {
      .hero-lead-cell {
        padding: 1.35rem;
        gap: 1.25rem;
      }
      .hero-meta-strip {
        font-size: 0.65rem;
      }
      .services-sec {
        min-height: auto;
        display: block;
      }
      .services-track {
        width: 100%;
        flex-direction: column;
      }
      .service-panel {
        width: 100%;
        padding-block: 3rem;
        border-bottom: 1px solid var(--color-border);
      }
      .headline-split {
        gap: 1.75rem;
      }
      .panel-kicker {
        gap: 0.5rem;
      }
      .kicker-pill {
        font-size: 0.65rem;
        padding: 0.25rem 0.55rem;
      }
      .headline-big {
        font-size: clamp(2rem, 8.5vw, 2.9rem);
        line-height: 1.1;
        max-width: none;
        margin-block: 1rem 0;
      }
      .headline-foot {
        display: none;
      }
      .artifact-card {
        padding: 1rem;
        gap: 0.85rem;
      }
      .artifact-head .h2-tag,
      .artifact-foot .h2-tag {
        font-size: 0.65rem;
      }
      .bp-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.5rem;
      }
      .bp-cell {
        padding: 0.65rem;
      }
      .bp-wide {
        grid-column: span 2;
        padding: 0.75rem 0.85rem;
        gap: 0.75rem;
      }
      .bp-line {
        grid-column: span 2;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.35rem 0.5rem;
        padding: 0.55rem 0.65rem;
      }
      .bp-radius {
        grid-column: span 2;
        flex-direction: row;
        justify-content: space-between;
      }
      .bp-cap {
        font-size: 0.6rem;
        white-space: normal;
      }
      .bp-orbit-title {
        font-size: 1.2rem;
      }
      .code-preview {
        padding: 0.9rem;
        font-size: 0.72rem;
        gap: 0.5rem;
        overflow-x: auto;
      }
      .code-line {
        gap: 0.5rem;
        flex-wrap: wrap;
      }
      .panel-grid-layout {
        gap: 1.75rem;
      }
      .service-heading {
        font-size: clamp(2.4rem, 10vw, 3.25rem);
      }
      .service-desc {
        font-size: 0.98rem;
        max-width: none;
      }
      .service-tiles.main-grid-8 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .skill-box {
        grid-column: span 1;
        aspect-ratio: 4 / 3;
        padding: 0.85rem;
      }
      .mp-thumb,
      .services-rail,
      .panel-watermark {
        display: none;
      }
      .mp-row {
        grid-template-columns: 1fr auto;
      }
      .mp-tag {
        display: none;
      }
    }
    @media (max-width: 480px) {
      .hero-tiles-wrap {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .bp-aa {
        font-size: 1.65rem;
      }
      .bp-orbit {
        width: 44px;
        height: 44px;
      }
      .bp-circle {
        width: 24px;
        height: 24px;
      }
    }
  `],
})
export class HomeComponent {
  @ViewChild('servicesSec') servicesSec?: ElementRef<HTMLElement>;
  @ViewChild('servicesTrack') servicesTrack?: ElementRef<HTMLElement>;
  @ViewChild('railFill') railFill?: ElementRef<HTMLElement>;
  @ViewChild('heroFill') heroFill?: ElementRef<HTMLElement>;

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly theme = inject(ThemeService);
  private readonly lenis = inject(LenisService);
  readonly sound = inject(SoundService);
  private servicesTrigger: ScrollTrigger | null = null;

  readonly projects = SELECTED_PROJECTS;
  readonly moreProjects = MORE_PROJECTS;
  readonly odometerDigits = [2, 0, 2, 6];
  readonly odometerStrip = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  readonly snakeOpen = signal(false);

  readonly designSkills = [
    'UX/UI DESIGN',
    'STRATEGY',
    'WEBSITES',
    'SAAS DESIGN',
    'DESIGN SYSTEM',
    'MOBILE APP',
    'ICONOGRAPHY',
    'MOTION',
  ];

  readonly devSkills = [
    'FRONT END',
    'ANGULAR',
    'GSAP',
    'TYPESCRIPT',
    'WEBFLOW',
    'ASTROJS',
    'NEXTJS',
    'CMS',
  ];

  scrollToPanel(index: number): void {
    const st = this.servicesTrigger;
    if (!st) return;
    const progress = index / 3;
    const targetY = st.start + (st.end - st.start) * progress;
    this.sound.playClick();
    this.lenis.scrollTo(targetY);
  }

  constructor() {
    afterNextRender(() => {
      this.theme.setTheme('theme-1');

      const mm = gsap.matchMedia();
      const ctx = gsap.context(() => {
        // Hero opening outline-to-solid fill animation (always plays on load)
        const heroFillEl = this.heroFill?.nativeElement;
        const loaderDone = typeof window !== 'undefined' && !!sessionStorage.getItem('anant_loader_done');
        if (heroFillEl) {
          gsap.fromTo(
            heroFillEl,
            { clipPath: 'inset(100% 0 0 0)' },
            {
              clipPath: 'inset(0% 0 0 0)',
              duration: 1.4,
              delay: loaderDone ? 0.1 : 1.75,
              ease: 'power2.inOut',
            }
          );
        }

        mm.add('(prefers-reduced-motion: no-preference)', () => {
          // Project cards reveal
          gsap.utils.toArray<HTMLElement>('.project-card').forEach((card) => {
            gsap.from(card, {
              y: 44,
              opacity: 0,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
                once: true,
              },
            });
          });
        });
      }, this.el.nativeElement);

      // Desktop: top-level MatchMedia for pinned 4-panel horizontal scroll
      mm.add('(min-width: 769px)', () => {
        const sec = this.servicesSec?.nativeElement;
        const track = this.servicesTrack?.nativeElement;
        const rail = this.railFill?.nativeElement;
        if (!sec || !track) return;

        const getDistance = () => Math.max(track.scrollWidth - window.innerWidth, window.innerWidth * 3);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sec,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: ANIMATION_CONFIG.scroll.horizontalScrub,
            start: 'top top',
            end: () => `+=${getDistance()}`,
            invalidateOnRefresh: true,
            onEnter: () => this.theme.setTheme('theme-2'),
            onLeave: () => this.theme.setTheme('theme-1'),
            onEnterBack: () => this.theme.setTheme('theme-3'),
            onLeaveBack: () => this.theme.setTheme('theme-1'),
            onUpdate: (self) => {
              if (!self.isActive) return;
              this.theme.setTheme(self.progress < 0.5 ? 'theme-2' : 'theme-3');
            },
          },
        });

        this.servicesTrigger = tl.scrollTrigger ?? null;

        // Exact -75% on a 400vw track shifts cleanly across all 4 panels (-300vw)
        tl.to(track, {
          xPercent: -75,
          ease: 'none',
          duration: 1,
        });

        if (rail) {
          tl.to(
            rail,
            {
              scaleX: 1,
              ease: 'none',
              duration: 1,
            },
            0
          );
        }

        return () => {
          this.servicesTrigger = null;
        };
      });

      if (typeof document !== 'undefined' && document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      } else {
        setTimeout(() => ScrollTrigger.refresh(), 120);
      }

      this.destroyRef.onDestroy(() => {
        mm.revert();
        ctx.revert();
        this.servicesTrigger = null;
        this.theme.setTheme('theme-1');
      });
    });
  }
}
