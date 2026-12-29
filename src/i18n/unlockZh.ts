export const unlockZh = {
  unlock: {
    title: "支持者解锁",
    subtitle: "解锁近观细节层与巡游序列的限时访问",
    intro:
      "以下为明码标价的限时访问：按档位金额支付后自动或凭凭证兑换解锁，到期自动恢复免费体验；支持者昵称与留言（均可选）将记入贡献者名单与贡献者宇宙。项目源代码保持开源。",
    backToApp: "返回星图",
    /** 贡献者宇宙强引导（已激活态）+ 人工渠道上榜时序预期说明 */
    contributorsActiveCta: "查看我的贡献者星",
    contributorsPendingNote:
      "支付宝为即时上榜；爱发电/面包多/Ko-fi 等渠道稍后上榜。",
    /** 权益状态区 */
    statusSection: "我的权益",
    statusFree: "当前为免费体验——近观细节层、L3/L4 巡游与不限次演示未解锁。",
    statusActive: "权益已激活",
    statusTierLabel: "档位",
    statusExpiryLabel: "到期日",
    statusRemainingLabel: "剩余",
    statusRemainingDays: "{days} 天",
    tierWeek: "周卡",
    tierMonth: "月卡",
    tierYear: "年卡",
    copyToken: "复制我的 token",
    copyTokenDone: "已复制到剪贴板",
    copyTokenFail: "自动复制失败，请手动选择下方文本复制",
    copyTokenAria: "复制解锁 token（换设备时粘贴激活）",
    clearEntitlement: "清除权益",
    clearConfirmHint: "清除后需重新粘贴 token 才能恢复，请先妥存 token。",
    clearConfirmYes: "确认清除",
    clearConfirmNo: "取消",
    /** 档位价格表 */
    tiersSection: "解锁档位",
    tierColumnTier: "档位",
    tierColumnPriceCny: "价格（¥）",
    tierColumnPriceUsd: "参考价（$）",
    tierColumnDays: "时长",
    tierPriceCny: "¥{price}",
    tierPriceUsd: "${price}",
    tierDays: "{days} 天",
    benefitsTitle: "解锁内容（三档相同，仅时长不同）",
    benefitDetail:
      "全部近观细节层：恒星表面、体积星云、黑洞引力透镜、星团/星系与河外天体近观（共 22 处；人马座 A* 与猎户座星云近观对所有用户免费开放）",
    benefitTour: "L3/L4 巡游序列：银河系与宇宙视角下的天体巡游切换",
    benefitDemo: "事件演示不限次：耀斑 / CME / 超新星 / 星系合并预览",
    refundTitle: "退款与说明",
    refundPolicy:
      "未兑换的订单可全额退款；已兑换订单如发生退款，对应解锁凭证将同步失效。不提供发票；到期后不自动续费。",
    /** 四通道购买与兑换区（渠道重排：爱发电（推荐）→支付宝→面包多→Ko-fi） */
    channelsSection: "购买与兑换",
    alipayChannelTitle: "支付宝扫码支付（支付后自动发码即时解锁）",
    alipayChannelGuide:
      "点击上方档位卡片即可扫码支付：支付成功后自动发放解锁 token 并即时激活权益，无需注册账号；昵称与留言（均可选）将记入贡献者名单。",
    alipayChannelCta: "选择档位扫码支付",
    mbdTitle: "面包多（备选 · 订单号自动兑换）",
    mbdGuide:
      "扫码即付，无需注册账号。前往面包多按档位购买对应商品，支付完成后订单号会显示在商品页下方，粘贴到下方即可自动兑换。",
    mbdLink: "前往面包多购买",
    mbdOrderInputLabel: "面包多订单号",
    mbdOrderInputPlaceholder: "粘贴订单号（32 位字母数字）",
    mbdOrderInvalid: "订单号应为 32 位字母数字，请在面包多商品页下方复制",
    afdianTitle: "爱发电（推荐 · 订单号自动兑换）",
    afdianGuide:
      "前往爱发电按档位金额购买（周卡/年卡为商品，月卡为订阅方案，需注册爱发电账号），支付完成后在下方粘贴订单号即可自动兑换、即时解锁。",
    afdianLink: "前往爱发电购买",
    orderInputLabel: "爱发电订单号",
    orderInputPlaceholder: "粘贴订单号（14-40 位数字）",
    orderInvalid: "订单号应为 14-40 位数字，请在爱发电「我的订单」中复制",
    redeemButton: "兑换",
    redeemPending: "兑换中…",
    redeemSuccess: "兑换成功，权益已激活！",
    errInvalidOrder: "订单号无效，请核对后重试",
    errOrderNotPaid: "订单未完成支付，请支付后再兑换",
    errAmountTooLow: "订单金额不足最低档位（¥6），无法兑换",
    errAlreadyRedeemed: "该订单已被兑换过（如系本人换设备，请用原 token 激活）",
    errUpstream: "订单查询服务暂时不可用，请稍后重试",
    errNotConfigured: "兑换服务尚未开通，请稍后再来或邮件联系",
    errPlanNotEligible:
      "该订单对应的商品不支持解锁兑换，请核对购买的是解锁档位商品",
    errUnknown: "兑换失败（未知错误），请稍后重试或邮件联系",
    errNetwork: "网络请求失败，请检查网络后重试",
    kofiTitle: "Ko-fi（海外备选 · 人工核验）",
    kofiGuide:
      "按档位对应的 $ 金额通过 Ko-fi 支付，然后发送兑换邮件至 {email}，附支付凭证与交易时间，我们将回信发送解锁 token（通常 48 小时内）。",
    kofiLink: "前往 Ko-fi 支付",
    emailCta: "发送兑换邮件",
    emailSubject: "星海奥德赛解锁兑换",
    /**
     * Ko-fi 人工渠道兑换邮件正文（mailto 预填，utils/redeemMail 拼装）：
     * 主题复用 emailSubject；正文 {email} 插值 CONTACT_EMAIL 同源常量。
     * 不写价格（价格同源纪律：档位价只在 unlockPricing.ts 及登记同源点）。
     */
    mailTplBody:
      "昵称（可选，将记入贡献者名单）:\n所购档位（周卡/月卡/年卡）与支付渠道:\n支付截图: 见附件\n交易时间:\n留言（可选，将展示在名单）:\n\n说明: 解锁 token 将回复至本邮件的发件邮箱，请确保能正常收信；若长时间未收到，请检查垃圾邮件文件夹，并将 {email} 加入通讯录。",
    /** token 粘贴区 */
    tokenSection: "已有 token？在此激活",
    tokenIntro:
      "人工通道回信、换设备迁移或 B2B 交付的 token 都在这里粘贴激活。",
    tokenInputLabel: "解锁 token",
    tokenInputPlaceholder: "粘贴 SO1. 开头的完整 token",
    tokenActivate: "激活",
    tokenErrFormat: "token 格式不正确，请确认完整复制（SO1. 开头共三段）",
    tokenErrSignature: "token 签名校验失败，请勿改动 token 内容后重试",
    tokenErrExpired: "token 已过期，可重新购买任意档位续期",
    tokenActivated: "权益已激活！",
    /**
     * A6-3 吊销链路提示（裁决 ⑤⑥ 原文照录，勿改写；双轨红线：零
     * "捐赠/赞助"字样，链接仅指 /unlock——组件层按钮复用 lockedGoUnlock）
     */
    revokedNotice:
      "这枚凭证已随退款静静熄灭。星海别来无恙，四万个星系仍在原处等你——愿意再度启程时，解锁页的门始终为你亮着。",
    revokeCheckFailed: "未能核验凭证状态，请检查网络连接后重试。",
    /**
     * U2 主应用门控（锁定提示 HUD / ControlPanel 入口 / 巡游控件）。
     * panelStatusFree/panelStatusActive 为面板紧凑态状态行（与上方
     * 解锁页 statusFree/statusActive 语义不同，勿合并）。
     */
    lockedTitle: "支持者专属内容",
    lockedDetailBody: "该近观细节为支持者专属，解锁后即可贴近观赏。",
    lockedCycleBody: "银河系/宇宙巡游序列为支持者专属，解锁后可逐站巡游。",
    lockedQuotaBody: "今日免费演示次数已用完，解锁后不限次，或明天再来。",
    lockedGoUnlock: "前往解锁",
    lockedGoUnlockAria: "打开解锁页（新标签页）",
    panelSection: "支持者解锁",
    panelStatusFree: "免费体验中",
    panelStatusActive: "{tier} · 剩余 {days} 天",
    panelGo: "查看解锁方案",
    panelGoAria: "打开解锁页（新标签页）",
    demoQuotaRemaining: "今日免费演示剩余 {count} 次",
    demoQuotaExhausted: "今日免费演示次数已用完，解锁后不限次",
    cycleLockedTooltip: "银河系/宇宙巡游为支持者专属",
    /**
     * Z 迭代 M2 支付宝当面付付款 modal（REQUIREMENTS_ALIPAY_UNLOCK §5.1；
     * 对价口径同本组红线——支付后自动发码即时解锁为明码标价承诺，允许）。
     */
    alipay: {
      tierCta: "支付宝扫码支付",
      tierCtaAria: "选择{tier}，打开支付宝扫码付款窗口",
      modalTitle: "支付宝扫码支付",
      closeAria: "关闭付款窗口",
      tierLine: "{tier} · ¥{price} / {days} 天",
      nicknameLabel: "昵称（可选）",
      nicknamePlaceholder: "将记入贡献者名单，留空显示「匿名用户」",
      messageLabel: "留言（可选）",
      messagePlaceholder: "随昵称一起展示，最多 50 字",
      publicNote: "昵称与留言将公开展示在贡献者名单与贡献者宇宙。",
      createButton: "生成付款码",
      creating: "正在生成付款码…",
      qrTitle: "打开支付宝「扫一扫」完成支付",
      qrAlt: "支付宝付款二维码",
      amountLine: "应付金额 ¥{amount}",
      expireHint: "二维码 30 分钟内有效；支付成功后本页自动激活权益。",
      openInAlipay: "在手机上打开支付宝付款",
      waiting: "等待支付确认…",
      paidTitle: "支付成功，权益已激活！",
      paidTokenHint:
        "以下为你的解锁 token，请妥善保存——换设备时在解锁页粘贴激活即可找回权益：",
      contributorsCta: "✨ 看看我的贡献者星",
      expiredNotice: "二维码已过期（超过 30 分钟未支付），请重新生成。",
      regenerate: "重新生成付款码",
      backToEdit: "返回修改",
      errNicknameTooLong: "昵称过长，请控制在 20 个字符以内",
      errNicknameBlocked: "昵称包含不适宜公开展示的内容，请修改后重试",
      errMessageTooLong: "留言过长，请控制在 50 个字符以内",
      errMessageBlocked: "留言包含不适宜公开展示的内容，请修改后重试",
      errNotConfigured: "支付宝支付尚未开通，请改用爱发电或其他渠道",
      errGateway: "支付宝预下单失败，请稍后重试",
      errOrderLost: "订单状态查询异常，请重新生成付款码",
      errUnknown: "操作失败（未知错误），请稍后重试或邮件联系",
      errNetwork: "网络请求失败，请检查网络后重试",
      errTokenVerify: "服务端返回的凭证校验失败，请邮件联系作者处理",
    },
  },
} as const;
