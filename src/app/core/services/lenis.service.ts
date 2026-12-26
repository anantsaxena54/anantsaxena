import { Injectable, OnDestroy } from '@angular/core';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ANIMATION_CONFIG } from '../config/animation.config';

gsap.registerPlugin(ScrollTrigger);

@Injectable({ providedIn: 'root' })
export class LenisService implements OnDestroy {
  private lenis: Lenis | null = null;
  private rafCallback: ((time: number) => void) | null = null;
  private initialized = false;

  init(): void {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: reduce)', () => {
      // Skip smooth scroll when user prefers reduced motion
      return () => {};
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      this.lenis = new Lenis({
        lerp: ANIMATION_CONFIG.global.lenisLerp,
        smoothWheel: true,
      });

      this.lenis.on('scroll', ScrollTrigger.update);

      this.rafCallback = (time: number) => {
        this.lenis?.raf(time * 1000);
      };
      gsap.ticker.add(this.rafCallback);
      gsap.ticker.lagSmoothing(0);

      return () => {
        if (this.rafCallback) {
          gsap.ticker.remove(this.rafCallback);
          this.rafCallback = null;
        }
        this.lenis?.destroy();
        this.lenis = null;
      };
    });
  }

  scrollToTop(): void {
    if (this.lenis) {
      this.lenis.scrollTo(0, { immediate: false });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  scrollTo(target: string | number): void {
    if (this.lenis) {
      this.lenis.scrollTo(target);
    }
  }

  ngOnDestroy(): void {
    if (this.rafCallback) {
      gsap.ticker.remove(this.rafCallback);
    }
    this.lenis?.destroy();
    this.lenis = null;
  }
}
