import {
  Component,
  DestroyRef,
  ElementRef,
  ViewChild,
  afterNextRender,
  inject,
  input,
  output,
} from '@angular/core';
import gsap from 'gsap';
import { ANIMATION_CONFIG } from '../../core/config/animation.config';

@Component({
  selector: 'app-hidden-word-tile',
  standalone: true,
  template: `
    <button
      #tile
      type="button"
      class="grid-box hidden-tile"
      [style.backgroundColor]="bgColor()"
      (click)="activated.emit()"
      [attr.aria-label]="ariaLabel() || word()"
    >
      <span #leftBracket class="bracket bracket-left" aria-hidden="true">⌜</span>
      <span #wordEl class="hidden-word">{{ word() }}</span>
      <span #rightBracket class="bracket bracket-right" aria-hidden="true">⌟</span>
    </button>
  `,
  styles: [`
    :host {
      display: contents;
    }
    .hidden-tile {
      width: 100%;
      height: 100%;
      min-width: 0;
      aspect-ratio: 1;
      background: var(--color-box);
      padding: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.25rem;
      overflow: hidden;
      position: relative;
    }
    :host-context(html[data-mode="dark"]) .hidden-tile {
      background-color: #16161a !important;
    }
    .bracket {
      font-family: var(--font-mono);
      font-size: 1.5rem;
      line-height: 1;
      color: var(--color-primary);
      will-change: transform;
    }
    .hidden-word {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--color-primary);
      opacity: 0;
      transform: scale(0.82);
      white-space: nowrap;
      will-change: transform, opacity;
      position: absolute;
    }
  `],
})
export class HiddenWordTileComponent {
  readonly word = input<string>('PLAY SNAKE');
  readonly ariaLabel = input<string>('');
  readonly bgColor = input<string>('var(--color-box)');
  readonly activated = output<void>();

  @ViewChild('tile') tileRef?: ElementRef<HTMLButtonElement>;
  @ViewChild('leftBracket') leftRef?: ElementRef<HTMLSpanElement>;
  @ViewChild('rightBracket') rightRef?: ElementRef<HTMLSpanElement>;
  @ViewChild('wordEl') wordRef?: ElementRef<HTMLSpanElement>;

  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const tile = this.tileRef?.nativeElement;
      const left = this.leftRef?.nativeElement;
      const right = this.rightRef?.nativeElement;
      const word = this.wordRef?.nativeElement;
      if (!tile || !left || !right || !word) return;

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: reduce)', () => {
          gsap.set(word, { opacity: 1, scale: 1 });
          gsap.set(left, { x: -42 });
          gsap.set(right, { x: 42 });
        });

        mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
          const onEnter = () => {
            gsap.to(left, {
              x: -44,
              duration: ANIMATION_CONFIG.hover.hiddenWordDuration,
              ease: 'power3.out',
              overwrite: 'auto',
            });
            gsap.to(right, {
              x: 44,
              duration: ANIMATION_CONFIG.hover.hiddenWordDuration,
              ease: 'power3.out',
              overwrite: 'auto',
            });
            gsap.to(word, {
              opacity: 1,
              scale: 1,
              duration: ANIMATION_CONFIG.hover.hiddenWordDuration,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          };

          const onLeave = () => {
            gsap.to([left, right], {
              x: 0,
              duration: ANIMATION_CONFIG.hover.hiddenWordDuration,
              ease: 'power3.out',
              overwrite: 'auto',
            });
            gsap.to(word, {
              opacity: 0,
              scale: 0.82,
              duration: ANIMATION_CONFIG.hover.hiddenWordDuration * 0.75,
              ease: 'power2.in',
              overwrite: 'auto',
            });
          };

          tile.addEventListener('mouseenter', onEnter);
          tile.addEventListener('mouseleave', onLeave);

          return () => {
            tile.removeEventListener('mouseenter', onEnter);
            tile.removeEventListener('mouseleave', onLeave);
          };
        });
      }, tile);

      this.destroyRef.onDestroy(() => ctx.revert());
    });
  }
}
