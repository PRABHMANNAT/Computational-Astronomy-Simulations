import type { DictShape } from "./zh";
import type { unlockZh } from "./unlockZh";

export const unlockEn: DictShape<typeof unlockZh> = {
  unlock: {
    title: "Supporter Unlock",
    subtitle:
      "Time-limited access to close-view detail layers and tour sequences",
    intro:
      "This page offers clearly priced, time-limited access: pay the tier amount and unlock automatically (or redeem with your proof of payment); access reverts to the free experience upon expiry. Supporter nicknames and messages (both optional) are listed on the contributor roster and in the Contributor Universe. The project source code remains open source.",
    backToApp: "Back to the star map",
    contributorsActiveCta: "See my contributor star",
    contributorsPendingNote:
      "Alipay appears instantly; Afdian / Mianbaoduo / Ko-fi appear a little later.",
    statusSection: "My access",
    statusFree:
      "You are on the free experience — close-view detail layers, L3/L4 tours, and unlimited demos are locked.",
    statusActive: "Access active",
    statusTierLabel: "Tier",
    statusExpiryLabel: "Expires",
    statusRemainingLabel: "Remaining",
    statusRemainingDays: "{days} days",
    tierWeek: "Week Pass",
    tierMonth: "Month Pass",
    tierYear: "Year Pass",
    copyToken: "Copy my token",
    copyTokenDone: "Copied to clipboard",
    copyTokenFail:
      "Auto-copy failed — please select and copy the text below manually",
    copyTokenAria: "Copy unlock token (paste it to activate on another device)",
    clearEntitlement: "Clear access",
    clearConfirmHint:
      "After clearing you will need to paste the token again to restore access — save your token first.",
    clearConfirmYes: "Confirm clear",
    clearConfirmNo: "Cancel",
    tiersSection: "Unlock tiers",
    tierColumnTier: "Tier",
    tierColumnPriceCny: "Price (¥)",
    tierColumnPriceUsd: "Reference ($)",
    tierColumnDays: "Duration",
    tierPriceCny: "¥{price}",
    tierPriceUsd: "${price}",
    tierDays: "{days} days",
    benefitsTitle:
      "What you unlock (identical across tiers; only duration differs)",
    benefitDetail:
      "All close-view detail layers: stellar surfaces, volumetric nebulae, black-hole gravitational lensing, and close views of clusters, galaxies and extragalactic objects (22 in total; the Sgr A* and Orion Nebula close-ups are free for everyone)",
    benefitTour:
      "L3/L4 tour sequences: body cycling in the galaxy and universe views",
    benefitDemo:
      "Unlimited event demos: flares / CMEs / supernovae / galaxy-merger preview",
    refundTitle: "Refunds & notes",
    refundPolicy:
      "Unredeemed orders are fully refundable; if a redeemed order is refunded, its unlock credential will be invalidated accordingly. No invoices are provided; access does not auto-renew upon expiry.",
    channelsSection: "Purchase & redeem",
    alipayChannelTitle:
      "Alipay QR pay (instant auto-unlock after payment)",
    alipayChannelGuide:
      "Click a tier card above to pay by QR code: once paid, your unlock token is issued automatically and access activates instantly — no account needed; your nickname and message (both optional) join the contributor roster.",
    alipayChannelCta: "Pick a tier and pay by QR",
    mbdTitle: "Mianbaoduo (fallback · automatic order redemption)",
    mbdGuide:
      "Pay by QR code — no account needed. Buy the matching tier product on Mianbaoduo (mbd.pub); after payment your order ID appears below the product page. Paste it below to redeem automatically.",
    mbdLink: "Buy on Mianbaoduo",
    mbdOrderInputLabel: "Mianbaoduo order ID",
    mbdOrderInputPlaceholder: "Paste order ID (32 characters)",
    mbdOrderInvalid:
      "The order ID should be 32 letters/digits — copy it from below the product page on Mianbaoduo",
    afdianTitle: "Afdian (recommended · automatic order redemption)",
    afdianGuide:
      "Purchase the tier amount on Afdian (Week/Year Pass as products, Month Pass as a subscription plan; Afdian account required), then paste your order number below to redeem automatically and unlock instantly.",
    afdianLink: "Buy on Afdian",
    orderInputLabel: "Afdian order number",
    orderInputPlaceholder: "Paste order number (14-40 digits)",
    orderInvalid:
      'The order number should be 14-40 digits — copy it from "My Orders" on Afdian',
    redeemButton: "Redeem",
    redeemPending: "Redeeming…",
    redeemSuccess: "Redeemed — access activated!",
    errInvalidOrder: "Invalid order number — please check and retry",
    errOrderNotPaid:
      "The order has not been paid — please pay before redeeming",
    errAmountTooLow:
      "The order amount is below the lowest tier (¥6) and cannot be redeemed",
    errAlreadyRedeemed:
      "This order has already been redeemed (if switching devices, activate with your original token)",
    errUpstream:
      "The order-lookup service is temporarily unavailable — please retry later",
    errNotConfigured:
      "The redeem service is not yet live — please come back later or contact us by email",
    errPlanNotEligible:
      "The item in this order is not eligible for unlock redemption — please make sure you purchased an unlock tier item",
    errUnknown:
      "Redeem failed (unknown error) — please retry later or contact us by email",
    errNetwork:
      "Network request failed — please check your connection and retry",
    kofiTitle: "Ko-fi (overseas fallback · manual review)",
    kofiGuide:
      "Pay the tier\u2019s $ amount via Ko-fi, then send a redeem email to {email} with your payment receipt and the transaction time — we will reply with your unlock token (usually within 48 hours).",
    kofiLink: "Pay on Ko-fi",
    emailCta: "Send redeem email",
    emailSubject: "Stellar Odyssey unlock redemption",
    mailTplBody:
      "Nickname (optional, listed on the contributor roster):\nTier purchased (Week/Month/Year Pass) and payment channel:\nPayment screenshot: see attachment\nTransaction time:\nMessage (optional, shown on the roster):\n\nNote: the unlock token will be sent to the address this email is sent from — make sure it can receive mail. If nothing arrives for a long while, check your spam folder and add {email} to your contacts.",
    tokenSection: "Already have a token? Activate here",
    tokenIntro:
      "Tokens from manual-channel replies, device migration, or B2B delivery are all pasted and activated here.",
    tokenInputLabel: "Unlock token",
    tokenInputPlaceholder: "Paste the full token starting with SO1.",
    tokenActivate: "Activate",
    tokenErrFormat:
      "Malformed token — make sure you copied it in full (three segments starting with SO1.)",
    tokenErrSignature:
      "Token signature verification failed — do not modify the token and retry",
    tokenErrExpired: "This token has expired — purchase any tier to renew",
    tokenActivated: "Access activated!",
    revokedNotice:
      "This credential has quietly dimmed with the refund. The stars remain where you left them — whenever you wish to set sail again, the unlock page keeps a light on for you.",
    revokeCheckFailed:
      "Unable to verify credential status. Please check your network connection and try again.",
    lockedTitle: "Supporter-only content",
    lockedDetailBody:
      "This close-up detail is supporter-only. Unlock to view it up close.",
    lockedCycleBody:
      "Galaxy/Universe tour sequences are supporter-only. Unlock to tour every stop.",
    lockedQuotaBody:
      "Today's free demo quota is used up. Unlock for unlimited demos, or come back tomorrow.",
    lockedGoUnlock: "Unlock now",
    lockedGoUnlockAria: "Open unlock page (new tab)",
    panelSection: "Supporter Unlock",
    panelStatusFree: "Free experience",
    panelStatusActive: "{tier} · {days} days left",
    panelGo: "View unlock plans",
    panelGoAria: "Open unlock page (new tab)",
    demoQuotaRemaining: "{count} free demos left today",
    demoQuotaExhausted: "Today's free demos are used up — unlock for unlimited",
    cycleLockedTooltip: "Galaxy/Universe tours are supporter-only",
    alipay: {
      tierCta: "Pay with Alipay QR",
      tierCtaAria: "Select {tier} and open the Alipay payment dialog",
      modalTitle: "Pay with Alipay QR code",
      closeAria: "Close payment dialog",
      tierLine: "{tier} · ¥{price} / {days} days",
      nicknameLabel: "Nickname (optional)",
      nicknamePlaceholder:
        'Shown on the contributor roster; leave empty to appear as "Anonymous supporter"',
      messageLabel: "Message (optional)",
      messagePlaceholder: "Shown with your nickname, up to 50 characters",
      publicNote:
        "Your nickname and message will be publicly displayed on the contributor roster and the Contributor Universe.",
      createButton: "Generate payment code",
      creating: "Generating payment code…",
      qrTitle: 'Open Alipay "Scan" to complete the payment',
      qrAlt: "Alipay payment QR code",
      amountLine: "Amount due: ¥{amount}",
      expireHint:
        "The QR code is valid for 30 minutes; access activates automatically on this page once paid.",
      openInAlipay: "Open Alipay on this phone to pay",
      waiting: "Waiting for payment confirmation…",
      paidTitle: "Payment received — access activated!",
      paidTokenHint:
        "Here is your unlock token — keep it safe. Paste it on the unlock page to restore access on another device:",
      contributorsCta: "✨ See my contributor star",
      expiredNotice:
        "The QR code has expired (unpaid for over 30 minutes) — please generate a new one.",
      regenerate: "Generate a new payment code",
      backToEdit: "Back to edit",
      errNicknameTooLong:
        "Nickname too long — please keep it within 20 characters",
      errNicknameBlocked:
        "The nickname contains content unsuitable for public display — please revise and retry",
      errMessageTooLong:
        "Message too long — please keep it within 50 characters",
      errMessageBlocked:
        "The message contains content unsuitable for public display — please revise and retry",
      errNotConfigured:
        "Alipay payment is not yet live — please use Afdian or another channel",
      errGateway: "Alipay pre-order failed — please retry later",
      errOrderLost:
        "Order status lookup failed — please generate a new payment code",
      errUnknown:
        "Operation failed (unknown error) — please retry later or contact us by email",
      errNetwork:
        "Network request failed — please check your connection and retry",
      errTokenVerify:
        "The credential returned by the server failed verification — please contact us by email",
    },
  },
};
