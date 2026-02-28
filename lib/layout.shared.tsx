import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

// fill this with your actual GitHub info, for example:
export const gitConfig = {
  user: 'xFGhoul',
  repo: 'docs',
  branch: 'dev',
};

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: 'docs',
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
