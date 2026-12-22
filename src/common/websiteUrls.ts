import { discordInviteUrl, donateUrl, githubUrl } from './links.ts';

export const websiteUrl = donateUrl;

export const appLinkTargets = {
  usage: githubUrl,
  faq: `${githubUrl}#features`,
  troubleshooting: `${githubUrl}/issues`,
  'file-name-template': githubUrl,
  'select-segments-by-expression': githubUrl,
  'edit-segments-by-expression': githubUrl,
  'select-tracks-by-expression': githubUrl,
  'privacy-policy': `${githubUrl}/blob/main/PRIVACY_POLICY.md`,
  licenses: `${githubUrl}/blob/main/LICENSE`,
  'latest-release': 'https://api.github.com/repos/English-Hub1/SGSS-Video-Editor/releases/latest',
  discussions: `${githubUrl}/discussions`,
  'bug-report': `${githubUrl}/issues`,
  'feature-request': `${githubUrl}/issues/new`,
  thanks: donateUrl,
  discord: discordInviteUrl,
} as const;

export type AppLinkName = keyof typeof appLinkTargets;
export const appLinkPrefix = '';
export const getAppLinkUrl = (name: AppLinkName) => appLinkTargets[name];
