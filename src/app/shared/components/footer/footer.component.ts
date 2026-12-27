import {
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  ViewChild,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LenisService } from '../../../core/services/lenis.service';
import { SoundService } from '../../../core/services/sound.service';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer #footerEl class="site-footer" aria-label="Site footer">
      <div class="container footer-inner">
        <!-- Structured Footer Top Row -->
        <div class="footer-top">
          <div class="footer-brand">
            <div class="name-wrap" aria-label="Anant Saxena">
              <span class="footer-name name-outline">Anant Saxena</span>
              <span #fillName class="footer-name name-fill" aria-hidden="true">Anant Saxena</span>
            </div>
            <p class="footer-tagline">Independent designer &amp; developer crafting websites &amp; webapps.</p>
          </div>

          <div class="footer-col">
            <span class="h2-tag col-title">NAVIGATE</span>
            <nav class="col-links" aria-label="Footer navigation">
              <a routerLink="/" (mouseenter)="sound.playHover()">Home</a>
              <a routerLink="/" fragment="projects" (mouseenter)="sound.playHover()">Projects</a>
              <a routerLink="/about" (mouseenter)="sound.playHover()">About me</a>
              <a routerLink="/collection" (mouseenter)="sound.playHover()">Collection</a>
              <a routerLink="/contact" (mouseenter)="sound.playHover()">Contact</a>
            </nav>
          </div>

          <div class="footer-col">
            <span class="h2-tag col-title">CONNECT</span>
            <div class="col-links">
              <button type="button" (click)="copyEmail()" (mouseenter)="sound.playHover()">
                {{ copied() ? 'Email copied ✓' : 'anantsaxena54@gmail.com' }}
              </button>
              <a href="https://www.instagram.com/anantsaxena._?bqrl=MTg0dGsybTRqNnNlYg==" target="_blank" rel="noopener" (mouseenter)="sound.playHover()">Instagram ↗</a>
              <a href="https://www.linkedin.com/in/anant-saxena1904/" target="_blank" rel="noopener" (mouseenter)="sound.playHover()">LinkedIn ↗</a>
            </div>
          </div>
        </div>

        <!-- Grounded Bottom Bar -->
        <div class="footer-bottom">
          <span class="h2-tag footer-copy">© 2026 ANANT SAXENA</span>
          <span class="h2-tag footer-clock">INDIA · IST - {{ istTime() }}</span>
          <button type="button" class="h2-tag back-top-btn" (click)="scrollToTop()" (mouseenter)="sound.playHover()">
            BACK TO TOP ↑
          </button>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .site-footer {
      border-top: 1px solid rgba(43, 81, 100, 0.16);
      background: linear-gradient(180deg, #efeeeb 0%, #f2ebde 100%);
      color: var(--color-primary);
      padding-block: 3rem 1.75rem;
    }
    :host-context(html[data-mode="dark"]) .site-footer {
      border-top-color: var(--color-border);
      background: linear-gradient(180deg, #111113 0%, #171514 100%);
    }
    .footer-inner {
      display: flex;
      flex-direction: column;
      gap: 2.25rem;
    }
    .footer-top {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 2.5rem;
      align-items: start;
    }
    .footer-brand {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .name-wrap {
      position: relative;
      display: inline-block;
      width: fit-content;
    }
    .footer-name {
      font-family: var(--font-display);
      font-size: clamp(2.1rem, 4.2vw, 3.75rem);
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 0.94;
      white-space: nowrap;
      text-transform: uppercase;
    }
    .name-outline {
      color: var(--color-primary);
      opacity: 0.22;
    }
    .name-fill {
      position: absolute;
      inset: 0;
      color: var(--color-primary);
      clip-path: inset(100% 0 0 0);
      will-change: clip-path;
    }
    .footer-tagline {
      font-size: 0.95rem;
      opacity: 0.68;
      max-width: 34ch;
      line-height: 1.5;
    }
    .footer-col {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }
    .col-title {
      opacity: 0.45;
      font-size: 0.68rem;
    }
    .col-links {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      align-items: flex-start;
    }
    .col-links a,
    .col-links button {
      font-family: var(--font-body);
      font-size: 0.92rem;
      opacity: 0.78;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    .col-links a:hover,
    .col-links button:hover {
      opacity: 1;
      transform: translateX(3px);
    }
    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1.25rem;
      flex-wrap: wrap;
      padding-top: 1.5rem;
      border-top: 1px solid var(--color-border);
    }
    .footer-copy,
    .footer-clock {
      opacity: 0.55;
      font-size: 0.7rem;
    }
    .back-top-btn {
      font-size: 0.7rem;
      padding: 0.48rem 0.85rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      background: var(--color-white);
    }
    .back-top-btn:hover {
      background: var(--color-primary);
      color: var(--color-white);
    }
    @media (max-width: 900px) {
      .footer-top {
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
      }
      .footer-brand {
        grid-column: span 2;
      }
    }
    @media (max-width: 640px) {
      .site-footer {
        padding-block: 2.5rem 1.5rem;
      }
      .footer-bottom {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `],
})
export class FooterComponent implements OnInit {
  @ViewChild('footerEl') footerEl?: ElementRef<HTMLElement>;
  @ViewChild('fillName') fillName?: ElementRef<HTMLElement>;

  private readonly lenis = inject(LenisService);
  private readonly destroyRef = inject(DestroyRef);
  readonly sound = inject(SoundService);
  readonly istTime = signal('--:--:--');
  readonly copied = signal(false);
  private timer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    afterNextRender(() => {
      const footer = this.footerEl?.nativeElement;
      const fill = this.fillName?.nativeElement;
      if (!footer || !fill) return;

      const ctx = gsap.context(() => {
        gsap.fromTo(
          fill,
          { clipPath: 'inset(100% 0 0 0)' },
          {
            clipPath: 'inset(0% 0 0 0)',
            ease: 'none',
            scrollTrigger: {
              trigger: footer,
              start: 'top 98%',
              end: 'bottom bottom',
              scrub: 0.35,
              invalidateOnRefresh: true,
            },
          }
        );
      }, footer);

      if (typeof document !== 'undefined' && document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      } else {
        setTimeout(() => ScrollTrigger.refresh(), 150);
      }

      this.destroyRef.onDestroy(() => ctx.revert());
    });

    this.destroyRef.onDestroy(() => {
      if (this.timer) clearInterval(this.timer);
    });
  }

  ngOnInit(): void {
    this.updateClock();
    this.timer = setInterval(() => this.updateClock(), 1000);
  }

  copyEmail(): void {
    this.sound.playClick();
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('anantsaxena54@gmail.com').catch(() => { });
    }
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1800);
  }

  scrollToTop(): void {
    this.sound.playClick();
    this.lenis.scrollToTop();
  }

  private updateClock(): void {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(now);
    this.istTime.set(formatted);
  }
}
