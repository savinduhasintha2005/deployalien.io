import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  DAILY_DOCS,
  DailyDoc,
  DomainId,
  LEARNING_DOMAINS,
} from '../../data/learning-content';

@Component({
  selector: 'app-docs',
  imports: [],
  templateUrl: './docs.html',
})
export class Docs {
  private readonly route = inject(ActivatedRoute);

  readonly domains = LEARNING_DOMAINS;
  readonly docs = DAILY_DOCS;
  readonly pageSize = 5;

  readonly selectedCategory = signal<DomainId | 'all'>('all');
  readonly searchQuery = signal<string>('');
  readonly currentPage = signal<number>(1);
  readonly activeDocId = signal<string>(DAILY_DOCS[0].id);
  readonly readingMode = signal<'all' | 'step'>('all');
  readonly activeSectionIndex = signal<number>(0);
  readonly copiedKey = signal<string | null>(null);

  readonly filteredDocs = computed(() => {
    const cat = this.selectedCategory();
    const q = this.searchQuery().trim().toLowerCase();
    return this.docs.filter((doc) => {
      const matchesCat = cat === 'all' || doc.category === cat;
      const matchesQuery =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q) ||
        doc.sections.some(
          (s) =>
            s.heading.toLowerCase().includes(q) || s.body.toLowerCase().includes(q),
        ) ||
        doc.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  });

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredDocs().length / this.pageSize)),
  );

  readonly pageNumbers = computed(() =>
    Array.from({ length: this.totalPages() }, (_, i) => i + 1),
  );

  readonly safeCurrentPage = computed(() =>
    Math.min(Math.max(1, this.currentPage()), this.totalPages()),
  );

  readonly pagedDocs = computed(() => {
    const page = this.safeCurrentPage();
    const start = (page - 1) * this.pageSize;
    return this.filteredDocs().slice(start, start + this.pageSize);
  });

  readonly activeDocIndex = computed(() => {
    const list = this.filteredDocs();
    const idx = list.findIndex((d) => d.id === this.activeDocId());
    return idx >= 0 ? idx : 0;
  });

  readonly activeDoc = computed<DailyDoc | undefined>(() => {
    const list = this.filteredDocs();
    return list[this.activeDocIndex()];
  });

  readonly visibleSections = computed(() => {
    const doc = this.activeDoc();
    if (!doc) return [];
    if (this.readingMode() === 'all') {
      return doc.sections.map((section, index) => ({ section, index }));
    }
    const idx = Math.min(this.activeSectionIndex(), doc.sections.length - 1);
    return doc.sections[idx] ? [{ section: doc.sections[idx], index: idx }] : [];
  });

  constructor() {
    this.route.queryParamMap.subscribe((params) => {
      const topic = params.get('topic') as DomainId | null;
      if (topic && this.domains.some((d) => d.id === topic)) {
        this.selectedCategory.set(topic);
        this.currentPage.set(1);
        this.activeSectionIndex.set(0);
      }
    });
  }

  setCategory(cat: DomainId | 'all'): void {
    this.selectedCategory.set(cat);
    this.currentPage.set(1);
    this.activeSectionIndex.set(0);
    const first = this.filteredDocs()[0];
    if (first) this.activeDocId.set(first.id);
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
    this.currentPage.set(1);
    this.activeSectionIndex.set(0);
  }

  goToPage(page: number): void {
    const clamped = Math.min(Math.max(1, page), this.totalPages());
    this.currentPage.set(clamped);
    const firstOnPage = this.pagedDocs()[0];
    if (firstOnPage) {
      this.selectDoc(firstOnPage.id);
    }
  }

  prevPage(): void {
    if (this.safeCurrentPage() > 1) {
      this.goToPage(this.safeCurrentPage() - 1);
    }
  }

  nextPage(): void {
    if (this.safeCurrentPage() < this.totalPages()) {
      this.goToPage(this.safeCurrentPage() + 1);
    }
  }

  selectDoc(id: string): void {
    this.activeDocId.set(id);
    this.activeSectionIndex.set(0);
    this.copiedKey.set(null);
    const idx = this.filteredDocs().findIndex((d) => d.id === id);
    if (idx >= 0) {
      this.currentPage.set(Math.floor(idx / this.pageSize) + 1);
    }
  }

  setReadingMode(mode: 'all' | 'step'): void {
    this.readingMode.set(mode);
    if (mode === 'step') {
      this.activeSectionIndex.set(0);
    }
  }

  jumpToSection(index: number, sectionId: string): void {
    this.activeSectionIndex.set(index);
    if (this.readingMode() === 'all' && typeof document !== 'undefined') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  prevSection(): void {
    this.activeSectionIndex.update((i) => Math.max(0, i - 1));
  }

  nextSection(): void {
    const total = this.activeDoc()?.sections.length ?? 1;
    this.activeSectionIndex.update((i) => Math.min(total - 1, i + 1));
  }

  prevDoc(): void {
    const list = this.filteredDocs();
    const idx = this.activeDocIndex();
    if (idx > 0) {
      this.selectDoc(list[idx - 1].id);
    }
  }

  nextDoc(): void {
    const list = this.filteredDocs();
    const idx = this.activeDocIndex();
    if (idx < list.length - 1) {
      this.selectDoc(list[idx + 1].id);
    }
  }

  async copyCode(key: string, code: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(code);
      this.copiedKey.set(key);
      setTimeout(() => this.copiedKey.set(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  }
}
