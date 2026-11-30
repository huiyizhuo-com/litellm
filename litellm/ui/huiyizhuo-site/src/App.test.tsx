import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { App } from './App';

afterEach(cleanup);
beforeEach(() => {
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
});
afterEach(() => vi.unstubAllGlobals());

describe('Public marketing website', () => {
  it('takes visitors from the homepage to model prices and existing API key access', () => {
    render(<App path="/" />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('汇聚好模型');
    expect(screen.getAllByRole('link', { name: /查看模型报价/ })[0].getAttribute('href')).toBe('/ui/model_hub');
    expect(screen.getAllByRole('link', { name: /获取 API 密钥/ })[0].getAttribute('href')).toBe('/ui/login');
  });

  it('shows the pricing explanation for direct and trailing-slash navigation', () => {
    render(<App path="/pricing/" />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('采购');
    expect(screen.getByRole('main').textContent).toContain('各供应商');
    expect(screen.getByRole('link', { name: '定价', current: 'page' }).getAttribute('href')).toBe('/pricing');
  });

  it('switches the guide language while keeping credential placeholders out of executable browser calls', () => {
    render(<App path="/guide" />);
    expect(screen.getByRole('link', { name: '查看 API 文档' }).getAttribute('href')).toBe('/docs');
    fireEvent.click(screen.getByRole('tab', { name: 'Python' }));
    expect(screen.getByRole('tab', { name: 'Python' }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tabpanel').textContent).toContain('os.environ');
    fireEvent.click(screen.getByRole('tab', { name: 'cURL' }));
    expect(screen.getByRole('tabpanel').textContent).toContain('HUIYIZHUO_API_KEY');
    expect(screen.getByRole('tabpanel').textContent).toContain('/v1/chat/completions');
  });

  it('shows a recovery route when an unknown public page is requested', () => {
    render(<App path="/not-a-page" />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('这个页面暂时找不到');
    expect(screen.getByRole('link', { name: '返回首页' }).getAttribute('href')).toBe('/');
  });

  it('publishes supplier, leaderboard, and service status pages', () => {
    for (const [path, heading] of [
      ['/suppliers', '每一条供货线路，都以实际上架为准。'],
      ['/leaderboard', '只展示有样本、有口径的测量结果。'],
      ['/status', '分清平台就绪与模型可用。'],
    ]) {
      const { unmount } = render(<App path={path} />);
      expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(heading);
      expect(screen.queryByRole('heading', { name: '这个页面暂时找不到' })).toBeNull();
      unmount();
    }

    render(<App path="/" />);
    expect(screen.getAllByRole('link', { name: '供应商' })[0].getAttribute('href')).toBe('/suppliers');
    expect(screen.getAllByRole('link', { name: '排行榜' })[0].getAttribute('href')).toBe('/leaderboard');
  });
});
