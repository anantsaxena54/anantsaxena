import { Component, OnInit, inject, signal } from '@angular/core';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { ABOUT_CARDS, TESTIMONIALS } from '../../core/data/portfolio.data';
import { SoundService } from '../../core/services/sound.service';
import { ThemeService } from '../../core/services/theme.service';

interface MemoryCard {
  id: number;
  symbol: string;
  flipped: boolean;
  matched: boolean;
  mismatch?: boolean;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [NavbarComponent, FooterComponent],
  template: `
    <app-navbar breadcrumb="ABOUT ME" />

    <main class="page-main">
      <section class="container about-hero">
        <span class="h2-tag">( 03 . ABOUT ME )</span>
        <h1 class="about-h1">
          Independent designer and developer specialised in websites &amp; webapps
        </h1>
      </section>

      <!-- INTERACTIVE MEMORY CARD GRID -->
      <section class="container memory-sec">
        <div class="section-header">
          <span class="h2-tag">INTERACTIVE MEMORY GRID · MATCHES: {{ matches() }}/8</span>
          <button type="button" class="h2-tag reset-btn" (click)="initCards()">RESET GRID ↺</button>
        </div>

        <div class="memory-grid main-grid-8">
          @for (card of cards(); track card.id) {
            <button
              type="button"
              class="grid-box memory-card"
              [class.is-flipped]="card.flipped || card.matched"
              [class.is-matched]="card.matched"
              [class.is-mismatch]="card.mismatch"
              [class.is-won]="matches() === 8 && card.matched"
              (click)="flipCard(card)"
              aria-label="Memory card"
            >
              <span class="card-face card-front h2-tag">?</span>
              <span class="card-face card-back">{{ card.symbol }}</span>
            </button>
          }
        </div>
      </section>

      <!-- ABOUT CARDS -->
      <section class="container pad-120">
        <div class="section-header">
          <h2 class="h2-tag">( BEYOND WORK )</h2>
          <span class="h2-tag">05 CARDS</span>
        </div>

        <div class="cards-row">
          @for (card of aboutCards; track card.title) {
            <article class="about-card">
              <span class="h2-tag">{{ card.tag }}</span>
              <h3 class="card-title">{{ card.title }}</h3>
              <p class="card-desc">{{ card.description }}</p>
            </article>
          }
        </div>
      </section>

      <!-- TESTIMONIALS -->
      <section class="container pad-120 testimonials-sec">
        <div class="section-header">
          <h2 class="h2-tag">( CLIENT TESTIMONIALS )</h2>
          <span class="h2-tag">FEEDBACK</span>
        </div>

        <div class="testimonials-grid">
          @for (item of testimonials; track item.author) {
            <blockquote class="testimonial-card">
              <p class="quote-text">“{{ item.quote }}”</p>
              <footer class="quote-footer">
                <span class="quote-author">{{ item.author }}</span>
                <span class="h2-tag">{{ item.role }}</span>
              </footer>
            </blockquote>
          }
        </div>
      </section>
    </main>

    <app-footer />
  `,
  styles: [`
    .page-main { padding-top: var(--nav-height); }
    .about-hero { padding-block: 3rem 2rem; }
    .about-h1 {
      margin-top: 1.5rem;
      font-size: clamp(2.5rem, 5.5vw, 5.25rem);
      max-width: 18ch;
    }
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--color-border);
      margin-bottom: 2rem;
    }
    .reset-btn {
      padding: 0.4rem 0.8rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
    }
    .memory-grid { perspective: 800px; }
    .memory-card {
      position: relative;
      transform-style: preserve-3d;
      transition: transform 0.45s var(--ease-spring);
      background: var(--color-box);
    }
    .memory-card.is-flipped {
      transform: rotateY(180deg);
      background: var(--color-primary);
      color: var(--color-white);
    }
    .memory-card.is-matched {
      animation: matchPop 0.4s var(--ease-out);
      background: #244c20;
      color: #ffffff;
    }
    .memory-card.is-mismatch {
      animation: cardShake 0.4s var(--ease-out);
      background: #90211d;
      color: #ffffff;
    }
    .memory-card.is-won {
      animation: winPulse 1s ease-in-out infinite;
    }
    .card-face {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      backface-visibility: hidden;
    }
    .card-back {
      transform: rotateY(180deg);
      font-family: var(--font-mono);
      font-size: 1.35rem;
    }
    .cards-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1.5rem;
    }
    .about-card {
      padding: 2rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      background: var(--color-box);
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }
    .card-title {
      font-family: var(--font-display);
      font-size: 2rem;
    }
    .card-desc {
      opacity: 0.8;
      line-height: 1.5;
    }
    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 2rem;
    }
    .testimonial-card {
      padding: 2rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 1.5rem;
    }
    .quote-text {
      font-family: var(--font-display);
      font-size: 1.5rem;
      line-height: 1.35;
    }
    .quote-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .quote-author {
      font-weight: 500;
    }
  `],
})
export class AboutComponent implements OnInit {
  private readonly theme = inject(ThemeService);
  private readonly sound = inject(SoundService);

  readonly aboutCards = ABOUT_CARDS;
  readonly testimonials = TESTIMONIALS;
  readonly cards = signal<MemoryCard[]>([]);
  readonly matches = signal(0);

  private flippedPair: MemoryCard[] = [];
  private locked = false;

  ngOnInit(): void {
    this.theme.setTheme('theme-1');
    this.initCards();
  }

  initCards(): void {
    const symbols = ['◈', '✦', '△', '◎', '⌘', '✳', '◇', '⬡'];
    const deck = [...symbols, ...symbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol, id) => ({ id, symbol, flipped: false, matched: false }));
    this.cards.set(deck);
    this.matches.set(0);
    this.flippedPair = [];
    this.locked = false;
  }

  flipCard(card: MemoryCard): void {
    if (this.locked || card.flipped || card.matched) return;
    this.sound.playFlip();

    this.cards.update((list) =>
      list.map((c) => (c.id === card.id ? { ...c, flipped: true } : c))
    );
    const updated = { ...card, flipped: true };
    this.flippedPair.push(updated);

    if (this.flippedPair.length === 2) {
      this.locked = true;
      const [a, b] = this.flippedPair;
      if (a.symbol === b.symbol) {
        this.sound.playMatch();
        this.cards.update((list) =>
          list.map((c) => (c.id === a.id || c.id === b.id ? { ...c, matched: true } : c))
        );
        this.matches.update((m) => m + 1);
        this.flippedPair = [];
        this.locked = false;
      } else {
        this.sound.playMismatch();
        this.cards.update((list) =>
          list.map((c) => (c.id === a.id || c.id === b.id ? { ...c, mismatch: true } : c))
        );
        setTimeout(() => {
          this.cards.update((list) =>
            list.map((c) => (c.id === a.id || c.id === b.id ? { ...c, flipped: false, mismatch: false } : c))
          );
          this.flippedPair = [];
          this.locked = false;
        }, 700);
      }
    }
  }
}
