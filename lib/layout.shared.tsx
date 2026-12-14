import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';

export function BrandMark() {
  return (
    <span className="inline-flex items-center gap-2.5 font-semibold tracking-tight">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="3.5"
          y="1.75"
          width="17"
          height="20.5"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M12 6.2L13.45 10.55L17.8 12L13.45 13.45L12 17.8L10.55 13.45L6.2 12L10.55 10.55L12 6.2Z"
          fill="#c9a55c"
        />
      </svg>
      <span>{appName}</span>
    </span>
  );
}

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <BrandMark />,
    },
    links: [
      {
        text: 'Docs',
        url: '/docs',
        active: 'nested-url',
      },
      {
        text: 'REST API',
        url: '/docs/api/daily-card',
      },
      {
        text: 'MCP Server',
        url: '/docs/mcp',
      },
      {
        text: "Taro's Tarot",
        url: 'https://tarostarot.com',
        external: true,
      },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
