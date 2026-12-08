import { TestBed } from '@angular/core/testing';

import { ServiceCatalogDataService } from './service-catalog-data.service';

describe('ServiceCatalogDataService', () => {
  let service: ServiceCatalogDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceCatalogDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
