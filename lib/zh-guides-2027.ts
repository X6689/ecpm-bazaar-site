export type ZhGuide = {
  slug: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  directAnswer: string[];
  formula: string;
  checks: string[];
  sections: { title: string; body: string }[];
};

export const ZH_GUIDES_2027: ZhGuide[] = [
  {
    slug: "january-ecpm-drop-2027",
    eyebrow: "2027 Q1 季节性急诊",
    title: "2027 年 1 月移动广告 eCPM 暴跌指南：如何区分 Q1 预算重置与真实故障？",
    metaTitle: "2027 年 1 月 AdMob / AppLovin eCPM 暴跌原因与应对指南",
    metaDescription:
      "每年 1 月 1 日到 20 日 AdMob、AppLovin MAX、Unity LevelPlay eCPM 普遍大跌 20%-35%。本文提供 2027 分层跌幅参考、静态底价避坑法与 3 秒四因子验证流程。",
    intro:
      "每年元旦前后，出海手游和独立 App 开发者都会目睹 eCPM 在 48 小时内下跌 20%–35%。千万别在没拆清真因前就慌忙乱改聚合配置或强插更多广告。",
    directAnswer: [
      "1 月上中旬欧美 T1 市场（美国、英国、加拿大、澳大利亚、德国）eCPM 回落 24%–35%、T2/T3 回落 15%–25% 是完全正常的年度 Q4→Q1 广告预算重置周期。",
      "只要你的请求数（Requests）、匹配率（Match Rate）与展示率（Show Rate）维持稳定，就说明不是 SDK 故障。1 月最致命的隐形杀手反而是“没及时下调 Q4 旺季设置的手动高底价”，导致底价把 1 月正常出价直接拒掉，把 25% 的自然回落放大成 55% 的收入崩盘。"
    ],
    formula: "正常 Q1 季节回落特征：Requests 稳定 · Match Rate 稳定 · Show Rate 稳定 · T1 eCPM 回落 -24%~-35%",
    checks: [
      "先用四因子暴跌拆解器对比 12 月上旬 vs 1 月上旬，确认损失是否集中在纯 eCPM 而非匹配率。",
      "1 月 2 日立刻排查所有手动 eCPM 底价：将 Q4 静态底价切回动态底价/实时竞价，或临时下调 25%–30%。",
      "按国家拆分检查：若东南亚/印度占比突增，混合 eCPM 会显得跌得更惨，务必单看 US/JP/TW。",
      "核查 AdMob 政策中心与 app-ads.txt，排除恰好在月初并发的限流或验证失效。"
    ],
    sections: [
      {
        title: "2027 年 1 月各分层市场正常跌幅参考",
        body: "欧美 T1 市场（US/GB/CA/AU/DE）1 月较 12 月峰值普遍回落 25%–35%；日韩与台湾地区受日本 3 月财年与农历春节影响，跌幅相对温和（19%–22%），且春节前后游戏活跃与本地竞价往往逆势反弹；印度、印尼、越南等 T3 市场回落约 15%–20%。"
      },
      {
        title: "什么时候会开始回暖？",
        body: "从历年移动广告规律看，1 月 5 日–1 月 20 日是全年最低谷；2 月中旬随着情人节、农历春节与新季度买量预算启动开始温和回升；3 月下旬伴随 Q1 季末冲量与日本财年末会迎来第一波明显反弹。"
      }
    ]
  },
  {
    slug: "why-did-my-admob-revenue-drop",
    eyebrow: "AdMob 收入诊断总纲",
    title: "AdMob 广告收入突然下降怎么办？7 信号标准排查顺序 (2027)",
    metaTitle: "AdMob 广告收入突然下降排查指南：7 步定位真因 (2027)",
    metaDescription:
      "AdMob 收益突然暴跌别急着调底价！按请求量、匹配率、展示率、国家结构、广告位、广告源与加权 eCPM 7 个信号顺序排查，3 秒锁定头号原因。",
    intro:
      "总收入下降只是最终结果，而不是原因。在动任何 eCPM 底价、SDK 版本或聚合配置前，必须先把收入波动拆解为流量、供给、渲染与单价四个独立维度。",
    directAnswer: [
      "移动广告收入恒等式为：收入 = 请求数 × 匹配率 × 展示率 × (eCPM ÷ 1000)。任何一次 AdMob 收益下滑，必然至少落在其中一个因子上。",
      "最高效的排查顺序是：先用免 CSV 四因子拆解器看哪一环掉了最多美元 → 如果是匹配率先掉，查政策限流/CMP/app-ads.txt/底价；如果是展示率先掉，查预加载与崩溃；如果前三项稳定仅 eCPM 下跌，先拆国家结构再看季节性。"
    ],
    formula: "AdMob 收入 = 请求数 × 匹配率 (Matched/Requests) × 展示率 (Impressions/Matched) × (eCPM ÷ 1000)",
    checks: [
      "使用等长且星期对齐的两个完整周期对比（例如最近 7 天 vs 上个 7 天）。",
      "输入 4 个数字到四因子拆解器，锁定贡献最大的头号下跌因子。",
      "分别核查 Match Rate（匹配率）与 Show Rate（展示率），切勿混为一谈。",
      "按国家拆开看 US/JP/TW 等高价国 eCPM，排除印度/巴西等低价流量激增带来的混合稀释。",
      "检查近期发版记录、SDK/Adapter 升级、CMP 隐私弹窗与 AdMob 政策中心通知。"
    ],
    sections: [
      {
        title: "为什么盲看全局混合 eCPM 最容易误判？",
        body: "假设美国 eCPM 稳定在 $20，印度流量因为自然推荐暴涨一倍（eCPM $1.60），你的总收入明明涨了 25%，但后台首页显示的混合 eCPM 却暴跌 30%。此时若误以为广告需求崩盘而全局提底价，会瞬间把印度和东南亚填充率打穿。"
      }
    ]
  },
  {
    slug: "admob-ad-serving-limit-recovery",
    eyebrow: "AdMob 限流恢复",
    title: "AdMob 广告投放受限（限流）怎么恢复？原因诊断与 2027 自查清单",
    metaTitle: "AdMob 广告投放受限（限流）怎么解除？原因排查与恢复时间表",
    metaDescription:
      "遇到 AdMob '您可展示的广告数量已受到限制' 导致匹配率跌破 20%？了解账号评估期与无效流量（IVT）区别、误点排查清单与安全恢复周期。",
    intro:
      "AdMob 投放限制是出海独立开发者最头疼的突发事件：匹配率一夜从 90%+ 断崖跌到 5%–25%，收入暴跌 80%–95%。掌握触发机理与正确应对动作，能帮你少走数周弯路。",
    directAnswer: [
      "AdMob 限流主要分两类：① 新号或流量激增期的“正在评估流量质量”；② 检测到异常点击率（CTR）、误点布局、开发者真机自点或低质激励买量引发的“无效流量问题”。",
      "AdMob 限流无法人工申诉立刻解除，通常需要彻底修复误点与测试设备泄漏后，等待系统观察 14–45 天干净的自然流量自动恢复。"
    ],
    formula: "AdMob 限流典型签名：Requests 正常或上升 · Match Rate 暴跌 60%~95% · 政策中心出现黄色/红色限制提示",
    checks: [
      "立刻检查各广告单元与分国 CTR：若 Banner 或插屏 CTR 超过 5%–8%，立即整改误点布局。",
      "Banner 与核心游戏按钮保持至少 16dp 安全留白；插屏只放在关卡结算自然停顿点，严禁页面刚加载延迟弹出。",
      "确认研发/测试团队 100% 注册了测试设备并使用 Google 官方测试广告位 ID。",
      "立即关停可疑的积分墙/互刷群/极低价低留存买量渠道。",
      "如果已接 AppLovin MAX / Unity LevelPlay / TopOn 聚合，保留其他竞价源承接流量，不要删除 AdMob 广告位或违规注册马甲新号。"
    ],
    sections: [
      {
        title: "限流期间绝对不能做的 3 件事",
        body: "第一，千万不要在群里喊朋友或测试人员反复打开 App 点广告“测试有没有恢复”，这会直接把限流延长数月；第二，不要买低价水军流量试图稀释 CTR；第三，不要把 App 移到新注册的关联 AdMob 账号，极易触发永久封号。"
      }
    ]
  },
  {
    slug: "applovin-max-ecpm-dropped",
    eyebrow: "AppLovin MAX 排查",
    title: "AppLovin MAX eCPM 突然下降怎么排查？2027 竞价与聚合诊断指南",
    metaTitle: "AppLovin MAX eCPM 下降排查指南：竞价源、Auto-CPM 与底价检查",
    metaDescription:
      "AppLovin MAX eCPM 或收入突然下滑？一步步排查单个竞价源掉线、Auto-CPM API 密钥过期、瀑布流延迟、Ad Review 误封与国家结构稀释。",
    intro:
      "AppLovin MAX 以实时竞价（In-App Bidding）为核心，排查 eCPM 下降时不能只看总盘，必须先拆 Network Name（广告源）与 Country（国家）定位是竞争密度下降还是市场波动。",
    directAnswer: [
      "在 MAX Advanced Reporting 中按 Network Name + Country 对比两个 7 天周期：如果 Google Bidding、Meta、Unity、Liftoff 或 Mintegral 中有某一个核心竞价源突然归零，即使 AppLovin 自己吃下了展示，失去二价竞价压力也会直接把综合 eCPM 拉低 10%–25%。",
      "如果所有竞价源在欧美 T1 同步下跌 20%–35%，优先对照 1 月 Q1 季节规律与人均展示疲劳度（Impressions/DAU）。"
    ],
    formula: "MAX 竞价收益 = 多家竞价源（AppLovin + Google + Meta + Unity + Mintegral + Pangle）充分竞争后的清算价",
    checks: [
      "按 Network Name 拆表，排查是否有核心竞价源出价数或展示数归零。",
      "检查非竞价瀑布流广告源的 Auto-CPM API 凭证是否过期失效。",
      "用正式混淆 Release 包打开 MAX Mediation Debugger，验证所有 Adapter 初始化绿色通过。",
      "用 app-ads.txt 校验器检查 AppLovin 及所有竞价伙伴的声明行是否完整无误。",
      "检查 MAX Ad Review 近期是否误拦截了高出价竞品品类。"
    ],
    sections: [
      {
        title: "中小团队 2027 年优先采用纯竞价（Pure Bidding）",
        body: "对于没有专职变现运营的中小出海团队，纯竞价架构在响应速度、Show Rate 以及 Q1/Q4 实时调价适应性上普遍优于十几层的手工瀑布流，同时大幅减少维护成本。"
      }
    ]
  },
  {
    slug: "unity-levelplay-fill-rate-drop",
    eyebrow: "Unity LevelPlay 排查",
    title: "Unity LevelPlay (ironSource) 填充率下降怎么查？Adapter 与竞价排查",
    metaTitle: "Unity LevelPlay (ironSource) 填充率下降排查指南 (2027)",
    metaDescription:
      "Unity LevelPlay 填充率或收入骤降？排查 Unity 版本升级导致 Adapter 冲突、R8/ProGuard 混淆误删、竞价实例配置与 app-ads.txt 缺失。",
    intro:
      "使用 Unity 引擎出海的游戏团队大量采用 Unity LevelPlay（整合 ironSource 与 Unity Ads）。一旦在发版后出现填充率下跌，80% 以上源于 Adapter 版本冲突或 Android 打包混淆问题。",
    directAnswer: [
      "第一步务必按 App Version 拆分填充率：若老版本正常、新版本下跌 30%+，即可 100% 锁定为本次 Unity 打包或 Adapter 集成回归问题。",
      "若全版本同时下跌，则排查第三方竞价源（Google/Meta/Liftoff/Mintegral）凭证、手动底价过高与 app-ads.txt 状态。"
    ],
    formula: "LevelPlay 收益 = 广告可用性检查 × 填充率 × 完播/展示率 × (eCPM ÷ 1000)",
    checks: [
      "按 App Version 对比新旧版本的 Fill Rate 与 Show Rate。",
      "在正式签名混淆后的 Release APK 上运行 LevelPlay Integration Helper / Test Suite。",
      "检查 Android EDM4U / Gradle 依赖与 ProGuard keep 规则，排查 logcat 中 ClassNotFound 异常。",
      "确保接入至少 4–5 家实时竞价伙伴，避免过度依赖单一广告源导致高展示深度掉填充。",
      "导出 LevelPlay CSV 使用 eCPM Bazaar 本地工作台一键定位受损国家与广告源。"
    ],
    sections: [
      {
        title: "为什么 Debug 包测得好好的，上线 Release 包却掉填充？",
        body: "这是 Android Unity 打包最经典的坑：开启 R8/ProGuard 代码压缩后，第三方广告 Adapter 依赖的反射类被静默裁剪，导致线上真实用户初始化失败。每次升级 SDK 务必先做 5% 灰度发布观察 48 小时。"
      }
    ]
  },
  {
    slug: "topon-ecpm-fill-rate-diagnosis",
    eyebrow: "TopOn 出海排查",
    title: "TopOn（Taku）eCPM 与填充率下降诊断指南 (2027 出海混合变现)",
    metaTitle: "TopOn (Taku) eCPM 与填充率下降排查指南 (2027)",
    metaDescription:
      "TopOn 聚合收入、填充率或展示率突然下降？按流量分组（美国/日韩台/东南亚）、超时配置、Pangle/Mintegral/AdMob 竞价健康度与底价逐层排查。",
    intro:
      "TopOn（Taku）在中国出海休闲与混合变现游戏团队中使用极广。TopOn 报表同时提供清晰的填充率（Fill Rate）与展示率（Show Rate），善用这两项指标能把排查时间缩短一半。",
    directAnswer: [
      "排查 TopOn 异常时，第一时间按流量分组（Traffic Group：US / 日韩台 / 欧洲 / 东南亚拉美）和广告源拆开查看：切忌用一套全局瀑布流底价同时跑欧美 T1 和印度/东南亚 T3。",
      "如果填充率稳、展示率（Show Rate）掉超 15%，重点查瀑布流层数过多引发的请求超时与缓存失效；如果填充率掉，查 Q4→Q1 残留静态高底价与 Pangle/Mintegral/AdMob 的 app-ads.txt 及 SDK 状态。"
    ],
    formula: "TopOn 广告位收入 = 流量请求 × 填充率 × 展示率 × (加权 eCPM ÷ 1000)",
    checks: [
      "按 TopOn 流量分组拆分对比：独立查看美国、日本、台湾与东南亚/拉美趋势。",
      "区分 Fill Rate（源头供给）与 Show Rate（客户端缓存与展示时机）。",
      "清理低效冗长的传统瀑布流层级（避免 15+ 层串行超时），优先启用 Bidding 竞价。",
      "核查 AdMob、AppLovin、Mintegral、Pangle、Unity 在 app-ads.txt 中的完整声明。",
      "对照 2027 50 国 eCPM 基准表评估重点出海市场是否存在单价偏低空间。"
    ],
    sections: [
      {
        title: "出海多区 TopOn 分组黄金原则",
        body: "至少将流量拆分为 4 个独立分组：美国（US）、日韩港澳台（JP/KR/HK/TW）、英德法加澳等欧美 T1、以及东南亚/拉美/印度（ID/VN/BR/IN），分别为各组匹配合理的竞价源组合与动态底价策略。"
      }
    ]
  }
];

export function getZhGuide(slug: string) {
  return ZH_GUIDES_2027.find((g) => g.slug === slug);
}
