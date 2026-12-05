import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  GROUND_STAGES,
  GroundStage,
  LEARNING_DOMAINS,
} from '../../data/learning-content';

@Component({
  selector: 'app-learning-path',
  imports: [RouterLink],
  templateUrl: './learning-path.html',
})
export class LearningPath {
  private readonly groundKey = 'ai-infra-ground-stage';

  readonly domains = LEARNING_DOMAINS;
  readonly groundStages = GROUND_STAGES;
  readonly activeGroundStep = signal<number>(this.loadGroundStep());

  readonly activeGroundStage = computed<GroundStage>(
    () =>
      this.groundStages.find((s) => s.step === this.activeGroundStep()) ??
      this.groundStages[0],
  );

  selectGroundStage(step: number): void {
    this.activeGroundStep.set(step);
    try {
      localStorage.setItem(this.groundKey, String(step));
    } catch {
      // Ignore storage errors
    }
  }

  private loadGroundStep(): number {
    try {
      const raw = localStorage.getItem(this.groundKey);
      const parsed = raw ? Number(raw) : 1;
      return parsed >= 1 && parsed <= 7 ? parsed : 1;
    } catch {
      return 1;
    }
  }
}
