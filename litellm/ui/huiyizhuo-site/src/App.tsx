import { useState, type ReactNode } from 'react';
import { ModelOrbit } from './components/model-orbit';
import { Button } from './components/ui/button-clean';
import { CodeBlock } from './components/ui/code-block-clean';
import { contentPages, type ContentPage } from './content';

const nav = [
  { label: '模型', href: '/ui/model_hub' },
  { label: '供应商', href: '/suppliers' },
  { label: '排行榜', href: '/leaderboard' },
  { label: '定价', href: '/pricing' },
  { label: '质量与路由', href: '/routing' },
  { label: '企业方案', href: '/enterprise' },
  { label: '文档', href: '/guide' },
] as const;

export function businessHref(path: string): string {
  return path.startsWith('/ui') ? `${import.meta.env.VITE_CONSOLE_ORIGIN ?? ''}${path}` : path;
}

function Arrow() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function LinkButton({ href, children, secondary = false }: { readonly href: string; readonly children: ReactNode; readonly secondary?: boolean }) {
  return <a className={`link-button ${secondary ? 'secondary' : ''}`} href={businessHref(href)}>{children}<Arrow /></a>;
}

function Brand() {
  return <a href="/" className="brand" aria-label="汇一桌首页"><img src="/site-mark.svg" width="30" height="30" alt="" /><span>汇一桌</span></a>;
}

function Header({ path }: { readonly path: string }) {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="主导航">{nav.map(item => <a key={item.href} href={businessHref(item.href)} aria-current={path === item.href ? 'page' : undefined}>{item.label}</a>)}</nav>
      <div className="header-actions"><a href={businessHref('/ui/model_hub')} className="search-link" aria-label="到模型广场搜索模型"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.5" /><path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.5" /></svg>搜索模型</a><a className="console-link" href={businessHref('/ui/')}>控制台<Arrow /></a></div>
      <div className="mobile-toggle"><Button variant="ghost" size="lg" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? '关闭菜单' : '菜单'}</Button></div>
    </div>
    {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="手机导航">{nav.map(item => <a key={item.href} href={businessHref(item.href)} aria-current={path === item.href ? 'page' : undefined}>{item.label}<Arrow /></a>)}<a href={businessHref('/ui/')}>控制台<Arrow /></a></nav>}
  </header>;
}

const footerGroups = [
  { title: '产品', links: [{ label: '模型广场', href: '/ui/model_hub' }, { label: '供应商', href: '/suppliers' }, { label: '排行榜', href: '/leaderboard' }, { label: '采购与定价', href: '/pricing' }, { label: '企业方案', href: '/enterprise' }, { label: '聊天', href: '/ui/chat' }] },
  { title: '开发者', links: [{ label: '快速开始', href: '/guide' }, { label: '质量与路由', href: '/routing' }, { label: '控制台', href: '/ui/' }, { label: '获取 API 密钥', href: '/ui/login' }] },
  { title: '关于', links: [{ label: '关于汇一桌', href: '/about' }, { label: '支持入口', href: '/support' }, { label: '供应商入驻', href: '/ui/providers/apply' }, { label: '服务状态', href: '/status' }] },
  { title: '法律与信任', links: [{ label: '信任中心', href: '/trust' }, { label: '数据处理说明', href: '/data' }, { label: '服务条款', href: '/terms' }, { label: '隐私政策', href: '/privacy' }] },
] as const;

function Footer() {
  return <footer className="site-footer"><div className="footer-top"><div className="footer-brand"><Brand /><p>好模型，好价格。<br />企业的多模型入口。</p></div>{footerGroups.map(group => <nav key={group.title} aria-label={group.title}><h2>{group.title}</h2>{group.links.map(link => <a key={link.href} href={businessHref(link.href)}>{link.label}</a>)}</nav>)}</div><div className="footer-bottom"><span>汇一桌 · HUIYIZHUO</span><span>集中采购优惠，采购价格原样提供给企业。</span><a href="#top">回到顶部 ↑</a></div></footer>;
}

function SectionLabel({ number, children }: { readonly number: string; readonly children: ReactNode }) {
  return <div className="section-label"><span>{number}</span>{children}</div>;
}

function Home() {
  return <>
    <section className="hero">
      <div className="hero-copy"><a href="/pricing" className="eyebrow-link">为企业带来集中采购优惠<Arrow /></a><h1>汇聚好模型，<br /><span>让企业用得更从容。</span></h1><p className="hero-description">通过一个 API 接入多家模型。<br />采购价格原样提供给企业，团队用量统一管理。</p><div className="actions"><LinkButton href="/ui/model_hub">查看模型报价</LinkButton><LinkButton href="/ui/login" secondary>获取 API 密钥</LinkButton></div><p className="hero-note">各供应商供货折扣不同，各模型以实际报价为准。</p></div>
      <div className="hero-visual"><div className="visual-topline"><span>一个入口 · 多种选择</span><span>API / MODELS</span></div><ModelOrbit labels={false} label="多模型接入示意。使用左右方向键旋转，实际可用模型以模型广场为准。" /><div className="visual-bottomline"><span>把模型连接起来，把选择留给你。</span><span>接入示意</span></div></div>
    </section>
    <div className="principles"><span><b>统一接口</b> 减少重复接入</span><span><b>集采优惠</b> 以实际报价为准</span><span><b>团队管理</b> 权限与预算各有边界</span></div>
    <section className="section"><SectionLabel number="01">从业务需要出发</SectionLabel><div className="section-heading"><div><h2>合适的模型，<br />留给合适的任务。</h2><p>先选能力，再看价格与线路。<br />具体可用模型与报价，直接查看公开模型广场。</p></div><a className="text-link" href={businessHref('/ui/model_hub')}>探索模型广场<Arrow /></a></div><div className="use-case-grid">{[
      { code: '01 / BUILD', title: '代码与开发', text: '从代码生成、问题排查到工具调用，为开发流程选择合适的模型。', tags: ['代码生成', '工具调用'] },
      { code: '02 / THINK', title: '推理与分析', text: '把复杂问题拆开，在分析质量、响应时间与成本之间找到平衡。', tags: ['复杂推理', '数据分析'] },
      { code: '03 / CREATE', title: '内容与交互', text: '围绕写作、总结与对话，让模型能力进入日常业务。', tags: ['文本处理', '智能对话'] },
    ].map(item => <a key={item.code} className="use-case" href={businessHref('/ui/model_hub')}><span className="mono">{item.code}</span><h3>{item.title}<Arrow /></h3><p>{item.text}</p><div className="tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></a>)}</div></section>
    <section className="purchase-section section"><div><SectionLabel number="02">让每一笔调用更清楚</SectionLabel><h2>采购的优惠，<br />原样交到你手上。</h2><p>不把所有模型压成一个折扣。<br />供应商不同，报价不同，按你的实际业务核算。</p><LinkButton href="/pricing" secondary>了解采购与定价</LinkButton></div><div className="purchase-steps">{[
      ['集中采购', '汇集多家模型供应商，按具体模型与线路取得采购报价。'],
      ['原样提供', '采购价格原样提供给企业，具体以模型实际报价为准。'],
      ['按量核对', '分别核对输入、输出与缓存计量，在控制台追踪用量。'],
    ].map(([title, text], i) => <div key={title}><span className="step-number">0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>
    <section className="section"><SectionLabel number="03">从接入到日常使用</SectionLabel><div className="section-heading"><div><h2>模型交给选择，<br />管理交给同一个入口。</h2></div><p>已有应用逐步接入。团队、密钥、预算与用量，<br className="desktop-break" />沿用同一套业务控制台。</p></div><div className="feature-grid"><a href="/routing" className="feature-card"><span className="feature-symbol" aria-hidden="true">↗</span><h3>模型与线路，分开看清</h3><p>了解指定模型时的供应商选择，以及允许换模型时的路由边界。</p><span className="text-link">阅读质量与路由说明<Arrow /></span></a><a href="/enterprise" className="feature-card"><span className="feature-symbol" aria-hidden="true">⊞</span><h3>多个团队，一处管理</h3><p>按团队分配密钥与预算，从实际用量中找到业务的优化空间。</p><span className="text-link">查看企业方案<Arrow /></span></a></div></section>
    <section className="section integration-section"><div><SectionLabel number="04">从第一条请求开始</SectionLabel><h2>熟悉的调用方式，<br />新的模型选择。</h2><p>使用兼容的接口，把服务地址与模型标识<br className="desktop-break" />替换成你自己的配置。</p><a className="text-link" href="/guide">查看完整接入指南<Arrow /></a></div><Snippet /></section>
    <section className="section faq-section"><div><SectionLabel number="05">你可能想知道</SectionLabel><h2>接入之前，<br />把问题说清楚。</h2></div><div className="faq-list">{[
      ['所有模型都是同一个折扣吗？', '不是。各供应商供货折扣不同，汇一桌将采购价格原样提供给企业，各模型以实际报价为准。'],
      ['需要重新开发现有业务系统吗？', '可以从兼容接口开始小范围接入。不同模型的参数与能力有所差异，上线前需要用真实业务请求核对兼容性。'],
      ['在哪里查看模型价格和实际用量？', '模型报价在已有模型广场查看。密钥、团队预算与实际用量在控制台管理。'],
      ['供应商质量数据和排名在哪里？', '只有取得真实可公开的记录后才展示。质量指标需要说明检测时间和样本范围，未公布不等于已经验证。'],
    ].map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>
    <section className="closing"><p className="eyebrow">把选择带回你的业务</p><h2>下一次调用，<br />从汇一桌开始。</h2><div className="actions"><LinkButton href="/ui/model_hub">查看模型报价</LinkButton><LinkButton href="/guide" secondary>阅读接入指南</LinkButton></div></section>
  </>;
}

const snippets = {
  cURL: [
    'curl https://huiyizhuo.com/v1/chat/completions -H "Authorization: Bearer $HUIYIZHUO_API_KEY" -H "Content-Type: application/json" --data @- <<JSON',
    '{"model":"$HUIYIZHUO_MODEL","messages":[{"role":"user","content":"你好"}]}',
    'JSON',
  ].join(String.fromCharCode(10)),
  Python: 'import os\nfrom openai import OpenAI\n\nclient = OpenAI(\n    api_key=os.environ["HUIYIZHUO_API_KEY"],\n    base_url="https://huiyizhuo.com/v1",\n)\nresponse = client.chat.completions.create(\n    model=os.environ["HUIYIZHUO_MODEL"],\n    messages=[{"role": "user", "content": "你好"}],\n)\nprint(response.choices[0].message.content)',
} as const;

function Snippet() {
  const [language, setLanguage] = useState<keyof typeof snippets>('cURL');
  return <div className="snippet"><div className="code-tabs" role="tablist" aria-label="请求示例语言">{(['cURL', 'Python'] as const).map(item => <button key={item} id={`code-tab-${item}`} role="tab" aria-selected={language === item} aria-controls="code-example" tabIndex={language === item ? 0 : -1} onClick={() => setLanguage(item)} onKeyDown={event => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); const next = item === 'cURL' ? 'Python' : 'cURL'; setLanguage(next); document.getElementById(`code-tab-${next}`)?.focus(); } }}>{item}</button>)}</div><div id="code-example" role="tabpanel" aria-labelledby={`code-tab-${language}`}><CodeBlock code={snippets[language]} language={language === 'Python' ? 'python' : 'bash'} filename={language === 'Python' ? 'hello.py' : '第一次模型调用'} showLineNumbers /></div><p className="code-note">先设置环境变量中的密钥与模型标识。示例不会在浏览器中发送请求。</p></div>;
}

function Guide() {
  return <><section className="page-hero"><p className="eyebrow">开发者 · 快速开始</p><h1>从一条请求，<br />连接你的第一个模型。</h1><p>获取密钥，选择模型，在自己的服务端发起调用。</p></section><div className="guide-layout section"><div className="guide-steps"><section><span className="mono">01</span><h2>获取 API 密钥</h2><p>登录已有业务系统，创建适合应用权限和预算的密钥。密钥只保存在服务端环境中。</p><a className="text-link" href={businessHref('/ui/login')}>登录并获取密钥<Arrow /></a></section><section><span className="mono">02</span><h2>选择实际可用的模型</h2><p>在模型广场确认模型标识和报价。把模型标识设置为 HUIYIZHUO_MODEL，把密钥设置为 HUIYIZHUO_API_KEY。</p><a className="text-link" href={businessHref('/ui/model_hub')}>打开模型广场<Arrow /></a></section><section><span className="mono">03</span><h2>在服务端发起请求</h2><p>cURL 无需额外 SDK。Python 示例需要安装 openai 包。首次调用后，在控制台核对响应和用量记录。</p><p>401 时核对密钥，403 时核对权限，429 时查看预算与限流信息。模型不存在时，先确认当前账号可用的模型标识。</p><a className="text-link" href="/docs">查看 API 文档<Arrow /></a></section></div><div><Snippet /><aside className="guide-note"><h3>准备上线</h3><p>按业务需要配置超时和重试，先验证模型参数兼容性。供应商的可用能力和实际计价，以所选模型与线路为准。</p><a className="text-link" href="/data">了解请求的数据路径<Arrow /></a></aside></div></div></>;
}

function Content({ page }: { readonly page: ContentPage }) {
  return <><section className="page-hero"><p className="eyebrow">{page.eyebrow}</p><h1>{page.title}</h1><p>{page.description}</p></section><div className="content-layout section"><nav aria-label="本页目录" className="on-this-page"><span className="mono">本页内容</span>{page.sections.map((section, i) => <a key={section.id} href={`#${section.id}`}><span>0{i + 1}</span>{section.title}</a>)}</nav><article className="article">{page.sections.map(section => <section id={section.id} key={section.id}><h2>{section.title}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.links && <div className="article-links">{section.links.map(link => <a key={link.href} className="text-link" href={businessHref(link.href)}>{link.label}<Arrow /></a>)}</div>}</section>)}</article></div></>;
}

export function App({ path }: { readonly path: string }) {
  const normalized = path.replace(/\/+$/, '') || '/';
  const page = contentPages.find(item => item.path === normalized);
  return <div id="top"><a className="skip-link" href="#main">跳到正文</a><Header path={normalized} /><main id="main">{normalized === '/' ? <Home /> : normalized === '/guide' ? <Guide /> : page ? <Content page={page} /> : <section className="page-hero not-found"><p className="eyebrow">404</p><h1>这个页面暂时找不到</h1><p>可以回到首页，或进入已有模型广场继续浏览。</p><LinkButton href="/">返回首页</LinkButton></section>}</main><Footer /></div>;
}
