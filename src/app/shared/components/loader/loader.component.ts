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
            <div class="loader-name-wrap">
              <div class="loader-title loader-outline">Anant Saxena</div>
              <div #titleFill class="loader-title loader-fill">Anant Saxena</div>
            </div>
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
      background-color: #030303;
      color: #ffffff;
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
      color: #ffffff;
      opacity: 0.7;
    }
    .loader-center {
      text-align: center;
      overflow: hidden;
    }
    .loader-name-wrap {
      position: relative;
      display: inline-block;
      margin-bottom: 1rem;
    }
    .loader-title {
      font-family: var(--font-display);
      font-weight: 800;
      font-size: clamp(2.4rem, 6.8vw, 6rem);
      letter-spacing: -0.04em;
      line-height: 0.98;
      text-transform: uppercase;
    }
    .loader-outline {
      color: transparent;
      -webkit-text-stroke: 1.25px rgba(255, 255, 255, 0.28);
    }
    .loader-fill {
      position: absolute;
      inset: 0;
      color: #ffffff;
      clip-path: inset(100% 0 0 0);
      will-change: clip-path;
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
      background: #ffffff;
      transform-origin: left center;
      transform: scaleX(0);
    }
  `],
})
export class LoaderComponent implements OnInit {
  @ViewChild('loaderEl') loaderEl?: ElementRef<HTMLDivElement>;
  @ViewChild('barEl') barEl?: ElementRef<HTMLDivElement>;
  @ViewChild('titleFill') titleFill?: ElementRef<HTMLDivElement>;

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
    const fill = this.titleFill?.nativeElement;
    if (!loader || !bar || !fill) {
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

    tl.fromTo(
      fill,
      { clipPath: 'inset(100% 0 0 0)' },
      { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'loader' }
    )
      .to(bar, { scaleX: 1, duration: 1.5, ease: 'loader' }, '<')
      .to(
        counter,
        {
          val: 100,
          duration: 1.5,
          ease: 'loader',
          onUpdate: () => this.progress.set(Math.round(counter.val)),
        },
        '<'
      )
      .to(loader, { yPercent: -101, duration: 0.85, ease: 'loader' }, '+=0.15');
  }
}
