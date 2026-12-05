import { Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { FEATURED_LABS, InfraLab } from '../../data/learning-content';
import { SITE_CONFIG } from '../../data/site-config';

@Component({
  selector: 'app-labs',
  imports: [],
  templateUrl: './labs.html',
})
export class Labs {
  private readonly route = inject(ActivatedRoute);
  private readonly sanitizer = inject(DomSanitizer);

  readonly config = SITE_CONFIG;
  readonly labs = FEATURED_LABS;
  readonly activeLabId = signal<string>(FEATURED_LABS[0].id);
  readonly copiedStepKey = signal<string | null>(null);

  readonly activeLab = computed<InfraLab>(
    () => this.labs.find((l) => l.id === this.activeLabId()) ?? this.labs[0],
  );

  readonly safeEmbedUrl = computed<SafeResourceUrl | null>(() => {
    const lab = this.activeLab();
    if (lab.videoType !== 'youtube' || !lab.videoUrl) return null;
    return this.sanitizer.bypassSecurityTrustResourceUrl(lab.videoUrl);
  });

  constructor() {
    this.route.queryParamMap.subscribe((params) => {
      const labId = params.get('lab');
      if (labId && this.labs.some((l) => l.id === labId)) {
        this.activeLabId.set(labId);
      }
    });
  }

  selectLab(id: string): void {
    this.activeLabId.set(id);
    this.copiedStepKey.set(null);
  }

  async copyCommand(key: string, command: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(command);
      this.copiedStepKey.set(key);
      setTimeout(() => this.copiedStepKey.set(null), 1600);
    } catch {
      // Ignore clipboard failures
    }
  }
}
