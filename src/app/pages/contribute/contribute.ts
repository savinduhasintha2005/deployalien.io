import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomainId, LEARNING_DOMAINS } from '../../data/learning-content';
import { SITE_CONFIG } from '../../data/site-config';

@Component({
  selector: 'app-contribute',
  imports: [FormsModule],
  templateUrl: './contribute.html',
})
export class Contribute {
  readonly config = SITE_CONFIG;
  readonly pillars = LEARNING_DOMAINS;

  readonly draftDay = signal<number>(15);
  readonly draftTitle = signal<string>('TensorRT-LLM FP8 Engine Compilation Walkthrough');
  readonly draftCategory = signal<DomainId>('llm');
  readonly draftSummary = signal<string>(
    'Build and benchmark a quantized FP8 TensorRT-LLM engine with in-flight batching.',
  );
  readonly draftCode = signal<string>(
    'trtllm-build --checkpoint_dir ./ckpt --output_dir ./engine --gemm_plugin fp8',
  );
  readonly copiedSnippet = signal<boolean>(false);

  readonly generatedEntry = computed(() => {
    const pillar = this.pillars.find((p) => p.id === this.draftCategory());
    const slug = this.draftTitle()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 32);

    return `{
  id: 'doc-day-${this.draftDay()}-${slug || 'note'}',
  day: ${this.draftDay()},
  date: 'Daily Drop #${this.draftDay()}',
  title: '${this.escapeSingleQuotes(this.draftTitle())}',
  category: '${this.draftCategory()}',
  categoryLabel: '${pillar?.name ?? 'AI Infra'}',
  level: 'Intermediate',
  readTime: '8 min read',
  summary: '${this.escapeSingleQuotes(this.draftSummary())}',
  tags: ['${pillar?.name ?? 'AI-Infra'}', 'Daily-Drop'],
  sections: [
    {
      id: 'sec-1-overview',
      heading: '1. Architecture & Core Concept',
      body: 'Explain the key systems/infrastructure concept here.',
      bullets: [
        'Add bullet takeaway #1.',
        'Add bullet takeaway #2.',
      ],
    },
    {
      id: 'sec-2-lab',
      heading: '2. Implementation & Commands',
      body: 'Provide runnable configuration or verification commands.',
      codeTitle: 'run-lab.sh',
      codeSnippet: \`${this.draftCode()}\`,
    },
  ],
},`;
  });

  async copyGenerated(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.generatedEntry());
      this.copiedSnippet.set(true);
      setTimeout(() => this.copiedSnippet.set(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  }

  private escapeSingleQuotes(value: string): string {
    return value.replace(/'/g, "\\'");
  }
}
