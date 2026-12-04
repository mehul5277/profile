export interface ServiceMegaMenuItem {
    label: string;
    route: string;
    symbol?: string;
}

export interface ServiceMegaMenuGroup {
    title: string;
    symbol: string;
    items: ServiceMegaMenuItem[];
}

export interface ServiceMegaMenuCallout {
    badge: string;
    symbol: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaRoute: string;
    ctaSymbol?: string;
}

export const SERVICE_MEGA_MENU_GROUPS: ServiceMegaMenuGroup[] = [
    {
        title: 'Digital Engineering',
        symbol: 'code',
        items: [
            {
                label: 'API & Application Development',
                route: '/services/digital-engineering/api-app-dev',
                symbol: 'api'
            },
            {
                label: 'Cyber Security',
                route: '/services/digital-engineering/cyber-security',
                symbol: 'security'
            },
            {
                label: 'Product Engineering Services',
                route: '/services/digital-engineering/product-engineering',
                symbol: 'engineering'
            },
            {
                label: 'Quality Engineering & Automation',
                route: '/services/digital-engineering/quality-engineering',
                symbol: 'fact_check'
            },
            {
                label: 'UI/UX Engineering & Modernization',
                route: '/services/digital-engineering/ui-ux',
                symbol: 'design_services'
            }
        ]
    },
    {
        title: 'AI & Automation',
        symbol: 'neurology',
        items: [
            {
                label: 'Responsible AI Consulting',
                route: '/services/ai-automation/responsible-ai',
                symbol: 'verified_user'
            },
            {
                label: 'GenAI and Autonomous Agents Services',
                route: '/services/ai-automation/genai-agents',
                symbol: 'smart_toy'
            },
            {
                label: 'AIOps Autonomous Operations',
                route: '/services/ai-automation/aiops',
                symbol: 'monitoring'
            },
            {
                label: 'AI Governance, Ethics & Compliance Consulting',
                route: '/services/ai-automation/ai-governance',
                symbol: 'gavel'
            },
            {
                label: 'AI and Machine Learning',
                route: '/services/ai-automation/ai-ml',
                symbol: 'psychology'
            }
        ]
    },
    {
        title: 'Data',
        symbol: 'database',
        items: [
            {
                label: 'Data Strategy & Analytics',
                route: '/services/data/strategy-analytics',
                symbol: 'query_stats'
            },
            {
                label: 'Data Engineering',
                route: '/services/data/data-engineering',
                symbol: 'schema'
            },
            {
                label: 'Advanced Analytics & Business Intelligence',
                route: '/services/data/advanced-analytics-bi',
                symbol: 'analytics'
            },
            {
                label: 'Data Governance & Compliance',
                route: '/services/data/governance-compliance',
                symbol: 'policy'
            }
        ]
    },
    {
        title: 'Business Process Operations',
        symbol: 'business_center',
        items: [
            {
                label: 'Professional Services',
                route: '/services/business-services/professional-services',
                symbol: 'support_agent'
            }
        ]
    },
    {
        title: 'AWS',
        symbol: 'cloud_queue',
        items: [
            {
                label: 'Cloud Migration',
                route: '/services/cloud/aws-migration',
                symbol: 'move_up'
            },
            {
                label: 'AWS Managed Services',
                route: '/services/cloud/aws-managed',
                symbol: 'admin_panel_settings'
            },
            {
                label: 'Data Engineering & Analytics',
                route: '/services/cloud/aws-data',
                symbol: 'insights'
            },
            {
                label: 'DevOps Automation',
                route: '/services/cloud/aws-devops',
                symbol: 'sync'
            },
            {
                label: 'Well-Architected Review',
                route: '/services/cloud/aws-well-architected',
                symbol: 'architecture'
            },
            {
                label: 'Cloud Security',
                route: '/services/cloud/aws-security',
                symbol: 'shield'
            },
            {
                label: 'Serverless Computing',
                route: '/services/cloud/aws-serverless',
                symbol: 'bolt'
            },
            {
                label: 'AWS AI',
                route: '/services/cloud/aws-ai',
                symbol: 'auto_awesome'
            },
            {
                label: 'Small and Medium Business Services',
                route: '/services/cloud/aws-smb',
                symbol: 'storefront'
            },
            {
                label: 'Amazon EC2',
                route: '/services/cloud/aws-ec2',
                symbol: 'dns'
            }
        ]
    },
    {
        title: 'Microsoft',
        symbol: 'grid_view',
        items: [
            {
                label: 'Microsoft 365 Services',
                route: '/services/cloud/m365',
                symbol: 'apps'
            },
            {
                label: 'Microsoft Dynamics 365 Services',
                route: '/services/cloud/dynamics-365',
                symbol: 'hub'
            },
            {
                label: 'Power Platform Services',
                route: '/services/cloud/power-platform',
                symbol: 'electric_bolt'
            },
            {
                label: 'Azure Services',
                route: '/services/cloud/azure',
                symbol: 'cloud_done'
            },
            {
                label: 'Copilot & Copilot Studio Services',
                route: '/services/ai-automation/copilot-studio',
                symbol: 'forum'
            }
        ]
    },
    {
        title: 'Cloud',
        symbol: 'cloud',
        items: [
            {
                label: 'Managed Cloud Services',
                route: '/services/cloud/managed-cloud',
                symbol: 'cloud_sync'
            }
        ]
    }
];

export const SERVICE_MEGA_MENU_CALLOUT: ServiceMegaMenuCallout = {
    badge: 'Enterprise Advisory',
    symbol: 'auto_awesome',
    title: 'Need a tailored engineering & cloud roadmap?',
    description:
        'Combine AI automation, cloud architecture, and digital product engineering with a dedicated JIXO solutions team.',
    ctaLabel: 'Explore Solutions & Consultation',
    ctaRoute: '/contact',
    ctaSymbol: 'arrow_forward'
};