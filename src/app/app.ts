import { Component, DestroyRef, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoaderComponent } from './shared/components/loader/loader.component';
import { ScrollIndicatorComponent } from './shared/components/scroll-indicator/scroll-indicator.component';
import { WhatsappFabComponent } from './shared/components/whatsapp-fab/whatsapp-fab.component';
import { LenisService } from './core/services/lenis.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, LoaderComponent, ScrollIndicatorComponent, WhatsappFabComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly lenis = inject(LenisService);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      this.lenis.init();
    });
    this.destroyRef.onDestroy(() => this.lenis.ngOnDestroy());
  }
}
