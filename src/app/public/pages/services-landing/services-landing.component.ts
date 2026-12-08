// services-landing.component.ts
import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { ServiceCatalogService } from '../../services/service-catalog-data.service';

@Component({
  selector: 'app-services-landing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './services-landing.component.html',
  styleUrls: ['./services-landing.component.scss']
})
export class ServicesLandingComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly catalogService = inject(ServiceCatalogService);

  readonly catalog = toSignal(this.catalogService.catalog$);
  readonly routeCategorySlug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('categorySlug')))
  );

  readonly selectedTabSlug = signal<string>('all');

  readonly activeCategory = computed(() => {
    const data = this.catalog();
    const slug = this.routeCategorySlug();
    if (!data || !slug) return undefined;
    return data.categories.find((c) => c.slug === slug);
  });

  readonly visibleCategories = computed(() => {
    const data = this.catalog();
    if (!data) return [];

    const routeCat = this.activeCategory();
    if (routeCat) return [routeCat];

    const tab = this.selectedTabSlug();
    return tab === 'all'
      ? data.categories
      : data.categories.filter((c) => c.slug === tab);
  });
}