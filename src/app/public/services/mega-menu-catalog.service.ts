import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';
import { MegaMenuConfig } from '../metadata/mega-menu.model';


@Injectable({ providedIn: 'root' })
export class MegaMenuCatalogService {
  private readonly http = inject(HttpClient);
  private readonly cache = new Map<string, Observable<MegaMenuConfig>>();

  loadCatalog(url: string): Observable<MegaMenuConfig> {
    const existing = this.cache.get(url);
    if (existing) {
      return existing;
    }

    const request$ = this.http.get<MegaMenuConfig>(url).pipe(shareReplay(1));
    this.cache.set(url, request$);
    return request$;
  }
}

//Adapting an Existing Catalog JSON Schema
//If your existing JSON catalog uses different property names (for example, name instead of label, path instead of route,
// or categories instead of groups), map it inside loadCatalog() with RxJS map(...) before passing it into <app-mega-menu>:
// this.http.get<RawServiceCatalog>(url).pipe(
//   map((raw) => ({
//     label: raw.menuTitle ?? 'Services',
//     columns: 3 as const,
//     groups: raw.categories.map((cat) => ({
//       title: cat.name,
//       symbol: cat.icon ?? 'folder',
//       items: cat.services.map((svc) => ({
//         label: svc.title,
//         route: svc.slug,
//         symbol: svc.icon
//       }))
//     }))
//   })),
//   shareReplay(1)
// );