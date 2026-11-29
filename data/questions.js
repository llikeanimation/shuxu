/* 题目：你发来的题放在这里。
   每条题 = 题干 + 你卡住的那一步 + 这一步怎么算出来的 + 它依赖哪条基础。
   basics 里填 data/basics.js 里的 id，页面会自动互相链接。

   模板（复制一份，去掉注释）：
   {
     id: "q-001",
     title: "求极限：分母通分之后不会算了",
     source: "2023 年真题 第 3 题",
     date: "2026-11-29",
     prompt: String.raw`求 $\lim_{x\to 0}\dfrac{1}{x}-\dfrac{1}{e^x-1}$`,
     stuck: String.raw`通分得到 $\dfrac{e^x-1-x}{x(e^x-1)}$ 之后，不知道分子怎么处理。`,
     steps: [
       String.raw`分子先看能不能用等价无穷小：$e^x-1-x\sim \dfrac{x^2}{2}$。`,
       String.raw`分母 $x(e^x-1)\sim x\cdot x=x^2$。`,
       String.raw`相除得 $\dfrac{1}{2}$。`,
     ],
     basics: ["fraction", "limit-moves"],
   },
*/
window.QUESTIONS = [];
