export interface SiteConfig {
  brandName: string;
  tagline: string;
  githubOwner: string;
  githubRepo: string;
  githubProfileUrl: string;
  githubUrl: string;
  forkUrl: string;
  issuesUrl: string;
  newPostUrl: string;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'DeployAlien',
  tagline: 'Daily AI Infrastructure Engineering Notes, Architectures & GPU Labs',
  githubOwner: 'savinduhasintha2005',
  githubRepo: 'deployalien.io',
  githubProfileUrl: 'https://github.com/savinduhasintha2005',
  githubUrl: 'https://github.com/savinduhasintha2005/deployalien.io',
  forkUrl: 'https://github.com/savinduhasintha2005/deployalien.io/fork',
  issuesUrl: 'https://github.com/savinduhasintha2005/deployalien.io/issues/new',
  newPostUrl:
    'https://github.com/savinduhasintha2005/deployalien.io/edit/main/src/app/data/docs/ai-production.docs.ts',
};
