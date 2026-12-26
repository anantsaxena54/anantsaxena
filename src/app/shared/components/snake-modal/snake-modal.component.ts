import { Component, HostListener, OnDestroy, inject, output, signal } from '@angular/core';
import { SoundService } from '../../../core/services/sound.service';

interface Point {
  x: number;
  y: number;
}

@Component({
  selector: 'app-snake-modal',
  standalone: true,
  template: `
    <div class="snake-backdrop" (click)="close.emit()" role="dialog" aria-modal="true" aria-label="Snake Game">
      <div class="snake-card" (click)="$event.stopPropagation()">
        <div class="snake-header">
          <div>
            <span class="h2-tag">MINI GAME // SNAKE</span>
            <p class="snake-score h2-tag">SCORE: {{ score() }} · HIGH: {{ highScore() }}</p>
          </div>
          <button type="button" class="close-btn h2-tag" (click)="close.emit()">ESC / CLOSE ✕</button>
        </div>

        <div class="snake-board" [style.gridTemplateColumns]="'repeat(' + gridSize + ', 1fr)'">
          @for (cell of cells; track $index) {
            <div
              class="snake-cell"
              [class.is-snake]="isSnake($index)"
              [class.is-head]="isHead($index)"
              [class.is-food]="isFood($index)"
            ></div>
          }
        </div>

        @if (gameOver()) {
          <div class="snake-overlay">
            <p class="snake-over-title">Game Over</p>
            <p class="h2-tag">FINAL SCORE: {{ score() }}</p>
            <button type="button" class="btn-primary" (click)="resetGame()">Play Again</button>
          </div>
        }

        <div class="snake-controls">
          <span class="h2-tag">USE ARROW KEYS OR WASD</span>
          <div class="dpad">
            <button type="button" class="dpad-btn" (click)="setDir(0, -1)">↑</button>
            <div class="dpad-row">
              <button type="button" class="dpad-btn" (click)="setDir(-1, 0)">←</button>
              <button type="button" class="dpad-btn" (click)="setDir(0, 1)">↓</button>
              <button type="button" class="dpad-btn" (click)="setDir(1, 0)">→</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .snake-backdrop {
      position: fixed;
      inset: 0;
      z-index: 500;
      background: rgba(3, 3, 3, 0.72);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
    .snake-card {
      position: relative;
      width: 100%;
      max-width: 440px;
      background: var(--color-white);
      color: var(--color-primary);
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .snake-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
    }
    .snake-score {
      margin-top: 0.35rem;
      opacity: 0.7;
    }
    .close-btn {
      padding: 0.4rem 0.7rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
    }
    .snake-board {
      display: grid;
      aspect-ratio: 1;
      border: 1px solid var(--color-border);
      background: var(--color-box);
    }
    .snake-cell {
      box-shadow: var(--color-border-light) 0 0 0 1px inset;
    }
    .snake-cell.is-snake {
      background: var(--color-primary-2);
    }
    .snake-cell.is-head {
      background: var(--color-primary);
    }
    .snake-cell.is-food {
      background: #90211d;
      border-radius: 999px;
      transform: scale(0.75);
    }
    .snake-overlay {
      position: absolute;
      inset: 4.5rem 1.5rem 5.5rem;
      background: color-mix(in srgb, var(--color-white) 90%, transparent);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
    }
    .snake-over-title {
      font-family: var(--font-display);
      font-size: 2.5rem;
      font-weight: 200;
    }
    .snake-controls {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .dpad {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
    }
    .dpad-row {
      display: flex;
      gap: 2px;
    }
    .dpad-btn {
      width: 28px;
      height: 28px;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      font-family: var(--font-mono);
      font-size: 0.75rem;
    }
  `],
})
export class SnakeModalComponent implements OnDestroy {
  readonly close = output<void>();
  private readonly sound = inject(SoundService);

  readonly gridSize = 16;
  readonly cells = Array.from({ length: 16 * 16 });
  readonly score = signal(0);
  readonly highScore = signal(0);
  readonly gameOver = signal(false);

  private snake: Point[] = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }];
  private dir: Point = { x: 1, y: 0 };
  private nextDir: Point = { x: 1, y: 0 };
  private food: Point = { x: 12, y: 8 };
  private interval: ReturnType<typeof setInterval>;

  constructor() {
    this.interval = setInterval(() => this.tick(), 135);
  }

  ngOnDestroy(): void {
    clearInterval(this.interval);
  }

  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      this.close.emit();
      return;
    }
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
    }
    if (e.key === 'ArrowUp' || e.key === 'w') this.setDir(0, -1);
    if (e.key === 'ArrowDown' || e.key === 's') this.setDir(0, 1);
    if (e.key === 'ArrowLeft' || e.key === 'a') this.setDir(-1, 0);
    if (e.key === 'ArrowRight' || e.key === 'd') this.setDir(1, 0);
  }

  setDir(x: number, y: number): void {
    if (this.dir.x === -x && this.dir.y === -y) return;
    this.nextDir = { x, y };
  }

  resetGame(): void {
    this.snake = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }];
    this.dir = { x: 1, y: 0 };
    this.nextDir = { x: 1, y: 0 };
    this.food = this.spawnFood();
    this.score.set(0);
    this.gameOver.set(false);
  }

  isSnake(index: number): boolean {
    const x = index % this.gridSize;
    const y = Math.floor(index / this.gridSize);
    return this.snake.some((p) => p.x === x && p.y === y);
  }

  isHead(index: number): boolean {
    const x = index % this.gridSize;
    const y = Math.floor(index / this.gridSize);
    return this.snake[0]?.x === x && this.snake[0]?.y === y;
  }

  isFood(index: number): boolean {
    const x = index % this.gridSize;
    const y = Math.floor(index / this.gridSize);
    return this.food.x === x && this.food.y === y;
  }

  private tick(): void {
    if (this.gameOver()) return;
    this.dir = this.nextDir;
    const head = {
      x: (this.snake[0].x + this.dir.x + this.gridSize) % this.gridSize,
      y: (this.snake[0].y + this.dir.y + this.gridSize) % this.gridSize,
    };

    if (this.snake.some((p) => p.x === head.x && p.y === head.y)) {
      this.gameOver.set(true);
      this.sound.playMismatch();
      return;
    }

    this.snake = [head, ...this.snake];
    if (head.x === this.food.x && head.y === this.food.y) {
      this.score.update((s) => s + 10);
      if (this.score() > this.highScore()) {
        this.highScore.set(this.score());
      }
      this.sound.playMatch();
      this.food = this.spawnFood();
    } else {
      this.snake.pop();
    }
  }

  private spawnFood(): Point {
    let pt: Point;
    do {
      pt = {
        x: Math.floor(Math.random() * this.gridSize),
        y: Math.floor(Math.random() * this.gridSize),
      };
    } while (this.snake.some((p) => p.x === pt.x && p.y === pt.y));
    return pt;
  }
}
