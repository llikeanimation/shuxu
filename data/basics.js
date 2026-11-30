/* 基础条目：以「算不动」为线索组织，不按教材章节。
   每条 = 为什么算不动 + 该动手做什么 + 一个例题 + 容易踩的坑。
   字符串一律用 String.raw，LaTeX 反斜杠不会丢。 */
window.BASICS = [
  {
    id: "factoring",
    title: "因式分解与展开",
    tags: ["代数", "最底层"],
    oneLiner: "式子是乘开的状态，题就做不动；先合起来，再算。",
    why: String.raw`高数里所谓“算不动”，很多不是不会公式，而是把一个本可以约掉、可以整体代入的式子，留在了展开状态。$x^3-1$ 摊开成 $x^3-1$ 就卡住，拆成 $(x-1)(x^2+x+1)$ 立刻能约。`,
    moves: [
      String.raw`平方差：$a^2-b^2=(a-b)(a+b)$`,
      String.raw`完全平方：$a^2\pm 2ab+b^2=(a\pm b)^2$`,
      String.raw`立方和差：$a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)$`,
      String.raw`十字相乘：$x^2+(p+q)x+pq=(x+p)(x+q)$`,
    ],
    example: {
      prompt: String.raw`求 $\lim_{x\to 1}\dfrac{x^3-1}{x-1}$`,
      steps: [
        String.raw`看到 $x^3-1$，先套立方差：$x^3-1=(x-1)(x^2+x+1)$。`,
        String.raw`代回原式：$\dfrac{(x-1)(x^2+x+1)}{x-1}=x^2+x+1$（$x\ne 1$）。`,
        String.raw`再令 $x\to 1$：$1+1+1=3$。`,
      ],
    },
    traps: [
      String.raw`见到 $x^2-1$、$x^3-1$、$1-\cos x$，先问一句“能不能拆”。`,
      String.raw`拆完记得看能不能约，约不掉再想别的。`,
    ],
  },
  {
    id: "fraction",
    title: "分式：通分、拆项、繁分式",
    tags: ["代数", "高频"],
    oneLiner: "分式算错，十有八九死在通分和取倒数。",
    why: String.raw`分式题看着复杂，其实只有三个动作：通分、约分、拆项。不会算，往往是分母没统一就先动分子，或者把 $\dfrac{1}{a}+\dfrac{1}{b}$ 直接写成 $\dfrac{1}{a+b}$。`,
    moves: [
      String.raw`通分：先找最小公分母，再动分子。`,
      String.raw`$\dfrac{1}{x}-\dfrac{1}{x+1}=\dfrac{(x+1)-x}{x(x+1)}=\dfrac{1}{x(x+1)}$`,
      String.raw`拆项：$\dfrac{1}{x(x+1)}=\dfrac{1}{x}-\dfrac{1}{x+1}$（裂项，积分常用）`,
      String.raw`繁分式：从最下面一层往上化，别一口气全乘。`,
    ],
    example: {
      prompt: String.raw`求 $\lim_{x\to 0}\left(\dfrac{1}{x}-\dfrac{1}{e^x-1}\right)$`,
      steps: [
        String.raw`先通分：$\dfrac{e^x-1-x}{x(e^x-1)}$。`,
        String.raw`分母 $x(e^x-1)\sim x^2$；分子 $e^x-1-x\sim \dfrac{x^2}{2}$。`,
        String.raw`于是原式 $=\dfrac{x^2/2}{x^2}=\dfrac{1}{2}$。`,
      ],
    },
    traps: [
      String.raw`$\dfrac{1}{a+b}\ne\dfrac{1}{a}+\dfrac{1}{b}$，这条错一次就够记一辈子。`,
      String.raw`通分之后别急着洛必达，先看能不能约。`,
    ],
  },
  {
    id: "radical",
    title: "根式与有理化",
    tags: ["代数", "极限常用"],
    oneLiner: "根号挡路，就乘个共轭把它挪走。",
    why: String.raw`$\dfrac{0}{0}$ 型里带根号，直接代 $0$ 会得到 $0/0$；把根号有理化，分子分母就能约出因子，极限一下就出来了。`,
    moves: [
      String.raw`$\sqrt{a}-\sqrt{b}$ 乘 $\sqrt{a}+\sqrt{b}$，用平方差消根号。`,
      String.raw`$\dfrac{1}{\sqrt{x+1}-1}$ 先分母有理化，再代 $x\to 0$。`,
      String.raw`$\sqrt{x^2+x}-x$ 先提 $x$，再上下同除 $x$。`,
    ],
    example: {
      prompt: String.raw`求 $\lim_{x\to 0}\dfrac{\sqrt{1+x}-1}{x}$`,
      steps: [
        String.raw`分子分母同乘 $\sqrt{1+x}+1$。`,
        String.raw`分子变成 $(1+x)-1=x$。`,
        String.raw`原式 $=\dfrac{1}{\sqrt{1+x}+1}\to\dfrac{1}{2}$。`,
      ],
    },
    traps: [
      String.raw`$-1$ 写成 $+1$ 是最常见的符号错，共轭要反号。`,
      String.raw`有理化之后别忘约分，约完才代值。`,
    ],
  },
  {
    id: "exp-rules",
    title: "指数",
    tags: ["指数", "你的笔记"],
    oneLiner: "同底相乘指数相加，相除指数相减；取倒数就是指数变号。",
    why: String.raw`指数式子算不动，常常不是不会，是不敢动：看到 $e^{2x}$、$e^{x^3}$ 就想整体代换。其实只要底数相同，指数就是普通的加减法。`,
    moves: [
      String.raw`$e^x\cdot e^x=e^{2x}$（同底相乘，指数相加）`,
      String.raw`$\dfrac{e^{2x}}{e^x}=e^{x}$（同底相除，指数相减）`,
      String.raw`$e^{x^3}$ 的倒数 $=\dfrac{1}{e^{x^3}}=e^{-x^3}$`,
      String.raw`一般地：$a^m a^n=a^{m+n}$，$\dfrac{a^m}{a^n}=a^{m-n}$`,
      String.raw`$a^{-n}=\dfrac{1}{a^n}$（取倒数，指数变号）`,
    ],
    example: {
      prompt: String.raw`化简 $\dfrac{e^{2x}\cdot e^{x^3}}{e^{x^3}}$`,
      steps: [
        String.raw`同底相乘，指数相加：$e^{2x}\cdot e^{x^3}=e^{2x+x^3}$。`,
        String.raw`同底相除，指数相减：$e^{2x+x^3-x^3}=e^{2x}$。`,
      ],
    },
    traps: [
      String.raw`$e^x\cdot e^x=e^{2x}$，不是 $e^{x^2}$。`,
      String.raw`$(e^x)^2$ 与 $e^{x^2}$ 是两回事：前者指数是 $2x$，后者指数是 $x^2$。`,
    ],
  },
  {
    id: "log-rules",
    title: "对数",
    tags: ["对数", "你的笔记"],
    oneLiner: "对数只干一件事：把里面的乘除变外面的加减，把指数搬到前面。",
    why: String.raw`对数题卡住，多半是把 $\ln$ 当普通字母在算。记住它只做两件事：乘除变加减、指数拉下来；反过来，外面的加减也能合回里面的乘除。`,
    moves: [
      String.raw`$\ln a+\ln b=\ln(ab)$`,
      String.raw`$\ln a-\ln b=\ln\dfrac{a}{b}$`,
      String.raw`$k\ln a=\ln a^k$`,
      String.raw`$e^{\ln a}=a$，$\ln e^a=a$`,
      String.raw`$\ln 1=0$，$\ln e=1$`,
      String.raw`$\ln\dfrac{1}{4}=-\ln 4$（取倒数，外面添负号）`,
      String.raw`换底：$\log_a b=\dfrac{\ln b}{\ln a}$`,
    ],
    example: {
      prompt: String.raw`化简 $\ln 8-\ln 2$，再算 $\ln\dfrac{1}{4}$`,
      steps: [
        String.raw`相减合回去：$\ln 8-\ln 2=\ln\dfrac{8}{2}=\ln 4$。`,
        String.raw`把指数搬到前面：$\ln 4=\ln 2^2=2\ln 2$。`,
        String.raw`取倒数添负号：$\ln\dfrac{1}{4}=-\ln 4=-2\ln 2$。`,
      ],
    },
    traps: [
      String.raw`$\ln(a+b)\ne\ln a+\ln b$，这条只对乘法成立。`,
      String.raw`$\ln a^k=k\ln a$ 要求 $a>0$；遇到 $a<0$ 先取绝对值。`,
    ],
  },
  {
    id: "trig",
    title: "三角恒等变形",
    tags: ["三角", "高频"],
    oneLiner: "三角题不是背公式，是把角统一、把次数降下来。",
    why: String.raw`$\sin$、$\cos$ 混着、角度不统一，式子就没法约。会用二倍角、降幂、辅助角，很多“难题”两步就化开了。`,
    moves: [
      String.raw`平方关系：$\sin^2x+\cos^2x=1$`,
      String.raw`二倍角：$\sin 2x=2\sin x\cos x$，$\cos 2x=1-2\sin^2x=2\cos^2x-1$`,
      String.raw`降幂：$\sin^2x=\dfrac{1-\cos 2x}{2}$，$\cos^2x=\dfrac{1+\cos 2x}{2}$`,
      String.raw`辅助角：$a\sin x+b\cos x=\sqrt{a^2+b^2}\sin(x+\varphi)$`,
    ],
    example: {
      prompt: String.raw`求 $\lim_{x\to 0}\dfrac{1-\cos x}{x^2}$`,
      steps: [
        String.raw`用半角：$1-\cos x=2\sin^2\dfrac{x}{2}$。`,
        String.raw`$\sin\dfrac{x}{2}\sim\dfrac{x}{2}$，所以 $2\sin^2\dfrac{x}{2}\sim 2\cdot\dfrac{x^2}{4}=\dfrac{x^2}{2}$。`,
        String.raw`原式 $=\dfrac{1}{2}$。`,
      ],
    },
    traps: [
      String.raw`$1-\cos x$ 不是 $0$，它是二阶无穷小。`,
      String.raw`$\sin x\sim x$ 只在 $x\to 0$ 且乘除结构里成立。`,
    ],
  },
  {
    id: "limit-moves",
    title: "求极限：先化简，再洛必达",
    tags: ["极限", "方法"],
    oneLiner: "洛必达不是第一步，是最后一步。",
    why: String.raw`很多人一看到 $\dfrac{0}{0}$ 就求导，结果越求越乱。极限的固定顺序是：代入看型 → 化简（因式分解、有理化、等价替换）→ 还不行再洛必达。`,
    moves: [
      String.raw`先代入，判断是 $\dfrac{0}{0}$、$\dfrac{\infty}{\infty}$ 还是 $1^\infty$。`,
      String.raw`$\dfrac{\infty}{\infty}$：上下同除最高次幂。`,
      String.raw`$1^\infty$：凑 $(1+u)^{1/u}\to e$。`,
      String.raw`带根号：先有理化；含三角：先化到 $\dfrac{\sin u}{u}$。`,
    ],
    example: {
      prompt: String.raw`求 $\lim_{x\to\infty}\dfrac{\sqrt{x^2+1}}{x+1}$`,
      steps: [
        String.raw`上下同除 $x$（$x>0$ 时 $\sqrt{x^2}=x$）。`,
        String.raw`得 $\dfrac{\sqrt{1+1/x^2}}{1+1/x}$。`,
        String.raw`令 $x\to\infty$：$\dfrac{1}{1}=1$。`,
      ],
    },
    traps: [
      String.raw`洛必达只对 $\dfrac{0}{0}$、$\dfrac{\infty}{\infty}$ 型有效，别乱用。`,
      String.raw`等价替换只能换乘除里的因子，加减里直接换会错。`,
    ],
  },
  {
    id: "derivative",
    title: "求导基本功",
    tags: ["微分", "计算"],
    oneLiner: "复合函数漏乘内层导数，是求导第一大错。",
    why: String.raw`求导公式都背过，错在链式法则：外层求完导，忘了乘内层。隐函数、参数方程，本质都是“多一个变量，多一步链式”。`,
    moves: [
      String.raw`链式：$\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$`,
      String.raw`隐函数：两边对 $x$ 求导，$y$ 当作 $y(x)$，出现 $y'$。`,
      String.raw`参数方程：$\dfrac{dy}{dx}=\dfrac{dy/dt}{dx/dt}$`,
      String.raw`幂指函数 $u^v$：取对数或写成 $e^{v\ln u}$。`,
      String.raw`求完导顺手化简：$\dfrac{\sec^2x}{\tan x}=\dfrac{1}{\sin x\cos x}=\dfrac{2}{\sin 2x}$。`,
    ],
    example: {
      prompt: String.raw`求 $y=\ln\sin x$ 的导数`,
      steps: [
        String.raw`外层是 $\ln u$，导数是 $\dfrac{1}{u}$。`,
        String.raw`内层 $u=\sin x$，导数是 $\cos x$。`,
        String.raw`$y'=\dfrac{1}{\sin x}\cdot\cos x=\cot x$。`,
      ],
    },
    traps: [
      String.raw`$\ln\sin x$ 的导数是 $\cot x$，不是 $\dfrac{1}{\sin x}$。`,
      String.raw`隐函数求导后，含 $y'$ 的项要合并再解出来。`,
    ],
  },
  {
    id: "integral",
    title: "不定积分基本功",
    tags: ["积分", "计算"],
    oneLiner: "积分靠“凑”：把被积式凑成 $f(u)\,du$。",
    why: String.raw`积分没有统一公式，全是变形：凑微分、分部、拆项、换元。卡住通常不是不会积，是没看出该凑哪一块。`,
    moves: [
      String.raw`凑微分：$\displaystyle\int f(g(x))g'(x)\,dx=\int f(u)\,du$。`,
      String.raw`分部：$\displaystyle\int u\,dv=uv-\int v\,du$，$u$ 按“反、对、幂、三、指”的顺序选。`,
      String.raw`有理函数：先拆成部分分式再积。`,
      String.raw`遇 $\sqrt{a^2-x^2}$ 令 $x=a\sin t$，遇 $\sqrt{x^2+a^2}$ 令 $x=a\tan t$。`,
    ],
    example: {
      prompt: String.raw`求 $\displaystyle\int\dfrac{\ln x}{x}\,dx$`,
      steps: [
        String.raw`注意到 $\dfrac{1}{x}dx=d(\ln x)$。`,
        String.raw`令 $u=\ln x$，原式 $=\displaystyle\int u\,du$。`,
        String.raw`$=\dfrac{u^2}{2}+C=\dfrac{(\ln x)^2}{2}+C$。`,
      ],
    },
    traps: [
      String.raw`不定积分最后别忘 $+C$。`,
      String.raw`凑微分时，系数要补：$dx=\dfrac{1}{2}d(2x)$。`,
      String.raw`常数系数别丢：$\displaystyle\int\dfrac{x}{2}dx=\dfrac{x^2}{4}$，不是 $x^2$。`,
    ],
  },
  {
    id: "definite",
    title: "定积分：换元要换限",
    tags: ["积分", "技巧"],
    oneLiner: "定积分比不定积分多两件事：上下限、对称性。",
    why: String.raw`定积分算出原函数只是第一步，代上下限才是收尾。换元不换限，是对答案最常见的原因；对称区间不会用奇偶性，会白算半天。`,
    moves: [
      String.raw`牛顿-莱布尼茨：$\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$。`,
      String.raw`换元：$x=\varphi(t)$ 时，上下限一起换成 $t$ 的范围。`,
      String.raw`对称区间：奇函数积分为 $0$，偶函数为 $2\displaystyle\int_0^a$。`,
      String.raw`变限积分：$\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt=f(x)$。`,
    ],
    example: {
      prompt: String.raw`求 $\displaystyle\int_{-1}^{1}x^3\cos x\,dx$`,
      steps: [
        String.raw`区间关于原点对称，先看奇偶。`,
        String.raw`$x^3$ 是奇函数，$\cos x$ 是偶函数，乘积是奇函数。`,
        String.raw`奇函数在对称区间上积分为 $0$，直接得 $0$。`,
      ],
    },
    traps: [
      String.raw`换元后忘了把 $a,b$ 换成 $t$ 的上下限。`,
      String.raw`偶函数是“两倍”，不是“零”，别记反。`,
    ],
  },
  {
    id: "var-limit",
    title: "变限积分：先把 x 挪出被积函数",
    tags: ["积分", "换元"],
    oneLiner: "上限带 x 好办；被积函数里也带 x，就先换元。",
    why: String.raw`变限积分求导，公式只对“被积函数里没有 $x$”成立。像 $F(x)=\displaystyle\int_0^{2x}f(t-2x)\,dt$ 这种，$x$ 既在上限里、又在 $f$ 的括号里，直接套公式必错：必须先换元，把 $x$ 从被积式里请出去。`,
    moves: [
      String.raw`基本公式：$\dfrac{d}{dx}\displaystyle\int_a^{\varphi(x)}f(t)\,dt=f(\varphi(x))\,\varphi'(x)$。`,
      String.raw`下限也含 $x$：$\dfrac{d}{dx}\displaystyle\int_{\psi(x)}^{\varphi(x)}f(t)\,dt=f(\varphi)\varphi'-f(\psi)\psi'$。`,
      String.raw`被积函数含 $x$：令 $u=t-kx$（$x$ 当常数，$du=dt$），换完再求导。`,
      String.raw`$x$ 与 $t$ 无关（如 $xe^{-t}$）：先把 $x$ 提到积分号外，再对 $x$ 用乘积法则。`,
      String.raw`换元时上下限跟着变：$t$ 的限要换成 $u$ 的限。`,
    ],
    example: {
      prompt: String.raw`$F(x)=\displaystyle\int_0^{2x}f(t-2x)\,dt$，求 $F'(x)$`,
      steps: [
        String.raw`换元 $u=t-2x$：$t=0\Rightarrow u=-2x$，$t=2x\Rightarrow u=0$。`,
        String.raw`$F(x)=\displaystyle\int_{-2x}^{0}f(u)\,du$，此时 $x$ 只在上下限里。`,
        String.raw`对 $x$ 求导：上限是常数，$F'(x)=0-f(-2x)\cdot(-2)=2f(-2x)$。`,
      ],
    },
    traps: [
      String.raw`没换元就套成 $f(2x)\cdot2$，把 $t-2x$ 里的那个 $x$ 漏掉了。`,
      String.raw`换元后还用原来的 $0\to 2x$，忘了改成 $-2x\to 0$。`,
      String.raw`下限含 $x$ 时求导要带负号：$\left(\displaystyle\int_x^a f\right)'=-f(x)$。`,
      String.raw`提出 $x$ 以后只对积分那部分求导，忘了外面的 $x$ 也要求导（漏掉乘积法则）。`,
    ],
  },
  {
    id: "double-int",
    title: "二重积分：先画图，再定先积谁",
    tags: ["二重积分", "画图"],
    oneLiner: "区域画不对，积分式写得再漂亮也是白算。",
    why: String.raw`二重积分卡住，十有八九不是不会积，是区域没画出来。画对了，“X 型还是 Y 型、先积 $x$ 还是先积 $y$、上下限写什么”就跟着出来了。`,
    moves: [
      String.raw`$\displaystyle\iint_D 1\,dA$ 就是 $D$ 的面积，遇到它不用真去积。`,
      String.raw`X 型：$a\le x\le b$，$\varphi_1(x)\le y\le\varphi_2(x)$，先对 $y$ 积。`,
      String.raw`Y 型：$c\le y\le d$，$\psi_1(y)\le x\le\psi_2(y)$，先对 $x$ 积。`,
      String.raw`被积函数带 $\sqrt{y^2-xy}$：先拆成 $\sqrt y\cdot\sqrt{y-x}$，与 $x$ 无关的 $\sqrt y$ 提到内层积分外面。`,
    ],
    example: {
      prompt: String.raw`计算 $$\iint_D\sqrt{y^2-xy}\,dxdy,\quad D:\ 0\le x\le y\le 1$$`,
      steps: [
        String.raw`区域是三角形，按 Y 型写：$\displaystyle\int_0^1 dy\int_0^y\sqrt{y^2-xy}\,dx$。`,
        String.raw`拆根号：$\sqrt{y^2-xy}=\sqrt y\cdot\sqrt{y-x}$，$\sqrt y$ 提到内层外面。`,
        String.raw`内层：$\displaystyle\int_0^y\sqrt{y-x}\,dx=\left[-\dfrac23(y-x)^{3/2}\right]_0^y=\dfrac23y^{3/2}$。`,
        String.raw`外层：$\displaystyle\int_0^1\sqrt y\cdot\dfrac23y^{3/2}dy=\dfrac23\int_0^1y^2dy=\dfrac29$。`,
      ],
    },
    traps: [
      String.raw`上下限写反，结果差一个负号。`,
      String.raw`区域的端点写坐标值，别把角度写进去：$x$ 的端点不是 $\dfrac{\pi}{4}$，$\dfrac{\pi}{4}$ 是极角 $\theta$。`,
      String.raw`圆扇形面积是 $\dfrac12r^2\theta$，别把弧长 $r\theta$ 当成面积。`,
    ],
  },
  {
    id: "area-plot",
    title: "面积题：先画图，找交点，再分区间",
    tags: ["定积分应用", "画图"],
    oneLiner: "图没画对，上下限写多少都是白算。",
    why: String.raw`面积公式只有一条：$\displaystyle\int(\text{上边界}-\text{下边界})\,dx$。难的不是积分，是判断每一段谁在上、从哪个交点开始、在哪里换人。`,
    moves: [
      String.raw`把几条曲线画在同一张草图里，标出两两交点。`,
      String.raw`从左往右扫，每个小区间里“上减下”。`,
      String.raw`上下边界换人的地方（交点）必须拆成两段积分。`,
      String.raw`面积一定是正的；算出负数，说明上下写反了。`,
    ],
    example: {
      prompt: String.raw`求 $xy=1$、$y=x^2$、$y=\dfrac12x$ 围成的面积`,
      steps: [
        String.raw`交点：$x^2=\dfrac12x\Rightarrow x=\dfrac12$；$xy=1$ 与 $y=\dfrac12x\Rightarrow x=\sqrt2$；$xy=1$ 与 $y=x^2\Rightarrow x=1$。`,
        String.raw`分两段：$\left[\dfrac12,1\right]$ 上边界 $x^2$、下边界 $\dfrac12x$；$[1,\sqrt2]$ 上边界 $\dfrac1x$、下边界 $\dfrac12x$。`,
        String.raw`第一段：$\displaystyle\int_{1/2}^{1}\left(x^2-\dfrac12x\right)dx=\dfrac{5}{48}$。`,
        String.raw`第二段：$\displaystyle\int_{1}^{\sqrt2}\left(\dfrac1x-\dfrac12x\right)dx=\ln\sqrt2-\dfrac14$。`,
        String.raw`相加：$\ln\sqrt2-\dfrac{7}{48}$。`,
      ],
    },
    traps: [
      String.raw`下限从 $0$ 开始写：区域其实从第一个交点 $\dfrac12$ 才开始。`,
      String.raw`两段之间忘了换边界，一直用同一个“上减下”。`,
    ],
  },
  {
    id: "completion",
    title: "配方法与“凑一项”",
    tags: ["代数", "技巧"],
    oneLiner: "看不出来，就配方；配不出来，就加一项减一项。",
    why: String.raw`二次式不配方，积分做不了、极值求不对。配方本质是把 $x^2+bx$ 补成一个完全平方，剩下的常数单独拎出来。`,
    moves: [
      String.raw`$x^2+bx+c=\left(x+\dfrac{b}{2}\right)^2+\left(c-\dfrac{b^2}{4}\right)$`,
      String.raw`加一项减一项，凑完全平方或凑出可约的因子。`,
      String.raw`$\dfrac{1}{x^2+2x+5}=\dfrac{1}{(x+1)^2+4}$，再套 $\arctan$。`,
    ],
    example: {
      prompt: String.raw`求 $\displaystyle\int\dfrac{dx}{x^2+2x+5}$`,
      steps: [
        String.raw`配方：$x^2+2x+5=(x+1)^2+4$。`,
        String.raw`令 $u=x+1$，$a=2$，套 $\displaystyle\int\dfrac{du}{u^2+a^2}=\dfrac{1}{a}\arctan\dfrac{u}{a}+C$。`,
        String.raw`得 $\dfrac{1}{2}\arctan\dfrac{x+1}{2}+C$。`,
      ],
    },
    traps: [
      String.raw`配方时 $\left(\dfrac{b}{2}\right)^2$ 要减掉，符号最容易错。`,
      String.raw`$\arctan$ 前的系数是 $\dfrac{1}{a}$，不是 $a$。`,
    ],
  },
];
