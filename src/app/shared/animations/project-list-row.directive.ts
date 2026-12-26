import { Directive, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import gsap from 'gsap';
import { ANIMATION_CONFIG } from '../../core/config/animation.config';

@Directive({
  selector: '[appProjectListRow]',
  standalone: true,
})
export class ProjectListRowDirective {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const host = this.el.nativeElement as HTMLElement;
      const thumb = host.querySelector<HTMLElement>('.mp-thumb');
      const bg = host.querySelector<HTMLElement>('.mp-bg-tile');

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
          if (thumb) gsap.set(thumb, { opacity: 0, scale: 0.94 });

          const onEnter = () => {
            if (bg) {
              gsap.to(bg, {
                opacity: 1,
                duration: ANIMATION_CONFIG.hover.listRowDuration,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            }
            if (thumb) {
              gsap.to(thumb, {
                opacity: 1,
                scale: 1,
                duration: ANIMATION_CONFIG.hover.listRowDuration,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            }
          };

          const onLeave = () => {
            if (bg) {
              gsap.to(bg, {
                opacity: 0,
                duration: ANIMATION_CONFIG.hover.listRowDuration,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            }
            if (thumb) {
              gsap.to(thumb, {
                opacity: 0,
                scale: 0.94,
                duration: ANIMATION_CONFIG.hover.listRowDuration,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            }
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
