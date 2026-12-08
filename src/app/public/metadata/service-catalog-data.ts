export interface ServiceMetric {
    value: string;
    label: string;
}

export interface ArchitectureLayer {
    tag: string;
    items: string;
    featured?: boolean;
}

export interface ServiceCapability {
    icon: string;
    title: string;
    description: string;
    highlights: string[];
}

export interface DeliveryPhase {
    step: string;
    title: string;
    description: string;
}

export interface TechStackGroup {
    category: string;
    icon: string;
    items: string[];
}

export interface ServiceCta {
    eyebrow: string;
    title: string;
    subtitle: string;
}

export interface ServiceItem {
    slug: string;
    icon: string;
    title: string;
    shortDescription: string;
    heroTitle: string;
    heroSubtitle: string;
    architectureLayers?: ArchitectureLayer[];
    capabilities: ServiceCapability[];
    deliveryPhases: DeliveryPhase[];
    techStack: TechStackGroup[];
    cta: ServiceCta;
}

export interface ServiceCategory {
    slug: string;
    icon: string;
    title: string;
    shortDescription: string;
    heroTitle: string;
    heroSubtitle: string;
    services: ServiceItem[];
}

export interface ServiceCatalogData {
    landing: {
        badge: string;
        title: string;
        subtitle: string;
        metrics: ServiceMetric[];
    };
    categories: ServiceCategory[];
}