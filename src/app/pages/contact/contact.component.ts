import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { ThemeService } from '../../core/services/theme.service';
import { SoundService } from '../../core/services/sound.service';
import { WHATSAPP_URL } from '../../shared/components/whatsapp-fab/whatsapp-fab.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, NavbarComponent, FooterComponent],
  template: `
    <app-navbar breadcrumb="CONTACT" />

    <main class="page-main container pad-120">
      <section class="contact-hero">
        <span class="h2-tag">( 05 . CONTACT ME )</span>
        <h1 class="contact-h1">Contact</h1>
        <p class="contact-sub">
          Have an upcoming project? Share the details below, email me at
          <a href="mailto:anantsaxena54@gmail.com" class="email-link">anantsaxena54&#64;gmail.com</a>,
          or chat directly on
          <a [href]="whatsappUrl" target="_blank" rel="noopener" class="email-link">WhatsApp ↗</a>
        </p>
      </section>

      <section class="contact-form-wrap">
        <h2 class="form-heading">How can I help you?</h2>

        @if (submitted()) {
          <div class="success-box">
            <span class="h2-tag">MESSAGE RECEIVED</span>
            <p class="success-text">
              Thanks {{ name() || 'for reaching out' }}! I'll review your {{ selectedScope() }} inquiry and get back to you shortly.
            </p>
            <button type="button" class="btn-primary" (click)="submitted.set(false)">Send another</button>
          </div>
        } @else {
          <form class="contact-form" (ngSubmit)="onSubmit()">
            <div class="scope-options">
              @for (opt of scopes; track opt) {
                <button
                  type="button"
                  class="scope-pill h2-tag"
                  [class.is-selected]="selectedScope() === opt"
                  (click)="selectedScope.set(opt); sound.playClick()"
                >
                  {{ opt }}
                </button>
              }
            </div>

            <div class="field-grid">
              <label class="field">
                <span class="h2-tag">YOUR NAME</span>
                <input type="text" [(ngModel)]="nameValue" name="name" placeholder="Anant Saxena" required />
              </label>
              <label class="field">
                <span class="h2-tag">EMAIL ADDRESS</span>
                <input type="email" [(ngModel)]="emailValue" name="email" placeholder="you@company.com" required />
              </label>
            </div>

            <label class="field">
              <span class="h2-tag">PROJECT DETAILS</span>
              <textarea
                rows="4"
                [(ngModel)]="messageValue"
                name="message"
                placeholder="Tell me about your timeline, goals, and what you're building..."
                required
              ></textarea>
            </label>

            <button type="submit" class="btn-primary">Send inquiry</button>
          </form>
        }
      </section>
    </main>

    <app-footer />
  `,
  styles: [`
    .page-main { padding-top: calc(var(--nav-height) + 2rem); }
    .contact-h1 { margin-block: 1rem; }
    .contact-sub {
      font-family: var(--font-display);
      font-size: clamp(1.35rem, 2.2vw, 2rem);
      max-width: 44ch;
      margin-bottom: 3.5rem;
    }
    .email-link { text-decoration: underline; }
    .contact-form-wrap { max-width: 780px; }
    .form-heading {
      font-size: 2rem;
      margin-bottom: 1.5rem;
    }
    .scope-options {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-bottom: 2rem;
    }
    .scope-pill {
      padding: 0.7rem 1.2rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-pill);
      background: var(--color-box);
    }
    .scope-pill.is-selected {
      background: var(--color-primary);
      color: var(--color-white);
      border-color: var(--color-primary);
    }
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .field-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    input,
    textarea {
      font-family: var(--font-body);
      font-size: 1rem;
      padding: 0.9rem 1rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      background: var(--color-box);
      color: var(--color-primary);
    }
    .success-box {
      padding: 2rem;
      border: 1px solid var(--color-border);
      border-radius: var(--br-sm);
      background: var(--color-box);
      display: flex;
      flex-direction: column;
      gap: 1rem;
      align-items: flex-start;
    }
    .success-text {
      font-family: var(--font-display);
      font-size: 1.5rem;
    }
    @media (max-width: 640px) {
      .field-grid { grid-template-columns: 1fr; }
    }
  `],
})
export class ContactComponent implements OnInit {
  private readonly theme = inject(ThemeService);
  readonly sound = inject(SoundService);

  readonly scopes = ['Complete Website', 'UI/UX Design', 'Web Development', 'Web / Mobile App'];
  readonly whatsappUrl = WHATSAPP_URL;
  readonly selectedScope = signal('Complete Website');
  readonly submitted = signal(false);
  readonly name = signal('');

  nameValue = '';
  emailValue = '';
  messageValue = '';

  ngOnInit(): void {
    this.theme.setTheme('theme-1');
  }

  onSubmit(): void {
    this.sound.playMatch();
    this.name.set(this.nameValue);
    this.submitted.set(true);
  }
}
