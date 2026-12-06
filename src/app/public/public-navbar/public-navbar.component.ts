import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';
import { ThemeMode, ThemeService } from '../../services/theme.service';
import { PreventCloseDirective } from '../../shared/directives/prevent-close.directive';
import { MatIconModule } from '@angular/material/icon';
import { ServiceMegaMenuComponent } from '../components/service-mega-menu/service-mega-menu.component';
import { SolutionMegaMenuComponent } from '../components/solution-mega-menu/solution-mega-menu.component';
import { MegaMenuComponent } from '../components/mega-menu/mega-menu.component';
import { MegaMenuConfig } from '../metadata/mega-menu.model';
import { MegaMenuCatalogService } from '../services/mega-menu-catalog.service';
import { toSignal } from '@angular/core/rxjs-interop';

interface MegaMenuData {
  category: string;
  services: Array<Service>;
}

interface Service {
  name: string;
  url: string | Array<string>;
  icon: any;
  description: string;
}

@Component({
  selector: 'app-public-navbar',
  standalone: true,
  imports: [
    RouterLink, CommonModule, MatIconModule, PreventCloseDirective,
    RouterLinkActive, SolutionMegaMenuComponent,
    ServiceMegaMenuComponent, MegaMenuComponent
  ],
  templateUrl: './public-navbar.component.html',
  styleUrl: './public-navbar.component.scss'
})
export class PublicNavbarComponent implements OnInit {
  themeService = inject(ThemeService);
  private dataService = inject(DataService);
  private authService = inject(AuthService);
  isNavOpen = false;       // Mobile burger menu state
  isDropdownOpen = false;  // Theme selector state

  servicesMenu: Array<MegaMenuData> = [];
  IndustriesMenu: Array<any> = [];
  CompanyMenu: Array<MegaMenuData> = [];

  activeCategory: any;
  ngOnInit(): void {
    this.dataService.getData("services_menu").subscribe(data => {
      data.forEach((item: any) => {
        item.services.forEach((service: any) => {
          //debugger;
          if (service.url)
            service.url.push(service.name);
        });
      });

      this.servicesMenu = data;
      // Automatically set the first category as active on load
      if (this.servicesMenu.length > 0) {
        this.activeCategory = this.servicesMenu[0].category;
      }
    });
    this.dataService.getData("industries_menu").subscribe(data => this.IndustriesMenu = data);
    this.dataService.getData("company_menu").subscribe(data => this.CompanyMenu = data);


  }

  private readonly catalogService = inject(MegaMenuCatalogService);

  readonly servicesConfig = toSignal(
    this.catalogService.loadCatalog('/assets/data/catalogs/services-catalog.json')
  );

  readonly solutionsConfig = toSignal(
    this.catalogService.loadCatalog('/assets/data/catalogs/solutions-catalog.json')
  );

  readonly industriesConfig = toSignal(
    this.catalogService.loadCatalog('/assets/data/catalogs/industries-catalog.json')
  );

  readonly companyConfig = toSignal(
    this.catalogService.loadCatalog('/assets/data/catalogs/company-catalog.json')
  );

  readonly selectCategory = (categoryName: string) => {
    this.activeCategory = categoryName;
  };

  logout() {
    this.authService.logout();
  }

  isAuthenticated() {
    return this.authService.isLoggedIn();
  }

  toggleDropdown(event: Event): void {
    event.stopPropagation();
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  changeTheme(mode: ThemeMode): void {
    this.themeService.setTheme(mode);
    this.isDropdownOpen = false; // Collapse panel on choice
  }

  isActive(route: string): boolean {
    return window.location.pathname === route || window.location.hash === '#/' + route || window.location.hash.startsWith(`#/${route}`);
  }


  // readonly solutionsConfig: MegaMenuConfig = {
  //     label: 'Solutions',
  //     columns: 3,
  //     groups: [
  //       {
  //         title: 'AI & Commerce',
  //         items: [
  //           {
  //             label: 'JIXO AI',
  //             description: 'Autonomous agents & intelligent workflows',
  //             route: '/solutions/jixo-ai',
  //             symbol: 'memory'
  //           },
  //           {
  //             label: 'Storefront',
  //             description: 'Digital commerce & customer portals',
  //             route: '/solutions/storefront',
  //             symbol: 'storefront'
  //           }
  //         ]
  //       },
  //       {
  //         title: 'Operations & Agency',
  //         items: [
  //           {
  //             label: 'Agency',
  //             description: 'Multi-client delivery & team operations',
  //             route: '/solutions/agency',
  //             symbol: 'apartment'
  //           },
  //           {
  //             label: 'TRS',
  //             description: 'Timeline tracking & structured reporting',
  //             route: '/solutions/trs',
  //             symbol: 'view_timeline'
  //           },
  //           {
  //             label: 'Inventory',
  //             description: 'Shared asset & stock coordination',
  //             route: '/solutions/inventory',
  //             symbol: 'document_share'
  //           }
  //         ]
  //       },
  //       {
  //         title: 'Documents & Branding',
  //         items: [
  //           {
  //             label: 'Agreement',
  //             description: 'Contract sharing & approval flows',
  //             route: '/solutions/agreement',
  //             symbol: 'document_share'
  //           },
  //           {
  //             label: 'Stamp Logo',
  //             description: 'Verified brand marks & seal assets',
  //             route: '/solutions/stamp-logo',
  //             symbol: 'award_star'
  //           }
  //         ]
  //       }
  //     ],
  //     callout: {
  //       badge: 'Enterprise Suite',
  //       title: 'Explore All Solutions',
  //       description: 'Connect AI automation, commerce, and shared workflows in one stack.',
  //       ctaLabel: 'View All Solutions',
  //       ctaRoute: '/solutions'
  //     }
  //   };

  //   readonly servicesConfig: MegaMenuConfig = {
  //     label: 'Services 1',
  //     columns: 3,
  //     groups: [
  //       {
  //         title: 'Digital Engineering',
  //         symbol: 'code_xml',
  //         items: [
  //           { label: 'API & Application Development', route: '/services/digital-engineering/api-app-dev', symbol: 'api' },
  //           { label: 'Cyber Security', route: '/services/digital-engineering/cyber-security', symbol: 'security' },
  //           { label: 'Product Engineering Services', route: '/services/digital-engineering/product-engineering', symbol: 'engineering' },
  //           { label: 'Quality Engineering & Automation', route: '/services/digital-engineering/quality-engineering', symbol: 'fact_check' },
  //           { label: 'UI/UX Engineering & Modernization', route: '/services/digital-engineering/ui-ux', symbol: 'design_services' }
  //         ]
  //       },
  //       {
  //         title: 'AI & Automation',
  //         symbol: 'memory',
  //         items: [
  //           { label: 'Responsible AI Consulting', route: '/services/ai-automation/responsible-ai', symbol: 'verified_user' },
  //           { label: 'GenAI and Autonomous Agents Services', route: '/services/ai-automation/genai-agents', symbol: 'smart_toy' },
  //           { label: 'AIOps Autonomous Operations', route: '/services/ai-automation/aiops', symbol: 'monitoring' },
  //           { label: 'AI Governance, Ethics & Compliance Consulting', route: '/services/ai-automation/ai-governance', symbol: 'gavel' },
  //           { label: 'AI and Machine Learning', route: '/services/ai-automation/ai-ml', symbol: 'psychology' }
  //         ]
  //       },
  //       {
  //         title: 'Data',
  //         symbol: 'database',
  //         items: [
  //           { label: 'Data Strategy & Analytics', route: '/services/data/strategy-analytics', symbol: 'query_stats' },
  //           { label: 'Data Engineering', route: '/services/data/data-engineering', symbol: 'schema' },
  //           { label: 'Advanced Analytics & Business Intelligence', route: '/services/data/advanced-analytics-bi', symbol: 'analytics' },
  //           { label: 'Data Governance & Compliance', route: '/services/data/governance-compliance', symbol: 'policy' }
  //         ]
  //       },
  //       {
  //         title: 'Business Process Operations',
  //         symbol: 'headset_mic',
  //         items: [
  //           { label: 'Professional Services', route: '/services/business-services/professional-services', symbol: 'support_agent' }
  //         ]
  //       },
  //       {
  //         title: 'AWS',
  //         symbol: 'cloud',
  //         items: [
  //           { label: 'Cloud Migration', route: '/services/cloud/aws-migration', symbol: 'move_up' },
  //           { label: 'AWS Managed Services', route: '/services/cloud/aws-managed', symbol: 'admin_panel_settings' },
  //           { label: 'Data Engineering & Analytics', route: '/services/cloud/aws-data', symbol: 'insights' },
  //           { label: 'DevOps Automation', route: '/services/cloud/aws-devops', symbol: 'sync' },
  //           { label: 'Well-Architected Review', route: '/services/cloud/aws-well-architected', symbol: 'architecture' },
  //           { label: 'Cloud Security', route: '/services/cloud/aws-security', symbol: 'shield' },
  //           { label: 'Serverless Computing', route: '/services/cloud/aws-serverless', symbol: 'bolt' },
  //           { label: 'AWS AI', route: '/services/cloud/aws-ai', symbol: 'auto_awesome' },
  //           { label: 'Small and Medium Business Services', route: '/services/cloud/aws-smb', symbol: 'storefront' },
  //           { label: 'Amazon EC2', route: '/services/cloud/aws-ec2', symbol: 'dns' }
  //         ]
  //       },
  //       {
  //         title: 'Microsoft',
  //         symbol: 'grid_view',
  //         items: [
  //           { label: 'Microsoft 365 Services', route: '/services/cloud/m365', symbol: 'apps' },
  //           { label: 'Microsoft Dynamics 365 Services', route: '/services/cloud/dynamics-365', symbol: 'hub' },
  //           { label: 'Power Platform Services', route: '/services/cloud/power-platform', symbol: 'electric_bolt' },
  //           { label: 'Azure Services', route: '/services/cloud/azure', symbol: 'cloud_done' },
  //           { label: 'Copilot & Copilot Studio Services', route: '/services/ai-automation/copilot-studio', symbol: 'forum' }
  //         ]
  //       },
  //       {
  //         title: 'Cloud',
  //         symbol: 'cloud',
  //         items: [
  //           { label: 'Managed Cloud Services', route: '/services/cloud/managed-cloud', symbol: 'cloud_sync' }
  //         ]
  //       }
  //     ],
  //     callout: {
  //       badge: 'Enterprise Advisory',
  //       symbol: 'auto_awesome',
  //       title: 'Need a tailored engineering & cloud roadmap?',
  //       description: 'Combine AI automation, cloud architecture, and digital product engineering with a dedicated JIXO solutions team.',
  //       ctaLabel: 'Explore Solutions & Consultation',
  //       ctaRoute: '/contact',
  //       ctaSymbol: 'arrow_forward'
  //     }
  //   };

}