import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  DAILY_DOCS,
  FEATURED_LABS,
  GROUND_STAGES,
  LEARNING_DOMAINS,
  LEARNING_TRACKS,
  STACK_PILLARS,
} from '../../data/learning-content';
import { SITE_CONFIG } from '../../data/site-config';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class Home {
  readonly config = SITE_CONFIG;
  readonly pillars = STACK_PILLARS;
  readonly labs = FEATURED_LABS;
  readonly tracks = LEARNING_TRACKS;
  readonly domains = LEARNING_DOMAINS;
  readonly groundStages = GROUND_STAGES;
  readonly latestDocs = DAILY_DOCS.slice(0, 3);

  readonly activeLabIndex = signal(0);
  readonly activeLab = computed(() => this.labs[this.activeLabIndex()]);

  prevLab(): void {
    this.activeLabIndex.update((i) => (i - 1 + this.labs.length) % this.labs.length);
  }

  nextLab(): void {
    this.activeLabIndex.update((i) => (i + 1) % this.labs.length);
  }

  selectLab(index: number): void {
    this.activeLabIndex.set(index);
  }
}
