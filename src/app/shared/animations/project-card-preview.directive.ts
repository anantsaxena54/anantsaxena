import { Directive, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import gsap from 'gsap';
import { ANIMATION_CONFIG } from '../../core/config/animation.config';

@Directive({
  selector: '[appProjectCardPreview]',
  standalone: true,
})
export class ProjectCardPreviewDirective {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const host = this.el.nativeElement as HTMLElement;
      const cover = host.querySelector<HTMLElement>('.project-cover-layer');
      const inset = host.querySelector<HTMLElement>('.card-inset-preview');
      const video = host.querySelector<HTMLVideoElement>('video[data-src]');

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
          if (inset) {
            gsap.set(inset, { opacity: 0, scale: 0.95, yPercent: -50 });
          }

          const onEnter = () => {
            if (cover) {
              gsap.to(cover, {
                opacity: 0.35,
                duration: ANIMATION_CONFIG.hover.projectPreviewDuration,
                ease: 'power3.out',
                overwrite: 'auto',
              });
            }
            if (inset) {
              gsap.to(inset, {
                opacity: 1,
                scale: 1,
                yPercent: -50,
                duration: ANIMATION_CONFIG.hover.projectPreviewDuration,
                ease: 'power3.out',
                overwrite: 'auto',
              });
            }
            if (video) {
              if (!video.src && video.dataset['src']) {
                video.src = video.dataset['src'];
              }
              video.play().catch(() => {});
            }
          };

          const onLeave = () => {
            if (cover) {
              gsap.to(cover, {
                opacity: 1,
                duration: ANIMATION_CONFIG.hover.projectPreviewDuration,
                ease: 'power3.out',
                overwrite: 'auto',
              });
            }
            if (inset) {
              gsap.to(inset, {
                opacity: 0,
                scale: 0.95,
                yPercent: -50,
                duration: ANIMATION_CONFIG.hover.projectPreviewDuration,
                ease: 'power3.out',
                overwrite: 'auto',
              });
            }
            if (video) {
              video.pause();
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
