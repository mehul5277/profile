import { TestBed } from '@angular/core/testing';

import { MegaMenuCatalogService } from './mega-menu-catalog.service';

describe('MegaMenuCatalogService', () => {
  let service: MegaMenuCatalogService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MegaMenuCatalogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
