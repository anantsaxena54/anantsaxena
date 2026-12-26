import {
  Component,
  DestroyRef,
  ElementRef,
  ViewChild,
  afterNextRender,
  inject,
} from '@angular/core';
import gsap from 'gsap';
import { ANIMATION_CONFIG } from '../../../core/config/animation.config';

@Component({
  selector: 'app-scroll-indicator',
  standalone: true,
  template: `
    <div #track class="scroll-track" aria-hidden="true">
      <div #thumb class="scroll-thumb"></div>
    </div>
  `,
  styles: [`
    .scroll-track {
      position: fixed;
      top: calc(var(--nav-height) + 1rem);
      right: 0.75rem;
      bottom: 1.5rem;
      width: 2px;
      background: color-mix(in srgb, var(--color-primary) 14%, transparent);
      border-radius: 999px;
      z-index: 90;
      pointer-events: none;
      opacity: 0;
    }
    .scroll-thumb {
      width: 100%;
      height: 44px;
      background: var(--color-primary);
      border-radius: 999px;
      will-change: transform;
    }
    @media (max-width: 768px) {
      .scroll-track {
        right: 0.35rem;
      }
    }
  `],
})
export class ScrollIndicatorComponent {
  @ViewChild('track') trackRef?: ElementRef<HTMLDivElement>;
  @ViewChild('thumb') thumbRef?: ElementRef<HTMLDivElement>;

  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const track = this.trackRef?.nativeElement;
      const thumb = this.thumbRef?.nativeElement;
      if (!track || !thumb) return;

      let idleTimer: ReturnType<typeof setTimeout> | null = null;
      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
          const updateThumb = () => {
            const maxScroll = Math.max(
              document.documentElement.scrollHeight - window.innerHeight,
              1
            );
            const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
            const travel = Math.max(track.clientHeight - thumb.clientHeight, 0);

            gsap.set(thumb, { y: progress * travel });
            gsap.to(track, {
              opacity: 1,
              duration: ANIMATION_CONFIG.global.scrollIndicatorFadeDuration,
              overwrite: 'auto',
            });

            if (idleTimer) clearTimeout(idleTimer);
            idleTimer = setTimeout(() => {
              gsap.to(track, {
                opacity: 0,
                duration: ANIMATION_CONFIG.global.scrollIndicatorFadeDuration,
                overwrite: 'auto',
              });
            }, ANIMATION_CONFIG.global.scrollIndicatorIdleMs);
          };

          window.addEventListener('scroll', updateThumb, { passive: true });
          window.addEventListener('resize', updateThumb, { passive: true });

          return () => {
            window.removeEventListener('scroll', updateThumb);
            window.removeEventListener('resize', updateThumb);
            if (idleTimer) clearTimeout(idleTimer);
          };
        });
      }, track);

      this.destroyRef.onDestroy(() => ctx.revert());
    });
  }
}
