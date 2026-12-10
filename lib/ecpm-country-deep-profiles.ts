export type CountryDeepProfile = {
  osShareEn: string;
  osShareZh: string;
  cpiRangeIos: string;
  cpiRangeAndroid: string;
  paybackNoteEn: string;
  paybackNoteZh: string;
  mediationStack: string[];
  mediationStrategyEn: string;
  mediationStrategyZh: string;
  regulationAndPrivacyEn: string;
  regulationAndPrivacyZh: string;
  localCalendarEn: { window: string; delta: string; detail: string }[];
  localCalendarZh: { window: string; delta: string; detail: string }[];
  playbookEn: string[];
  playbookZh: string[];
  uniqueFaqEn: { question: string; answer: string }[];
  uniqueFaqZh: { question: string; answer: string }[];
};

export const COUNTRY_DEEP_PROFILES_2027: Record<string, CountryDeepProfile> = {
  "united-states": {
    osShareEn: "~58% iOS / 42% Android (iOS drives 65%+ of US ad revenue for most casual games)",
    osShareZh: "iOS 约占 58%、Android 约占 42%（休闲游戏中 iOS 常贡献 65% 以上广告营收）",
    cpiRangeIos: "$2.20 – $5.50",
    cpiRangeAndroid: "$1.10 – $2.80",
    paybackNoteEn:
      "At $21.80 iOS rewarded eCPM, a pure-IAA casual game needs roughly 100–250 rewarded views (or mixed RV + interstitial ARPDAU of $0.18–$0.35) to recoup a $3.00 US iOS install within D30–D60.",
    paybackNoteZh:
      "按 iOS 激励视频 $21.80 中位 eCPM 计算，纯广告变现休闲游戏若要收回 $3.00 左右的美国 iOS 买量成本，通常需要把单用户 D30–D60 综合 ARPDAU 做到 $0.18–$0.35 以上。",
    mediationStack: ["AppLovin MAX", "Google AdMob", "Meta Audience Network", "Unity Ads", "Mintegral", "Liftoff (Vungle)", "DT Exchange"],
    mediationStrategyEn:
      "Run real-time bidding as the primary auction spine with AppLovin, AdMob, Meta, Liftoff, and Unity competing simultaneously. Only keep 2–3 high-CPM waterfall floor instances above $30–$45 for first-impression rewarded slots where auction density justifies latency.",
    mediationStrategyZh:
      "以 AppLovin、AdMob、Meta、Liftoff 与 Unity 的实时竞价（Bidding）为主干；仅在首展激励视频位保留 2–3 层 $30–$45 以上的高价 Waterfall 兜底分层，避免过多传统分层拖慢请求延迟。",
    regulationAndPrivacyEn:
      "ATT opt-in timing on iOS 18+ and SKAdNetwork 4.0 conversion value schemas dominate US iOS bid pricing. State privacy laws (CPRA in California plus Virginia/Colorado/Texas opt-out signals) require passing IAB US National/GPP strings cleanly.",
    regulationAndPrivacyZh:
      "美国 iOS 端出价高度依赖 ATT 授权引导与 SKAdNetwork 4.0 转化值回传；合规侧需确保加州 CPRA 及美东多州隐私信号（IAB GPP 字符串）正常透传给聚合 SDK。",
    localCalendarEn: [
      { window: "Jan 1–20", delta: "-29%", detail: "Post-holiday North American Q1 budget reset; brand and retail DSPs pause before Q1 performance flights resume." },
      { window: "Feb Super Bowl & Tax Refund", delta: "-10% to 0%", detail: "Sports betting, fintech, and tax-prep apps ramp US mobile bids in February and March." },
      { window: "Aug–Sep Back-to-School", delta: "+6% to +10%", detail: "US retail and back-to-college spend lifts interstitial and banner clearing prices ahead of Q4." },
      { window: "Nov BFCM – Dec 25", delta: "+34%", detail: "Thanksgiving, Black Friday, Cyber Monday, and Christmas gifting drive peak annual US auctions." }
    ],
    localCalendarZh: [
      { window: "1 月 1–20 日", delta: "-29%", detail: "北美圣诞后 Q1 预算重置，品牌与电商 DSP 集中停投，1 月下旬起逐步回暖。" },
      { window: "2–3 月超级碗与退税季", delta: "-10% 至 0%", detail: "体育竞猜、金融科技与报税类广告主加码美国移动竞价，带动早春修复。" },
      { window: "8–9 月返校季", delta: "+6% 至 +10%", detail: "北美返校零售预算提前启动，插屏与横幅填充单价在 Q4 前率先抬升。" },
      { window: "11 月黑五至圣诞", delta: "+34%", detail: "感恩节、黑五、网一与圣诞购物季把美国竞价推至全年最高峰。" }
    ],
    playbookEn: [
      "Split US traffic into a dedicated mediation group so Tier-3 installs never distort US price floors or bidding analytics.",
      "Benchmark first-impression Rewarded Video eCPM separately from 5th+ session impressions — US auction decay after impression #3 is steep.",
      "Keep at least 35–45 SKAdNetwork IDs updated in Info.plist so high-paying US gaming DSPs can attribute and bid at full value."
    ],
    playbookZh: [
      "务必将美国单独拆成独立聚合分组（Mediation Group），绝不与 T2/T3 国家共用底价策略。",
      "把首展激励视频与第 4–5 次深度展示分开监控——美国用户在第 3 次展示后的出价衰减曲线非常陡峭。",
      "定期同步 Info.plist 中的 35–45 个核心 SKAdNetwork ID，确保头部美国买量 DSP 能完整归因并给出高价。"
    ],
    uniqueFaqEn: [
      {
        question: "Why does US iOS Rewarded Video eCPM drop more steeply in January than APAC markets?",
        answer: "US mobile ad demand has the highest share of Q4 retail, gifting, and fiscal-year-end brand budgets. When December 26–January 15 resets hit, fewer brand DSPs compete in the auction, pulling US eCPMs down 25%–35% before stabilizing in February."
      },
      {
        question: "How many ad networks should I mediate in the United States?",
        answer: "Most indie studios see diminishing returns past 6–8 active bidders in the US. Prioritizing AppLovin, Google AdMob, Meta, Liftoff (Vungle), Unity Ads, and Mintegral captures over 90% of competitive US clearing prices while keeping app size and ANR risk low."
      }
    ],
    uniqueFaqZh: [
      {
        question: "为什么美国 1 月的 eCPM 跌幅往往比日韩或东南亚更剧烈？",
        answer: "美国市场 Q4 电商、礼品与年末品牌预算占比全网最高。12 月 26 日至 1 月中旬品牌 DSP 集中清零重置，导致竞价密度瞬间下滑 25%–35%，通常要等到 2 月中旬才明显企稳。"
      },
      {
        question: "美国市场接入多少家广告网络性价比最高？",
        answer: "中小团队在美国接入 6–8 家头部竞价源即可覆盖 90% 以上高价需求：优先 AppLovin、AdMob、Meta、Liftoff (Vungle)、Unity Ads 与 Mintegral，过多长尾 SDK 反而会拉高包体与崩溃率。"
      }
    ]
  },
  japan: {
    osShareEn: "~68% iOS / 32% Android (highest iOS dominance among major Asian gaming economies)",
    osShareZh: "iOS 约占 68%、Android 约占 32%（亚洲主要手游市场中 iOS 占比最高）",
    cpiRangeIos: "$2.00 – $4.80",
    cpiRangeAndroid: "$1.20 – $3.00",
    paybackNoteEn:
      "Japanese gamers combine top-tier rewarded video completion (>92%) with strong hybrid-casual IAP propensity. Even moderate ad frequency (2.0–2.8 impressions/DAU) yields $0.09–$0.16 pure ad ARPDAU on iOS.",
    paybackNoteZh:
      "日本玩家激励视频完播率常超 92% 且混合内购意愿强，即便将频次控制在人均 2.0–2.8 次展示，iOS 纯广告 ARPDAU 也常可达 $0.09–$0.16。",
    mediationStack: ["AppLovin MAX", "Google AdMob", "Pangle", "Unity Ads", "Mintegral", "Liftoff (Vungle)", "Meta Audience Network"],
    mediationStrategyEn:
      "Do not rely on AdMob alone in Japan. Pairing AppLovin MAX or TopOn with Pangle, Mintegral, and Unity Ads injects fierce local RPG/anime/manga advertiser demand that frequently outbids Google on rewarded slots.",
    mediationStrategyZh:
      "日本切忌只接 AdMob 单源：在 AppLovin MAX 或 TopOn 中叠接 Pangle、Mintegral 与 Unity Ads，能引入大量日本本土二次元/RPG/漫画 App 买量预算，在激励位经常反超 Google 出价。",
    regulationAndPrivacyEn:
      "Japan's APPI privacy law is less restrictive on CMP prompts than EU GDPR, so consent rates stay high, but App Store review scrutiny and Japanese consumer-trust norms heavily penalize deceptive close buttons or fake-reward ad prompts.",
    regulationAndPrivacyZh:
      "日本 APPI 隐私法对弹窗拦截较欧洲温和，同意率普遍较高；但日本玩家对误触关闭按钮或过度强插屏极其反感，极易引发一星差评并拖垮自然留存。",
    localCalendarEn: [
      { window: "Jan 1–10 Oshogatsu", delta: "-22%", detail: "New Year holiday gaming spikes briefly before mid-January advertiser lull sets in." },
      { window: "Mar 15–31 Fiscal Year End", delta: "+12% to +18%", detail: "Japanese corporate fiscal year closes March 31, creating an unspent-budget surge followed by an April 1–10 dip." },
      { window: "Late Apr – May Golden Week", delta: "+8% to +12%", detail: "National Golden Week travel and gaming promos lift mobile engagement and local app-install bids." },
      { window: "Nov–Dec Year-End & Winter Bonus", delta: "+24%", detail: "Winter bonus season, Christmas, and New Year gacha campaigns push Q4 Japanese auctions higher." }
    ],
    localCalendarZh: [
      { window: "1 月上旬正月档期", delta: "-22%", detail: "元旦新年假期活跃高企，但 1 月中旬随全球与本土预算调整出现回落。" },
      { window: "3 月下旬财年末冲刺", delta: "+12% 至 +18%", detail: "日本企业 3 月 31 日财年结账集中花完剩余预算，形成独有的 3 月冲高与 4 月初跳水。" },
      { window: "4 月底–5 月黄金周", delta: "+8% 至 +12%", detail: "黄金周长假期间手游活跃与本土应用拉新预算同步走强。" },
      { window: "11–12 月年终奖与圣诞档", delta: "+24%", detail: "冬季奖金季与年末重度游戏抽卡大促推升 Q4 日本整体 eCPM。" }
    ],
    playbookEn: [
      "Design rewarded video placements around gacha tickets, stamina refills, or hint unlocks rather than forced interstitials every 60 seconds.",
      "When Japanese eCPM drops sharply on April 1–7, verify fiscal-year rollover before changing any waterfall floors.",
      "Enable Pangle bidding on both iOS and Android — Pangle has unusually deep direct manga, e-commerce, and gaming spend in Japan."
    ],
    playbookZh: [
      "把广告变现重心放在抽卡券、体力恢复、提示解锁等高意愿激励视频点位，而非每 60 秒强弹插屏。",
      "若 4 月 1–7 日发现日本区 eCPM 突然回落，优先确认为日本财年切换，不要误判为版本 Bug。",
      "务必在双端开启 Pangle 竞价，Pangle 在日本漫画、电商与本土手游广告主库深度极具优势。"
    ],
    uniqueFaqEn: [
      {
        question: "Why does Japan eCPM spike in late March and dip in early April?",
        answer: "Most Japanese enterprises close their fiscal year on March 31. Marketing teams exhaust remaining annual ad budgets in the final two weeks of March and reset campaigns on April 1, producing a sharp fiscal-cliff swing unique to Japan."
      },
      {
        question: "Is Pangle worth adding for Japanese mobile games in 2027?",
        answer: "Yes. Pangle carries massive Japanese manga, casual game, and local e-commerce demand. Adding Pangle bidding alongside AdMob and AppLovin commonly increases Japanese rewarded eCPM by 10%–20%."
      }
    ],
    uniqueFaqZh: [
      {
        question: "为什么日本区 eCPM 经常在 3 月底大涨、4 月初突然下跌？",
        answer: "日本企业财年普遍截止于 3 月 31 日，3 月下半月广告主会集中突击花完年度预算，4 月 1 日新财年开启后预算重新审批，造成日本独有的 3 月峰值与 4 月初回调。"
      },
      {
        question: "出海日本有必要在 AdMob 外加接 Pangle 吗？",
        answer: "非常有必要。Pangle 在日本掌握大量漫画 App、本地电商和手游直客预算，与 AdMob 和 AppLovin 混竞通常能把日本区激励视频 eCPM 拉升 10%–20%。"
      }
    ]
  },
  "united-kingdom": {
    osShareEn: "~54% iOS / 46% Android (balanced Western Tier-1 split with strong iOS monetization premium)",
    osShareZh: "iOS 约占 54%、Android 约占 46%（欧美典型均衡结构，iOS 溢价显著）",
    cpiRangeIos: "$1.80 – $4.20",
    cpiRangeAndroid: "$0.90 – $2.20",
    paybackNoteEn:
      "UK CPIs typically run 20%–30% cheaper than US CPIs while UK eCPMs sit around 76% of US levels, often giving indie apps a healthier ROAS payback ratio in Great Britain than in saturated US auctions.",
    paybackNoteZh:
      "英国买量 CPI 通常比美国便宜 20%–30%，而 eCPM 可达美国的 76% 左右，中小团队在英国的广告回本周期有时反而优于高度内卷的美国本土。",
    mediationStack: ["Google AdMob (UMP)", "AppLovin MAX", "Meta Audience Network", "Unity Ads", "Liftoff (Vungle)", "BidMachine", "Mintegral"],
    mediationStrategyEn:
      "Make consent rate optimization part of mediation itself: if your Google UMP / IAB TCF v2.2 banner drops below 65% consent in the UK, even adding 5 new networks won't recover personalized bid losses.",
    mediationStrategyZh:
      "在英国做聚合优化，必须把 CMP 同意率当成第一核心指标：若 Google UMP / IAB TCF v2.2 同意率低于 65%，就算再多接 5 家广告源也救不回非个性化广告的折价损失。",
    regulationAndPrivacyEn:
      "UK GDPR (ICO) plus Google's mandatory certified CMP requirement (TCF v2.2) strictly enforce valid TC strings for AdMob, Ad Manager, and European DSPs. Missing or malformed TC strings trigger near-zero AdMob fill.",
    regulationAndPrivacyZh:
      "受英国 UK GDPR（ICO）与 Google 强制认证 CMP（TCF v2.2）约束，若 TC 字符串缺失、过期或报错，AdMob 与欧洲 DSP 会直接拒填或退回极低价非个性化广告。",
    localCalendarEn: [
      { window: "Dec 26 Boxing Day – Jan 20", delta: "-28%", detail: "Brief Boxing Day retail pulse followed by steep post-holiday Q1 spend contraction." },
      { window: "Apr Easter & Spring Bank Holidays", delta: "-4% to +2%", detail: "School half-term and Easter breaks shift session peaks while eCPMs hold steady." },
      { window: "Jul–Aug Summer Travel", delta: "+2% to +5%", detail: "Mid-year travel, sports, and retail apps maintain solid UK bid competition." },
      { window: "Nov Black Friday – Dec 24", delta: "+30%", detail: "UK Black Friday adoption plus Christmas gifting drives strong Q4 clearing prices." }
    ],
    localCalendarZh: [
      { window: "12 月 26 日节礼日至 1 月 20 日", delta: "-28%", detail: "节礼日短暂冲量后，1 月进入与北美同步的深幅预算重置。" },
      { window: "4 月复活节与春季假期", delta: "-4% 至 +2%", detail: "假期活跃时段变化，整体 eCPM 保持平稳基准。" },
      { window: "7–8 月暑期档", delta: "+2% 至 +5%", detail: "旅游、体育与零售类预算稳定托底英国程序化出价。" },
      { window: "11 月黑五至圣诞", delta: "+30%", detail: "英国黑五渗透率极高，叠加圣诞礼品预算推高 Q4 全年峰值。" }
    ],
    playbookEn: [
      "Audit your UMP consent opt-in rate monthly in Google AdMob Privacy & Messaging — a jump from 55% to 80% consent often lifts UK revenue 18%–28%.",
      "Compare GB alongside DE and FR whenever European match rate dips to isolate a CMP/TCF SDK regression from single-country demand noise.",
      "Keep UK in a Tier-1 Europe/English mediation group with GBP-sensitive brand bidders enabled."
    ],
    playbookZh: [
      "每月检查 AdMob 隐私与消息后台的 UMP 同意率——把英国同意率从 55% 优化到 80% 常可带来 18%–28% 营收回升。",
      "英欧区匹配率下跌时，务必把英国、德国、法国三曲线并排对照，快速区分是 CMP 故障还是单国波动。",
      "把英国归入英语/西欧 T1 分组，确保欧洲品牌 DSP 在 app-ads.txt 中完整授权。"
    ],
    uniqueFaqEn: [
      {
        question: "Why did my UK AdMob match rate plunge while US traffic stayed completely normal?",
        answer: "Almost always a Google-certified CMP / IAB TCF v2.2 issue. Google blocks personalized and often even limited ads in the UK and EEA when a TC string fails validation or when your UMP SDK wasn't updated."
      },
      {
        question: "Should I test soft launches in the UK before scaling into the US?",
        answer: "Yes. UK English creatives transfer directly to the US, CPIs are 20%–30% lower, and UK ad ARPDAU gives a clean directional proxy (roughly 0.75× US levels) once CMP consent is configured properly."
      }
    ],
    uniqueFaqZh: [
      {
        question: "为什么英国和欧洲的 AdMob 匹配率暴跌，但美国区纹丝不动？",
        answer: "90% 以上是 Google 认证 CMP / IAB TCF v2.2 隐私弹窗故障（如 TC 字符串校验失败、版本过期或未正确触发 UMP），导致 Google 限制英欧区填充。"
      },
      {
        question: "出海欧美前适合先拿英国做测试市场吗？",
        answer: "非常适合。英语素材可无缝复用，英国买量 CPI 比美国低 20%–30%，只要配好 CMP 弹窗，英国广告 ARPDAU（约为美国的 0.75 倍）能非常准确地推演美国模型。"
      }
    ]
  },
  canada: {
    osShareEn: "~57% iOS / 43% Android (nearly identical OS composition to the United States)",
    osShareZh: "iOS 约占 57%、Android 约占 43%（双端结构几乎与美国完全一致）",
    cpiRangeIos: "$1.70 – $3.90",
    cpiRangeAndroid: "$0.85 – $2.00",
    paybackNoteEn:
      "Canada is the gold-standard North American soft-launch proxy: expect ~78% of US eCPM at ~65%–75% of US CPI, giving clean retention and ad-LTV calibration before committing big US budgets.",
    paybackNoteZh:
      "加拿大是北美公认的最佳软启动测试区：eCPM 约为美国的 78%，但买量 CPI 仅为美国的 65%–75%，非常适合在重仓美国前校准留存与广告 LTV。",
    mediationStack: ["AppLovin MAX", "Google AdMob", "Meta Audience Network", "Unity Ads", "Liftoff (Vungle)", "Mintegral"],
    mediationStrategyEn:
      "Use pure bidding (AppLovin + AdMob + Meta + Unity + Liftoff) rather than dense manual waterfalls in Canada — smaller total daily impressions make granular waterfall floors statistically noisy.",
    mediationStrategyZh:
      "加拿大总样本量远小于美国，过多精细手动 Waterfall 底价会产生巨大统计噪声，建议采用纯 Bidding 实时竞价为主的简洁结构。",
    regulationAndPrivacyEn:
      "Canada operates under PIPEDA (not EU GDPR), so TCF v2.2 blocking does not apply; however, iOS ATT opt-in rates closely mirror the US (~25%–38%) and Quebec requires French UI consideration for local stores.",
    regulationAndPrivacyZh:
      "加拿大适用 PIPEDA 隐私框架，不受欧盟 TCF 强制阻断，但 iOS ATT 授权率与美国接近（约 25%–38%），且魁北克省对法语本地化有一定要求。",
    localCalendarEn: [
      { window: "Jan 1–20", delta: "-27%", detail: "North American post-holiday reset tracks US pullback almost day-for-day." },
      { window: "Feb–Apr Winter Engagement", delta: "-5% to 0%", detail: "Cold winter indoor playtime keeps Canadian daily ad impressions per DAU resilient." },
      { window: "Oct Canadian Thanksgiving", delta: "+8% to +12%", detail: "Earlier Thanksgiving (second Monday of October) kicks off Q4 retail budgets sooner than many expect." },
      { window: "Nov BFCM – Dec 26 Boxing Day", delta: "+31%", detail: "Combined US-style Black Friday plus strong Canadian Boxing Day promotions sustain late-December highs." }
    ],
    localCalendarZh: [
      { window: "1 月 1–20 日", delta: "-27%", detail: "随北美大盘同步进入圣诞后预算清零期，走势几乎与美国逐日一致。" },
      { window: "2–4 月冬季室内活跃期", delta: "-5% 至 0%", detail: "漫长冬季推高玩家居家时长，人均广告展示次数保持韧性。" },
      { window: "10 月加拿大感恩节", delta: "+8% 至 +12%", detail: "加拿大感恩节在 10 月第二个周一，比美国更早点燃 Q4 零售竞价。" },
      { window: "11 月黑五至 12 月节礼日", delta: "+31%", detail: "黑五叠加加拿大传统节礼日大促，把高价行情一直延续到 12 月底。" }
    ],
    playbookEn: [
      "Always evaluate Canadian eCPM on 7-day or 14-day rolling windows — single-day swings of ±18% are normal below 50k daily impressions.",
      "Multiply soft-launch Canadian Ad ARPDAU by 1.25×–1.32× to build a realistic US launch forecast.",
      "Avoid grouping Canada with Tier-2 LATAM countries inside mediation; pair CA with AU/NZ or keep it alongside US with automated bidding."
    ],
    playbookZh: [
      "加拿大单日展示量低于 5 万时，单日 ±18% 波动属正常噪声，务必按 7 天或 14 天滚动窗口评估。",
      "拿加拿大软启动测出的广告 ARPDAU 乘以 1.25×–1.32×，即可得出较靠谱的美国正式上线预期。",
      "切忌把加拿大与拉美混在同一个美洲分组里调底价，应归入 T1 英语组或纯自动竞价。"
    ],
    uniqueFaqEn: [
      {
        question: "How accurately does Canadian eCPM predict US eCPM during a game soft launch?",
        answer: "Very accurately for relative format behavior. Canadian rewarded and interstitial eCPMs track at roughly 76%–80% of US rates across both iOS and Android, making a 1.28× multiplier a solid rule of thumb when projecting US ad revenue."
      },
      {
        question: "Why does my Canada eCPM fluctuate wildly day to day?",
        answer: "Canada's population is roughly 12% of the US, so smaller impression samples are easily swayed by one or two performance advertisers pausing campaigns. Switch your comparison window from 1 day to 7 days."
      }
    ],
    uniqueFaqZh: [
      {
        question: "在加拿大软启动测出来的 eCPM，推算到美国准不准？",
        answer: "参考度极高。加拿大双端激励与插屏单价常年稳定在美国的 76%–80% 区间，一般直接按 1.25×–1.32× 推算美国广告收益误差很小。"
      },
      {
        question: "为什么我后台加拿大单日 eCPM 经常大起大落？",
        answer: "加拿大人口体量仅为美国的约 1/8，单日展示基数偏小时，一两个大广告主停投就会导致单日曲线剧烈抖动，排查时应切到 7 天对比窗口。"
      }
    ]
  },
  australia: {
    osShareEn: "~60% iOS / 40% Android (strong iOS wealth skew comparable to US & Japan)",
    osShareZh: "iOS 约占 60%、Android 约占 40%（高净值 iOS 占比直逼美日）",
    cpiRangeIos: "$1.85 – $4.30",
    cpiRangeAndroid: "$0.95 – $2.30",
    paybackNoteEn:
      "Australia delivers $17.20 iOS rewarded eCPM (79% of US) alongside high gaming retention and IAP spending, making AU + CA + GB the premier Tier-1 soft-launch triad.",
    paybackNoteZh:
      "澳大利亚 iOS 激励视频中位达 $17.20（美国的 79%），兼具极佳的留存与付费能力，与加拿大、英国并称欧美出海 T1 软启动三剑客。",
    mediationStack: ["AppLovin MAX", "Google AdMob", "Meta Audience Network", "Unity Ads", "Liftoff (Vungle)", "Mintegral"],
    mediationStrategyEn:
      "Prioritize iOS header bidding stability (AppLovin + AdMob + Meta + Liftoff) and clean SKAdNetwork setups. Avoid over-segmenting AU Android waterfalls due to modest total daily volume.",
    mediationStrategyZh:
      "重点保障 iOS 端 Bidding 竞价稳定与 SKAdNetwork 列表完整；澳洲 Android 总展示盘子适中，避免人为切太多手动 Waterfall 阶梯。",
    regulationAndPrivacyEn:
      "Australian Privacy Principles (APP) do not impose EU TCF blocking, so match rates stay naturally high (85%–94%), while iOS ATT prompt optimization drives the biggest uplift in auction CPM.",
    regulationAndPrivacyZh:
      "澳大利亚无欧盟式 TCF 强阻断，自然匹配率通常维持在 85%–94% 高位，提升营收的关键在于优化 iOS ATT 弹窗时机与完播率。",
    localCalendarEn: [
      { window: "Jan Summer School Holidays", delta: "-26%", detail: "Southern Hemisphere summer break keeps playtime brisk even as global Q1 budgets reset." },
      { window: "Jun EOFY (End of Financial Year)", delta: "+9% to +14%", detail: "Australia's June 30 fiscal year end sparks major EOFY retail, auto, and fintech ad campaigns." },
      { window: "Sep–Oct Spring Ramp", delta: "+5% to +8%", detail: "Footy finals and spring retail rebuild auction competition ahead of November sales." },
      { window: "Nov Click Frenzy & Black Friday – Dec", delta: "+29%", detail: "Click Frenzy, Black Friday, and pre-Christmas summer gifting mark Australia's annual peak." }
    ],
    localCalendarZh: [
      { window: "1 月南半球暑假", delta: "-26%", detail: "受全球 Q1 预算重置影响单价回落，但南半球暑假让玩家日活与展示量保持韧性。" },
      { window: "6 月 EOFY 财年末大促", delta: "+9% 至 +14%", detail: "澳大利亚 6 月 30 日财年结束，全澳 EOFY 零售与金融大促形成独特的 6 月小高峰。" },
      { window: "9–10 月春季回暖", delta: "+5% 至 +8%", detail: "体育决赛季与春季消费带动竞价逐步抬升。" },
      { window: "11 月黑五与 Click Frenzy 至 12 月", delta: "+29%", detail: "本土 Click Frenzy 叠加黑五与圣诞消费把澳洲单价推向全年顶点。" }
    ],
    playbookEn: [
      "Remember UTC+10/+11 timezone alignment: when comparing AdMob (PST) vs MAX (UTC) dashboards for Australia, shift dates by 1 day before diagnosing anomalies.",
      "Capitalize on Australia's unique June EOFY retail surge — don't mistake a July 1 dip for a broken SDK release.",
      "Keep rewarded video frequency clean; Australian players monetize best when ads complement rather than interrupt gameplay."
    ],
    playbookZh: [
      "注意澳东 UTC+10/+11 时区与 AdMob（美西时间）相差高达 17–18 小时，跨平台对数时需先对齐日期边界。",
      "留意澳大利亚独有的 6 月 EOFY 财年大促，7 月初出现小幅回调属正常预算周期。",
      "澳洲玩家付费与广告容忍度均衡，优先打磨激励视频与开屏点位，避免激进插屏伤留存。"
    ],
    uniqueFaqEn: [
      {
        question: "Why does Australia often see a mini eCPM spike in June?",
        answer: "Australia's financial year ends on June 30, triggering nationwide EOFY (End of Financial Year) retail, electronics, and finance advertising campaigns that lift mobile auction prices throughout June."
      },
      {
        question: "Why do my AdMob and AppLovin MAX daily charts disagree for Australia?",
        answer: "Timezone boundaries. Australia (UTC+10/+11) is 17–18 hours ahead of Pacific Standard Time (AdMob default), meaning peak Sydney evening traffic lands on a different reporting date across PST vs UTC dashboards."
      }
    ],
    uniqueFaqZh: [
      {
        question: "为什么澳大利亚在 6 月经常出现一波逆势 eCPM 上涨？",
        answer: "澳大利亚财年截止于 6 月 30 日，全澳 6 月会集中爆发 EOFY（财年末）零售、数码与金融大促，明显拉高移动端竞价。"
      },
      {
        question: "为什么 AdMob 和 MAX 后台看澳大利亚单日数据经常错开一天？",
        answer: "时区错位导致。澳洲东岸（UTC+10/+11）比 AdMob 默认的美西时间快 17–18 小时，悉尼晚间高峰在两套报表里会被切分到相邻两天。"
      }
    ]
  },
  germany: {
    osShareEn: "~36% iOS / 64% Android (Android-majority Western European powerhouse)",
    osShareZh: "iOS 约占 36%、Android 约占 64%（Android 占优的欧洲大陆第一大广告市场）",
    cpiRangeIos: "$1.60 – $3.60",
    cpiRangeAndroid: "$0.75 – $1.85",
    paybackNoteEn:
      "Germany offers deep Android scale at $11.84 rewarded midpoint alongside lower Android CPIs than the US, making Android-first puzzle, strategy, and utility apps highly profitable when GDPR consent is well-optimized.",
    paybackNoteZh:
      "德国 Android 端规模庞大且激励视频中位达 $11.84，买量成本显著低于美国，只要做好 GDPR 合规弹窗，Android 益智/策略/工具类应用很容易跑出正 ROI。",
    mediationStack: ["Google AdMob (UMP)", "AppLovin MAX", "Meta Audience Network", "Unity Ads", "Mintegral", "Liftoff (Vungle)", "BidMachine"],
    mediationStrategyEn:
      "Balance Android and iOS bidding stacks equally — unlike the US where iOS dominates revenue, Germany's 64% Android footprint means Android bidding latency and TCF v2.2 consent directly dictate total revenue.",
    mediationStrategyZh:
      "与美国重 iOS 不同，德国 64% 流量来自 Android，必须同等重兵优化 Android 端 Bidding 竞价与 UMP/TCF v2.2 同意率。",
    regulationAndPrivacyEn:
      "German users exhibit the highest GDPR 'Reject All' rates in Europe. A clumsy or overly aggressive consent dialog can slash personalized traffic to <45%, cutting German eCPM by 30%+ overnight.",
    regulationAndPrivacyZh:
      "德国用户对隐私保护的敏感度居全欧之首，点击“全部拒绝”的比例远高于英美；合规且清晰的德语 CMP 引导文案对保住个性化高价竞价至关重要。",
    localCalendarEn: [
      { window: "Jan 1–20", delta: "-26%", detail: "Post-Weihnachten Q1 budget reset across DACH retail and performance advertisers." },
      { window: "May–Jun Public Holidays", delta: "-5% to 0%", detail: "Clustered Ascension/Pentecost holidays and outdoor weather soften weekday sessions briefly." },
      { window: "Aug Back-to-School & Gamescom", delta: "+4% to +8%", detail: "Staggered German state school restarts and gaming events lift late-summer demand." },
      { window: "Nov Black Week – Dec 24", delta: "+28%", detail: "Black Week, Cyber Monday, and Christmas shopping peak DACH mobile auctions." }
    ],
    localCalendarZh: [
      { window: "1 月 1–20 日", delta: "-26%", detail: "圣诞后德语区（DACH）零售与效果广告预算重置。" },
      { window: "5–6 月密集公共假期", delta: "-5% 至 0%", detail: "欧洲春季密集节假日叠加户外出行，工作日活跃小幅波动。" },
      { window: "8 月开学季与科隆展", delta: "+4% 至 +8%", detail: "各联邦州错峰开学叠加游戏营销预算，需求稳步回暖。" },
      { window: "11 月 Black Week 至圣诞", delta: "+28%", detail: "黑五周与圣诞礼季推高德语区全年最高竞价。" }
    ],
    playbookEn: [
      "Localize your GDPR / UMP consent explanation into natural German explaining how free access is funded by relevant ads.",
      "Always split Android vs iOS when auditing German eCPM — an Android UA push lowers blended Germany eCPM by 10%–15% mechanically.",
      "Check Bundesliga / UEFA match hours before panicking over sudden evening impression dips."
    ],
    playbookZh: [
      "将 GDPR / UMP 隐私弹窗文案做地道德语本地化，说明相关广告如何支撑免费体验，可有效提升同意率。",
      "德国 Android 占比高，复盘德国混合 eCPM 时必须先拆双端，防止 Android 买量起量被误判成掉价。",
      "欧冠、德甲等焦点赛事晚间时段会明显分流德国玩家展示量，此时 eCPM 通常保持稳定。"
    ],
    uniqueFaqEn: [
      {
        question: "Why is my German eCPM 30% lower than my UK eCPM even though both are Tier-1 Europe?",
        answer: "Two structural reasons: Germany has a much higher Android share (~64% vs ~46% in UK) and typically sees higher GDPR consent opt-out rates, which forces a larger share of impressions into lower-paying non-personalized auctions."
      },
      {
        question: "Does DACH (Germany, Austria, Switzerland) belong in one mediation group?",
        answer: "Switzerland ($18.60 iOS RV) pays noticeably more than Germany ($14.80) and Austria ($13.90). Pure bidding handles DACH cleanly together, but if you use manual floors, separate Switzerland from Germany."
      }
    ],
    uniqueFaqZh: [
      {
        question: "同属西欧 T1，为什么德国整体 eCPM 常常比英国低 20%–30%？",
        answer: "两大结构性原因：一是德国 Android 占比高达 64%（英国仅 46%），拉低了混合均价；二是德国用户拒绝 GDPR 个性化追踪的比例全欧最高，非个性化展示占比更大。"
      },
      {
        question: "德语区（德/奥/瑞）可以放在同一个聚合分组里吗？",
        answer: "纯 Bidding 竞价模式下可以合并；但如果设置手动底价，瑞士（iOS 激励 $18.60）单价明显高于德国（$14.80），建议把瑞士单独拆分。"
      }
    ]
  },
  "south-korea": {
    osShareEn: "~28% iOS / 72% Android (flagship Samsung Galaxy ecosystem keeps Android eCPM unusually high)",
    osShareZh: "iOS 约占 28%、Android 约占 72%（三星高端机主导，Android eCPM 含金量全网罕见）",
    cpiRangeIos: "$1.70 – $4.00",
    cpiRangeAndroid: "$1.10 – $2.80",
    paybackNoteEn:
      "South Korea is the rare Tier-1 country where Android ($13.10 RV midpoint, 84% of iOS) carries massive scale AND elite yield — Android gaming ad monetization is the main revenue engine here.",
    paybackNoteZh:
      "韩国是全球极少数 Android 兼具超大体量与超高单价（激励中位 $13.10，达 iOS 的 84%）的 T1 市场，Android 端是出海韩国的核心创收主力。",
    mediationStack: ["Google AdMob", "AppLovin MAX", "Unity Ads", "Pangle", "Mintegral", "Meta Audience Network", "Liftoff (Vungle)"],
    mediationStrategyEn:
      "Put your heaviest mediation engineering on Android: combine AdMob, AppLovin, Unity Ads, Pangle, and Mintegral bidding. Unity Ads and Pangle carry deep Korean mid-core and idle RPG advertiser budgets.",
    mediationStrategyZh:
      "把 70% 以上的聚合调优精力放在韩国 Android 端：AdMob + AppLovin + Unity Ads + Pangle + Mintegral 混竞最能吃满韩国本土 RPG/放置类重度买量预算。",
    regulationAndPrivacyEn:
      "PIPA compliance is straightforward compared to EU TCF, and Korean Android Google Play Services fill rates routinely exceed 92%. Watch Google Play Billing / Korean rating board compliance for games.",
    regulationAndPrivacyZh:
      "韩国 PIPA 隐私框架不拦截个性化广告请求，Google Play 生态 Android 填充率常超 92%；游戏出海需同步关注韩国游戏评级（GRAC）合规。",
    localCalendarEn: [
      { window: "Jan–Feb Seollal (Lunar New Year)", delta: "-21% then surge", detail: "Brief early-January dip rebounds strongly during Seollal holiday gaming promos." },
      { window: "May Family Month & Children's Day", delta: "+5% to +9%", detail: "May holiday cluster lifts casual gaming engagement and local brand spend." },
      { window: "Sep Chuseok (Korean Thanksgiving)", delta: "+10% to +15%", detail: "Major national holiday generates multi-day gaming peaks and local app-install competition." },
      { window: "Nov G-Star & Pepero Day – Dec", delta: "+22%", detail: "Korean gaming conference G-Star, 11.11 sales, and winter break drive peak Q4 yields." }
    ],
    localCalendarZh: [
      { window: "1–2 月春节（Seollal）", delta: "-21% 后反弹", detail: "1 月初短暂回调，进入韩国春节档后本土游戏买量迅速拉升。" },
      { window: "5 月家庭月与儿童节", delta: "+5% 至 +9%", detail: "韩国 5 月密集假期带动休闲与家庭类应用活跃及竞价走强。" },
      { window: "9 月秋夕（中秋长假）", delta: "+10% 至 +15%", detail: "秋夕是韩国全年最重要的手游活跃与广告投放节点之一。" },
      { window: "11 月 G-Star 游戏展至 12 月", delta: "+22%", detail: "G-Star 档期、11.11 与寒假大促共同支撑韩国 Q4 峰值。" }
    ],
    playbookEn: [
      "Never copy a US iOS-first optimization plan to Korea — 70%+ of Korean ad revenue typically comes from Android.",
      "Integrate Unity Ads and Pangle bidding to capture Korean MMORPG, idle RPG, and webtoon advertisers.",
      "Benchmark Seollal and Chuseok weeks against prior-year holiday windows rather than regular weekdays."
    ],
    playbookZh: [
      "切忌照搬欧美“重 iOS 轻 Android”的打法，韩国 70% 以上广告收入往往来自 Android 端。",
      "务必接入 Unity Ads 与 Pangle 竞价，充分承接韩国本土重度手游与网漫（Webtoon）的高价买量需求。",
      "复盘春节与秋夕期间波动时，应同比往年节假日而非普通工作日。"
    ],
    uniqueFaqEn: [
      {
        question: "Why is Android eCPM almost as high as iOS eCPM in South Korea?",
        answer: "South Korea has high penetration of flagship Samsung Galaxy devices and one of the world's highest Android mobile-game spending cultures. Advertisers bid aggressively on Android users, closing the Android-to-iOS gap to roughly 84%."
      },
      {
        question: "Which ad format performs best for Korean mobile games?",
        answer: "Rewarded Video leads by a wide margin ($13.10–$15.60 midpoints), especially when tied to progression boosts, idle multipliers, or extra dungeon entries."
      }
    ],
    uniqueFaqZh: [
      {
        question: "为什么韩国 Android 的 eCPM 几乎快追上 iOS 了？",
        answer: "韩国三星旗舰安卓机普及率极高，且韩国 Android 手游玩家的付费与留存价值位居全球前列，广告主对安卓端出价非常激进，双端差距缩小至约 84%。"
      },
      {
        question: "出海韩国哪种广告格式变现效率最高？",
        answer: "激励视频断层领先（双端中位 $13.10–$15.60），特别是绑定放置加速、副本门票、离线翻倍等核心数值点的激励位表现极佳。"
      }
    ]
  },
  france: {
    osShareEn: "~38% iOS / 62% Android (broad casual & hyper-casual mobile gaming base)",
    osShareZh: "iOS 约占 38%、Android 约占 62%（欧洲超休闲与混合休闲游戏核心大本营）",
    cpiRangeIos: "$1.40 – $3.30",
    cpiRangeAndroid: "$0.65 – $1.60",
    paybackNoteEn:
      "France is a classic European hybrid-casual scale market: lower CPIs than UK/US combined with $13.40 iOS / $10.45 Android rewarded midpoints allow fast ad-driven scale when French CMP consent is tuned.",
    paybackNoteZh:
      "法国是典型的欧洲混合休闲扩量市场：买量成本低于英美，叠加 iOS $13.40 / Android $10.45 激励中位单价，做好法语 CMP 授权后很容易跑通纯广告或混变回本。",
    mediationStack: ["Google AdMob (UMP)", "AppLovin MAX", "Meta Audience Network", "Unity Ads", "Mintegral", "Liftoff (Vungle)", "Ogury / BidMachine"],
    mediationStrategyEn:
      "Combine AdMob, AppLovin, Meta, and Unity with European-strong bidders (Mintegral, Liftoff, BidMachine) and verify every reseller line in app-ads.txt so French brand DSPs aren't filtered out.",
    mediationStrategyZh:
      "采用 AdMob + AppLovin + Meta + Unity 搭配 Mintegral/Liftoff/BidMachine，并确保 app-ads.txt 完整覆盖欧洲 DSP 代理行，避免丢失法国品牌竞价。",
    regulationAndPrivacyEn:
      "France's CNIL enforces some of Europe's strictest cookie/SDK consent parity rules ('Refuse All' must be as easy as 'Accept All'). Monitor consent-granted vs consent-denied cohorts separately.",
    regulationAndPrivacyZh:
      "法国数据监管机构 CNIL 执法极严，要求“全部拒绝”按钮与“全部同意”同等醒目；排查法国掉量时，务必把已授权与未授权两批流量拆开看单价。",
    localCalendarEn: [
      { window: "Jan Soldes d'Hiver", delta: "-25%", detail: "Winter sales cushion early January slightly, though overall Q1 reset still trims eCPM." },
      { window: "Apr–May Ponts (Long Weekends)", delta: "-4% to 0%", detail: "May bridge holidays reshape daily peak hours across France." },
      { window: "Aug Grandes Vacances", delta: "-8% to -3%", detail: "France's nationwide August summer shutdown temporarily softens daytime B2C brand bids." },
      { window: "Nov Black Friday – Dec Noël", delta: "+26%", detail: "Black Friday and Christmas shopping drive peak Q4 French auctions." }
    ],
    localCalendarZh: [
      { window: "1 月冬季打折季（Soldes）", delta: "-25%", detail: "法国冬季法定打折季对 1 月有一定缓冲，但整体仍随 Q1 重置回落。" },
      { window: "5 月连休假期", delta: "-4% 至 0%", detail: "5 月密集调休假期会改变工作日与周末活跃分布。" },
      { window: "8 月全国暑期长假", delta: "-8% 至 -3%", detail: "法国特有的 8 月全民休假潮会造成品牌预算与工作日需求短暂走软。" },
      { window: "11 月黑五至圣诞 Noël", delta: "+26%", detail: "黑五与圣诞采购季带来法国全年最高竞价水位。" }
    ],
    playbookEn: [
      "Separate consented vs non-consented French traffic in BI — a sudden drop in CNIL consent rate masquerades as a general eCPM crash.",
      "Translate store listing and rewarded ad prompts into natural French; English-only UI loses casual retention quickly in France.",
      "Account for France's August holiday lull before making mediation changes in late summer."
    ],
    playbookZh: [
      "在 BI 或聚合后台拆分“已同意追踪”与“拒绝追踪”两批法国流量，避免把 CNIL 同意率波动误诊为全盘掉价。",
      "务必将商店页与激励视频引导文案做好法语本地化，纯英文界面在法国休闲市场留存折损明显。",
      "8 月法国暑期长假出现轻度回调属季节常态，勿盲目动底价。"
    ],
    uniqueFaqEn: [
      {
        question: "Why does French mobile ad eCPM sometimes dip in August?",
        answer: "August is France's traditional nationwide holiday month (Grandes Vacances). Many local brands pause or taper campaigns and consumer routines shift outdoors, creating a temporary late-summer dip before September back-to-school (La Rentrée) rebounds."
      },
      {
        question: "How much does CNIL consent opt-out cut French eCPM?",
        answer: "Non-consented EU/French impressions commonly clear 35%–55% below consented personalized impressions because major behavioral DSPs cannot bid with user-level targeting."
      }
    ],
    uniqueFaqZh: [
      {
        question: "为什么法国区的 eCPM 在 8 月经常莫名走低？",
        answer: "8 月是法国传统的全国暑期休假月（Grandes Vacances），本地品牌预算阶段性收缩、用户作息外移，通常到 9 月开学季（La Rentrée）就会迅速回弹。"
      },
      {
        question: "法国 CNIL 拒绝追踪对单价的杀伤力有多大？",
        answer: "未授权个性化追踪的法欧区展示，其 eCPM 通常比已授权展示低 35%–55%，因为头部效果 DSP 无法基于用户画像出高价。"
      }
    ]
  },
  taiwan: {
    osShareEn: "~52% iOS / 48% Android (high-ARPU Traditional Chinese market bridging Tier 1 & Tier 2)",
    osShareZh: "iOS 约占 52%、Android 约占 48%（华语出海客单价与变现 ROI 最高的标杆区）",
    cpiRangeIos: "$1.10 – $2.60",
    cpiRangeAndroid: "$0.65 – $1.60",
    paybackNoteEn:
      "Taiwan combines modest CPIs with $10.60 iOS / $8.48 Android rewarded eCPMs and strong hybrid IAP willingness — making it the #1 first-wave launch market for Chinese and APAC studios.",
    paybackNoteZh:
      "中国台湾兼具适中买量成本与 iOS $10.60 / Android $8.48 的优质激励单价，加上玩家极强的内购+看广告双重意愿，是华语出海手游首选的第一站试金石。",
    mediationStack: ["TopOn / AppLovin MAX", "Google AdMob", "Pangle", "Mintegral", "Meta Audience Network", "Unity Ads"],
    mediationStrategyEn:
      "Taiwan rewards Asian + Western bidding synergy: running AdMob, Pangle, Mintegral, AppLovin, and Meta together via MAX or TopOn typically lifts eCPM 15%–25% over AdMob alone.",
    mediationStrategyZh:
      "台湾市场最吃“东西方竞价融合”红利：用 TopOn 或 AppLovin MAX 把 AdMob、Pangle、Mintegral、Meta 与 AppLovin 放在一起竞价，通常比单接 AdMob 高出 15%–25%。",
    regulationAndPrivacyEn:
      "No EU-style TCF consent friction; clean Traditional Chinese localization (not Simplified Chinese!) is essential for both App Store conversion and rewarded video click/opt-in performance.",
    regulationAndPrivacyZh:
      "无欧盟式 CMP 阻断，填充率稳健；但**必须做地道繁体中文与台湾用语本地化**（切忌直出简体中文），否则留存与激励观看率会明显下滑。",
    localCalendarEn: [
      { window: "Jan–Feb Lunar New Year", delta: "-19% then +15%", detail: "Western Jan 1 reset is mild in Taiwan; Lunar New Year red-envelope gaming surge drives strong Q1 recovery." },
      { window: "Apr–Jun Spring & Dragon Boat", delta: "Baseline", detail: "Steady gaming UA competition from mainland China, Korea, and local publishers." },
      { window: "Jul–Aug Summer Vacation", delta: "+8% to +12%", detail: "Student summer break spikes daily sessions and casual/RPG install bids." },
      { window: "Nov 11.11 – Dec Year-End", delta: "+21%", detail: "Double 11 e-commerce (Shopee/Momo) and year-end game launches lift Q4 eCPMs." }
    ],
    localCalendarZh: [
      { window: "1–2 月农历春节档", delta: "-19% 后强劲反弹", detail: "欧美 1 月回落对台湾冲击相对温和，农历春节压岁钱与假期档会快速拉升本地手游竞价。" },
      { window: "4–6 月常规期", delta: "稳健基准", detail: "大陆、韩国与本地发行商持续买量，竞价密度常年保持高位。" },
      { window: "7–8 月暑假档", delta: "+8% 至 +12%", detail: "学生暑期在线时长大涨，休闲与中重度手游拉新预算集中释放。" },
      { window: "11 月双十一至年末", delta: "+21%", detail: "虾皮/Momo 双十一电商大促叠加年末新游上线，把 Q4 推至年度高点。" }
    ],
    playbookEn: [
      "Always deploy Pangle and Mintegral alongside AdMob in Taiwan — Chinese and Taiwanese game advertisers bid heavily on those exchanges.",
      "Isolate Taiwan from Hong Kong/Macau and Southeast Asian Chinese traffic when diagnosing blended eCPM.",
      "Expect strong Lunar New Year demand spikes instead of assuming Taiwan mirrors Western January slumps."
    ],
    playbookZh: [
      "台湾聚合务必把 Pangle 和 Mintegral 与 AdMob 并列开启，大陆及本地手游发行商在这两家预算极深。",
      "排查繁中区数据时，务必把台湾与新加坡/马来西亚/港澳拆开，避免东南亚低价流量拉低台湾均值。",
      "合理利用农历春节与 7–8 月暑假两波本土高峰，提前放开频控与预加载缓存。"
    ],
    uniqueFaqEn: [
      {
        question: "Why does Taiwan resist the January Western eCPM crash better than the US?",
        answer: "Much of Taiwan's mobile ad demand comes from APAC gaming publishers and local e-commerce ramping up for Lunar New Year (late January to mid-February), offsetting Western post-Christmas resets."
      },
      {
        question: "Should I use TopOn or AppLovin MAX for Taiwan?",
        answer: "Both work well in Taiwan. TopOn is popular with Chinese overseas teams needing granular Pangle/Mintegral/Tencent cross-tuning and Chinese support, while AppLovin MAX excels when AppLovin's own bidder dominates your casual game."
      }
    ],
    uniqueFaqZh: [
      {
        question: "为什么中国台湾 1 月的 eCPM 抗跌能力比欧美强？",
        answer: "台湾广告主盘子中亚太手游发行商与本土电商占比极高，1 月底至 2 月恰逢农历春节大档，提前抢量预算对冲了欧美圣诞后的回调。"
      },
      {
        question: "出海台湾用 TopOn 还是 AppLovin MAX 更好？",
        answer: "两者在台湾都很强：如果你侧重 Pangle/Mintegral 精细化分层和中文运营支持，TopOn 上手极快；如果你的休闲品类本身吃 AppLovin 自家买量竞价，MAX 往往能多挤出 5%–10% 溢价。"
      }
    ]
  },
  "saudi-arabia": {
    osShareEn: "~56% iOS / 44% Android (Gulf region's premier high-income iOS market)",
    osShareZh: "iOS 约占 56%、Android 约占 44%（中东海湾地区高净值 iOS 核心市场）",
    cpiRangeIos: "$0.95 – $2.40",
    cpiRangeAndroid: "$0.45 – $1.20",
    paybackNoteEn:
      "Saudi Arabia is a high-ROI sleeper market: iOS rewarded eCPM hits ~$9.80 while CPIs stay half of US/UK levels, especially for Arabic-localized card, social, and strategy games.",
    paybackNoteZh:
      "沙特是极具爆发力的蓝海高 ROI 市场：iOS 激励视频可达 $9.80，而买量 CPI 只有欧美的一半左右，阿语本地化棋牌、社交与策略类产品变现极佳。",
    mediationStack: ["Google AdMob", "AppLovin MAX", "Unity Ads", "Mintegral", "Meta Audience Network", "Liftoff (Vungle)"],
    mediationStrategyEn:
      "Split iOS and Android aggressively in Saudi Arabia — iOS ($9.80 RV) out-earns Android ($7.35 RV) substantially, and pairing AdMob + AppLovin + Mintegral + Unity maintains strong MENA fill.",
    mediationStrategyZh:
      "沙特双端单价剪刀差大（iOS $9.80 vs Android $7.35），建议双端独立分组调优，并用 AdMob + AppLovin + Mintegral + Unity 保障中东地区填充率。",
    regulationAndPrivacyEn:
      "No EU TCF consent blocking, though cultural ad-creative filtering (avoiding alcohol/gambling/inappropriate creatives via AdMob Blocking Controls) is vital to avoid user complaints and store takedowns.",
    regulationAndPrivacyZh:
      "无欧盟式 TCF 强拦截；但务必在 AdMob/MAX 后台的素材拦截设置（Blocking Controls）中屏蔽涉酒、涉赌与不符合当地文化规范的敏感素材，防止差评和下架风险。",
    localCalendarEn: [
      { window: "Jan Winter Season", delta: "-17%", detail: "Mild global Q1 adjustment; indoor winter evening gaming stays active." },
      { window: "Ramadan (Lunar Calendar)", delta: "+10% to +20%", detail: "Massive behavioral shift: daytime impressions drop while late-night (10 PM–4 AM) sessions and brand spend surge." },
      { window: "Eid al-Fitr & Eid al-Adha", delta: "+12% to +18%", detail: "Holiday gifting and family downtime drive strong gaming playtime and e-commerce bids." },
      { window: "Sep 23 National Day & Nov White Friday", delta: "+20%", detail: "Saudi National Day and November White Friday (MENA Black Friday) anchor Q3/Q4 highs." }
    ],
    localCalendarZh: [
      { window: "1 月冬季档", delta: "-17%", detail: "受全球 Q1 预算调整影响温和回调，晚间活跃仍稳健。" },
      { window: "斋月（按伊斯兰历移动）", delta: "+10% 至 +20%", detail: "核心周期：白天展示走低，夜间 22:00–凌晨 4:00 活跃与中东品牌预算爆发式增长。" },
      { window: "开斋节与宰牲节", delta: "+12% 至 +18%", detail: "中东最重要长假，礼品电商与游戏娱乐竞价同步走高。" },
      { window: "9 月国庆与 11 月白色星期五", delta: "+20%", detail: "沙特国庆节（9/23）与中东版黑五“白色星期五”共同构成下半年峰值。" }
    ],
    playbookEn: [
      "Never judge Ramadan performance on daytime hourly snapshots — compare full 24-hour Saudi days because activity shifts past midnight.",
      "Support RTL (Right-to-Left) Arabic layout around rewarded video triggers so native Arabic speakers understand the reward immediately.",
      "Enable AdMob sensitive-category blocking tailored for MENA to protect app ratings."
    ],
    playbookZh: [
      "斋月期间切勿只看白天分时数据就以为展示量崩了——沙特活跃高度集中在午夜至凌晨，必须按完整 24 小时口径评估。",
      "做好阿拉伯语 RTL（从右到左）排版与激励入口文案本地化，能显著提升激励广告点击率。",
      "在聚合后台开启针对中东地区的敏感广告类目屏蔽，保护商店评分与留存。"
    ],
    uniqueFaqEn: [
      {
        question: "Why did my Saudi Arabia impressions suddenly collapse during daytime hours?",
        answer: "Check if Ramadan has started. Across Saudi Arabia and the GCC, daily schedules invert during Ramadan: daytime mobile usage falls sharply while post-Iftar and late-night (10 PM–3 AM local time) impressions surge."
      },
      {
        question: "How does Saudi Arabia compare to UAE for mobile ad eCPM?",
        answer: "Both lead MENA (~$9.80–$10.40 iOS RV), with Saudi Arabia offering roughly 3×–4× the total audience volume of the UAE."
      }
    ],
    uniqueFaqZh: [
      {
        question: "为什么沙特白天的展示量突然暴跌，但全天收入没怎么跌？",
        answer: "大概率进入了斋月（Ramadan）。沙特及海湾国家在斋月期间作息大幅后移，白天活跃骤降，而晚间开斋后至凌晨 3 点的展示量与 eCPM 会集中爆发。"
      },
      {
        question: "中东出海，沙特和阿联酋的 eCPM 怎么选？",
        answer: "两国单价同属中东第一梯队（iOS 激励约 $9.80–$10.40），但沙特人口和手游流量盘子是阿联酋的 3–4 倍，更适合作为中东主攻盘。"
      }
    ]
  },
  brazil: {
    osShareEn: "~17% iOS / 83% Android (LATAM's colossal Android impression engine)",
    osShareZh: "iOS 约占 17%、Android 约占 83%（拉美第一大 Android 流量引擎）",
    cpiRangeIos: "$0.55 – $1.40",
    cpiRangeAndroid: "$0.18 – $0.55",
    paybackNoteEn:
      "Ultra-low Android CPIs ($0.18–$0.55) paired with $3.89 Android rewarded eCPM mean high-retention casual games with 4–6 ad impressions/DAU can scale massive profitable volume in Brazil.",
    paybackNoteZh:
      "极低的 Android 买量成本（$0.18–$0.55）搭配 $3.89 激励中位单价，只要留存扎实且人均展示做到 4–6 次，就能在巴西跑出超大体量的盈利闭环。",
    mediationStack: ["Google AdMob", "AppLovin MAX", "Meta Audience Network", "Unity Ads", "Mintegral", "Liftoff (Vungle)"],
    mediationStrategyEn:
      "Optimize Android fill rate and Show Rate first: budget Moto/Samsung Android devices dominate Brazil, so keeping AdMob + Meta + AppLovin + Mintegral bidding fast without heavy memory preloading beats chasing high floors.",
    mediationStrategyZh:
      "巴西优先抓 Android 填充率与展示率（Show Rate）：中低端安卓机占绝对主力，保持 AdMob + Meta + AppLovin + Mintegral 轻量高速竞价，远比设置高底价更赚钱。",
    regulationAndPrivacyEn:
      "Brazil's LGPD does not currently impose EU-style TCF hard blocks, keeping match rates high (88%–95%). Watch BRL/USD exchange rate swings — a 10% real depreciation directly trims USD AdMob eCPM.",
    regulationAndPrivacyZh:
      "巴西 LGPD 暂不触发欧盟式 TCF 硬阻断，匹配率常年保持 88%–95%；但需注意巴西雷亚尔（BRL）汇率贬值会直接折算为美元计价 eCPM 下跌。",
    localCalendarEn: [
      { window: "Jan Summer Break", delta: "-22%", detail: "Post-holiday reset meets Southern Hemisphere summer vacation." },
      { window: "Feb–Mar Carnival", delta: "-12% to -6%", detail: "Nationwide Carnival festivities temporarily pull users away from casual apps for 4–5 days." },
      { window: "Jun Dia dos Namorados & Festa Junina", delta: "+4% to +8%", detail: "Brazilian Valentine's Day (June 12) and mid-year retail promos lift local brand spend." },
      { window: "Nov Black Friday – Dec", delta: "+24%", detail: "Huge Brazilian Black Friday e-commerce adoption drives annual peak auctions." }
    ],
    localCalendarZh: [
      { window: "1 月南半球暑期", delta: "-22%", detail: "新年预算重置叠加南半球长假。" },
      { window: "2–3 月狂欢节（Carnival）", delta: "-12% 至 -6%", detail: "巴西全民狂欢节期间户外社交爆棚，应用日活与展示常短暂回落 4–5 天。" },
      { window: "6 月巴西情人节与六月节", delta: "+4% 至 +8%", detail: "6 月 12 日巴西情人节与年中电商促消带动本地广告主加价。" },
      { window: "11 月黑五至圣诞", delta: "+24%", detail: "巴西黑五电商氛围极浓，推升拉美全年最高 eCPM 水位。" }
    ],
    playbookEn: [
      "When global blended eCPM drops overnight, check if Brazil's impression share jumped first — a Brazil organic burst frequently causes 'false eCPM drop' panic.",
      "Do not preload 3+ video formats simultaneously on low-RAM Brazilian Android phones; OOM cache evictions destroy Show Rate.",
      "Localize into Brazilian Portuguese (pt-BR) rather than European Portuguese."
    ],
    playbookZh: [
      "全局混合 eCPM 暴跌时，第一时间检查是不是巴西自然量或买量暴增稀释了均值（最常见伪暴跌）。",
      "面向巴西中低端安卓机切忌同时预缓存 3 个以上视频广告位，内存回收会直接打穿 Show Rate。",
      "务必使用巴西葡萄牙语（pt-BR）而非欧洲葡语做商店页与激励文案。"
    ],
    uniqueFaqEn: [
      {
        question: "Why did my app's global eCPM drop 30% the exact week my downloads doubled in Brazil?",
        answer: "Country-mix dilution. Brazil Android rewarded eCPM (~$3.89) is roughly one-fifth of US iOS (~$21.80). Doubling Brazilian impressions grows total dollar revenue while mathematically pulling down your global blended average."
      },
      {
        question: "Does currency exchange rate really affect Brazil AdMob eCPM?",
        answer: "Yes. Local Brazilian advertisers bid in BRL (Brazilian Real), which Google converts to USD in your AdMob report. A sharp BRL depreciation shows up as a gradual USD eCPM decline even when local demand is unchanged."
      }
    ],
    uniqueFaqZh: [
      {
        question: "为什么我在巴西下载量翻倍的同一周，后台全局 eCPM 反倒暴跌了 30%？",
        answer: "典型“国家占比稀释效应”。巴西 Android 激励单价（约 $3.89）仅为美国 iOS 的约 1/5，巴西展示暴涨时总收入其实是涨的，但加权平均后的全局混合 eCPM 会被数学拉低。"
      },
      {
        question: "汇率波动真的会影响巴西区的 AdMob eCPM 吗？",
        answer: "会的。巴西本土广告主用雷亚尔（BRL）出价，结算到你 AdMob 后台时折算为美元，雷亚尔阶段性贬值会直接表现为美元 eCPM 缓跌。"
      }
    ]
  },
  mexico: {
    osShareEn: "~24% iOS / 76% Android (highest-monetizing major Spanish-speaking LATAM country)",
    osShareZh: "iOS 约占 24%、Android 约占 76%（西语拉美变现单价最高的头部市场）",
    cpiRangeIos: "$0.60 – $1.50",
    cpiRangeAndroid: "$0.22 – $0.60",
    paybackNoteEn:
      "Mexico consistently out-earns Colombia, Peru, and Argentina by 1.5×–2.0× thanks to proximity to US retail/fintech advertisers, reaching $5.80 iOS / $4.29 Android rewarded midpoints.",
    paybackNoteZh:
      "受益于北美供应链与跨境电商辐射，墨西哥单价常年高出哥伦比亚/秘鲁/阿根廷 1.5×–2.0×（iOS $5.80 / Android $4.29），是西语拉美最值得单拆精耕的核心区。",
    mediationStack: ["Google AdMob", "AppLovin MAX", "Meta Audience Network", "Unity Ads", "Mintegral", "Liftoff (Vungle)"],
    mediationStrategyEn:
      "Keep Mexico separated from low-tier Spanish LATAM (AR/CO/PE/CL) in reporting and floors; rely on automated bidding ('All prices' / auto-CPM) so AdMob, Meta, and AppLovin maximize fill on mid-range Android devices.",
    mediationStrategyZh:
      "在报表与底价策略中把墨西哥从泛西语拉美（阿/哥/秘）里拆出来单独看；使用自动动态底价，让 AdMob、Meta 和 AppLovin 在中端安卓机上吃满填充率。",
    regulationAndPrivacyEn:
      "Mexico's LFPDPPP does not enforce EU TCF hard blocks, keeping match rates above 88%. Watch MXN/USD exchange movements and Spanish (es-MX) colloquialisms for ad prompt clarity.",
    regulationAndPrivacyZh:
      "无欧盟式 TCF 阻断，自然匹配率稳居 88% 以上；注意墨西哥比索（MXN）汇率波动，并使用地道墨西哥西语（es-MX）优化广告提示。",
    localCalendarEn: [
      { window: "Jan Cuesta de Enero", delta: "-21%", detail: "Post-holiday spending hangover ('January slope') trims Mexican retail bids early in Q1." },
      { window: "May Hot Sale Mexico", delta: "+10% to +15%", detail: "Mexico's massive late-May online shopping event creates a distinct mid-year eCPM peak." },
      { window: "Sep Independence & Back-to-School", delta: "+4% to +7%", detail: "School return and September national promos revive brand budgets." },
      { window: "Nov El Buen Fin – Dec Navidad", delta: "+23%", detail: "El Buen Fin (Mexico's Black Friday) plus Aguinaldo year-end bonuses lift Q4 strongly." }
    ],
    localCalendarZh: [
      { window: "1 月 Cuesta de Enero", delta: "-21%", detail: "圣诞消费透支后的 1 月预算收缩，与北美节奏接近。" },
      { window: "5 月下旬 Hot Sale 电商节", delta: "+10% 至 +15%", detail: "墨西哥全年最大线上大促之一，常在 5 月底拉出明显的年中 eCPM 小高峰。" },
      { window: "9 月独立日与开学季", delta: "+4% 至 +7%", detail: "返校与国庆促销带动品牌与电商预算回暖。" },
      { window: "11 月 El Buen Fin 至圣诞", delta: "+23%", detail: "墨西哥版黑五（El Buen Fin）叠加年底十三薪（Aguinaldo）推高 Q4 峰值。" }
    ],
    playbookEn: [
      "Isolate Mexico from Argentina/Colombia/Peru before evaluating LATAM profitability — Mexico carries nearly double their eCPM.",
      "Schedule user-acquisition tests around May Hot Sale and November El Buen Fin to capture peak ad-monetization windows.",
      "Keep pre-cached ad count minimal on 3GB–4GB RAM Android phones to maintain >80% Show Rate."
    ],
    playbookZh: [
      "评估拉美变现能力时务必把墨西哥单拆，不要被阿根廷/秘鲁等低价区拉低判断。",
      "重点抓住 5 月 Hot Sale 与 11 月 El Buen Fin 两大本土电商大促窗口做放量变现。",
      "针对拉美 3–4GB 内存安卓机减少同时预加载广告数量，保住 80%+ 展示率。"
    ],
    uniqueFaqEn: [
      {
        question: "Why does Mexico have a noticeable eCPM surge in late May?",
        answer: "Hot Sale Mexico (late May) is one of Latin America's largest e-commerce festivals. Mercado Libre, Amazon Mexico, and local fintech apps aggressively bid for mobile inventory throughout the week."
      },
      {
        question: "Should I set manual eCPM floors in Mexico?",
        answer: "Generally no. Keeping AdMob on automated floors and letting AppLovin/Meta/Unity bid freely yields higher net ARPDAU than rigid manual floors that cut match rate on mid-tier Android traffic."
      }
    ],
    uniqueFaqZh: [
      {
        question: "为什么墨西哥在 5 月底经常有一波明显的 eCPM 上涨？",
        answer: "5 月底是墨西哥标志性的 Hot Sale 线上购物节，美客多（Mercado Libre）、亚马逊墨西哥与本土金融 App 集中抢量，明显拉高移动端单价。"
      },
      {
        question: "墨西哥市场适合设很高的手动底价吗？",
        answer: "不建议。保持 AdMob 自动底价配合 AppLovin/Meta/Unity 实时竞价，净 ARPDAU 通常高于硬设高底价（后者极易伤及中端安卓匹配率）。"
      }
    ]
  },
  india: {
    osShareEn: "~5% iOS / 95% Android (world's highest-volume mobile ad impression market)",
    osShareZh: "iOS 约占 5%、Android 约占 95%（全球展示量体量最大、单价极低的超大规模市场）",
    cpiRangeIos: "$0.30 – $0.85",
    cpiRangeAndroid: "$0.05 – $0.20",
    paybackNoteEn:
      "At $1.60 Android rewarded eCPM, India cannot subsidize Tier-1 CPIs — it works purely through ultra-cheap organic/viral Android scale ($0.05–$0.15 CPI), high daily session counts, and AdMob's deep local fill.",
    paybackNoteZh:
      "印度 Android 激励视频中位仅 $1.60（约美国的 1/10），只能靠极低成本自然量或 $0.05–$0.15 超低 CPI 叠加高展示频次盈利，核心看重盘子规模而非单次高价。",
    mediationStack: ["Google AdMob", "Meta Audience Network", "Unity Ads", "AppLovin MAX", "Mintegral", "InMobi"],
    mediationStrategyEn:
      "Google AdMob is non-negotiable in India — its local SMB, e-commerce, and app-install fill dwarfs smaller networks. Pair AdMob with Meta, Unity, and InMobi/Mintegral using zero manual floor walls.",
    mediationStrategyZh:
      "在印度绝不能去掉 Google AdMob——AdMob 在印度拥有无可替代的本地中小商户与电商填充兜底；再配合 Meta、Unity、InMobi/Mintegral 且**绝不设高底价墙**。",
    regulationAndPrivacyEn:
      "Zero EU TCF friction, but India is a hotspot for accidental clicks and invalid traffic (IVT) on compact screens — sloppy banner placement near navigation buttons frequently triggers AdMob ad-serving limits.",
    regulationAndPrivacyZh:
      "无欧盟式 TCF 阻断，但印度小屏与低端机误触率极高——如果横幅广告贴近操作按钮，极易推高异常点击率（CTR）并触发 AdMob 广告投放限流！",
    localCalendarEn: [
      { window: "Jan–Feb Republic Day Sales", delta: "-16%", detail: "Milder January dip than Western markets thanks to Republic Day e-commerce promos." },
      { window: "Mar–May IPL Cricket Season", delta: "+10% to +16%", detail: "Indian Premier League cricket unleashes massive fantasy-sports, fintech, and telecom ad spend." },
      { window: "Aug Independence Day & Raksha Bandhan", delta: "+4% to +8%", detail: "Mid-year Amazon/Flipkart sales lift local Android fill and clearing prices." },
      { window: "Oct–Nov Diwali & Big Billion Days", delta: "+19%", detail: "Festive Diwali season and Flipkart/Amazon mega-sales represent India's true annual peak (earlier than Western Dec)." }
    ],
    localCalendarZh: [
      { window: "1–2 月共和国日大促", delta: "-16%", detail: "1 月跌幅显著小于欧美，共和国日电商大促提供托底。" },
      { window: "3–5 月 IPL 板球联赛", delta: "+10% 至 +16%", detail: "印度全民级 IPL 板球联赛期间，竞猜、金融与电信广告主疯狂加价。" },
      { window: "8 月独立日促销", delta: "+4% 至 +8%", detail: "Amazon/Flipkart 年中大促拉升本地 Android 竞价。" },
      { window: "10–11 月排灯节（Diwali）", delta: "+19%", detail: "排灯节与 Big Billion Days 才是印度真正的全年最高峰（比欧美圣诞提前 1 个月）。" }
    ],
    playbookEn: [
      "NEVER apply a global $5+ manual floor to India — it will collapse Indian match rate below 20% immediately. Always isolate Tier-3 floors.",
      "Keep generous padding around banners and app-open close buttons to prevent Indian accidental-click spikes from triggering account-wide AdMob serving limits.",
      "Always remove India when checking whether your Tier-1 eCPM actually fell."
    ],
    playbookZh: [
      "严禁把面向欧美设的 $5+ 全局手动底价套到印度，否则印度匹配率会瞬间跌穿 20%，必须分国配置。",
      "在印度务必给 Banner 和开屏关闭按钮留足安全边距，防止误触率飙升导致全账号被 AdMob 限流。",
      "排查全盘 eCPM 下跌时，先把印度过滤掉看 T1 曲线，90% 的“暴跌惊魂”都是印度自然量起量造成的。"
    ],
    uniqueFaqEn: [
      {
        question: "Why is India's annual eCPM peak in October–November instead of December?",
        answer: "Diwali (Festival of Lights) plus Flipkart Big Billion Days and Amazon Great Indian Festival occur in October–November, concentrating India's largest consumer and brand ad budgets well before Western Christmas."
      },
      {
        question: "Can high Indian traffic hurt my AdMob account?",
        answer: "Legitimate Indian traffic never hurts an account, though it lowers global blended eCPM mathematically. The only real risk is poor ad placement causing abnormal click-through rates (CTR) or buying incentivized Tier-3 traffic that triggers Invalid Traffic (IVT) limits."
      }
    ],
    uniqueFaqZh: [
      {
        question: "为什么印度全年的 eCPM 最高峰在 10–11 月而不是 12 月？",
        answer: "印度最重要的排灯节（Diwali）以及 Flipkart/Amazon 年度最大电商狂欢都集中在 10–11 月，广告预算高峰比欧美圣诞早一个多月。"
      },
      {
        question: "印度流量暴涨会害我的 AdMob 账号被限流吗？",
        answer: "正常的印度自然流量绝不会伤害账号（只是数学上拉低混合 eCPM）。真正容易招致 AdMob 限流的是低价激励买量，或印度低端小屏机上广告位紧贴按钮导致的异常高误触率。"
      }
    ]
  },
  indonesia: {
    osShareEn: "~11% iOS / 89% Android (Southeast Asia's largest casual & mid-core mobile gaming market)",
    osShareZh: "iOS 约占 11%、Android 约占 89%（东南亚规模最大的手游与工具流量市场）",
    cpiRangeIos: "$0.35 – $0.95",
    cpiRangeAndroid: "$0.08 – $0.28",
    paybackNoteEn:
      "Indonesian gamers watch rewarded videos enthusiastically ($1.91 Android / $2.65 iOS midpoints), allowing ultra-low Android CPIs ($0.08–$0.22) to scale cleanly on high-retention loops.",
    paybackNoteZh:
      "印尼玩家对激励视频接受度极高（Android $1.91 / iOS $2.65），搭配 $0.08–$0.22 的超低安卓买量成本，高留存休闲与模拟游戏非常容易起量回本。",
    mediationStack: ["Google AdMob", "Mintegral", "Pangle", "AppLovin MAX", "Unity Ads", "Meta Audience Network"],
    mediationStrategyEn:
      "Pair AdMob with Asian powerhouse bidders Mintegral and Pangle alongside AppLovin/Meta — Chinese e-commerce, short-drama, and SEA mobile game advertisers bid heavily through Pangle and Mintegral in Indonesia.",
    mediationStrategyZh:
      "印尼强烈推荐 AdMob 叠接 Mintegral 与 Pangle：东南亚电商（Shopee/TikTok Shop）、短剧及出海手游预算在 Mintegral 和 Pangle 上竞价极深。",
    regulationAndPrivacyEn:
      "No EU TCF consent barriers, so fill rates remain high; however, cellular bandwidth constraints on budget Android phones make video asset timeout tuning critical to protect Show Rate.",
    regulationAndPrivacyZh:
      "无欧盟式隐私阻断，匹配率通常较高；最大短板在于弱网与低端机内存，必须优化视频素材缓存超时与分步预加载，防止展示率（Show Rate）暴跌。",
    localCalendarEn: [
      { window: "Jan Post-Holiday", delta: "-17%", detail: "Modest global Q1 pullback offset by local monthly twin-date promos (1.1, 2.2)." },
      { window: "Ramadan & Lebaran (Idul Fitri)", delta: "+12% to +18%", detail: "Huge THR holiday bonus spending and late-night mobile usage drive Indonesia's strongest H1 wave." },
      { window: "9.9 & 10.10 E-Commerce Festivals", delta: "+8% to +12%", detail: "Shopee, Tokopedia, and TikTok Shop twin-date sales create sharp 3–5 day eCPM spikes." },
      { window: "11.11 & 12.12 Harbolnas", delta: "+18%", detail: "Indonesia's National Online Shopping Day (12.12) and 11.11 anchor Q4 highs." }
    ],
    localCalendarZh: [
      { window: "1 月初淡季", delta: "-17%", detail: "受全球预算重置影响小幅回调，但本土双日促销（1.1/2.2）提供缓冲。" },
      { window: "斋月与开斋节（Lebaran）", delta: "+12% 至 +18%", detail: "印尼发放宗教节日津贴（THR）叠加夜间活跃暴增，是上半年最强变现波峰。" },
      { window: "9.9 / 10.10 电商双日促", delta: "+8% 至 +12%", detail: "Shopee、Tokopedia 与 TikTok Shop 集中投放，拉出明显的 3–5 天脉冲波峰。" },
      { window: "11.11 与 12.12 国家网购节", delta: "+18%", detail: "印尼双十一与 12.12（Harbolnas）共同推高 Q4 全年顶点。" }
    ],
    playbookEn: [
      "Expect sharp 3-day spikes on 9.9, 10.10, 11.11, and 12.12 followed by immediate normalization — never panic over a Dec 13 drop.",
      "Audit Show Rate (Impressions / Matched Requests) on Indonesian Android traffic; if it drops below 65%, reduce simultaneous ad preloading.",
      "Add Pangle and Mintegral bidding to capture TikTok Shop and regional e-commerce budgets."
    ],
    playbookZh: [
      "熟悉东南亚 9.9/10.10/11.11/12.12 的“脉冲式大促”规律，大促次日回落切勿误诊为聚合故障。",
      "紧盯印尼 Android 展示率（Show Rate）：若低于 65%，通常是弱网预加载超时或内存回收导致。",
      "务必接入 Pangle 与 Mintegral 竞价，充分吃透 TikTok Shop 与东南亚电商大盘预算。"
    ],
    uniqueFaqEn: [
      {
        question: "Why does Indonesia eCPM jump sharply for 3 days every month and then drop back?",
        answer: "Southeast Asia's twin-date shopping festivals (9.9, 10.10, 11.11, 12.12) trigger massive short-burst campaigns from Shopee, Lazada, Tokopedia, and TikTok Shop, followed by immediate budget normalization the day after."
      },
      {
        question: "Which ad networks perform best in Indonesia besides AdMob?",
        answer: "Pangle, Mintegral, and Meta Audience Network consistently deliver the strongest incremental lift in Indonesia thanks to deep regional e-commerce, short-drama, and gaming demand."
      }
    ],
    uniqueFaqZh: [
      {
        question: "为什么印尼的 eCPM 经常脉冲式大涨 3 天然后立刻回落？",
        answer: "东南亚特有的“双日电商节”（9.9、10.10、11.11、12.12）期间 Shopee、TikTok Shop 与本土电商会集中 72 小时爆量抢位，活动结束次日立刻恢复常态。"
      },
      {
        question: "在印尼除了 AdMob，加接哪几家广告源提升最明显？",
        answer: "Pangle、Mintegral 与 Meta 表现最为突出，能承接大量东南亚电商、短剧和出海手游买量需求。"
      }
    ]
  },
  vietnam: {
    osShareEn: "~27% iOS / 73% Android (fast-growing mobile-first gaming hub with high session frequency)",
    osShareZh: "iOS 约占 27%、Android 约占 73%（高启动频次、增速极快的东南亚手游核心市场）",
    cpiRangeIos: "$0.35 – $0.90",
    cpiRangeAndroid: "$0.09 – $0.26",
    paybackNoteEn:
      "Vietnam has a higher iOS share (~27%) than India or Indonesia plus heavy daily gaming engagement, yielding $2.55 iOS / $1.81 Android rewarded midpoints at very accessible UA costs.",
    paybackNoteZh:
      "越南 iOS 占比（约 27%）明显高于印度与印尼，且玩家日均启动频次极高，激励视频中位 $2.55 (iOS) / $1.81 (Android) 配合低买量成本，适合快节奏休闲与益智产品。",
    mediationStack: ["Google AdMob", "Mintegral", "Pangle", "AppLovin MAX", "Unity Ads", "Meta Audience Network"],
    mediationStrategyEn:
      "Run automated bidding across AdMob, Mintegral, Pangle, Unity, and AppLovin without rigid floor walls; monitor click-through rate (CTR) and IVT filters closely during rapid user-acquisition bursts.",
    mediationStrategyZh:
      "采用 AdMob + Mintegral + Pangle + Unity + AppLovin 全自动竞价，不设僵硬底价墙；拉新放量期间需同步盯紧 CTR 与无效流量风控。",
    regulationAndPrivacyEn:
      "No EU TCF friction, but note Vietnam's Ministry of Information & Communications (MIC) local gaming publishing rules for store distribution alongside strict AdMob invalid-click vigilance on Tier-3 bursts.",
    regulationAndPrivacyZh:
      "无欧盟式 TCF 拦截；但需关注越南本土游戏版号/上架合规要求，同时在低价拉新期间严防激励误触触发 AdMob 限流。",
    localCalendarEn: [
      { window: "Jan–Feb Tet (Lunar New Year)", delta: "-18% then +14%", detail: "Tet holiday brings massive family downtime and mobile gaming spikes across Vietnam." },
      { window: "Apr 30 – May 1 Reunification Break", delta: "+3% to +6%", detail: "Long national holiday weekend boosts daily sessions per user." },
      { window: "Jun–Aug Summer School Break", delta: "+5% to +9%", detail: "Student summer break expands casual and puzzle impression volume." },
      { window: "Nov 11.11 – Dec 12.12", delta: "+19%", detail: "Shopee, Lazada, and TikTok Shop twin-date sales drive Q4 eCPM highs." }
    ],
    localCalendarZh: [
      { window: "1–2 月越南春节（Tet）", delta: "-18% 后走高", detail: "越南农历新年（Tet）是最核心的国民长假，手游活跃与本地投放明显抬头。" },
      { window: "4 月底–5 月初长假", delta: "+3% 至 +6%", detail: "南方解放日与劳动节连休推升用户日均展示次数。" },
      { window: "6–8 月暑假档", delta: "+5% 至 +9%", detail: "学生暑期带动休闲与益智类展示体量持续走高。" },
      { window: "11.11 与 12.12 电商大促", delta: "+19%", detail: "Shopee、Lazada 与 TikTok Shop 年终双日大促构成 Q4 峰值。" }
    ],
    playbookEn: [
      "Keep Vietnam out of Tier-1 floor groups; even a $3 manual floor can cut Vietnamese Android fill in half.",
      "Monitor CTR anomalies whenever Vietnam organic downloads spike suddenly to catch accidental clicks before AdMob flags IVT.",
      "Localize store visuals and rewarded prompts into Vietnamese — local engagement rises materially over English-only builds."
    ],
    playbookZh: [
      "绝不把越南塞进 T1 底价分组，哪怕 $3 手动底价都可能砍掉一半越南安卓填充率。",
      "越南自然量突然起飞时紧盯异常 CTR 波动，提前排查误触点位避免触发 AdMob 无效流量限流。",
      "商店图与激励视频提示做好越南语本地化，能明显提升转化与激励观看渗透率。"
    ],
    uniqueFaqEn: [
      {
        question: "Why does Vietnam have a higher iOS share than Indonesia or India?",
        answer: "Vietnam has a strong urban iPhone adoption trend (~27% iOS vs ~5% in India and ~11% in Indonesia), which gives iOS-heavy casual apps noticeably better blended eCPM in Vietnam than in neighboring Tier-3 markets."
      },
      {
        question: "What causes sudden AdMob ad-serving limits after scaling in Vietnam?",
        answer: "Rapidly scaling cheap incentivized campaigns or placing banners too close to interactive buttons can spike invalid clicks (IVT). Stick to reputable UA channels and enforce clean ad spacing."
      }
    ],
    uniqueFaqZh: [
      {
        question: "为什么越南的 iOS 占比和整体表现比印度、印尼更好一点？",
        answer: "越南一二线城市 iPhone 普及率显著高于印度（5%）和印尼（11%），iOS 占比可达约 27%，使得偏 iOS 的休闲产品在越南的综合 eCPM 更具弹性。"
      },
      {
        question: "为什么在越南快速买量起量后容易碰到 AdMob 广告限流？",
        answer: "多半源于低质量激励拉新渠道或广告位紧贴按钮引发的异常点击率（CTR）。坚持正规买量渠道并做好广告间距防护即可避免。"
      }
    ]
  }
};
