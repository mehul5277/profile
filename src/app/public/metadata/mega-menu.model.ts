export interface MegaMenuLinkItem {
  label: string;
  description?: string;
  route: string;
  symbol?: string;
  symbolColor?: string;
  symbolBg?: string;
  badge?: string;
  queryParams?: Record<string, string | number | boolean>;
  fragment?: string;
}

export interface MegaMenuGroup {
  title: string;
  symbol?: string;
  symbolColor?: string;
  symbolBg?: string;
  items: MegaMenuLinkItem[];
}

export interface MegaMenuCallout {
  badge?: string;
  symbol?: string;
  symbolColor?: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaRoute: string;
  ctaSymbol?: string;
}

export interface MegaMenuConfig {
  label: string;
  symbol?: string;
  columns?: 2 | 3 | 4;
  groups: MegaMenuGroup[];
  callout?: MegaMenuCallout;
  panelClass?: string;
}