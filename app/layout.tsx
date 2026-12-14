import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = { metadataBase: new URL(siteConfig.url), title: { default: 'Agent Tools | AI Token, Context Window & MCP Calculators', template: '%s | Agent Tools' }, description: siteConfig.description, alternates: { canonical: '/' }, robots: { index: true, follow: true } };

const toolLinks = [
  { href: '/mcp-server-context-window-cost', label: 'MCP Server Context Window Cost' },
  { href: '/ai-agent-cost-calculator', label: 'AI Agent Cost Calculator' },
  { href: '/context-window-calculator', label: 'Context Window Calculator' },
  { href: '/ai-token-cost-calculator', label: 'AI Token Cost Calculator' },
  { href: '/mcp-token-calculator', label: 'MCP Tool Budget Calculator' },
  { href: '/agents-md-validator', label: 'AGENTS.md Validator' },
  { href: '/ai-coding-agent-setup', label: 'AI Coding Agent Setup' },
];

const guideLinks = [
  { href: '/ai-token-usage-guide', label: 'AI token usage guide' },
  { href: '/agents-md-guide', label: 'AGENTS.md guide' },
  { href: '/claude-code-agent-summary-cost', label: 'agent_summary cost calculator' },
  { href: '/bifura', label: 'Bifura guide' },
  { href: '/skillland', label: 'Skillland guide' },
  { href: '/wiro-ai', label: 'Wiro AI guide' },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><header className="site-header"><div className="shell nav"><Link href="/" className="brand">Agent Tools</Link><nav><Link href="/mcp-server-context-window-cost">MCP context cost</Link><Link href="/ai-agent-cost-calculator">Agent cost</Link><Link href="/context-window-calculator">Context</Link><Link href="/ai-token-cost-calculator">Token cost</Link><Link href="/mcp-token-calculator">MCP budget</Link><Link href="/agents-md-validator">AGENTS.md</Link><Link href="/ai-coding-agent-setup">Setup</Link><Link href="/#guides">Guides</Link></nav></div></header><main>{children}</main><footer><div className="shell footer-columns"><div><p className="footer-title">Tools</p><ul>{toolLinks.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul></div><div><p className="footer-title">Guides</p><ul>{guideLinks.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}<li><Link href="/#guides">All guides →</Link></li></ul></div><div><p className="footer-title">About</p><ul><li><a href="https://github.com/bkrcq/agent-tools" target="_blank" rel="noreferrer">View on GitHub</a></li><li><Link href="/">Agent Tools home</Link></li></ul><p className="footer-note">Built for developers working with AI coding agents. Free tools that run in your browser — no signup, no upload.</p></div></div><div className="shell footer-bottom"><span>Built for developers working with AI coding agents.</span><span>Last reviewed: December 14, 2026</span></div></footer></body></html>; }
