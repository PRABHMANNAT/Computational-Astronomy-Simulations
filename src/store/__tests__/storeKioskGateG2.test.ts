import { useSimulationStore } from '@/store';
import { DEFAULT_LAUNCH_PARAMS } from '@/utils/launchParams';
import { KIOSK_INACTIVE } from '@/utils/kiosk';

/** 恢复本套件触达的字段（沿用 storeB5 复位惯例） */
afterEach(() => {
  useSimulationStore.setState({
    launch: DEFAULT_LAUNCH_PARAMS,
    uiVisible: true,
    kiosk: KIOSK_INACTIVE,
    kioskGateNotice: false,
    kioskGateNoticeShown: false,
    viewLevel: 'L2',
    continuousLevel: 2,
    cycleScope: 'solar',
    followBodyId: null,
    flyToBodyId: null,
    selectedBodyId: null,
    anchorBodyId: 'earth',
    galaxyAnchorBodyId: 'sgr-a-star',
    universeAnchorBodyId: 'm31',
    entitlement: null,
    remoteGateConfig: { v: 1 },
    lockedHint: null,
  });
});

/** 免费态注入（无权益 + 无远程限免 = 巡游 gate 生效判据） */
function setupFreeUser(tour: 'all' | 'galaxy' | 'universe'): void {
  useSimulationStore.setState({
    launch: { ...DEFAULT_LAUNCH_PARAMS, tour },
    entitlement: null,
    remoteGateConfig: { v: 1 },
  });
}

describe('kiosk + 无权益 + tour=all（G2 停滞回归）', () => {
  it('advances for 40 stops across all four scopes without locking', () => {
    setupFreeUser('all');
    const dwell = DEFAULT_LAUNCH_PARAMS.dwell;
    useSimulationStore.getState().kioskEvent('start', 0);
    const seen = new Set<string>();
    let prev = useSimulationStore.getState();
    for (let i = 1; i <= 40; i += 1) {
      useSimulationStore.getState().kioskEvent('tick', i * dwell);
      const s = useSimulationStore.getState();
      // 不停滞：每次推进后（跟随体, 层级）组合必有变化（next 换跟随体；
      // anchor 换层级/取消跟随；enter 从未跟随进入跟随）
      expect(
        s.followBodyId !== prev.followBodyId || s.viewLevel !== prev.viewLevel,
      ).toBe(true);
      // 门控域被跳过：全程只在 L1/L2 两域轮转
      seen.add(s.cycleScope);
      expect(s.viewLevel).toBe({ system: 'L1', solar: 'L2', galaxy: 'L3', universe: 'L4' }[s.cycleScope]);
      // 巡游 gate 未被撞上（cycleScopeBody 的锁定提示不触发）
      expect(s.lockedHint).toBeNull();
      prev = s;
    }
    // tour=all 静默退化：不弹回落说明（口径见 §3 M1 G2）
    expect(seen).toEqual(new Set(['system', 'solar', 'galaxy', 'universe']));
    expect(useSimulationStore.getState().kioskGateNotice).toBe(false);
  });

  it('有权益时四域轮转不受影响（锁定域为空，既有语义零变化）', () => {
    setupFreeUser('all');
    useSimulationStore.setState({
      entitlement: { tier: 'year', expSec: Number.MAX_SAFE_INTEGER },
    });
    const dwell = DEFAULT_LAUNCH_PARAMS.dwell;
    useSimulationStore.getState().kioskEvent('start', 0);
    const seenScopes = new Set<string>();
    // 足量推进以跨越 solar（15 站）与 galaxy（14 站）两域
    for (let i = 1; i <= 40; i += 1) {
      useSimulationStore.getState().kioskEvent('tick', i * dwell);
      seenScopes.add(useSimulationStore.getState().cycleScope);
    }
    expect(seenScopes.has('galaxy')).toBe(true);
  });
});

describe('Direct kiosk tours without a saved entitlement', () => {
  it.each([
    ['galaxy', 'L3', 'sgr-a-star', 'betelgeuse'],
    ['universe', 'L4', 'm31', 'm33'],
  ] as const)('starts and resumes in %s without a fallback', (tour, level, anchor, next) => {
    setupFreeUser(tour);
    const dwell = DEFAULT_LAUNCH_PARAMS.dwell;
    const { kioskEvent } = useSimulationStore.getState();
    kioskEvent('start', 0);
    expect(useSimulationStore.getState()).toMatchObject({
      cycleScope: tour,
      viewLevel: level,
      kioskGateNotice: false,
      kioskGateNoticeShown: false,
    });
    kioskEvent('tick', dwell);
    expect(useSimulationStore.getState().followBodyId).toBe(anchor);
    kioskEvent('tick', dwell * 2);
    expect(useSimulationStore.getState().followBodyId).toBe(next);
    expect(useSimulationStore.getState().lockedHint).toBeNull();
    kioskEvent('exit', dwell * 3);
    expect(useSimulationStore.getState().uiVisible).toBe(true);
    kioskEvent('start', dwell * 4);
    expect(useSimulationStore.getState().cycleScope).toBe(tour);
    expect(useSimulationStore.getState().kioskGateNoticeShown).toBe(false);
  });
});
