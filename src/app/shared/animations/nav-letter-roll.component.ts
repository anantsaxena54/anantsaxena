import {
  Component,
  DestroyRef,
  ElementRef,
  ViewChild,
  afterNextRender,
  computed,
  inject,
  input,
} from '@angular/core';
import gsap from 'gsap';
import { ANIMATION_CONFIG } from '../../core/config/animation.config';

@Component({
  selector: 'app-nav-letter-roll',
  standalone: true,
  template: `
    <span #root class="roll-root" [attr.aria-label]="text()">
      @for (ch of chars(); track $index) {
        <span class="roll-box" aria-hidden="true">
          <span class="roll-letter">{{ ch === ' ' ? '\u00A0' : ch }}</span>
          <span class="roll-letter roll-dup">{{ ch === ' ' ? '\u00A0' : ch }}</span>
        </span>
      }
    </span>
  `,
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
    }
    .roll-root {
      display: inline-flex;
      align-items: center;
      line-height: 1.1;
    }
    .roll-box {
      position: relative;
      display: inline-flex;
      flex-direction: column;
      overflow: hidden;
      height: 1.15em;
      line-height: 1.15em;
    }
    .roll-letter {
      display: block;
      will-change: transform;
    }
    .roll-dup {
      position: absolute;
      top: 100%;
      left: 0;
    }
  `],
})
export class NavLetterRollComponent {
  readonly text = input.required<string>();
  readonly chars = computed(() => Array.from(this.text()));

  @ViewChild('root') rootRef?: ElementRef<HTMLSpanElement>;
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const root = this.rootRef?.nativeElement;
      const triggerEl = root?.closest('a, button') ?? root;
      if (!root || !triggerEl) return;

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
          const letters = root.querySelectorAll<HTMLElement>('.roll-letter');
          const onEnter = () => {
            gsap.to(letters, {
              yPercent: -100,
              duration: ANIMATION_CONFIG.hover.navRollDuration,
              stagger: ANIMATION_CONFIG.hover.navRollStagger,
              ease: ANIMATION_CONFIG.hover.navRollEase,
              overwrite: 'auto',
            });
          };
          const onLeave = () => {
            gsap.to(letters, {
              yPercent: 0,
              duration: ANIMATION_CONFIG.hover.navRollDuration,
              stagger: ANIMATION_CONFIG.hover.navRollStagger,
              ease: ANIMATION_CONFIG.hover.navRollEase,
              overwrite: 'auto',
            });
          };

          triggerEl.addEventListener('mouseenter', onEnter);
          triggerEl.addEventListener('mouseleave', onLeave);

          return () => {
            triggerEl.removeEventListener('mouseenter', onEnter);
            triggerEl.removeEventListener('mouseleave', onLeave);
          };
        });
      }, root);

      this.destroyRef.onDestroy(() => ctx.revert());
    });
  }
}
