import { renderChinesePage } from './helpers/renderChinesePage';
import { fireEvent, screen } from '@testing-library/react';

import DonatePage from '@/app/(zh)/donate/page';
import {
  SPONSOR_AFDIAN_URL,
  UNLOCK_PAGE_PATH,
} from '@/components/UI/ContactBadge';
import { SPONSOR_KOFI_URL, SPONSOR_MBD_URL } from '@/data/donationPlatforms';
import { CONTRIBUTORS_PAGE_PATH } from '@/utils/contributorUniverse';
import { useSimulationStore } from '@/store';

afterEach(() => {
  useSimulationStore.setState({ locale: 'zh' });
  window.localStorage.clear();
});

/** 断言一组节点在 DOM 中按给定先后顺序出现 */
function expectDomOrder(nodes: readonly Element[]): void {
  for (let i = 0; i < nodes.length - 1; i += 1) {
    expect(
      nodes[i].compareDocumentPosition(nodes[i + 1]) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  }
}

describe('DonatePage 渲染（空名单）', () => {
  it('describes voluntary support without promising paid features', () => {
    renderChinesePage(<DonatePage />);
    expect(screen.getByRole('heading', { name: /投喂燃料/ })).toBeInTheDocument();
    expect(screen.getByText('Support the project')).toBeVisible();
    expect(screen.getByText('Support helps maintain and develop the project.')).toBeVisible();
    expect(screen.queryByText(/解锁高级内容/)).toBeNull();
  });

  it('places Afdian, Mianbaoduo and Ko-fi before the two reserved channels', () => {
    renderChinesePage(<DonatePage />);
    const reserved = screen.getAllByText('预留位 · 即将开通');
    expect(reserved).toHaveLength(2);
    expectDomOrder([
      screen.getByRole('heading', { name: /爱发电/ }),
      screen.getByText('🍞 面包多'),
      screen.getByText('☕ Ko-fi'),
      ...reserved,
    ]);
    expect(screen.queryByText(/微信赞赏码/)).toBeNull();
    expect(screen.queryByRole('img', { name: '微信赞赏码' })).toBeNull();
  });

  it('opens the Afdian support page in a separate tab without a referrer', () => {
    renderChinesePage(<DonatePage />);
    expect(screen.getByText('Support the project on Afdian.')).toBeVisible();
    const link = screen.getByRole('link', { name: /前往爱发电支持/ });
    expect(link).toHaveAttribute('href', SPONSOR_AFDIAN_URL);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer');
  });

  it('omits the retired Alipay panel and order redemption path', () => {
    const { container } = renderChinesePage(<DonatePage />);
    expect(screen.queryByRole('heading', { name: /支付宝/ })).toBeNull();
    expect(screen.queryByText(/解锁 token|兑换订单号/)).toBeNull();
    expect(container.querySelector('a[href="' + UNLOCK_PAGE_PATH + '"]')).toBeNull();
  });

  it('links directly to both alternative support sites without redemption instructions', () => {
    renderChinesePage(<DonatePage />);
    const links = screen.getAllByRole('link', { name: '前往支持' });
    expect(links.map((l) => l.getAttribute('href'))).toEqual([
      SPONSOR_MBD_URL,
      SPONSOR_KOFI_URL,
    ]);
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noreferrer');
    }
    expect(screen.queryByText(/解锁页自动兑换|人工核验/)).toBeNull();
  });

  it('GitHub Sponsors/Buy Me a Coffee 显示预留位', () => {
    renderChinesePage(<DonatePage />);
    expect(screen.getAllByText('预留位 · 即将开通')).toHaveLength(2);
    expect(screen.getByText(/GitHub Sponsors/)).toBeInTheDocument();
    expect(screen.getByText(/Buy Me a Coffee/)).toBeInTheDocument();
  });

  it('空名单显示正向占位文案与降序排列说明（G9 口径，与贡献者宇宙一致）', () => {
    renderChinesePage(<DonatePage />);
    // 空态改为正向表述（"将点亮第一颗星"），不再用"虚位以待"反向社会证明
    expect(screen.getByText(/这里将点亮第一颗星/)).toBeInTheDocument();
    expect(screen.queryByText(/虚位以待/)).not.toBeInTheDocument();
    expect(screen.getByText(/按累计捐赠金额降序排列/)).toBeInTheDocument();
  });

  it('空名单态同样显示贡献者宇宙入口（C4-1，指向 /contributors）', () => {
    renderChinesePage(<DonatePage />);
    const entry = screen.getByRole('link', { name: /进入贡献者宇宙/ });
    expect(entry).toHaveAttribute('href', CONTRIBUTORS_PAGE_PATH);
  });

  it('返回主站链接指向 /', () => {
    renderChinesePage(<DonatePage />);
    const back = screen.getAllByRole('link', { name: /返回星图/ });
    expect(back.length).toBeGreaterThan(0);
    expect(back[0]).toHaveAttribute('href', '/');
  });

  it('EN 切换后标题、渠道与占位文案切英文', () => {
    renderChinesePage(<DonatePage />);
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByRole('heading', { name: /Fuel the Voyage/ })).toBeInTheDocument();
    expect(screen.getAllByText('Reserved · coming soon')).toHaveLength(2);
    expect(screen.queryByRole('link', { name: /unlock/i })).toBeNull();
    expect(screen.queryByRole('heading', { name: /Alipay/ })).toBeNull();
    expect(screen.getByText('Support the project on Afdian.')).toBeVisible();
    expect(screen.getByRole('link', { name: /Support on Afdian/ })).toHaveAttribute(
      'href',
      SPONSOR_AFDIAN_URL,
    );
    expect(
      screen.getByRole('link', { name: /Enter the Contributor Universe/ }),
    ).toHaveAttribute('href', CONTRIBUTORS_PAGE_PATH);
  });
});
