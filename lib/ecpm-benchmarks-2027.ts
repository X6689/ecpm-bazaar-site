export type AdFormatKey = "rewarded" | "interstitial" | "appOpen" | "native" | "banner";
export type PlatformKey = "ios" | "android";
export type GeoTier = "Tier 1" | "Tier 2" | "Tier 3";

export type FormatRange = {
  low: number;
  mid: number;
  high: number;
};

export type CountryEcpmBenchmark = {
  slug: string;
  code: string;
  nameEn: string;
  nameZh: string;
  region: "North America" | "Europe" | "APAC" | "LATAM" | "MENA";
  tier: GeoTier;
  isPilotPage: boolean;
  usIndexPct: number; // Rewarded iOS mid as % of US
  q1DropPct: number; // Typical Jan vs Dec drop %
  q4LiftPct: number; // Typical Nov-Dec vs Q3 lift %
  ios: Record<AdFormatKey, FormatRange>;
  android: Record<AdFormatKey, FormatRange>;
  notesEn: string;
  notesZh: string;
  pitfallsEn: string[];
  pitfallsZh: string[];
};

function makeRanges(baseRewardedIos: number, androidRatio: number): {
  ios: Record<AdFormatKey, FormatRange>;
  android: Record<AdFormatKey, FormatRange>;
} {
  const r = (val: number) => Math.max(0.04, Math.round(val * 100) / 100);
  const build = (rvMid: number): Record<AdFormatKey, FormatRange> => {
    const intMid = rvMid * 0.58;
    const aoMid = rvMid * 0.30;
    const natMid = rvMid * 0.22;
    const banMid = rvMid * 0.045;
    return {
      rewarded: { low: r(rvMid * 0.74), mid: r(rvMid), high: r(rvMid * 1.32) },
      interstitial: { low: r(intMid * 0.74), mid: r(intMid), high: r(intMid * 1.30) },
      appOpen: { low: r(aoMid * 0.72), mid: r(aoMid), high: r(aoMid * 1.32) },
      native: { low: r(natMid * 0.72), mid: r(natMid), high: r(natMid * 1.32) },
      banner: { low: r(banMid * 0.68), mid: r(banMid), high: r(banMid * 1.38) }
    };
  };
  return {
    ios: build(baseRewardedIos),
    android: build(baseRewardedIos * androidRatio)
  };
}

type RawCountrySeed = {
  slug: string;
  code: string;
  nameEn: string;
  nameZh: string;
  region: CountryEcpmBenchmark["region"];
  tier: GeoTier;
  isPilotPage: boolean;
  rvIosMid: number;
  androidRatio: number;
  q1DropPct: number;
  q4LiftPct: number;
  notesEn: string;
  notesZh: string;
  pitfallsEn: string[];
  pitfallsZh: string[];
};

const US_BASE_RV = 21.8;

const COUNTRY_SEEDS: RawCountrySeed[] = [
  {
    slug: "united-states",
    code: "US",
    nameEn: "United States",
    nameZh: "美国",
    region: "North America",
    tier: "Tier 1",
    isPilotPage: true,
    rvIosMid: 21.8,
    androidRatio: 0.79,
    q1DropPct: -29,
    q4LiftPct: 34,
    notesEn:
      "The global benchmark ceiling for mobile ad monetization. Intense performance-advertiser competition on AppLovin MAX, Google AdMob, and Unity LevelPlay drives Tier-1 rewarded video above $20+ on iOS, especially in Q4.",
    notesZh:
      "全球移动广告变现的最高天花板市场。AppLovin MAX、Google AdMob 与 Unity LevelPlay 竞价激烈，iOS 激励视频中位 eCPM 常年稳居 $20+，Q4 旺季溢价尤为明显。",
    pitfallsEn: [
      "Q1 January advertiser budget resets regularly cut US eCPMs by 25%–35% in the first two weeks of January — never mistake this macro drop for an SDK bug.",
      "High static eCPM floors in the US can look good on eCPM while silently destroying 15%–25% of match rate and net ARPDAU.",
      "When non-US user acquisition surges, blended account eCPM drops sharply even while US-only eCPM stays flat."
    ],
    pitfallsZh: [
      "每年 1 月上旬北美广告主预算重置，美国 eCPM 普遍回落 25%–35%，切勿盲目当成 SDK 故障去改底价。",
      "在美国市场设置过高的静态底价会拉高账面 eCPM，但往往打掉 15%–25% 匹配率导致净收入反降。",
      "一旦其他低价国家买量放量，全盘混合 eCPM 会大幅下滑，排查时必须单独拆分 US 分国曲线。"
    ]
  },
  {
    slug: "japan",
    code: "JP",
    nameEn: "Japan",
    nameZh: "日本",
    region: "APAC",
    tier: "Tier 1",
    isPilotPage: true,
    rvIosMid: 18.4,
    androidRatio: 0.81,
    q1DropPct: -22,
    q4LiftPct: 24,
    notesEn:
      "One of the highest-yielding APAC mobile gaming markets with strong iOS share, deep rewarded-video completion rates, and distinct local fiscal-year peaks (March and Golden Week alongside Q4).",
    notesZh:
      "亚太区变现价值最高的头部市场之一，iOS 占比高、激励视频完播率极佳。除了 Q4 旺季外，3 月财年末与 5 月黄金周也有明显预算波峰。",
    pitfallsEn: [
      "Japanese fiscal year ends on March 31, creating an unusual March eCPM spike followed by an April 1–10 pullback that surprises Western teams.",
      "Weak Japanese localization in ad placements or aggressive interstitial frequency hurts retention much faster than in Tier-3 markets.",
      "Adding Pangle and AppLovin bidding alongside AdMob typically lifts JP rewarded fill and auction density."
    ],
    pitfallsZh: [
      "日本财年截止于 3 月 31 日，3 月底常冲高、4 月初会出现独特回落，分析趋势时需排除财年切换因素。",
      "日本玩家对强插屏广告容忍度较低，高留存激励视频点位往往比高频插屏带来更高 LTV。",
      "在 AdMob 之外接入 AppLovin MAX 与 Pangle/Mintegral 竞价通常能明显提升日本区竞价密度。"
    ]
  },
  {
    slug: "united-kingdom",
    code: "GB",
    nameEn: "United Kingdom",
    nameZh: "英国",
    region: "Europe",
    tier: "Tier 1",
    isPilotPage: true,
    rvIosMid: 16.5,
    androidRatio: 0.77,
    q1DropPct: -28,
    q4LiftPct: 30,
    notesEn:
      "Europe's top English-language monetization market (~75% of US rates), governed by UK GDPR / IAB TCF v2.2 consent rules where CMP consent rate directly controls bid eligibility.",
    notesZh:
      "欧洲最高价值的英语变现市场（约为美国 eCPM 的 75%），但受 UK GDPR 与 IAB TCF v2.2 隐私弹窗约束，CMP 同意率直接决定高价程序化出价资格。",
    pitfallsEn: [
      "A broken or low-consent UMP / CMP banner in the UK causes non-personalized fallback ads and an instant 25%–45% eCPM & match-rate plunge.",
      "Check Google AdMob's European regulations message status immediately whenever UK/EEA match rate drops while US stays steady.",
      "Post-Christmas Boxing Day / January resets mirror US Q1 dips."
    ],
    pitfallsZh: [
      "英国区 UMP/CMP 隐私弹窗配置异常或同意率过低，会直接触发非个性化广告回落，导致 eCPM 与匹配率暴跌 25%–45%。",
      "如果英欧区匹配率下跌而美国稳定，第一步先查 AdMob 欧洲法规消息与 TCF 字符串是否正常下发。",
      "圣诞后与 1 月初预算重置节奏与美国高度同步。"
    ]
  },
  {
    slug: "canada",
    code: "CA",
    nameEn: "Canada",
    nameZh: "加拿大",
    region: "North America",
    tier: "Tier 1",
    isPilotPage: true,
    rvIosMid: 16.9,
    androidRatio: 0.78,
    q1DropPct: -27,
    q4LiftPct: 31,
    notesEn:
      "Closely tracks US seasonal cycles at roughly 75%–80% of US eCPMs, making Canada a favorite soft-launch benchmark market for indie games before scaling US UA.",
    notesZh:
      "紧跟美国季节波动（约为美国 eCPM 的 75%–80%），是独立游戏在正式大规模买量美国前最常用的软启动（Soft Launch）变现测试国。",
    pitfallsEn: [
      "Soft-launch ARPDAU in Canada usually translates to 1.25×–1.35× higher ad ARPDAU when scaled into the United States.",
      "Smaller inventory volume than the US makes day-to-day eCPM noisier; always compare 7-day windows instead of single days.",
      "Bilingual English/French demand dynamics affect Quebec placements slightly differently."
    ],
    pitfallsZh: [
      "在加拿大软启动测出的广告 ARPDAU，扩量到美国通常可按 1.25×–1.35× 估算。",
      "加拿大单日样本量远小于美国，日常排查建议采用 7 天对比窗口，避免单日噪声误判。",
      "魁北克法语区与英语区需求结构略有差异，分广告位排查时留意样本规模。"
    ]
  },
  {
    slug: "australia",
    code: "AU",
    nameEn: "Australia",
    nameZh: "澳大利亚",
    region: "APAC",
    tier: "Tier 1",
    isPilotPage: true,
    rvIosMid: 17.2,
    androidRatio: 0.76,
    q1DropPct: -26,
    q4LiftPct: 29,
    notesEn:
      "High-ARPDAU Tier-1 English market with strong iOS penetration and high gaming engagement. Frequently paired with Canada and UK for Tier-1 soft launches.",
    notesZh:
      "高 ARPDAU 的 T1 英语市场，iOS 渗透率高、游戏付费与看广告意愿强，常与加拿大、英国并列为欧美出海 T1 软启动三剑客。",
    pitfallsEn: [
      "Timezone offset (UTC+10/+11) means reporting-day boundary shifts can make AU look unusually volatile if your dashboard uses PST/UTC.",
      "Lower total impression count than US/UK means a single high-spending advertiser campaign pausing can move AU eCPM by 15%.",
      "Ensure both iOS ATT prompt timing and SKAdNetwork IDs are updated to preserve high iOS rewarded bids."
    ],
    pitfallsZh: [
      "澳洲时区（UTC+10/+11）与 AdMob 默认美西时间错位明显，按日排查异常时务必核对报表时区边界。",
      "澳洲总盘子相对较小，单个大广告主预算暂停就可能引起 15% 左右的短期波动。",
      "务必维护好 iOS ATT 引导与 SKAdNetwork ID 列表，以保住高价 iOS 激励视频出价。"
    ]
  },
  {
    slug: "germany",
    code: "DE",
    nameEn: "Germany",
    nameZh: "德国",
    region: "Europe",
    tier: "Tier 1",
    isPilotPage: true,
    rvIosMid: 14.8,
    androidRatio: 0.80,
    q1DropPct: -26,
    q4LiftPct: 28,
    notesEn:
      "Continental Europe's largest mobile ad spend market. Strong Android & iOS balance, but strict German privacy preferences make CMP consent optimization critical.",
    notesZh:
      "欧洲大陆最大的移动广告支出市场，Android 与 iOS 盘子均衡，但德国用户隐私意识极强，CMP 同意率对实际到手 eCPM 影响极大。",
    pitfallsEn: [
      "German users opt out of tracking at higher rates than US users; testing a clear, compliant CMP explanation lifts personalized fill materially.",
      "Android accounts for a larger share of impressions in Germany than in the UK/US, so watch OS mix before comparing blended eCPM.",
      "Major European football tournaments and public holidays visibly dent peak-hour impressions while leaving eCPM normal."
    ],
    pitfallsZh: [
      "德国用户拒绝个性化追踪的比例高于美国，优化合规 CMP 提示文案对保住 eCPM 非常关键。",
      "德国 Android 展示占比高于英美，对比混合 eCPM 时必须先拆 iOS/Android 占比。",
      "欧洲杯/欧冠等大型赛事与法定假期会明显压低晚间高峰展示量，此时 eCPM 通常正常，属时段行为变化。"
    ]
  },
  {
    slug: "south-korea",
    code: "KR",
    nameEn: "South Korea",
    nameZh: "韩国",
    region: "APAC",
    tier: "Tier 1",
    isPilotPage: true,
    rvIosMid: 15.6,
    androidRatio: 0.84,
    q1DropPct: -21,
    q4LiftPct: 22,
    notesEn:
      "Mobile-first gaming powerhouse where Android commands unusually strong eCPMs (84% of iOS) thanks to high-spending Samsung/Android gaming audiences.",
    notesZh:
      "全球核心移动游戏重镇，Android 端高端机型占比极高，因此韩国 Android eCPM 表现极为坚挺（可达 iOS 的 84% 左右）。",
    pitfallsEn: [
      "Korean Lunar New Year (Seollal) and Chuseok shift both user play hours and local advertiser budgets significantly.",
      "Do not neglect Android mediation tuning in Korea — unlike the US, Android often drives the majority of total Korean ad revenue.",
      "Including Unity Ads, AppLovin MAX, and Pangle alongside AdMob improves Korean gaming demand density."
    ],
    pitfallsZh: [
      "韩国春节与中秋（秋夕）会显著改变用户高峰时段与本地广告预算节奏。",
      "与美国不同，韩国 Android 端常贡献绝大部分广告总收入，必须重点精细化 Android 聚合与底价。",
      "在 AdMob 基础上接入 Unity、AppLovin MAX 和 Pangle 可显著增强韩国游戏类竞价。"
    ]
  },
  {
    slug: "france",
    code: "FR",
    nameEn: "France",
    nameZh: "法国",
    region: "Europe",
    tier: "Tier 1",
    isPilotPage: true,
    rvIosMid: 13.4,
    androidRatio: 0.78,
    q1DropPct: -25,
    q4LiftPct: 26,
    notesEn:
      "Major Tier-1 Western European market with strong casual and hyper-casual gaming audiences. Like Germany, CNIL/GDPR consent compliance governs fill and pricing.",
    notesZh:
      "西欧核心 T1 变现市场，休闲与超休闲游戏受众庞大。与德国类似，CNIL/GDPR 隐私合规直接决定个性化出价与填充率。",
    pitfallsEn: [
      "Strict CNIL enforcement means 'Reject All' is frequently selected; track consent-granted vs consent-denied eCPM separately.",
      "August summer holiday season often changes French daily session timing and lowers weekday daytime ad demand.",
      "Verify that app-ads.txt covers all European DSP resellers to avoid missing French brand spend."
    ],
    pitfallsZh: [
      "法国 CNIL 监管严格，建议在诊断中区分“同意追踪”与“拒绝追踪”流量的 eCPM 差距。",
      "每年 8 月法国暑期长假会改变活跃时段并造成短暂需求回调。",
      "确保 app-ads.txt 完整覆盖欧洲 DSP 代理行，避免丢失品牌竞价。"
    ]
  },
  {
    slug: "taiwan",
    code: "TW",
    nameEn: "Taiwan",
    nameZh: "中国台湾",
    region: "APAC",
    tier: "Tier 2",
    isPilotPage: true,
    rvIosMid: 10.6,
    androidRatio: 0.80,
    q1DropPct: -19,
    q4LiftPct: 21,
    notesEn:
      "High-value Traditional Chinese market bridging Tier 1 and Tier 2. Outstanding rewarded video engagement and strong Chinese-developer game monetization ROI.",
    notesZh:
      "华语出海价值最高的标杆市场，横跨 T1/T2 区间，激励视频互动率与变现 ROI 极佳，是无数出海手游的必争核心区。",
    pitfallsEn: [
      "Lunar New Year creates a strong surge in gaming playtime and local ad competition compared to Western January slumps.",
      "Adding Pangle, Mintegral, and AppLovin MAX bidding alongside AdMob routinely boosts Taiwan eCPM by 15%–25%.",
      "Watch for cross-region traffic spikes from Southeast Asia diluting Traditional Chinese blended eCPM."
    ],
    pitfallsZh: [
      "农历春节期间台湾玩家活跃与本地广告竞价显著走强，与欧美 1 月低谷走势不同。",
      "在 AdMob 之外叠加 Pangle、Mintegral 与 AppLovin MAX 竞价，台湾区综合 eCPM 通常可提升 15%–25%。",
      "若东南亚买量起量，切忌把繁中区与东南亚混看混合 eCPM。"
    ]
  },
  {
    slug: "saudi-arabia",
    code: "SA",
    nameEn: "Saudi Arabia",
    nameZh: "沙特阿拉伯",
    region: "MENA",
    tier: "Tier 2",
    isPilotPage: true,
    rvIosMid: 9.8,
    androidRatio: 0.75,
    q1DropPct: -17,
    q4LiftPct: 20,
    notesEn:
      "MENA's highest-monetizing mobile market with high iOS share and strong gaming ARPU. Ramadan and Eid create major seasonal demand and peak-hour shifts.",
    notesZh:
      "中东地区变现单价最高的头部市场，iOS 占比高、游戏付费与广告价值突出。斋月（Ramadan）和开斋节会带来显著的夜间高峰与预算波动。",
    pitfallsEn: [
      "During Ramadan, Saudi peak impressions shift sharply into late-night hours — comparing daytime windows can trigger false drop alarms.",
      "Strong iOS vs Android eCPM spread means OS mix shifts quickly distort blended Saudi eCPM.",
      "Localizing ad-prompt copy into Arabic improves rewarded video opt-in rates materially."
    ],
    pitfallsZh: [
      "斋月期间沙特用户活跃高峰会大幅后移至深夜，按白天时段对比容易误报展示量暴跌。",
      "沙特 iOS 与 Android 的 eCPM 剪刀差较大，排查时需先拆双端占比。",
      "将激励视频入口文案做好阿拉伯语本地化可明显提升观看渗透率。"
    ]
  },
  {
    slug: "brazil",
    code: "BR",
    nameEn: "Brazil",
    nameZh: "巴西",
    region: "LATAM",
    tier: "Tier 2",
    isPilotPage: true,
    rvIosMid: 5.4,
    androidRatio: 0.72,
    q1DropPct: -22,
    q4LiftPct: 24,
    notesEn:
      "Latin America's largest mobile app volume market. Predominantly Android with huge impression scale and moderate eCPM — ideal for volume + rewarded video loops.",
    notesZh:
      "拉美最大规模的移动应用与游戏流量市场，以 Android 为绝对主力，展示体量巨大、eCPM 处于 T2 中档，非常适合高展示频次 + 激励视频变现。",
    pitfallsEn: [
      "A viral organic or UA surge in Brazil will pull down your global blended eCPM even while total revenue grows — always check country-isolated eCPM!",
      "Because Android dominates Brazilian volume (>80%), optimizing Android show rate and pre-caching latency matters more than raising floors.",
      "BRL/USD exchange rate swings directly affect USD-denominated AdMob eCPM over multi-month windows."
    ],
    pitfallsZh: [
      "巴西自然量或买量暴涨时，虽然总收入上涨，但全局混合 eCPM 会被明显拉低——这是最常见的“伪暴跌”陷阱！",
      "巴西 Android 占比超 80%，优化中低端机广告预加载成功率与 Show Rate 比硬拉底价有效得多。",
      "巴西雷亚尔（BRL）兑美元汇率波动也会在跨月维度影响美元计价 eCPM。"
    ]
  },
  {
    slug: "mexico",
    code: "MX",
    nameEn: "Mexico",
    nameZh: "墨西哥",
    region: "LATAM",
    tier: "Tier 2",
    isPilotPage: true,
    rvIosMid: 5.8,
    androidRatio: 0.74,
    q1DropPct: -21,
    q4LiftPct: 23,
    notesEn:
      "Second-largest LATAM monetization market with slightly higher eCPMs than Brazil due to proximity to US advertiser demand and Buen Fin / Q4 retail spend.",
    notesZh:
      "拉美第二大变现市场，受北美广告生态辐射，整体 eCPM 略高于巴西，11 月 Buen Fin 与 Q4 购物季拉动明显。",
    pitfallsEn: [
      "Low-end Android memory pressure causes interstitial show-rate drops if ads are preloaded too aggressively.",
      "Check Spanish-speaking LATAM mix (MX vs CO/PE/AR): Mexico pays roughly 1.5×–2× more than lower-tier LATAM countries.",
      "Keep floors flexible or automated ('All prices') in Mexico to preserve high fill rates."
    ],
    pitfallsZh: [
      "中低端 Android 机型内存吃紧，若预加载插屏过早容易被系统回收，导致 Show Rate 下跌。",
      "排查西语拉美流量时务必把墨西哥与哥伦比亚/秘鲁/阿根廷拆开，墨西哥单价通常高出 1.5×–2×。",
      "墨西哥市场建议优先使用自动化动态底价，避免手动高底价扼杀填充率。"
    ]
  },
  {
    slug: "india",
    code: "IN",
    nameEn: "India",
    nameZh: "印度",
    region: "APAC",
    tier: "Tier 3",
    isPilotPage: true,
    rvIosMid: 2.35,
    androidRatio: 0.68,
    q1DropPct: -16,
    q4LiftPct: 19,
    notesEn:
      "Massive Android impression engine with very low per-impression eCPM (~10% of US), high volume scalability, and Diwali/IPL seasonal spikes.",
    notesZh:
      "全球最大的 Android 展示量引擎，但单次展示 eCPM 约为美国的 1/10；流量天花板极高，排灯节（Diwali）与 IPL 板球联赛期间波动显著。",
    pitfallsEn: [
      "India traffic spikes are the #1 cause of 'false blended eCPM collapse' for indie developers — check US/Tier-1 eCPM separately before panicking!",
      "Setting global manual eCPM floors calibrated for the US will wipe out 70%+ of Indian match rate overnight. Always segment floors by country.",
      "Google AdMob's unmatched Tier-3 fill rate usually outperforms smaller networks in India; keep AdMob active in mediation."
    ],
    pitfallsZh: [
      "印度流量突增是独立开发者遭遇“全局混合 eCPM 暴跌幻觉”的头号原因——先分国看 US/T1 是否下跌！",
      "切忌把欧美标准手动底价全局套用到印度，否则一夜之间会打掉 70% 以上匹配率，底价必须分国设置。",
      "AdMob 在印度的底层填充率优势巨大，聚合中务必保留 AdMob 兜底。"
    ]
  },
  {
    slug: "indonesia",
    code: "ID",
    nameEn: "Indonesia",
    nameZh: "印度尼西亚",
    region: "APAC",
    tier: "Tier 3",
    isPilotPage: true,
    rvIosMid: 2.65,
    androidRatio: 0.72,
    q1DropPct: -17,
    q4LiftPct: 18,
    notesEn:
      "Southeast Asia's largest mobile gaming audience. Strong rewarded video adoption on Android, with Ramadan/Lebaran and 11.11/12.12 e-commerce demand surges.",
    notesZh:
      "东南亚最大手游受众市场，Android 端激励视频接受度极高，斋月/开斋节以及 11.11/12.12 电商大促期间广告竞价明显走高。",
    pitfallsEn: [
      "E-commerce promo days (11.11, 12.12) create sharp 3-day eCPM spikes followed by natural normalization — do not confuse post-promo normalization with a bug.",
      "High Android network latency on budget devices makes video pre-caching essential to avoid Show Rate collapse.",
      "Mintegral, Pangle, and AdMob together provide strong Southeast Asian fill density."
    ],
    pitfallsZh: [
      "双十一/双十二电商大促后会自然回落，切勿把大促结束后的回落误判成聚合故障。",
      "东南亚中低端机弱网环境下，视频缓存策略直接决定展示率（Show Rate）。",
      "Mintegral、Pangle 与 AdMob 组合在印尼的填充密度表现突出。"
    ]
  },
  {
    slug: "vietnam",
    code: "VN",
    nameEn: "Vietnam",
    nameZh: "越南",
    region: "APAC",
    tier: "Tier 3",
    isPilotPage: true,
    rvIosMid: 2.55,
    androidRatio: 0.71,
    q1DropPct: -18,
    q4LiftPct: 19,
    notesEn:
      "Fast-growing Southeast Asian mobile gaming market with high session frequency and strong rewarded video volume, especially around Tet (Lunar New Year).",
    notesZh:
      "东南亚增速极快的手游市场，用户日均启动频次高、激励视频观看活跃，农历新年（Tet）期间流量与需求波动明显。",
    pitfallsEn: [
      "Sudden organic growth in Vietnam can dilute account-level blended eCPM; always separate Vietnam from Tier-1 GEOs.",
      "Watch invalid traffic (IVT) closely if running aggressive incentive campaigns — AdMob ad-serving limits frequently start from abnormal click surges in Tier-3 bursts.",
      "Never apply high Tier-1 manual floors to Vietnamese ad units."
    ],
    pitfallsZh: [
      "越南自然量暴涨容易拉低全盘混合 eCPM，分析时务必按国家拆分。",
      "低价买量或激励拉新时需紧盯异常点击率（CTR），防止触发 AdMob 无效流量限流。",
      "严禁把 T1 静态高底价应用到越南广告单元。"
    ]
  },
  // Additional 35 countries for the 50-country Global Index table
  { slug: "switzerland", code: "CH", nameEn: "Switzerland", nameZh: "瑞士", region: "Europe", tier: "Tier 1", isPilotPage: false, rvIosMid: 18.6, androidRatio: 0.78, q1DropPct: -25, q4LiftPct: 28, notesEn: "High purchasing power European Tier-1 market.", notesZh: "欧洲高消费力 T1 市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "norway", code: "NO", nameEn: "Norway", nameZh: "挪威", region: "Europe", tier: "Tier 1", isPilotPage: false, rvIosMid: 16.4, androidRatio: 0.77, q1DropPct: -24, q4LiftPct: 26, notesEn: "High-eCPM Nordic market.", notesZh: "北欧高单价市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "denmark", code: "DK", nameEn: "Denmark", nameZh: "丹麦", region: "Europe", tier: "Tier 1", isPilotPage: false, rvIosMid: 15.8, androidRatio: 0.78, q1DropPct: -24, q4LiftPct: 26, notesEn: "Nordic Tier-1 market with high iOS share.", notesZh: "高 iOS 占比北欧 T1 市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "sweden", code: "SE", nameEn: "Sweden", nameZh: "瑞典", region: "Europe", tier: "Tier 1", isPilotPage: false, rvIosMid: 15.2, androidRatio: 0.78, q1DropPct: -24, q4LiftPct: 25, notesEn: "Strong Nordic gaming and utility ad demand.", notesZh: "北欧游戏与应用变现强国。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "new-zealand", code: "NZ", nameEn: "New Zealand", nameZh: "新西兰", region: "APAC", tier: "Tier 1", isPilotPage: false, rvIosMid: 14.9, androidRatio: 0.77, q1DropPct: -25, q4LiftPct: 27, notesEn: "Classic English soft-launch Tier-1 market.", notesZh: "经典英语软启动 T1 市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "netherlands", code: "NL", nameEn: "Netherlands", nameZh: "荷兰", region: "Europe", tier: "Tier 1", isPilotPage: false, rvIosMid: 14.4, androidRatio: 0.79, q1DropPct: -25, q4LiftPct: 26, notesEn: "High-eCPM Western European market.", notesZh: "西欧高 eCPM 市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "singapore", code: "SG", nameEn: "Singapore", nameZh: "新加坡", region: "APAC", tier: "Tier 1", isPilotPage: false, rvIosMid: 14.2, androidRatio: 0.80, q1DropPct: -20, q4LiftPct: 23, notesEn: "Top Southeast Asian Tier-1 hub.", notesZh: "东南亚单价最高的 T1 枢纽。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "hong-kong", code: "HK", nameEn: "Hong Kong", nameZh: "中国香港", region: "APAC", tier: "Tier 1", isPilotPage: false, rvIosMid: 13.8, androidRatio: 0.79, q1DropPct: -20, q4LiftPct: 22, notesEn: "High-value Traditional Chinese market.", notesZh: "高价值繁中变现市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "ireland", code: "IE", nameEn: "Ireland", nameZh: "爱尔兰", region: "Europe", tier: "Tier 1", isPilotPage: false, rvIosMid: 13.9, androidRatio: 0.77, q1DropPct: -25, q4LiftPct: 27, notesEn: "English-speaking EU Tier-1 market.", notesZh: "欧盟英语 T1 市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "austria", code: "AT", nameEn: "Austria", nameZh: "奥地利", region: "Europe", tier: "Tier 1", isPilotPage: false, rvIosMid: 13.5, androidRatio: 0.79, q1DropPct: -24, q4LiftPct: 25, notesEn: "DACH German-speaking market.", notesZh: "德语区 DACH 核心市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "belgium", code: "BE", nameEn: "Belgium", nameZh: "比利时", region: "Europe", tier: "Tier 1", isPilotPage: false, rvIosMid: 12.8, androidRatio: 0.78, q1DropPct: -24, q4LiftPct: 24, notesEn: "Western Europe Tier-1 market.", notesZh: "西欧 T1 市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "finland", code: "FI", nameEn: "Finland", nameZh: "芬兰", region: "Europe", tier: "Tier 1", isPilotPage: false, rvIosMid: 13.1, androidRatio: 0.80, q1DropPct: -23, q4LiftPct: 24, notesEn: "Mobile gaming hub in Northern Europe.", notesZh: "北欧手游重镇。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "united-arab-emirates", code: "AE", nameEn: "United Arab Emirates", nameZh: "阿联酋", region: "MENA", tier: "Tier 2", isPilotPage: false, rvIosMid: 11.4, androidRatio: 0.76, q1DropPct: -18, q4LiftPct: 22, notesEn: "High-ARPU MENA hub.", notesZh: "中东高 ARPU 核心市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "israel", code: "IL", nameEn: "Israel", nameZh: "以色列", region: "MENA", tier: "Tier 2", isPilotPage: false, rvIosMid: 11.8, androidRatio: 0.79, q1DropPct: -20, q4LiftPct: 22, notesEn: "High-demand adtech & gaming market.", notesZh: "高变现单价中东市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "italy", code: "IT", nameEn: "Italy", nameZh: "意大利", region: "Europe", tier: "Tier 2", isPilotPage: false, rvIosMid: 10.2, androidRatio: 0.77, q1DropPct: -24, q4LiftPct: 25, notesEn: "Large Southern European market.", notesZh: "南欧主力变现市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "spain", code: "ES", nameEn: "Spain", nameZh: "西班牙", region: "Europe", tier: "Tier 2", isPilotPage: false, rvIosMid: 10.4, androidRatio: 0.78, q1DropPct: -24, q4LiftPct: 25, notesEn: "Strong European Spanish-language market.", notesZh: "欧洲西语核心市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "poland", code: "PL", nameEn: "Poland", nameZh: "波兰", region: "Europe", tier: "Tier 2", isPilotPage: false, rvIosMid: 8.6, androidRatio: 0.79, q1DropPct: -22, q4LiftPct: 23, notesEn: "Largest Central European Android gaming market.", notesZh: "中东欧最大 Android 手游市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "portugal", code: "PT", nameEn: "Portugal", nameZh: "葡萄牙", region: "Europe", tier: "Tier 2", isPilotPage: false, rvIosMid: 8.2, androidRatio: 0.77, q1DropPct: -22, q4LiftPct: 22, notesEn: "European Portuguese market.", notesZh: "欧洲葡语市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "czechia", code: "CZ", nameEn: "Czechia", nameZh: "捷克", region: "Europe", tier: "Tier 2", isPilotPage: false, rvIosMid: 8.1, androidRatio: 0.78, q1DropPct: -21, q4LiftPct: 22, notesEn: "Central European Tier-2 market.", notesZh: "中欧 T2 市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "qatar", code: "QA", nameEn: "Qatar", nameZh: "卡塔尔", region: "MENA", tier: "Tier 2", isPilotPage: false, rvIosMid: 10.1, androidRatio: 0.75, q1DropPct: -17, q4LiftPct: 20, notesEn: "High-income Gulf market.", notesZh: "海湾高收入市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "kuwait", code: "KW", nameEn: "Kuwait", nameZh: "科威特", region: "MENA", tier: "Tier 2", isPilotPage: false, rvIosMid: 9.6, androidRatio: 0.75, q1DropPct: -17, q4LiftPct: 20, notesEn: "High-iOS Gulf market.", notesZh: "海湾高 iOS 市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "malaysia", code: "MY", nameEn: "Malaysia", nameZh: "马来西亚", region: "APAC", tier: "Tier 2", isPilotPage: false, rvIosMid: 6.4, androidRatio: 0.76, q1DropPct: -19, q4LiftPct: 21, notesEn: "Strong SEA bilingual market.", notesZh: "东南亚中高价值市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "thailand", code: "TH", nameEn: "Thailand", nameZh: "泰国", region: "APAC", tier: "Tier 2", isPilotPage: false, rvIosMid: 5.9, androidRatio: 0.75, q1DropPct: -18, q4LiftPct: 20, notesEn: "High-engagement SEA gaming market.", notesZh: "东南亚高活跃手游市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "chile", code: "CL", nameEn: "Chile", nameZh: "智利", region: "LATAM", tier: "Tier 2", isPilotPage: false, rvIosMid: 6.2, androidRatio: 0.75, q1DropPct: -20, q4LiftPct: 22, notesEn: "Highest-eCPM South American market.", notesZh: "南美单价最高的市场之一。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "south-africa", code: "ZA", nameEn: "South Africa", nameZh: "南非", region: "MENA", tier: "Tier 2", isPilotPage: false, rvIosMid: 5.7, androidRatio: 0.74, q1DropPct: -20, q4LiftPct: 21, notesEn: "Leading African English monetization market.", notesZh: "非洲头部英语变现市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "turkey", code: "TR", nameEn: "Turkey", nameZh: "土耳其", region: "MENA", tier: "Tier 2", isPilotPage: false, rvIosMid: 4.9, androidRatio: 0.73, q1DropPct: -19, q4LiftPct: 21, notesEn: "Huge mobile game volume with moderate eCPM.", notesZh: "庞大手游流量市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "romania", code: "RO", nameEn: "Romania", nameZh: "罗马尼亚", region: "Europe", tier: "Tier 2", isPilotPage: false, rvIosMid: 6.1, androidRatio: 0.77, q1DropPct: -21, q4LiftPct: 22, notesEn: "Growing Eastern European EU market.", notesZh: "东欧欧盟增长市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "greece", code: "GR", nameEn: "Greece", nameZh: "希腊", region: "Europe", tier: "Tier 2", isPilotPage: false, rvIosMid: 6.5, androidRatio: 0.76, q1DropPct: -21, q4LiftPct: 22, notesEn: "Southern European EU market.", notesZh: "南欧欧盟市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "philippines", code: "PH", nameEn: "Philippines", nameZh: "菲律宾", region: "APAC", tier: "Tier 3", isPilotPage: false, rvIosMid: 3.1, androidRatio: 0.72, q1DropPct: -18, q4LiftPct: 20, notesEn: "English-speaking high-volume SEA market.", notesZh: "东南亚英语大流量市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "colombia", code: "CO", nameEn: "Colombia", nameZh: "哥伦比亚", region: "LATAM", tier: "Tier 3", isPilotPage: false, rvIosMid: 3.4, androidRatio: 0.73, q1DropPct: -19, q4LiftPct: 20, notesEn: "Major Spanish-speaking LATAM market.", notesZh: "拉美西语主力市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "peru", code: "PE", nameEn: "Peru", nameZh: "秘鲁", region: "LATAM", tier: "Tier 3", isPilotPage: false, rvIosMid: 3.2, androidRatio: 0.73, q1DropPct: -19, q4LiftPct: 19, notesEn: "Growing LATAM Android volume market.", notesZh: "拉美 Android 增长市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "argentina", code: "AR", nameEn: "Argentina", nameZh: "阿根廷", region: "LATAM", tier: "Tier 3", isPilotPage: false, rvIosMid: 2.9, androidRatio: 0.72, q1DropPct: -18, q4LiftPct: 19, notesEn: "High engagement LATAM market affected by FX swings.", notesZh: "拉美高活跃市场，受汇率影响大。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "egypt", code: "EG", nameEn: "Egypt", nameZh: "埃及", region: "MENA", tier: "Tier 3", isPilotPage: false, rvIosMid: 1.85, androidRatio: 0.70, q1DropPct: -15, q4LiftPct: 16, notesEn: "High-volume Arabic market.", notesZh: "阿语大流量市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "pakistan", code: "PK", nameEn: "Pakistan", nameZh: "巴基斯坦", region: "APAC", tier: "Tier 3", isPilotPage: false, rvIosMid: 1.45, androidRatio: 0.67, q1DropPct: -15, q4LiftPct: 15, notesEn: "High-volume Tier-3 Android market.", notesZh: "南亚 T3 大流量市场。", pitfallsEn: [], pitfallsZh: [] },
  { slug: "bangladesh", code: "BD", nameEn: "Bangladesh", nameZh: "孟加拉国", region: "APAC", tier: "Tier 3", isPilotPage: false, rvIosMid: 1.25, androidRatio: 0.66, q1DropPct: -14, q4LiftPct: 15, notesEn: "Fast-growing Tier-3 Android volume market.", notesZh: "南亚 T3 增长流量市场。", pitfallsEn: [], pitfallsZh: [] }
];

export const ECPM_BENCHMARKS_2027: CountryEcpmBenchmark[] = COUNTRY_SEEDS.map((seed) => {
  const ranges = makeRanges(seed.rvIosMid, seed.androidRatio);
  return {
    slug: seed.slug,
    code: seed.code,
    nameEn: seed.nameEn,
    nameZh: seed.nameZh,
    region: seed.region,
    tier: seed.tier,
    isPilotPage: seed.isPilotPage,
    usIndexPct: Math.round((seed.rvIosMid / US_BASE_RV) * 100),
    q1DropPct: seed.q1DropPct,
    q4LiftPct: seed.q4LiftPct,
    ios: ranges.ios,
    android: ranges.android,
    notesEn: seed.notesEn,
    notesZh: seed.notesZh,
    pitfallsEn: seed.pitfallsEn,
    pitfallsZh: seed.pitfallsZh
  };
}).sort((a, b) => b.ios.rewarded.mid - a.ios.rewarded.mid);

export const PILOT_COUNTRIES_2027 = ECPM_BENCHMARKS_2027.filter((c) => c.isPilotPage);

export function getCountryBenchmark(slug: string): CountryEcpmBenchmark | undefined {
  return ECPM_BENCHMARKS_2027.find((c) => c.slug === slug);
}

export const FORMAT_LABELS: Record<AdFormatKey, { en: string; zh: string }> = {
  rewarded: { en: "Rewarded Video", zh: "激励视频 (RV)" },
  interstitial: { en: "Interstitial", zh: "插屏广告" },
  appOpen: { en: "App Open", zh: "开屏广告" },
  native: { en: "Native", zh: "原生广告" },
  banner: { en: "Banner (320×50)", zh: "横幅广告 (Banner)" }
};
