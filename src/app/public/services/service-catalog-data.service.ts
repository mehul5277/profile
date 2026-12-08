import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';
import { ServiceCatalogData, ServiceCategory, ServiceItem } from '../metadata/service-catalog-data';

@Injectable({ providedIn: 'root' })
export class ServiceCatalogService {
  private readonly http = inject(HttpClient);
  private readonly dataUrl = 'assets/data/catalogs-data/ServiceCatalogData.json';

  readonly catalog$: Observable<ServiceCatalogData> = this.http
    .get<ServiceCatalogData>(this.dataUrl)
    .pipe(shareReplay(1));

  getCategory(categorySlug: string): Observable<ServiceCategory | undefined> {
    return this.catalog$.pipe(
      map((data) => data.categories.find((c) => c.slug === categorySlug))
    );
  }

  getServiceDetail(
    categorySlug: string,
    serviceSlug: string
  ): Observable<{
    catalog: ServiceCatalogData;
    category: ServiceCategory;
    service: ServiceItem;
    relatedServices: ServiceItem[];
  } | undefined> {
    return this.catalog$.pipe(
      map((catalog) => {
        const category = catalog.categories.find((c) => c.slug === categorySlug);
        if (!category) return undefined;

        const service = category.services.find((s) => s.slug === serviceSlug);
        if (!service) return undefined;

        const relatedServices = category.services.filter((s) => s.slug !== serviceSlug);
        return { catalog, category, service, relatedServices };
      })
    );
  }
}