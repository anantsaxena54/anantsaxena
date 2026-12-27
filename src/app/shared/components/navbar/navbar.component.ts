import { Component, DestroyRef, ElementRef, afterNextRender, inject, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import gsap from 'gsap';
import { SoundService } from '../../../core/services/sound.service';
import { ThemeService } from '../../../core/services/theme.service';
import { NavLetterRollComponent } from '../../animations/nav-letter-roll.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NavLetterRollComponent],
  template: `
    <header #headerEl class="navbar">
      <div class="container nav-inner">
        <div class="nav-left">
          <a routerLink="/" class="nav-brand" (mouseenter)="sound.playHover()" (click)="sound.playClick()">
            <span class="brand-dot"></span>
            <span class="h2-tag"><app-nav-letter-roll text="ANANT SAXENA" /></span>
          </a>
          @if (breadcrumb()) {
            <span class="h2-tag nav-crumb">/ {{ breadcrumb() }}</span>
          }
        </div>

        <nav class="nav-links" aria-label="Main navigation">
          <a
            routerLink="/"
            [routerLinkActiveOptions]="{ exact: true }"
            routerLinkActive="is-active"
            class="nav-item"
            aria-label="Home"
            (mouseenter)="sound.playHover()"
            (click)="sound.playClick()"
          >
            <span class="nav-num">01 .</span>
            <app-nav-letter-roll text="Home" />
          </a>
          <a
            routerLink="/"
            fragment="projects"
            class="nav-item"
            aria-label="Projects"
            (mouseenter)="sound.playHover()"
            (click)="sound.playClick()"
          >
            <span class="nav-num">02 .</span>
            <app-nav-letter-roll text="Projects" />
          </a>
          <a
            routerLink="/about"
            routerLinkActive="is-active"
            class="nav-item"
            aria-label="About me"
            (mouseenter)="sound.playHover()"
            (click)="sound.playClick()"
          >
            <span class="nav-num">03 .</span>
            <app-nav-letter-roll text="About me" />
          </a>
          <a
            routerLink="/collection"
            routerLinkActive="is-active"
            class="nav-item"
            aria-label="Collection"
            (mouseenter)="sound.playHover()"
            (click)="sound.playClick()"
          >
            <span class="nav-num">04 .</span>
            <app-nav-letter-roll text="Collection" />
          </a>
          <a
            routerLink="/contact"
            routerLinkActive="is-active"
            class="nav-item"
            aria-label="Contact me"
            (mouseenter)="sound.playHover()"
            (click)="sound.playClick()"
          >
            <span class="nav-num">05 .</span>
            <app-nav-letter-roll text="Contact me" />
          </a>
        </nav>

        <div class="nav-actions">
          <button
            type="button"
            class="mode-btn h2-tag"
            (click)="theme.toggleColorMode(); sound.playClick()"
            (mouseenter)="sound.playHover()"
            [attr.aria-label]="theme.colorMode() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          >
            <span aria-hidden="true">{{ theme.colorMode() === 'dark' ? '☀' : '☾' }}</span>
            <span class="mode-label">{{ theme.colorMode() === 'dark' ? 'LIGHT' : 'DARK' }}</span>
          </button>

          <button
            type="button"
            class="sound-btn h2-tag"
            (click)="sound.toggleMute()"
            (mouseenter)="sound.playHover()"
            [attr.aria-label]="sound.muted() ? 'Unmute sound' : 'Mute sound'"
          >
            <span class="sound-bars" [class.is-playing]="!sound.muted()">
              <span></span><span></span><span></span>
            </span>
            {{ sound.muted() ? 'Unmute sound' : 'Mute sound' }}
          </button>

          <button
            type="button"
            class="menu-toggle h2-tag"
            (click)="mobileOpen.set(!mobileOpen()); sound.playClick()"
            [attr.aria-expanded]="mobileOpen()"
          >
            {{ mobileOpen() ? 'CLOSE' : 'MENU' }}
          </button>
        </div>
      </div>

      @if (mobileOpen()) {
        <div class="mobile-drawer">
          <a routerLink="/" (click)="mobileOpen.set(false)" class="mobile-link">01 . Home</a>
          <a routerLink="/" fragment="projects" (click)="mobileOpen.set(false)" class="mobile-link">02 . Projects</a>
          <a routerLink="/about" (click)="mobileOpen.set(false)" class="mobile-link">03 . About me</a>
          <a routerLink="/collection" (click)="mobileOpen.set(false)" class="mobile-link">04 . Collection</a>
          <a routerLink="/contact" (click)="mobileOpen.set(false)" class="mobile-link">05 . Contact me</a>
        </div>
      }
    </header>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100;
      height: var(--nav-height);
      background: color-mix(in srgb, var(--color-white) 86%, transparent);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--color-border);
      transition: background-color 0.5s var(--ease-out), border-color 0.5s var(--ease-out), color 0.5s var(--ease-out);
    }
    .nav-inner {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
    }
    .nav-left {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .nav-brand {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
    }
    .brand-dot {
      width: 8px;
      height: 8px;
      border-radius: var(--br-pill);
      background: #90211d;
    }
    .nav-crumb {
      opacity: 0.55;
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 1.75rem;
    }
    .nav-item {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      font-family: var(--font-mono);
      font-size: var(--font-s-mono);
      letter-spacing: -0.02em;
      color: color-mix(in srgb, var(--color-primary) 55%, transparent);
      position: relative;
      padding-block: 0.25rem;
      transition: color 0.3s var(--ease-out);
    }
    .nav-item:hover,
    .nav-item.is-active {
      color: var(--color-primary);
    }
    .nav-item.is-active::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 1.5px;
      background: #90211d;
    }
    .nav-num {
      opacity: 0.65;
    }
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 0.65rem;
    }
    .mode-btn,
    .sound-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.45rem 0.85rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-pill);
      background: var(--color-box);
      transition: background-color 0.25s ease, border-color 0.25s ease;
    }
    .mode-btn:hover,
    .sound-btn:hover {
      border-color: var(--color-primary);
    }
    @media (max-width: 480px) {
      .mode-label {
        display: none;
      }
    }
    .sound-bars {
      display: inline-flex;
      align-items: flex-end;
      gap: 2px;
      height: 10px;
    }
    .sound-bars span {
      width: 2px;
      height: 4px;
      background: var(--color-primary);
      transition: height 0.2s ease;
    }
    .sound-bars.is-playing span:nth-child(1) { height: 8px; }
    .sound-bars.is-playing span:nth-child(2) { height: 10px; }
    .sound-bars.is-playing span:nth-child(3) { height: 6px; }
    .menu-toggle {
      display: none;
      padding: 0.45rem 0.85rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
    }
    .mobile-drawer {
      display: none;
    }
    @media (max-width: 960px) {
      .nav-links {
        display: none;
      }
      .menu-toggle {
        display: inline-flex;
      }
      .mobile-drawer {
        display: flex;
        flex-direction: column;
        padding: 1.5rem var(--container-spacing) 2rem;
        background: var(--color-white);
        border-bottom: 1px solid var(--color-border);
        gap: 1rem;
      }
      .mobile-link {
        font-family: var(--font-mono);
        font-size: 1rem;
        padding-block: 0.5rem;
        border-bottom: 1px solid var(--color-border-light);
      }
    }
  `],
})
export class NavbarComponent {
  readonly breadcrumb = input<string>('');
  readonly sound = inject(SoundService);
  readonly theme = inject(ThemeService);
  readonly mobileOpen = signal(false);

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          gsap.from('.nav-brand, .nav-item, .sound-btn', {
            y: -20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        });
      }, this.el.nativeElement);

      this.destroyRef.onDestroy(() => ctx.revert());
    });
  }
}
