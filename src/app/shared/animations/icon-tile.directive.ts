import { Directive, DestroyRef, ElementRef, afterNextRender, inject, input } from '@angular/core';
import gsap from 'gsap';
import { ANIMATION_CONFIG } from '../../core/config/animation.config';

@Directive({
  selector: '[appIconTile]',
  standalone: true,
})
export class IconTileDirective {
  readonly brandColor = input<string>('#030303');
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const host = this.el.nativeElement as HTMLElement;
      const icon = host.querySelector<HTMLElement>('.social-icon') ?? host;

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
          gsap.set(icon, { color: '#7a7a7a', transformOrigin: 'center center' });

          const onEnter = () => {
            gsap.to(icon, {
              color: this.brandColor(),
              rotation: ANIMATION_CONFIG.hover.iconTiltDeg,
              scale: ANIMATION_CONFIG.hover.iconScale,
              duration: ANIMATION_CONFIG.hover.iconDuration,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          };

          const onLeave = () => {
            gsap.to(icon, {
              color: '#7a7a7a',
              rotation: 0,
              scale: 1,
              duration: ANIMATION_CONFIG.hover.iconDuration,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          };

          host.addEventListener('mouseenter', onEnter);
          host.addEventListener('mouseleave', onLeave);

          return () => {
            host.removeEventListener('mouseenter', onEnter);
            host.removeEventListener('mouseleave', onLeave);
          };
        });
      }, host);

      this.destroyRef.onDestroy(() => ctx.revert());
    });
  }
}
