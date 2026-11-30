import { renderToString } from 'react-dom/server';
import { App } from './App';
import { contentPages } from './content';

export const pages = [
  { path: '/', title: '汇一桌 · 企业的多模型入口', description: '通过一个 API 接入多家模型，集中采购优惠，采购价格原样提供给企业。' },
  { path: '/guide', title: '快速开始 · 汇一桌', description: '获取密钥，选择模型，在自己的服务端发起第一次模型调用。' },
  ...contentPages.map(page => ({ path: page.path, title: `${page.eyebrow} · 汇一桌`, description: page.description })),
  { path: '/404', title: '页面未找到 · 汇一桌', description: '返回汇一桌首页，或进入已有模型广场继续浏览。' },
];

export function render(path: string): string {
  return renderToString(<App path={path} />);
}
