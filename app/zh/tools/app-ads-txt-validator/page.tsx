import type { Metadata } from "next";
import { FileCheck2 } from "lucide-react";
import { breadcrumbSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { GrowthPageFrame } from "../../../components/growth-page-frame";
import { JsonLd } from "../../../components/json-ld";
import { AppAdsTxtValidatorWidget } from "../../../components/tools/app-ads-txt-validator-widget";

export const metadata: Metadata = pageMetadata(
  "免费 app-ads.txt 在线检测与一键生成器（支持 AdMob / MAX / Unity / Mintegral / Pangle）",
  "浏览器本地校验 app-ads.txt 是否符合 IAB 1.0 规范：检测字段错误、重复行与 Google TAG ID（f08c47fec0942fa0），一键生成主流出海聚合平台模板。",
  "/zh/tools/app-ads-txt-validator/",
  { lang: "zh", enPath: "/tools/app-ads-txt-validator/", zhPath: "/zh/tools/app-ads-txt-validator/" }
);

export default function ZhAppAdsTxtValidatorPage() {
  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "免费 app-ads.txt 语法校验与生成器",
            description: "纯浏览器本地运行的 IAB app-ads.txt 语法审计与模板生成工具。",
            path: "/zh/tools/app-ads-txt-validator/",
            inLanguage: "zh-Hans",
            featureList: ["逐行 IAB 语法与域名规范检测", "Google TAG ID 与重复行检测", "8 大主流出海聚合平台模板一键生成"]
          }),
          breadcrumbSchema([
            { name: "中文首页", path: "/zh/" },
            { name: "免费工具", path: "/zh/tools/" },
            { name: "app-ads.txt 校验器", path: "/zh/tools/app-ads-txt-validator/" }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="zh"
        enHref="/tools/app-ads-txt-validator/"
        zhHref="/zh/tools/app-ads-txt-validator/"
        breadcrumbs={[
          { label: "中文首页", href: "/zh/" },
          { label: "免费工具", href: "/zh/tools/" },
          { label: "app-ads.txt 校验器" }
        ]}
        source="zh-tool-app-ads"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <FileCheck2 size={14} aria-hidden="true" />
            IAB 1.0 授权卖家合规检测
          </p>
          <h1>免费 app-ads.txt 语法校验与一键生成器</h1>
          <p className="growth-hero-lede">
            <code>app-ads.txt</code> 漏写聚合源、多一个逗号或 TAG ID 填错，都会静默砍掉品牌 DSP 出价与匹配率。粘贴即可 100% 本地完成语法排查。
          </p>
        </header>
        <AppAdsTxtValidatorWidget lang="zh" />
      </GrowthPageFrame>
    </>
  );
}
