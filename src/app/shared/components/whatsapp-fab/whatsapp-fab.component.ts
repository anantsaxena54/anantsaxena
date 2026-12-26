import { Component, inject } from '@angular/core';
import { SoundService } from '../../../core/services/sound.service';

export const WHATSAPP_URL =
  'https://wa.me/917477294570?text=' +
  encodeURIComponent("Hi Anant, I'd love to discuss a project with you.");

@Component({
  selector: 'app-whatsapp-fab',
  standalone: true,
  template: `
    <a
      [href]="whatsappUrl"
      target="_blank"
      rel="noopener"
      class="wa-fab"
      aria-label="Chat on WhatsApp"
      (mouseenter)="sound.playHover()"
      (click)="sound.playClick()"
    >
      <svg class="wa-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
          d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.8 14.07c-.24.68-1.42 1.31-1.95 1.39-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.09.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.28 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z"
        />
      </svg>
      <span class="wa-label h2-tag">WHATSAPP</span>
    </a>
  `,
  styles: [`
    .wa-fab {
      position: fixed;
      right: 1.5rem;
      bottom: 1.5rem;
      z-index: 120;
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      padding: 0.7rem 1.05rem;
      border-radius: 999px;
      background: #030303;
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
      transition: transform 0.25s var(--ease-out), background-color 0.25s ease;
    }
    .wa-fab:hover {
      background: #16a34a;
      transform: translateY(-2px);
    }
    .wa-icon {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
    }
    .wa-label {
      color: #ffffff;
      font-size: 0.7rem;
      letter-spacing: 0.04em;
    }
    @media (max-width: 640px) {
      .wa-fab {
        right: 1rem;
        bottom: 1rem;
        padding: 0.8rem;
      }
      .wa-label {
        display: none;
      }
    }
  `],
})
export class WhatsappFabComponent {
  readonly sound = inject(SoundService);
  readonly whatsappUrl = WHATSAPP_URL;
}
