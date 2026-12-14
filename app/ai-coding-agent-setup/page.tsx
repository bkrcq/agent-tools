import type { Metadata } from 'next';
import Link from 'next/link';
import SetupChecklist from '@/components/setup-checklist';
export const metadata: Metadata = { title: 'AI Coding Agent Setup Checklist — Fix MCP, PATH & Permissions Issues', description: 'AI coding agent setup checklist: troubleshoot a coding agent, MCP server, browser connector, PATH, or permissions problem step by step.', alternates: { canonical: '/ai-coding-agent-setup/' } };
export default function Page() { return <div className="shell page"><p className="eyebrow">Setup checklist</p><h1>AI Coding Agent Setup</h1><p className="lead">Use this checklist when a coding agent, MCP server, or browser connector is installed but not working.</p><SetupChecklist /><div className="prose"><h2>Related tools</h2><p>Once the agent runs, give it good instructions with the <Link href="/agents-md-validator">AGENTS.md validator</Link> and the <Link href="/agents-md-guide">AGENTS.md guide</Link>.</p></div></div>; }
