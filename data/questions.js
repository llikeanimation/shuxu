/* 错题：做错或做不动的题。
   每条 = 题干 + 正确怎么算（一步步） + 结果 + 用到的知识点。

   新增模板：
   {
     id: "q-xxx",
     date: "2026-11-30",
     prompt: String.raw`题干，公式用 $...$`,
     steps: [ String.raw`第一步`, String.raw`第二步` ],
     answer: String.raw`最终答案`,
     basics: ["id1", "id2"],   // 这题用到的知识点，填 data/basics.js 的 id
   },
*/
window.QUESTIONS = [
  {
    id: "q-var-limit",
    chapter: "一元函数积分学",
    date: "2026-11-29",
    prompt: String.raw`已知 $F(x)=\displaystyle\int_0^{2x}f(t-2x)\,dt$，则 $F'(x)=$（ ）
A. $2f(-2x)$　B. $-2f(-2x)$　C. $2f(2x)$　D. $-2f(2x)$`,
    steps: [
      String.raw`先看 $x$ 出现在哪：上限里有，$f$ 的括号里也有。上限里的好办，括号里的必须先换元请出去。`,
      String.raw`换元：令 $u=t-2x$（积分时 $x$ 当常数），$du=dt$。`,
      String.raw`换上下限：$t=0\Rightarrow u=-2x$；$t=2x\Rightarrow u=0$。`,
      String.raw`于是 $F(x)=\displaystyle\int_{-2x}^{0}f(u)\,du$，此时 $x$ 只剩在上下限里。`,
      String.raw`对 $x$ 求导：上限 $0$ 是常数，导数为 $0$；下限 $-2x$ 的导数是 $-2$，所以 $F'(x)=0-f(-2x)\cdot(-2)=2f(-2x)$。`,
      String.raw`选 A。`,
    ],
    answer: String.raw`A（$2f(-2x)$）`,
    basics: ["var-limit", "definite"],
  },
  {
    id: "q-piecewise",
    chapter: "一元函数积分学",
    date: "2026-11-29",
    prompt: String.raw`已知 $f(x)=\begin{cases}\sqrt{1-x^2}, & x\ge 0\\ x^2+1, & x<0\end{cases}$，求 $$F=\int_1^3 f(x-2)\,dx$$`,
    steps: [
      String.raw`换元：令 $t=x-2$，则 $dx=dt$。换元是为了把 $f$ 括号里的 $x-2$ 变成单个字母，好套分段式。`,
      String.raw`换上下限：$x=1\Rightarrow t=-1$；$x=3\Rightarrow t=1$。换元的下一步就是换限，不能留 $1\to3$。`,
      String.raw`原式 $=\displaystyle\int_{-1}^{1}f(t)\,dt$。`,
      String.raw`按 $t$ 的正负拆成两段：$t\in[-1,0)$ 用 $t^2+1$，$t\in[0,1]$ 用 $\sqrt{1-t^2}$。分段函数在分界点处要断开处理。`,
      String.raw`第一段的原函数：$F_1(t)=\dfrac{t^3}{3}+t$。`,
      String.raw`代上下限：$F_1(0)-F_1(-1)=0-\left(-\dfrac{1}{3}-1\right)=\dfrac{4}{3}$。`,
      String.raw`第二段：$\displaystyle\int_{0}^{1}\sqrt{1-t^2}\,dt$ 是单位圆四分之一的面积，等于 $\dfrac{\pi}{4}$。认出来就不用硬积。`,
      String.raw`两段相加：$\dfrac{4}{3}+\dfrac{\pi}{4}$。`,
    ],
    answer: String.raw`$\dfrac{4}{3}+\dfrac{\pi}{4}$`,
    basics: ["definite", "var-limit", "integral"],
  },
  {
    id: "q-xe-int",
    chapter: "一元函数积分学",
    date: "2026-11-30",
    prompt: String.raw`设 $f(x)=\displaystyle\int_{-2x^2}^{0}xe^{-t}\,dt$，则 $f'(x)=$（ ）
A. $-8x^3e^{2x^2}$　B. $4x^2e^{2x^2}$　C. $xe^{2x^2}-x$　D. $(4x^2+1)e^{2x^2}-1$`,
    steps: [
      String.raw`先看被积函数：$xe^{-t}$ 里的 $x$ 与积分变量 $t$ 无关，所以它是“常数”，可以提到积分号外：$f(x)=x\displaystyle\int_{-2x^2}^{0}e^{-t}\,dt$。`,
      String.raw`算这个积分：$\displaystyle\int e^{-t}dt=-e^{-t}$，所以 $\displaystyle\int_{-2x^2}^{0}e^{-t}dt=\left[-e^{-t}\right]_{-2x^2}^{0}=-1+e^{2x^2}$。`,
      String.raw`于是 $f(x)=x\left(e^{2x^2}-1\right)$，现在它是两个含 $x$ 的因式相乘。`,
      String.raw`乘积法则：$(uv)'=u'v+uv'$。取 $u=x$，$v=e^{2x^2}-1$，得 $f'(x)=1\cdot\left(e^{2x^2}-1\right)+x\cdot e^{2x^2}\cdot 4x$。`,
      String.raw`合并：$f'(x)=(4x^2+1)e^{2x^2}-1$，选 D。只算积分那部分会得到 B 的 $4x^2e^{2x^2}$，正是漏掉了 $u'v$ 那一项。`,
    ],
    answer: String.raw`D（$(4x^2+1)e^{2x^2}-1$）`,
    basics: ["var-limit", "derivative"],
  },
  {
    id: "q-sector-area",
    chapter: "多元函数微积分",
    date: "2026-11-30",
    prompt: String.raw`积分区域 $D$ 由直线 $y=x$、$x=0$ 以及曲线 $y=\sqrt{1-x^2}$ 围成，则 $\displaystyle\iint_D dxdy=$（ ）
A. $\pi$　B. $\dfrac{\pi}{2}$　C. $\dfrac{\pi}{4}$　D. $\dfrac{\pi}{8}$`,
    steps: [
      String.raw`先认被积函数：被积的是 $1$，所以 $\displaystyle\iint_D 1\,dA$ 就是区域 $D$ 的面积，不用真去积分。`,
      String.raw`画图：$y=\sqrt{1-x^2}$ 是单位圆的上半圆，$y=x$ 是过原点的 $45^\circ$ 线，$x=0$ 是 $y$ 轴。`,
      String.raw`定区域：夹在 $45^\circ$ 线与 $y$ 轴之间，就是单位圆里 $45^\circ$ 到 $90^\circ$ 的那块扇形。`,
      String.raw`套扇形面积公式 $S=\dfrac12r^2\theta$：$r=1$，$\theta=90^\circ-45^\circ=\dfrac{\pi}{4}$。`,
      String.raw`面积 $=\dfrac12\cdot1^2\cdot\dfrac{\pi}{4}=\dfrac{\pi}{8}$，选 D。`,
    ],
    answer: String.raw`D（$\dfrac{\pi}{8}$）`,
    basics: ["double-int"],
  },
  {
    id: "q-deriv-12",
    chapter: "一元函数微分学",
    date: "2026-11-30",
    prompt: String.raw`已知 $y=\ln\tan x+2^x+(x-3)^2$，求 $y'$。`,
    steps: [
      String.raw`三项分开求，先看第一项。$\ln\tan x$ 是复合函数：外层 $\ln u$，内层 $u=\tan x$。`,
      String.raw`$\left(\ln\tan x\right)'=\dfrac{(\tan x)'}{\tan x}=\dfrac{\sec^2x}{\tan x}$。`,
      String.raw`把它化开：$\sec^2x=\dfrac{1}{\cos^2x}$，$\tan x=\dfrac{\sin x}{\cos x}$，所以 $\dfrac{\sec^2x}{\tan x}=\dfrac{1}{\cos^2x}\cdot\dfrac{\cos x}{\sin x}=\dfrac{1}{\sin x\cos x}$。`,
      String.raw`第二项：$(2^x)'=2^x\ln 2$（底数是 $2$，不是 $e$，要乘 $\ln 2$）。`,
      String.raw`第三项：$\left((x-3)^2\right)'=2(x-3)$。`,
      String.raw`合并：$y'=\dfrac{1}{\sin x\cos x}+2^x\ln 2+2(x-3)$。`,
      String.raw`化简第一项：$\sin x\cos x=\dfrac12\sin 2x$，所以 $\dfrac{1}{\sin x\cos x}=\dfrac{2}{\sin 2x}$。注意它在分母上，结果是 $\dfrac{2}{\sin2x}$，不是 $\frac12\sin 2x$。`,
    ],
    answer: String.raw`$y'=\dfrac{2}{\sin 2x}+2^x\ln 2+2x-6$`,
    basics: ["derivative", "trig"],
  },
  {
    id: "q-double-sqrt",
    chapter: "多元函数微积分",
    date: "2026-11-30",
    prompt: String.raw`计算 $\displaystyle\iint_D\sqrt{y^2-xy}\,dxdy$，其中 $D$ 由直线 $y=x$、$x=0$、$y=1$ 围成。`,
    steps: [
      String.raw`画区域：$x$ 从 $0$ 到 $y$，$y$ 从 $0$ 到 $1$，是三角形。按 Y 型写：$\displaystyle\int_0^1 dy\int_0^y\sqrt{y^2-xy}\,dx$。`,
      String.raw`拆根号：$\sqrt{y^2-xy}=\sqrt{y(y-x)}=\sqrt y\cdot\sqrt{y-x}$。`,
      String.raw`为什么能把 $\sqrt y$ 提出来：对 $x$ 积分时 $y$ 是常数，所以 $\sqrt y$ 只跟外层有关，可以放到内层积分号外面。`,
      String.raw`内层：$\displaystyle\int_0^y\sqrt{y-x}\,dx$。令 $u=y-x$，$du=-dx$，得 $\left[-\dfrac23(y-x)^{3/2}\right]_0^y=\dfrac23y^{3/2}$。`,
      String.raw`那个 $d(y^2-xy)$ 是同一件事的另一种写法：$y^2-xy$ 对 $x$ 求导得 $-y$，所以 $d(y^2-xy)=-y\,dx$，凑微分时要补一个 $-\dfrac1y$。两种写法结果一样。`,
      String.raw`外层：$\displaystyle\int_0^1\sqrt y\cdot\dfrac23y^{3/2}dy=\dfrac23\int_0^1y^2dy=\dfrac23\cdot\dfrac13=\dfrac29$。`,
    ],
    answer: String.raw`$\dfrac{2}{9}$`,
    basics: ["double-int"],
  },
  {
    id: "q-area-three",
    chapter: "一元函数积分学",
    date: "2026-11-30",
    prompt: String.raw`求由曲线 $xy=1$、$y=x^2$ 和 $y=\dfrac12x$ 所围成图形的面积。`,
    steps: [
      String.raw`先求两两交点：$x^2=\dfrac12x\Rightarrow x=0,\dfrac12$；$xy=1$ 与 $y=\dfrac12x\Rightarrow x=\sqrt2$；$xy=1$ 与 $y=x^2\Rightarrow x=1$。`,
      String.raw`画图：三条线围出来的区域从交点 $\dfrac12$ 开始，到 $\sqrt2$ 结束。注意不是从 $0$ 开始——$0$ 到 $\dfrac12$ 那一段是 $x^2$ 在下面，不属于这块区域。`,
      String.raw`分两段：$\left[\dfrac12,1\right]$ 上边界 $x^2$、下边界 $\dfrac12x$；$[1,\sqrt2]$ 上边界 $\dfrac1x$、下边界 $\dfrac12x$。因为在 $x=1$ 处，上边界从 $x^2$ 换成了 $\dfrac1x$。`,
      String.raw`第一段：$\displaystyle\int_{1/2}^{1}\left(x^2-\dfrac12x\right)dx$。先求原函数：$\dfrac{x^3}{3}-\dfrac{x^2}{4}$（注意 $\displaystyle\int\dfrac{x}{2}dx=\dfrac{x^2}{4}$，系数别丢）。`,
      String.raw`代上下限：$\left[\dfrac{x^3}{3}-\dfrac{x^2}{4}\right]_{1/2}^{1}=\dfrac{1}{12}-\left(-\dfrac{1}{48}\right)=\dfrac{5}{48}$。`,
      String.raw`第二段：$\displaystyle\int_{1}^{\sqrt2}\left(\dfrac1x-\dfrac12x\right)dx=\left[\ln x-\dfrac{x^2}{4}\right]_{1}^{\sqrt2}=\left(\ln\sqrt2-\dfrac12\right)-\left(0-\dfrac14\right)=\ln\sqrt2-\dfrac14$。`,
      String.raw`两段相加：$\dfrac{5}{48}+\ln\sqrt2-\dfrac14=\ln\sqrt2-\dfrac{7}{48}$。`,
    ],
    answer: String.raw`$\ln\sqrt2-\dfrac{7}{48}$（约 $0.20$）`,
    basics: ["area-plot", "integral"],
  },
];
