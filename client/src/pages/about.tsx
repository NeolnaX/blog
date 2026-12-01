import { Separator } from "@/components/ui/separator";
import { SeoHead } from "@/components/seo-head";

export function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-[720px] py-[32px] lg:py-[56px] px-[16px] lg:px-0">
      <SeoHead
        title="关于"
        description="关于 NeolnaX's Blog —— 一个普通人的日常分享博客。"
        url="/about"
      />
      <h1 className="text-[28px] font-semibold tracking-[-0.02em]">关于</h1>
      <Separator className="my-[24px] bg-border/30" />
      <div className="prose-monolith">
        <p>你好，我是 NeolnaX。</p>
        <p>
          这个博客始于 2025 年冬天的一个念头：想把散落的想法、做过的项目，存档在这里。不为流量，不为展示，只是想给自己留个记录。
        </p>
        <p>
          我曾无数次开始写点什么，又无数次中途放弃。小学的日记本、中学的随笔、大学的技术笔记……它们大多不知所踪。这次，我想试试能不能走得久一点。
        </p>
        <h2>这里会记录</h2>
        <ul>
          <li>一些小项目的尝试与复盘</li>
          <li>阅读或观影后的零散思考</li>
          <li>偶尔闪过的念头，哪怕幼稚</li>
          <li>技术学习中的踩坑与收获</li>
        </ul>
        <h2>找到我</h2>
        <ul>
          <li>
            GitHub：
            <a href="https://github.com/NeolnaX/NeolnaX" target="_blank" rel="noreferrer">
              NeolnaX/NeolnaX
            </a>
          </li>
          <li>
            Twitter (X)：
            <a href="https://x.com/Maxuo234305" target="_blank" rel="noreferrer">
              @Maxuo234305
            </a>
          </li>
          <li>
            Steam：
            <a href="https://steamcommunity.com/profiles/76561198856566646/" target="_blank" rel="noreferrer">
              Steam 主页
            </a>
          </li>
          <li>
            Email：<a href="mailto:neolnax@outlook.com">neolnax@outlook.com</a>
          </li>
        </ul>
        <blockquote>
          <p>
            本站内容采用{" "}
            <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">
              CC BY-NC-SA 4.0
            </a>{" "}
            协议进行许可。
          </p>
        </blockquote>
      </div>
    </div>
  );
}
