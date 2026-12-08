// service-detail.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { switchMap } from 'rxjs';
import { ServiceCatalogService } from '../../services/service-catalog-data.service';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './service-detail.component.html',
  styleUrls: ['./service-detail.component.scss']
})
export class ServiceDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly catalogService = inject(ServiceCatalogService);

  readonly vm$ = this.route.paramMap.pipe(
    switchMap((params) =>
      this.catalogService.getServiceDetail(
        params.get('categorySlug') ?? '',
        params.get('serviceSlug') ?? ''
      )
    )
  );
}