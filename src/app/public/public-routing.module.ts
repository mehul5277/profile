import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PublicLayoutComponent } from './public-layout/public-layout.component';
import { CVComponent } from './pages/cv/cv.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { ProductsComponent } from './pages/products/products.component';
import { HelpComponent } from './pages/help/help.component';
import { CVResolver } from '../resolvers/cv.resolver';
import { ResumeComponent } from './pages/resume/resume.component';
import { ContactComponent } from './pages/contact/contact.component';
import { HomeComponent } from './pages/home/home.component';
import { IndustriesComponent } from './pages/industries/industries.component';
import { ServicePageComponent } from './pages/service-page/service-page.component';
import { CompanyPageComponent } from './pages/company-page/company-page.component';
import { DataPageComponent } from './pages/data-page/data-page.component';
import { authGuard } from '../guards/auth.guard';
import { SubLeaseComponent } from './pages/sub-lease/sub-lease.component';
import { AiPageComponent } from './pages/ai-page/ai-page.component';
import { TextInCircleComponent } from '../shared/components/text-in-circle/text-in-circle.component';
import { ServiceLandingComponent } from './pages/service-landing/service-landing.component';
import { ServiceDetailComponent } from './pages/service-detail/service-detail.component';
import { ServicesLandingComponent } from './pages/services-landing/services-landing.component';

const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      //{ path: 'services/:slug', title: 'Services', component: ServiceLandingComponent },
      { path: '', title: 'Home', component: HomeComponent },
      { path: 'cv', component: CVComponent, resolve: { cvData: CVResolver }, canActivate: [authGuard] },
      { path: 'data/:id', component: DataPageComponent, canActivate: [authGuard] },
      //{ path: 'services', component: ServicePageComponent, canActivate: [authGuard] },
      //{ path: 'service/:id', component: ServicePageComponent, canActivate: [authGuard] },
      { path: 'about-us', component: AboutUsComponent, canActivate: [authGuard] },
      { path: 'company', component: CompanyPageComponent, canActivate: [authGuard] },
      { path: 'company/:id', component: CompanyPageComponent, canActivate: [authGuard] },
      { path: 'products', component: ProductsComponent, canActivate: [authGuard] },
      { path: 'industries', component: IndustriesComponent, canActivate: [authGuard] },
      { path: 'resume', component: ResumeComponent, canActivate: [authGuard] },
      { path: 'contact', component: ContactComponent, canActivate: [authGuard] },
      { path: 'help', title: 'Help', component: HelpComponent, canActivate: [authGuard] },
      { path: 'sublease', component: SubLeaseComponent, canActivate: [authGuard] },
      { path: 'ai', component: AiPageComponent, canActivate: [authGuard] },
      { path: 'stamp', component: TextInCircleComponent },
      // All Services Hub (/services)
      { path: 'services', component: ServicesLandingComponent },
      // Category Landing Page (/services/digital-engineering, /services/ai-automation, etc.)
      { path: 'services/:categorySlug', component: ServicesLandingComponent },
      // Generic Service Details Page (/services/digital-engineering/api-application-development)
      { path: 'services/:categorySlug/:serviceSlug', component: ServiceDetailComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule { }
