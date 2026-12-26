import { Directive, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import gsap from 'gsap';
import { ANIMATION_CONFIG } from '../../core/config/animation.config';

@Directive({
  selector: '[appOdometer]',
  standalone: true,
})
export class OdometerDirective {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const host = this.el.nativeElement as HTMLElement;
      const ctx = gsap.context(() => {
        const reels = host.querySelectorAll<HTMLElement>('.odometer-reel');
        if (!reels.length) return;

        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: reduce)', () => {
          reels.forEach((reel) => {
            const target = Number(reel.dataset['digit'] ?? 0);
            gsap.set(reel, { yPercent: -target * 5 });
          });
        });

        mm.add('(prefers-reduced-motion: no-preference)', () => {
          const spin = () => {
            reels.forEach((reel, idx) => {
              const target = Number(reel.dataset['digit'] ?? 0);
              // Two full rotations (20 items) + settle on original digit (0..9)
              const endOffset = (target + 10) * 5;
              gsap.fromTo(
                reel,
                { yPercent: 0 },
                {
                  yPercent: -endOffset,
                  duration: ANIMATION_CONFIG.hover.odometerDuration + idx * 0.12,
                  ease: ANIMATION_CONFIG.hover.odometerEase,
                  overwrite: 'auto',
                }
              );
            });
          };

          spin();

          const onEnter = () => spin();
          const hoverMm = gsap.matchMedia();
          hoverMm.add('(hover: hover) and (pointer: fine)', () => {
            host.addEventListener('mouseenter', onEnter);
            return () => host.removeEventListener('mouseenter', onEnter);
          });

          return () => hoverMm.revert();
        });
      }, host);

      this.destroyRef.onDestroy(() => ctx.revert());
    });
  }
}
