import { Component, ElementRef, OnInit, ViewChild, signal } from '@angular/core';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(CustomEase);
CustomEase.create('loader', '0.65, 0.01, 0.05, 0.99');

@Component({
  selector: 'app-loader',
  standalone: true,
  template: `
    @if (visible()) {
      <div #loaderEl class="loader" aria-hidden="true">
        <div class="loader-inner">
          <div class="loader-top">
            <span class="h2-tag">PORTFOLIO // 2026</span>
            <span class="h2-tag">{{ progress() }}%</span>
          </div>
          <div class="loader-center">
            <div #titleEl class="loader-title">Anant Saxena</div>
            <p class="h2-tag loader-sub">DESIGN &amp; DEVELOPMENT</p>
          </div>
          <div class="loader-bar-wrap">
            <div #barEl class="loader-bar"></div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .loader {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background-color: var(--color-primary);
      color: var(--color-white);
      display: flex;
      align-items: stretch;
      padding: var(--container-spacing);
    }
    .loader-inner {
      width: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .loader-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .loader-top .h2-tag,
    .loader-sub {
      color: var(--color-white);
      opacity: 0.7;
    }
    .loader-center {
      text-align: center;
      overflow: hidden;
    }
    .loader-title {
      font-family: var(--font-display);
      font-weight: 200;
      font-size: clamp(3rem, 8vw, 7.5rem);
      letter-spacing: -0.03em;
      line-height: 1;
      margin-bottom: 1rem;
    }
    .loader-bar-wrap {
      width: 100%;
      height: 2px;
      background: rgba(255, 255, 255, 0.15);
      overflow: hidden;
    }
    .loader-bar {
      width: 100%;
      height: 100%;
      background: var(--color-white);
      transform-origin: left center;
      transform: scaleX(0);
    }
  `],
})
export class LoaderComponent implements OnInit {
  @ViewChild('loaderEl') loaderEl?: ElementRef<HTMLDivElement>;
  @ViewChild('barEl') barEl?: ElementRef<HTMLDivElement>;
  @ViewChild('titleEl') titleEl?: ElementRef<HTMLDivElement>;

  readonly visible = signal(true);
  readonly progress = signal(0);

  ngOnInit(): void {
    if (typeof window === 'undefined') {
      this.visible.set(false);
      return;
    }
    if (sessionStorage.getItem('anant_loader_done')) {
      this.visible.set(false);
      return;
    }

    setTimeout(() => this.runAnimation(), 30);
  }

  private runAnimation(): void {
    const loader = this.loaderEl?.nativeElement;
    const bar = this.barEl?.nativeElement;
    const title = this.titleEl?.nativeElement;
    if (!loader || !bar || !title) {
      this.visible.set(false);
      return;
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem('anant_loader_done', '1');
        this.visible.set(false);
      },
    });

    tl.fromTo(title, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.65, ease: 'power3.out' })
      .to(bar, { scaleX: 1, duration: 1.4, ease: 'loader' }, '<0.1')
      .to(
        counter,
        {
          val: 100,
          duration: 1.4,
          ease: 'loader',
          onUpdate: () => this.progress.set(Math.round(counter.val)),
        },
        '<'
      )
      .to(title, { yPercent: -100, opacity: 0, duration: 0.4, ease: 'power2.in' })
      .to(loader, { yPercent: -101, duration: 0.85, ease: 'loader' }, '-=0.15');
  }
}
