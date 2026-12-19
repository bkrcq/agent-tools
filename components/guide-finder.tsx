'use client';

import Link from 'next/link';
import { useState } from 'react';

type Group = { heading: string; guides: { title: string; text: string; href: string }[] };
const aliases: Record<string, string> = {
  '费用': 'cost', '价格': 'pricing', '工具': 'tool', '模型': 'model',
  '安全': 'security', '安装': 'install', '上下文': 'context', '终端': 'terminal',
  '缓存': 'cache', '技能': 'skill', '计算器': 'calculator', '设置': 'setup',
};

export default function GuideFinder({ groups }: { groups: Group[] }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const terms = search.trim().toLowerCase().split(/\s+/).map(t => aliases[t] || t);
  const matches = groups.filter(g => !category || g.heading === category).map(g => ({
    heading: g.heading,
    guides: g.guides.filter(guide => {
      const text = [g.heading, guide.title, guide.href, guide.text].join(' ').toLowerCase();
      return terms.every(term => text.includes(term));
    })
  })).filter(g => g.guides.length > 0);
  const count = matches.reduce((total, group) => total + group.guides.length, 0);
  return (
    <div id="find-guide">
      <div className="guide-filter" role="search" aria-label="Find a guide">
        <label>Search guides
          <input type="search" placeholder="MCP, Gemini, 安装, 费用…" value={search} onChange={e => setSearch(e.target.value)} />
        </label>
        <label>Topic
          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">All topics</option>
            {groups.map(group => <option key={group.heading}>{group.heading}</option>)}
          </select>
        </label>
        <button className="button" type="button" onClick={() => { setSearch(''); setCategory(''); }}>Clear filters</button>
      </div>
      <p className="muted" role="status">{count ? count + (count === 1 ? ' guide' : ' guides') : 'No matches. Try a model name or clear the topic.'}</p>
      <details lang="zh-CN" className="cn-start">
        <summary>中文使用指南 · 如何选择计算器</summary>
        <p>估算单次调用用 <Link href="/ai-token-cost-calculator">Token 费用</Link>。多轮对话、循环任务和重试用 <Link href="/ai-agent-cost-calculator">智能体成本</Link>。排查输入超限时，先算 <Link href="/context-window-calculator">上下文余量</Link>，再核对 <Link href="/mcp-server-context-window-cost">MCP 工具定义占用</Link>。</p>
        <p>例如每次输入一万、输出两千 token，单价分别为每百万 1.50 和 7.50 美元，单次约 0.03 美元。多轮任务请填实际累计用量。可用“费用”“安全”“终端”等关键词查找英文指南。</p>
      </details>
      {matches.map(group => (
        <div className="guide-group" key={group.heading}>
          <h3>{group.heading}</h3>
          <div className="guide-grid">
            {group.guides.map(guide => (
              <Link className="guide-card" href={guide.href} key={guide.href}>
                <h4>{guide.title}</h4><p>{guide.text}</p><span>Read guide →</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
