import { getAuthorBySlug } from "./authors";
import { articleTranslations, categoryTranslations } from "./articles-en";
import type { SectionId } from "./sections";
import type { Locale } from "@/i18n/config";

export type Category =
  | "物理"
  | "生物"
  | "逻辑"
  | "心理"
  | "地球"
  | "经济"
  | "工程"
  | "哲学"
  | "奇思";

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "image"; src: string; alt?: string };

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  /** Fun one-liner for list cards (before opening the article) */
  teaser: string;
  content: ArticleBlock[];
  authorSlug: string;
  date: string;
  category: Category;
  section: SectionId;
  featured?: boolean;
  readTime: number;
}

export const categories: { id: Category; label: string; description: string }[] = [
  { id: "物理", label: "物理", description: "从圆周运动到宇宙尺度" },
  { id: "生物", label: "生物", description: "进化、仿生与自然奇观" },
  { id: "逻辑", label: "逻辑学", description: "推理、悖论与思维实验" },
  { id: "心理", label: "心理", description: "行为、记忆与认知" },
  { id: "地球", label: "地球", description: "气候、地质与行星" },
  { id: "经济", label: "经济", description: "博弈与日常决策" },
  { id: "工程", label: "工程", description: "仿生、设计与技术应用" },
  { id: "哲学", label: "哲学", description: "伦理、意识与思想实验" },
  { id: "奇思", label: "奇思", description: "what if 与脑洞问题" },
];

export const articles: Article[] = [
  {
    slug: "circular-motion",
    title: "甩书包是个神奇的运动",
    excerpt: "当一个物体做圆周运动时，即使速度大小不变，其方向也在不断改变。这种方向的变化需要加速度，而这个指向圆心的加速度，就是向心加速度Centripetal acceleration。",
    teaser: "书包转太快会掉下来——但掉下来之前，向心力已经悄悄上线了。",
    content: [
      { type: "paragraph", text: "显而易见，(AP物理1或者其他物理教材中中我们学到)" },
      { type: "image", src: "/articles/circular-motion/01.png" },
      { type: "paragraph", text: "当一个物体做圆周运动时，即使速度大小不变，其方向也在不断改变。这种方向的变化需要加速度，而这个指向圆心的加速度，就是向心加速度Centripetal acceleration。" },
      { type: "paragraph", text: "举个例子。当你用手抡起书包，使其在竖直平面内做圆周运动时，书包在最低点附近，绳子对书包的拉力（T）必须大于书包的重力（mg）。" },
      { type: "image", src: "/articles/circular-motion/02.png" },
      { type: "paragraph", text: "T - mg = mv²/r" },
      { type: "paragraph", text: "额外的拉力（T - mg）正是在提供向心力，使书包的运动路径从直线“弯”成圆弧。" },
      { type: "paragraph", text: "所以感觉书包在最低点时“变轻”了（更容易提起来），是因为你的力大部分用于提供向心力改变其方向，而非仅仅对抗重力。" },
      { type: "paragraph", text: "现在，让我们把书包转到圆周运动的最高点。在这个位置，情况变得有趣起来。" },
      { type: "paragraph", text: "在最高点，书包仍然在做圆周运动，所以它仍然需要一个指向圆心的向心力。但这一次，这个力是由谁提供的呢？重力（mg）和绳子的拉力（T）都指向圆心，但它们的作用方向是相同的。" },
      { type: "image", src: "/articles/circular-motion/03.png" },
      { type: "paragraph", text: "因此，在最高点，向心力是这两个力的合力，我们可以写出方程：T + mg = mv²/r" },
      { type: "paragraph", text: "从这个方程中，我们可以看到一些重要的东西。" },
      { type: "paragraph", text: "首先，为了维持圆周运动，速度（v）不能为零。如果速度太慢，那么所需的向心力（mv²/r）就会很小。" },
      { type: "paragraph", text: "当速度小到一定程度时，重力本身可能就足以提供所需的向心力，此时绳子的拉力（T）甚至可以为零。" },
      { type: "paragraph", text: "这就是为什么在最高点，书包会感觉“变重”了。你的手需要提供的拉力（T）加上书包自身的重力（mg）才能让它继续沿着圆弧运动，而不是直接掉下来。" },
      { type: "paragraph", text: "如果速度再慢一点，重力就会超过所需的向心力，书包就会脱离圆周轨道，开始做抛物线运动，也就是“掉下来”了。" },
      { type: "image", src: "/articles/circular-motion/04.png" },
      { type: "paragraph", text: "所以，通过分析圆周运动中不同位置的受力，我们就能理解为什么在最低点感觉书包变轻，而在最高点感觉书包变重了。这不仅仅是直觉，而是牛顿定律和向心力原理的完美体现。" },
      { type: "image", src: "/articles/circular-motion/05.jpeg" },
    ],
    authorSlug: "wayne-yu",
    date: "2026-06-10",
    category: "物理",
    section: "regular",
    readTime: 3,
  },
  {
    slug: "green-eyes-logic",
    title: "一百个逻辑学家的绿眼睛",
    excerpt: "在一座孤岛上，住着100位逻辑学家，他们从小居住在这里，岛上还有一名守卫，逻辑学家们无法离开岛屿，但是在夜晚，他们可以向守卫申请离开，如果申请人的眼睛是绿色的，守卫就会放他离开，如果是红色，则会被扔进岩浆。然而逻辑学家们都很胆小（只是这座岛上的逻辑学家，没有说你胆小😆），他们只在100%确认自己是绿眼睛的情况下，才会申请。",
    teaser: "你只说一句真话，一百个胆小逻辑学家在第 101 晚集体离岛。",
    content: [
      { type: "paragraph", text: "在一座孤岛上，住着100位逻辑学家，他们从小居住在这里，岛上还有一名守卫，逻辑学家们无法离开岛屿，但是在夜晚，他们可以向守卫申请离开，如果申请人的眼睛是绿色的，守卫就会放他离开，如果是红色，则会被扔进岩浆。然而逻辑学家们都很胆小（只是这座岛上的逻辑学家，没有说你胆小😆），他们只在100%确认自己是绿眼睛的情况下，才会申请。" },
      { type: "image", src: "/articles/green-eyes-logic/01.png" },
      { type: "paragraph", text: "事实上，所有人都是绿眼睛，他们彼此看得见，但是禁止交流（任何形式），岛上也没有任何可以反光让他们看见自己眼睛颜色的物品。" },
      { type: "paragraph", text: "由于媒体的报道，作为逻辑学家的你来到了这座岛屿，守卫允许你在离开前对所有的人说一句话，但是只能说一件他们已知的事，为了解放小岛，你会说什么？" },
      { type: "paragraph", text: "你们有100个人，守卫只有一个，冲啊！" },
      { type: "paragraph", text: "哎哎哎，走错频道了，这不是热血番啊！" },
      { type: "image", src: "/articles/green-eyes-logic/02.png" },
      { type: "paragraph", text: "别忘了，你也是一位厉害的逻辑学家，用用逻辑学家的办法！逻辑学家？既然只能说出已知的事实，那关键就在于100位逻辑学家通过事实和时间带来的新线索。" },
      { type: "paragraph", text: "想到这儿，你对着他们说：“你们中至少有一位是绿眼睛！”" },
      { type: "image", src: "/articles/green-eyes-logic/03.png" },
      { type: "paragraph", text: "守卫想了想，觉得你的话没什么问题，于是就放你离开了。" },
      { type: "paragraph", text: "第一晚，无人离开；第二晚，无人离开；第三晚，第四晚……直到第101晚过后，岛上所有人全部离开了。" },
      { type: "paragraph", text: "时间带来了什么？" },
      { type: "paragraph", text: "现在我们先简单来想：" },
      { type: "image", src: "/articles/green-eyes-logic/04.png" },
      { type: "paragraph", text: "假设岛上只有2个人（你和B），已知至少有一个人是绿眼睛。以B的视角，我们先假设你是红眼睛，那么B看得到你是红眼睛，且至少有一个人是绿眼睛，那么B一定是绿眼睛，所有B会在第一晚离开，但是B没有离开，说明B看来，你也是绿眼睛，所有第二晚，你们都离开了小岛。" },
      { type: "paragraph", text: "同样的道理，假设岛上只有3个人（你, A, B），已知至少有一个人是绿眼睛，以A的视角，假设你是红眼睛，你知道AB都是绿眼睛，A可以看到你是红眼睛，但B是绿眼睛，（B视角同理），所以第一晚，没有人离开。第二天，因为B没有离开，所以A就知道自己也是绿眼睛，所以AB会在第二晚一起离开，但事实上，第三天，无人离开，这是你就意识到，自己也是绿眼睛，所以第三晚所有人离开了。" },
      { type: "paragraph", text: "以此类推，岛屿上有100人，已知至少有一个人是绿眼睛，那么第101晚，所有人会一起离开，恭喜你，拯救了100位珍贵的逻辑学家！" },
      { type: "paragraph", text: "其实你还可以说“你们中至少有99人是绿眼睛”，但是这可能太明显了，守卫察觉后，如果你还没走远，被丢进火山的恐怕就成了你。" },
    ],
    authorSlug: "minnie-shu",
    date: "2026-06-18",
    category: "逻辑",
    section: "how-to",
    featured: true,
    readTime: 3,
  },
  {
    slug: "bird-evolution-biomimicry",
    title: "飞向蓝天的恐龙：鸟类进化与仿生学",
    excerpt: "《飞向蓝天的恐龙》大家一定很熟悉，是小学的一片课文，那你想知道鸟类祖先具体是怎么·一步步不足他们的空气动力学的缺陷吗？",
    teaser: "恐龙没学会飞之前，羽毛已经在偷偷修「漏风翅膀」的 bug 了。",
    content: [
      { type: "paragraph", text: "《飞向蓝天的恐龙》大家一定很熟悉，是小学的一片课文，那你想知道鸟类祖先具体是怎么·一步步不足他们的空气动力学的缺陷吗？" },
      { type: "paragraph", text: "1. 鸟类飞行的基本原理" },
      { type: "paragraph", text: "通过在上部和下部形成压力差来产生浮力。想是这样" },
      { type: "image", src: "/articles/bird-evolution-biomimicry/01.gif" },
      { type: "paragraph", text: "不难看出，飞机的形状与鸟类的翅膀颇为相似。" },
      { type: "paragraph", text: "2. 进化" },
      { type: "paragraph", text: "众所周知，鸟类是由恐龙进化而来的。" },
      { type: "paragraph", text: "问题 1：鸟类的祖先为何没有像翼龙那样使用膜状翅膀，而是使用羽毛呢？" },
      { type: "paragraph", text: "首先，在那个时期，翼龙的进化已经相当成熟，这使得它们在资源争夺方面更具竞争力。它们越相似，对诸如栖息地和猎物等资源的竞争就会越激烈，因为它们在生态系统中占据着相同的生态位。就好比你和你的同学计划申请同一所大学——斯坦福大学Stanford University，而你们两个都有能力在申请中取得成功。如果你们选择的申请专业相同，比如都是物理学，你们就必须竞争以争取有限的物理专业录取名额。而如果你们的专业不同，比如你学数学，而你的同学申请哲学，很容易意识到你们之间就不会有竞争。" },
      { type: "image", src: "/articles/bird-evolution-biomimicry/02.jpeg" },
      { type: "paragraph", text: "你和你的同学的情况与鸟类的祖先和翼龙所面临的情况类似，如果鸟类的祖先使用像翼龙那样的膜状翅膀，那么它们也会面临这种为了生存资源的激烈竞争。因此，为了避免这种激烈的竞争，鸟类的祖先倾向于长出羽毛。" },
      { type: "paragraph", text: "其次，羽毛具有诸多优点，比如轻盈、保暖（保持温暖/凉爽）、防水以及伪装（不同的颜色和图案）。这些羽毛的特性使恐龙能够在树冠中生存并繁衍后代。这就是为什么许多鸟类的祖先都生活在森林中的原因。" },
      { type: "paragraph", text: "显然，羽毛羽片两侧的羽枝长度是不同的。" },
      { type: "paragraph", text: "这种不同长度的羽枝在飞行时会导致羽片的不对称性，而这种不对称性是飞行过程中至关重要的空气动力学适应性特征。这种结构有助于鸟类控制气流、产生升力和推力，并在飞行过程中保持稳定。" },
      { type: "paragraph", text: "窄前缘：朝向风的方向一侧的羽毛羽片较窄且更坚硬。较短且不太灵活的前缘有助于羽毛在气压作用下抵抗扭曲（俯冲），并保持坚固的前端以穿透空气。" },
      { type: "paragraph", text: "宽后缘：后缘更宽且更灵活。这使得羽毛能够有效地重叠，形成在飞行强有力的下冲过程中连续且坚固的表面。" },
      { type: "paragraph", text: "动态扭曲：由于羽枝长度的差异，中央轴（羽轴）的位置向前缘靠近。这种偏离中心的位置使得单个羽毛在气流中能够以特定方式扭曲：" },
      { type: "paragraph", text: "在下冲过程中，羽毛被压在一起形成一个坚固的翼面，从而与空气接触，产生升力和推力。在向上飞行的过程中，气压会使羽毛发生轻微的扭曲和分离，从而让空气能够穿过翅膀，从而减少阻力。" },
      { type: "paragraph", text: "这种特殊的设计在飞行鸟类的主翼羽毛上表现得最为明显，而尾羽和身体上的轮廓羽毛通常则更为对称。" },
      { type: "paragraph", text: "起初，鸟类的祖先只是将那些飞行羽毛一个接一个地排列起来，如图所示。" },
      { type: "paragraph", text: "这样的方式存在的最大弊端就是——漏气" },
      { type: "paragraph", text: "飞行需要翅膀上下表面之间形成压力差（上表面流速快压力小，下表面流速慢压力大，即伯努利原理）。" },
      { type: "paragraph", text: "如果羽毛只是简单的排列，羽毛之间会有缝隙。空气会直接穿过这些缝隙，而不是流过羽毛表面。这就像一把破伞或一个筛子，根本无法形成产生升力所需的平滑低压区。" },
      { type: "image", src: "/articles/bird-evolution-biomimicry/03.jpeg" },
      { type: "image", src: "/articles/bird-evolution-biomimicry/04.jpeg" },
      { type: "paragraph", text: "哎？你别说，还真有恐龙用这样简单粗暴的方式解决了这个问题" },
      { type: "paragraph", text: "比如生活在距今约1.2亿年前早白垩纪我国东北的小盗龙，他们在后退上配置了一对不对称的飞羽。" },
      { type: "paragraph", text: "飞行的时候只需要向前等，后退的飞羽相当于给他们增加了一对副翼，再加上小盗龙发达的胸肌，终于制造出了勘勘够用的升力。" },
      { type: "image", src: "/articles/bird-evolution-biomimicry/05.jpeg" },
      { type: "paragraph", text: "哎，仔细想想人类最初发明的飞机，很多也是这种双层翼结构。而且就像人类的双翼机最终没有成为主流飞机一样，四翼构造的鸟类也很快落下帷幕。" },
      { type: "paragraph", text: "至此，鸟类祖先开始了双翼结构的发展。" },
    ],
    authorSlug: "minnie-shu",
    date: "2026-06-03",
    category: "工程",
    section: "regular",
    readTime: 4,
  },
  {
    slug: "prisoners-dilemma",
    title: "囚徒困境——你该怎么选择？",
    excerpt: "假如有一天，你和B一起去抢劫银行，结果两个人几天后一起被抓了，但是证据不够，不能直接定罪。所以你们两个被分开审问，你们相互不能交流。",
    teaser: "坦白还是沉默？友情在这里退场，纳什均衡登场。",
    content: [
      { type: "paragraph", text: "假如有一天，你和B一起去抢劫银行，结果两个人几天后一起被抓了，但是证据不够，不能直接定罪。所以你们两个被分开审问，你们相互不能交流。" },
      { type: "image", src: "/articles/prisoners-dilemma/01.png" },
      { type: "paragraph", text: "你有两个选择：坦白或者沉默。当然B也有这两个选择" },
      { type: "paragraph", text: "那么就会有一下几个结果：" },
      { type: "image", src: "/articles/prisoners-dilemma/02.jpeg" },
      { type: "paragraph", text: "拥有上帝视角的你一定会选择两个人都保持沉默，因为你们都只需要5年刑期就可以出狱，对比其他结果，你们总共的服刑时间最少（团队利益最大化），只有10年。" },
      { type: "paragraph", text: "但是聪明的你会发现，你有机会直接释放，这是对你最好的结果。" },
      { type: "paragraph", text: "因此，为了自己的利益最大化，你毫不犹豫的破坏了这个联盟。" },
      { type: "paragraph", text: "同理，对于B来说如果他选择坦白，他有机会直接释放。" },
      { type: "paragraph", text: "对于你们两个人来说，无论对方选什么，最优解都是坦白，最终你们会各自收获10年牢狱。" },
      { type: "paragraph", text: "在这个平衡下，你发现，你们都无法通过单方面改变自己的策略，来获取更多的利益了，这 Oligopoly（寡头市场）中Game Theory（博弈论）的重要概念—Nash Equilibrium （纳什均衡）" },
      { type: "image", src: "/articles/prisoners-dilemma/03.jpeg" },
      { type: "paragraph", text: "好了，现在你可以思考" },
      { type: "paragraph", text: "答案在下一期，请敬请期待！" },
    ],
    authorSlug: "divya-dai",
    date: "2026-05-28",
    category: "经济",
    section: "regular",
    readTime: 3,
  },
  {
    slug: "conformity-psychology",
    title: "做独一无二的星星：从众心理实验",
    excerpt: "在学校以及社会中，大家想必也出现过类似的想法，甚至为了迎合群体改变了个人性格或喜好。心理学家古斯塔夫·勒庞在《乌合之众》中早已警示：群体意识会吞噬个体的独立思考和自主判断，让人们在盲目跟从中丧失自我。",
    teaser: "电梯里所有人都背对门——你敢不转身吗？",
    content: [
      { type: "paragraph", text: "在学校以及社会中，大家想必也出现过类似的想法，甚至为了迎合群体改变了个人性格或喜好。心理学家古斯塔夫·勒庞在《乌合之众》中早已警示：群体意识会吞噬个体的独立思考和自主判断，让人们在盲目跟从中丧失自我。" },
      { type: "paragraph", text: "一，实验" },
      { type: "paragraph", text: "不知大家是否听过这样一个经典实验 ——电梯实验（又称 “Face the Rear” 实验）。这个实验早在 1962 年的美国开展，为后续研究从众心理的心理学家提供了重要参考价值。这个实验的步骤主要是：" },
      { type: "paragraph", text: "招募 3-5 名演员，统一指令进入电梯后背对门站立；在电梯内安装隐蔽拍摄设备。" },
      { type: "paragraph", text: "等待不知情被试进入电梯，此时演员已在梯内保持背对门姿势。" },
      { type: "paragraph", text: "若被试未从众，后续楼层安排更多演员进入，维持一致背对门行为。" },
      { type: "paragraph", text: "最终，约%80以上的被试者选择转身，甚至跟着做出更多无意义的模仿行为。" },
      { type: "paragraph", text: "还有一个实验：线段判断从众实验（ “Asch Conformity Experiments”）。该实验于 1951 年由美国心理学家阿希设计，是研究群体压力与从众行为的奠基性实验，也是实验课中验证社会影响理论的经典案例。这个实验步骤简单，在学校也可以复刻：" },
      { type: "image", src: "/articles/conformity-psychology/01.jpg" },
      { type: "paragraph", text: "制作实验材料 ——1 张画有 “标准线段” 的卡片，以及 4 张画有 “对比线段” 的卡片（其中 1 条与标准线段等长，其余 3 条明显不等长）；招募 6-8 名演员作为 “假被试”，统一指令：故意选择错误的对比线段作为答案；实验课教师担任记录员，准备记录表。" },
      { type: "paragraph", text: "将 1 名真实学生被试与所有假被试随机安排在教室座位上（确保真实被试不坐在第一个），告知所有人实验目的是 “测试视觉判断能力”，随后展示标准线段与对比线段卡片。" },
      { type: "paragraph", text: "按座位顺序依次让大家说出 “与标准线段等长的对比线段编号”，假被试们严格按照约定，统一说出错误答案；若真实被试首次未从众，重复展示 2-3 组不同线段卡片，假被试继续保持一致错误回答。" },
      { type: "paragraph", text: "实验课上的复刻结果显示约 75% 的真实被试至少有一次放弃自己的正确判断，跟随假被试选择错误答案；仅有 25% 的被试全程坚持自己的视觉判断，未受群体影响。" },
      { type: "paragraph", text: "诸如此类的实验还有很多，大家有兴趣也可以查一下。但这些实验的结论较为统一，不管是对是错，大约%70以上的被试者都选择跟从主流。" },
      { type: "paragraph", text: "二，在我们的生活中" },
      { type: "paragraph", text: "1. 一节课上，老师抛出一道选择题，让同学们先小组讨论再公布答案。小A快速算出答案是 A，可小组内发言时，其他 5 名同学都异口同声说 “肯定是 B”并且给出“证据”。小A犹豫了：“难道我哪里算错了？” 他反复检查，但步骤没问题，可听着大家一致的声音，越来越没底气。轮到他发言时，犹豫了几秒，最终决定说：“我也算的是 B。” 其实这道题的正确答案正是 A，小A 因为害怕自己是 “唯一错的人”，最终放弃了正确判断，跟着选了错误答案。" },
      { type: "paragraph", text: "这和电梯实验、线段实验的逻辑完全一致：群体一致的行为（哪怕是错误的）会制造 “多数即正确” 的错觉，让个体在信息模糊（不确定自己是否真的对）和害怕孤立的双重压力下，主动放弃独立判断。" },
      { type: "image", src: "/articles/conformity-psychology/02.jpeg" },
      { type: "paragraph", text: "2. 某部热门电影上映，即便对题材完全不感兴趣，也会因为朋友圈里全是影票和影评，为了能和大家有共同话题，特意挤出时间去影院打卡。" },
      { type: "paragraph", text: "这种行为无关事物本身的价值，只是在群体潮流的裹挟下，为了获得归属感、避免被孤立，而主动放弃了自己的判断与选择。" },
      { type: "paragraph", text: "从古至今，人类似乎都默认着一个潜在共识：多数人的选择即是正确，少数人的坚持便是错误。这不仅是一种根深蒂固的认知习惯，更是深深扎根于群体心理中的刻板印象。它让我们在面对意见分歧时，下意识地跟从多数，而非去审视事实本身。" },
      { type: "image", src: "/articles/conformity-psychology/03.jpg" },
      { type: "paragraph", text: "所以，有时候不必太在意所谓的“多数人”的言行或想法，" },
      { type: "paragraph", text: "正如勒庞所说：“群体只会干两种事 —— 锦上添花或落井下石”。在理性判断的基础上坚持自己的立场，相信自己才是最重要的。" },
      { type: "image", src: "/articles/conformity-psychology/04.jpeg" },
    ],
    authorSlug: "ruby-ren",
    date: "2026-05-26",
    category: "心理",
    section: "regular",
    readTime: 4,
  },
  {
    slug: "price-discrimination",
    title: "价格歧视",
    excerpt: "唯一的区别是他提前60天订票，你提前12个小时下单。结果他花了800元，你却花了2800元。你们甚至坐在相邻的座位。",
    teaser: "邻座机票 800，你的 2800——你们坐的是同一架飞机。",
    content: [
      { type: "image", src: "/articles/price-discrimination/01.png" },
      { type: "paragraph", text: "Q：价格歧视：为什么你的机票比别人贵？" },
      { type: "paragraph", text: "想象一下：你和你的朋友要飞往同一座城市，坐同一家飞机，吃同一家航司提供的飞机餐。" },
      { type: "paragraph", text: "唯一的区别是他提前60天订票，你提前12个小时下单。结果他花了800元，你却花了2800元。你们甚至坐在相邻的座位。" },
      { type: "image", src: "/articles/price-discrimination/02.png" },
      { type: "paragraph", text: "你可能会想：“这不公平！我们订的同一个航班啊！”" },
      { type: "paragraph", text: "但在经济学家的眼里，这不叫“偏心”，而是一种聪明的商业策略。这叫价格歧视（Price Discrimination）——而且，它可能让更多人都能买到自己需要的东西，同时也能让自己赚到钱。" },
      { type: "paragraph", text: "Q：什么是价格歧视？" },
      { type: "paragraph", text: "别被名字吓到。它不是种族歧视那种“歧视”，而是商家试图从每个顾客身上榨出他们愿意支付的最高价格。" },
      { type: "paragraph", text: "在理想世界里，如果商家知道你最多愿意花2800元购票，他就直接收你2800元；而那个最多只愿消费800元的人，就收他800元。这样，没人觉得“亏”，商家也赚得最多。" },
      { type: "paragraph", text: "但现实中，商家没法读心。所以他们用一些聪明的线索来猜你是谁：" },
      { type: "paragraph", text: "学生证？ → 可能预算有限 → 给折扣" },
      { type: "paragraph", text: "提前一个半月订票？ → 说明对价格更加敏感 → 需求弹性高" },
      { type: "paragraph", text: "到最后一刻才买票？ → 往往不在意价格→ 不打折" },
      { type: "paragraph", text: "所以，你同事多付的2000块，不是因为航空公司恨他，而是因为他在用行动告诉世界：“我急，我有钱，快让我上飞机！”而你提前订票的行为，则在说：“我虽然并不有钱，但我很有规划。”" },
      { type: "paragraph", text: "Q：为什么这样的“歧视”反倒是好事？" },
      { type: "paragraph", text: "我们简单来举个例子：" },
      { type: "paragraph", text: "假设没有价格歧视：" },
      { type: "image", src: "/articles/price-discrimination/03.png" },
      { type: "paragraph", text: "某一公园门票统一30元。" },
      { type: "paragraph", text: "老人每月退休金2000元，觉得太贵，不去。" },
      { type: "paragraph", text: "小孩零花钱只有5块，也不去。" },
      { type: "paragraph", text: "结果：公园冷清，收入少，无法运营。" },
      { type: "paragraph", text: "但如果对老人小孩收5元，其他人收30元：" },
      { type: "image", src: "/articles/price-discrimination/04.png" },
      { type: "paragraph", text: "吸引更多人来了" },
      { type: "paragraph", text: "公园收入反而更高" },
      { type: "paragraph", text: "而且没有谁被迫多付——你本来就想付30，现在还是付30。" },
      { type: "paragraph", text: "这在经济学上叫：通过价格歧视，把原本“死掉的交易”复活了。" },
      { type: "paragraph", text: "Hint：当然，这一切的前提是——商家得有定价权（price maker/market power），这也是为什么完美的价格歧视只会出现在垄断市场（monopoly: 整个市场被一个公司占有——理想化模型，现实中不存在)" },
      { type: "paragraph", text: "下次你可以这样观察世界：" },
      { type: "paragraph", text: "为什么软件有“教育版”？" },
      { type: "paragraph", text: "为什么 Sam’s Club要收会员费？" },
      { type: "paragraph", text: "你不是在被“区别对待”——你是在参与一场精妙的经济博弈。" },
      { type: "paragraph", text: "一张机票的价格，竟然可以因人而异。对于公司，只是在努力让那张机票，既让你开心，也让自己活下来。" },
    ],
    authorSlug: "divya-dai",
    date: "2026-05-25",
    category: "经济",
    section: "regular",
    readTime: 3,
  },
  {
    slug: "squirting-cucumber",
    title: "喷瓜：植物界最暴躁的「水枪」",
    excerpt: "在干燥的荒野与沙地间，伪装🥸着一种看似平凡、但却蕴含神秘😏的植物——喷瓜。它外表波澜不惊，可内心却“压力山大”。",
    teaser: "六倍大气压的果实之怒：一碰就喷，种子能飞十几米。",
    content: [
      { type: "paragraph", text: "在干燥的荒野与沙地间，伪装🥸着一种看似平凡、但却蕴含神秘😏的植物——喷瓜。它外表波澜不惊，可内心却“压力山大”。" },
      { type: "paragraph", text: "喷瓜的植株看起来普通极了，藤蔓细弱而坚韧，匍匐在干燥的土地上，叶片呈三角状，边缘略带粗齿，表面覆着一层淡淡的细毛，看上去朴实无华。（ps：但却内有乾坤）它的果实形如小小的黄瓜，表皮青绿色，布满略显粗糙的短刺，通俗来说如同细砂纸一般，带着微微扎手的粗糙感。它未成熟时果实便就紧实饱满，随着日渐成熟，果皮愈发紧绷，其内部压强可达6个大气压。整株植物低调地静🤫止在荒草与碎石间，不细看难以看出异常，可一旦成熟，便会以“不寻常”的方式，突现出于平凡外表之下的雷霆力量。" },
      { type: "paragraph", text: "喷瓜的果实成熟后，内部会不断积累黏液与压力。当压力达至临界点（约6个大气压，相当于607950帕，是普通汽车轮胎的3～4倍。）此时果实极度紧绷，轻微触碰就会触发喷射；若无人触碰，当压力超过果柄承受极限，它也会自行爆裂，将种子强力喷出，完成传播，解除封印。果柄脱落，整个果实如同被压紧的气囊突然释放，种子在强大的推力下以40公里时速高速喷出，最远可飞出十几米。这不仅仅是简单的“射手”喷射，而是经过自然磨砺的长期进化后，结构精准、动力高效的生物液压系统。" },
      { type: "paragraph", text: "（ps：喷瓜汁液有刺激性，观察时不要徒手直接触碰成熟果实，避免皮肤不适。）" },
      { type: "paragraph", text: "它的外壳柔韧而坚固，可谓刚柔并济。内部压力均匀分布，弹射方向稳定，能量利用率极高。这套天然设计，没有复杂零件，却简洁、可靠、稳定，让人类工程师深受启发。" },
      { type: "paragraph", text: "如今，人们从喷瓜的弹射机制中获得灵感，运用于工程弹射装置、农业播种机、救援抛投设备等领域。模仿它的压力释放结构，人类设计出更节能、更稳定的机械发射系统，在狭小空间内也能实现高效动力输出。（ps：“豌豆射手”作用颇大”啊哈哈）" },
      { type: "paragraph", text: "这看似暴躁无脑的爆裂，其实是喷瓜最聪明的生存智慧。在干燥贫瘠的环境里，水分和养分都十分珍惜。它不能让幼苗挤在母株周围争抢资源，便用最有力的方式，把后代送往更远、更适合生长的地方。" },
      { type: "paragraph", text: "古人云：“好风凭借力，送我上青云。”" },
      { type: "paragraph", text: "可也有人说：“无人扶我青云志，我自踏雪至山巅。”没有风的助力，没有动物的搬运，喷瓜只靠自己，完成了生命的延续。在干燥荒芜的土地上，它以一声无声的“爆裂”，书写着顽强而独特的生命故事。" },
    ],
    authorSlug: "meihua-li",
    date: "2026-06-08",
    category: "生物",
    section: "regular",
    readTime: 3,
  },
  {
    slug: "memory-deletion",
    title: "记忆可删，你删痛苦，还是连快乐一同抹去？",
    excerpt: "当记忆成为可被编辑、可被清除的存在，我们该抹去蚀骨的痛苦，还是连同温暖的快乐一并删除，以求得灵魂的彻底解脱？",
    teaser: "如果能删记忆，六位哲学家已经吵完架了——你站哪边？",
    content: [
      { type: "paragraph", text: "当记忆成为可被编辑、可被清除的存在，我们该抹去蚀骨的痛苦，还是连同温暖的快乐一并删除，以求得灵魂的彻底解脱？" },
      { type: "paragraph", text: "这可以是单纯的情感选择。如果我们想要在更高级的层面回答这个问题，就可以将它视作关乎生命本质、自我存在与终极价值的哲学命题。不过对于我们这些普通的“麻瓜”，在回答这个问题之前，可以先听听哲学大咖们怎么说。" },
      { type: "paragraph", text: "都不删阵营：（有些庞大）" },
      { type: "paragraph", text: "斯多葛学派：苦乐皆不删，唯求不动心" },
      { type: "paragraph", text: "他们给出的答案，简单却艰难：不删除痛苦的记忆，也不删除快乐的记忆。无论苦乐，全盘接纳，然后守住内心的理性，不被任何情绪裹挟。" },
      { type: "paragraph", text: "在斯多葛哲人眼中，快乐与痛苦，不过是生命表面的过客，并非灵魂的本质。马可·奥勒留、塞涅卡、爱比克泰德都相信，宇宙自有其必然的秩序——那是一种叫“逻各斯”的法则。我们所经历的一切，无论顺逆，都是这秩序的一部分，是命运这根长线上，绕不开的一结。痛苦，不一定是恶；快乐，也不一定是善。真正重要的，是我们能否守住内心的理性与德性——那才是唯一真正属于我们、可以由我们自己掌控的东西。" },
      { type: "paragraph", text: "马可·奥勒留在《沉思录》中写得很透彻：“你遭遇的一切，都是宇宙整体为你配给的必然，是命运织锦里，不可或缺的一根丝线。”" },
      { type: "paragraph", text: "所以，试图删除痛苦，是在逃避命运的安排；刻意抹去快乐，是在抗拒生活本来的样子。真正的自由，不是让自己变得麻木无感，而是让记忆留在那里，心里却不再翻江倒海——让记忆留存，却不被记忆桎梏。用一颗清醒的理性之心，看着苦乐来去。" },
      { type: "paragraph", text: "尼采：绝不删除，苦乐皆是生命的必需" },
      { type: "paragraph", text: "他给出的答案斩钉截铁：绝不删除任何记忆。痛苦与快乐，从来不是可以挑挑拣拣的选项，而是生命的一体两面——你接得住多少痛，才接得住多少喜。巨大的痛苦往往伴随着同等的幸福。" },
      { type: "paragraph", text: "在尼采看来，生命从来不是一门心思躲避痛苦、追逐快乐的过程。他的哲学站着两个根基：一个是权力意志，一个是永恒轮回。权力意志说的不是支配别人，而是生命骨子里的那股劲儿——要超越自己，要创造，要成为更大的自己。永恒轮回更狠，它逼着每个人问自己：如果每一个瞬间都将无限次重来，你还能不能拍着胸脯，对它说一声“好”？" },
      { type: "paragraph", text: "在这个尺度下，痛苦不再是那个需要拼命铲除的敌人。它成了淬炼灵魂的火，是让生命真正迸发出力量的泉。没有痛苦磨过，快乐就轻了，飘了，像一场没醒透的梦。只有被苦难压过的快乐，才有分量。" },
      { type: "paragraph", text: "《查拉图斯特拉如是说》里有一句话，美得让人心颤：“人必须在自身中保有混沌，方能孕育一颗舞动的星辰。”——什么意思？就是你心里那些乱糟糟的、还没理顺的东西，那些甚至让你痛苦的混沌，不是缺陷，是你创造力的本体。星辰，就是从这片混沌里跳出来的。" },
      { type: "paragraph", text: "《善恶的彼岸》里那句耳熟能详的话，更是掷地有声：“那些不能将我毁灭的，终将使我更为强大。”这不是窝在角落里给自己灌的鸡汤，而是主动迎上去，把苦难吞下去、转化成自己的骨头和血肉。" },
      { type: "paragraph", text: "尼采把这种活法推到了极致，给它起了个名字：爱命运。不是忍，不是受，是爱。爱它本来的样子，爱它全部的、不加筛选的样子。这意味着：你生命里发生的一切，都得接受，都得拥抱，都得当作自己的一部分——痛苦是你的底色，它让你沉得下去；快乐是你的光芒，它让你亮得起来。两样都在，你才是完整的你。" },
      { type: "paragraph", text: "删掉痛苦，就是削弱自己的生命力；否定过去，就是否定那个一路活到现在的自己。一个人若只敢记住快乐，便从未真正活过——快乐若是没有痛苦的映照，终究只是一场浅薄的梦呓。" },
      { type: "paragraph", text: "萨特：不删为承担，删则自欺消解自我" },
      { type: "paragraph", text: "他给出的答案带着一种冷峻的责任感：不删除记忆。因为删除的那一刻，你删除的不是往事，而是自己。" },
      { type: "paragraph", text: "萨特有一句核心的话，叫“存在先于本质”。什么意思？人不是生下来就带着固定的样子，没有什么预先画好的人生图纸。你是什么样的人，全看你做了什么、选了什么、经历了什么——是全部的行动和记忆，一针一线，把自己缝成了今天这个样子。记忆不是随身携带的行李，行李可以扔；记忆是你的血肉，扔了，人就空了。" },
      { type: "paragraph", text: "他在《存在与虚无》里说得斩钉截铁：“人无非是他自己造就的那个东西，是其所有行动的总和。”" },
      { type: "paragraph", text: "所以，删除痛苦的记忆，不是甩掉包袱，而是逃避自己曾经走过的路。那些不堪的、后悔的、想抹去的——恰恰是它们，让你成了你。萨特管这种逃避叫“自欺”。自欺就是对自己撒谎，假装自己可以不认账，假装可以轻飘飘地活着，不背负任何重量。把快乐和痛苦一并删掉，看起来清净了，其实是把自己一点点削薄，最后削成一个影子，遁入虚无。" },
      { type: "paragraph", text: "没有绝对正确的选择，这是萨特给的自由，也是给的担子。但有一条界限很清楚：选择删除，是拒绝成为自己；选择留存，是接住所有过往。不躲不藏，坦坦荡荡！" },
      { type: "paragraph", text: "删一半阵营：" },
      { type: "paragraph", text: "伊壁鸠鲁：删苦留乐，追寻灵魂的宁静" },
      { type: "paragraph", text: "最终定论：删除所有痛苦记忆，完整保留快乐记忆" },
      { type: "paragraph", text: "伊壁鸠鲁以ataraxia（灵魂无纷扰） 为人生最高的善，将痛苦判定为唯一的恶，快乐视为与生俱来的终极追求。这里的快乐绝非纵欲狂欢，而是身体无痛苦、灵魂无烦忧的宁静状态，是符合自然本性的本真愉悦。" },
      { type: "paragraph", text: "在《致美诺西斯的信》中，伊壁鸠鲁界定：“快乐是生命的起点与终点，是我们第一且与生俱来的善，是一切选择的标尺。” 痛苦是破坏灵魂宁静的外敌，是扰乱内心平和的枷锁，必须彻底删除；而快乐是守护生命本真的养分，是抵达宁静的路径，理应完整留存。删苦存乐，不是逃避现实，而是遵循自然本性，让灵魂摆脱痛苦的桎梏，获得永恒的安宁与自由。" },
      { type: "paragraph", text: "伊壁鸠鲁：删苦留乐，让灵魂恢复出厂设置" },
      { type: "paragraph", text: "他给出的答案，在哲学史上独树一帜：删除所有痛苦记忆，完整保留快乐记忆。" },
      { type: "paragraph", text: "伊壁鸠鲁的哲学，起点和终点都是同一个词：ataraxia——灵魂的无纷扰。这不是醉生梦死的狂欢，而是身体不疼、心里不乱的宁静状态。他认定，痛苦是唯一的恶，快乐是与生俱来的善。注意，这里的快乐不是灯红酒绿的放纵，而是符合自然本性的满足——饿了吃饭、渴了喝水、恐惧时获得抚慰，这些最简单、最本真的愉悦，才是真正的快乐。" },
      { type: "paragraph", text: "他在《致美诺西斯的信》里写得很明确：“快乐是生命的起点与终点，是我们第一且与生俱来的善，是一切选择的标尺。”" },
      { type: "paragraph", text: "所以，对待记忆的态度也由此划定：痛苦是破坏宁静的敌人，是灵魂的枷锁，必须彻底删除；快乐是滋养生命的养分，是抵达安宁的路标，理应完整留存。这不是懦弱者的自我麻醉，也不是对现实的逃避——恰恰相反，这是对自然本性的忠实。人活着，求的就是少疼一点、多安一点。把苦的记忆清空，让甜的记忆留下，灵魂才能腾出地方，装下真正的安宁。" },
      { type: "paragraph", text: "删苦留乐，不是削薄生命，而是让生命回归它本该有的样子——轻装上阵，心里不压事，夜里不做噩梦。灵魂宁静了，人便自由了。" },
      { type: "paragraph", text: "全删阵营：" },
      { type: "paragraph", text: "柏拉图：苦乐尽删，涤荡幻影归本真" },
      { type: "paragraph", text: "简单来说，柏拉图的观点是：不管痛苦的记忆，还是快乐的记忆，都应该彻底删掉，这样才能摆脱感官带给我们的幻觉。" },
      { type: "paragraph", text: "柏拉图认为，我们生活的这个世界，一切看到、听到、感受到的东西，都只是真实世界（他叫“理念世界”）的一个模糊的影子。而我们记忆里的痛苦和快乐，都来自身体的感受，是灵魂被困在肉体里才产生的假象。这些情绪一会儿有一会儿没，很不可靠，正是它们挡住了灵魂回到那个真实、完美的世界的路。" },
      { type: "paragraph", text: "柏拉图在《斐多篇》里说得很明白：“只有灵魂摆脱肉体的烦恼和困扰，抛开感官的干扰，才能看清真正的真理和永恒的善。”" },
      { type: "paragraph", text: "为什么要把快乐和痛苦的记忆都删掉呢？因为快乐会让人沉迷在吃喝玩乐的享受里，总想再来一次；痛苦会让人烦躁、钻牛角尖，总想为什么偏偏是我。这两种情绪都会把人牢牢地困住。" },
      { type: "paragraph", text: "所以，删除记忆，不是要逃避什么，而是为了净化灵魂——把那些由身体带来的苦乐幻觉彻底清空，把那些世俗经历的牵绊全部拿掉。这样，理性才能回归纯粹，灵魂才能挣脱肉体的牢笼，回到那个永恒不变的真实世界。" },
      { type: "paragraph", text: "打破规则阵营：" },
      { type: "paragraph", text: "庄子：不删不留，坐忘超脱物我两忘" },
      { type: "paragraph", text: "简单来说，庄子对待痛苦和快乐的记忆，既不删掉，也不留着——他根本就不回答这个问题。因为一旦纠结“删还是不删”，就已经在跟它较劲了。只要心里不执着、不抓住不放，人自然就超脱了苦乐。" },
      { type: "paragraph", text: "庄子的哲学，讲的是“齐物”（万物本是一回事）和“逍遥”（真正的自在）。在他看来，解脱不是靠“删除”，而是靠“坐忘”和“无心”。" },
      { type: "paragraph", text: "为什么不用删？因为庄子觉得，天地万物都是“气”变的，痛苦和快乐就像白天黑夜、春夏秋冬一样，都是自然的流转。它们本来就没有好坏之分，你不需要刻意消除，也不需要刻意追求。" },
      { type: "paragraph", text: "《庄子·大宗师》里说“坐忘”的状态：“堕肢体，黜聪明，离形去知，同于大通，是谓坐忘。”说白了就是：忘了自己的身体，放下自己的聪明，离开形体的感觉，抛开头脑的是非，和天地大道融为一体。" },
      { type: "paragraph", text: "《庄子·应帝王》里打了个比方：“至人之用心若镜，不将不迎，应而不藏，故能胜物而不伤。”得道之人的心像一面镜子——东西来了就照，走了就让它走，不讨好，不迎接，照得清清楚楚，但心里不存东西。所以他能应对外物，却不被外物所伤。" },
      { type: "paragraph", text: "庄子的“忘”，绝非记忆的抹除，而是内心不攀援、不粘滞、不被苦乐束缚。记忆还在，痛苦和快乐的感觉也还在，但它们已经不能再扰乱你了。" },
      { type: "paragraph", text: "就像用镜子照东西——东西来就来，走就走，镜子还是干干净净。记忆留着，但心已经超脱了记忆，这才是真正的逍遥自在。" },
      { type: "paragraph", text: "结语" },
      { type: "paragraph", text: "记忆的本质，是自我存在的证明。六位先哲的选择，本质上是对生命意义的不同诠释：斯多葛以理性接纳，柏拉图以超脱净化，尼采以意志拥抱，伊壁鸠鲁以宁静取舍，萨特以承担坚守，庄子以无心逍遥。真正的成熟，是读懂每一种哲学，最终选择与自己的记忆和解。" },
      { type: "paragraph", text: "看了这么多观点，面前的“哲学家们”，有没有你们心之所属的阵营呢？" },
      { type: "paragraph", text: "其实若记忆可删，答案从来不在“删”与“不删”，而在于你如何看待生命：是逃避苦难，还是超越苦难；是执着苦乐，还是超脱苦乐。这个问题永远没有标准答案，每一种答案都是精彩纷呈的人生。" },
    ],
    authorSlug: "zihan-li",
    date: "2026-06-05",
    category: "哲学",
    section: "what-if",
    readTime: 11,
  },
  {
    slug: "murphys-law",
    title: "倒霉只是主观视角——墨菲定律",
    excerpt: "上学快迟到了，却偏偏遇到堵车和很多红灯；反复检查的文件，提交后仍会发现疏漏；越是害怕说错话，关键时刻越会语无伦次。这些看似“倒霉”的巧合，背后都指向一个被广泛熟知却常被误解的概念——墨菲定律。所以墨菲定律到底是什么？是玄学意义上的“倒霉诅咒”，还是一个单纯的数学概率问题？墨菲定律本质上是一种社会心理学与工程心理学交叉的心理定律，它并非 “诅咒”与纯粹概率推导...",
    teaser: "越怕迟到越堵车——可能不是老天整你，是大脑在配合演出。",
    content: [
      { type: "paragraph", text: "上学快迟到了，却偏偏遇到堵车和很多红灯；反复检查的文件，提交后仍会发现疏漏；越是害怕说错话，关键时刻越会语无伦次。这些看似“倒霉”的巧合，背后都指向一个被广泛熟知却常被误解的概念——墨菲定律。所以墨菲定律到底是什么？是玄学意义上的“倒霉诅咒”，还是一个单纯的数学概率问题？墨菲定律本质上是一种社会心理学与工程心理学交叉的心理定律，它并非 “诅咒”与纯粹概率推导，而是人类认知偏差、心理暗示与客观概率相互作用的必然结果，是扎根于人性弱点与社会实践的心理学定律。" },
      { type: "paragraph", text: "很多人以为墨菲定律是心理学家提出来的，其实它诞生于美国空军的一次实验。" },
      { type: "image", src: "/articles/murphys-law/01.png" },
      { type: "paragraph", text: "1949年，美国空军工程师爱德华・墨菲（Edward A. Murphy）参与一项载人火箭减速测试，需要给志愿者安装传感器。传感器有正负两极，安装逻辑简单到不可能出错，可负责操作的技师，偏偏两次都装反了，导致实验彻底失败。脾气急躁的墨菲忍不住吐槽：“如果一件事有可能出错，让他去做，就一定会出错。”可他也没想到，自己随口说出来的一句话，却会变成对科学家影响巨大的一个定律。人们总爱将它曲解为 “悲观的宿命论”，以为它是在说 “只要担心坏事发生，就一定会降临”。可追根溯源便会发现，墨菲定律从不是消极的预言，而是一句清醒的风险警示。" },
      { type: "paragraph", text: "心理学家发现，人类有种天生的认知缺陷，叫做“确认偏误”。也就是大脑会自动过滤信息，只让你看到你相信的事情，强化你的认知，而把相反的东西过滤掉。而有时你越怕什么，你的大脑和身体就越会把它们变成现实，像自己给自己下了“诅咒”。负面的预期会让你自己改了行为模式，亲手把担心的事情变成现实。这在心理学中被称为“自证预言”。" },
      { type: "paragraph", text: "人类的认知并非绝对理性，而是存在诸多先天偏差，这些偏差会直接导致我们低估风险、放大负面结果，进而印证墨菲定律。" },
      { type: "paragraph", text: "第一种是负面偏差（Negativity Bias）。大脑对负面信息的加工速度更快、记忆更持久。在进化过程中，人类为了规避危险、生存下去，逐渐形成了“优先关注负面信息”的本能。关注“可能出错的事情”，比关注“顺利完成的事情”更能帮助我们规避风险。这种本能反映在日常生活中，就是我们会对“坏结果”印象深刻，而对“好结果”习以为常，进而产生“坏结果总在发生”的错觉。例如大多数天气还不错的时候人们就会当成正常现象，而突然一次心情不好又狂风暴雨，就会深刻的存储在记忆里。当我们开始回忆的时候，这些“坏事情”总会被我们的大脑“置顶”。久而久之，人们就会认为“老天和我过不去”。这正是墨菲定律被强化的核心认知基础。" },
      { type: "paragraph", text: "第二种是乐观偏差（Optimism Bias）。大多数人都会高估自己的能力和运气，低估坏结果发生的概率。这种偏差让我们常常心存侥幸，认为“小概率事件不会发生在自己身上”。比如，开车时认为“偶尔闯红灯不会被拍到”，提交文件时认为“偶尔一次不检查AI率也不会有问题”。这种乐观偏差，恰恰会让我们放松警惕、减少准备，进而增加坏结果发生的概率，最终印证墨菲定律的警示。" },
      { type: "paragraph", text: "墨菲定律不只在心理层面成立，它在数学上更具备必然性，这也是它被科学界真正认可的原因。假设一件坏事发生的概率只有1%，影响不大。但如果重复做几百上千次甚至更多，就变成了必然发生。历史上有很多看似不可能的事情，最终都发生了。例如泰坦尼克号、挑战者号、核泄漏等很多的空难海难，其实都是一些小的疏忽造成的。这些看似不值一提的小问题，单次出现时几乎不会引发危机，可当无数个微小隐患叠加、无数次操作不断重复，原本极低的出错概率，便会在时间与次数的累积中被无限放大。原本的 “偶然” 慢慢变成 “大概率”，最终成为无法避免的 “必然”。这就是墨菲定律最核心的科学内核：只要存在出错的可能，无论概率多小，在足够长的时间和足够多的尝试里，它终究会发生。那些震撼世人的重大事故，从来不是毫无缘由的厄运，而是微小疏漏不断累积、风险概率逐步兑现的结果，这也让墨菲定律成为了警示世人重视细节、防范风险的科学定律。" },
      { type: "paragraph", text: "我们该如何面对墨菲定律？它无法被彻底避免，人类只能换种思路看待这些不好的事情，减少这些事情发生的可能性。" },
      { type: "image", src: "/articles/murphys-law/02.png" },
      { type: "paragraph", text: "首先要不被大脑的负面本能牵着走。学会客观看待得失，不刻意放大一次失误的影响，也不忽视日常里的顺利与安稳，跳出 “总觉得坏事会降临” 的心理预设，从根源上弱化墨菲定律的心理暗示。其次要重视微小隐患，杜绝侥幸心理。既然小概率风险会在重复中变成必然，就不能放过任何一个细节疏漏。做事前多一步检查、多一份严谨，把潜在的小问题提前解决，从数学层面降低意外发生的可能。最后要做好风险预案，坦然承认 “凡事可能出错”，但不被动等待出错，而是提前设想最坏的情况并准备应对方案。当我们对风险有预判、有对策，即便意外来临，也能从容化解。" },
      { type: "paragraph", text: "最后引用《星际穿越》的一句话作为结尾吧，“墨菲定律指的并不是说坏事一定发生，而是说该来的永远都会来临。”" },
    ],
    authorSlug: "ruby-ren",
    date: "2026-06-15",
    category: "心理",
    section: "regular",
    readTime: 6,
  },
  {
    slug: "be-unique-star",
    title: "如何证明我并非唯一的真人",
    excerpt: "若假设全世界唯有我是真实存在的人，其余皆是行为完美的NPC，我们可通过严谨的逻辑尝试证伪。",
    teaser: "如果全世界都是 NPC，你怎么证明自己不在名单里？",
    content: [
      { type: "paragraph", text: "若假设全世界唯有我是真实存在的人，其余皆是行为完美的NPC，我们可通过严谨的逻辑尝试证伪。" },
      { type: "paragraph", text: "首先，观察他人是否具备非程式化的不可预测性。真人常出现犹豫、矛盾、即兴选择与情绪偏差，而完美NPC理论上遵循固定逻辑，难以长期呈现无规律的真实反应。" },
      { type: "paragraph", text: "其次，检验他人是否拥有自主情感与共情能力。真正的痛苦、善意、孤独与动容，并非单纯的程序模拟，其内在体验难以被完全复刻。" },
      { type: "paragraph", text: "最后，从自我意识反思，我会产生怀疑、孤独与对存在的追问，若世界仅为我构建，这类质疑自身存在的意识便缺乏合理的设计逻辑。" },
      { type: "paragraph", text: "综上，这些特征可作为倾向于证伪该假设的依据，虽无法绝对证实，但足以让这一猜想难以成立。" },
    ],
    authorSlug: "zihan-li",
    date: "2026-05-20",
    category: "逻辑",
    section: "how-to",
    readTime: 3,
  },
  {
    slug: "drain-earth-water",
    title: "如果把地球上的水全部抽干，地球会变成什么样？",
    excerpt: "海洋约占地球表面积的百分之七十一，如果把地球上所有的水抽干，地球将变成一个对我们完全陌生的、死寂的星球。这个过程将依次露出从我们熟悉的大陆架，到深不可测的海沟。",
    teaser: "抽干海水后，你能步行去钓鱼岛——然后一路走到马里亚纳海沟。",
    content: [
      { type: "paragraph", text: "海洋约占地球表面积的百分之七十一，如果把地球上所有的水抽干，地球将变成一个对我们完全陌生的、死寂的星球。这个过程将依次露出从我们熟悉的大陆架，到深不可测的海沟。" },
      { type: "paragraph", text: "这时候最有意思的是有些原本被海洋隔离的地方会通过露出的地方连起来，比如说：" },
      { type: "paragraph", text: "东南亚广阔大陆架露出，连接巽他群岛 这些区域本是冰河期陆桥，抽水后重现，人类与动物迁徙的远古通道重见天日。" },
      { type: "paragraph", text: "比较有趣的是，这个时候你可以从中国东部沿海城市出发，一路步行穿过大陆架走到我们的钓鱼岛。" },
      { type: "paragraph", text: "第二阶段：-2000至-3000米  当海水下降到海平面以下2000米左右的时候，大陆坡就完全露出水面了，大陆坡是大陆架与大洋底部平原过渡的坡面，这些大陆坡宽度可达几十到几百公里。当海水下降3000米左右的时候，有一块位于南极大陆附近的陆地会完全露出水面，这块陆地大小跟中国四川省相当，它叫克尔格伦高原（Kerguelen Plateau），克尔格伦高原是地球上持续最久的超级火山喷发形成的。" },
      { type: "paragraph", text: "除了克伦格高原，还有一些其它类似的海底高原或山脉分布在各大洋。 当海水继续下降到海平面以下4-5千米的时候，地球海底最壮观的景象就展现在我们眼前，那就是海岭。这些隆起的褶皱就是地球岩浆挤压层叠形成的海岭，也叫海底山脉。四大洋中的海岭互相连通，全长达50000多公里，像一条巨龙蜿蜒在大洋底部。全球最长的山脉 露出大洋中脊体系（大西洋洋中脊、东太平洋海隆等），长达约6万公里，连绵不绝 海底扩张的中心、全球最大的火山系统将首次完整展露。黑烟囱等热泉失去海水，硫化物堆积成奇特地貌。" },
      { type: "paragraph", text: "等到海水下降到海平面下六七千米的时候，整个海底仅剩为数不多的几个地方还有海水，这些散落在大洋底部巨大的海底凹地叫洋盆。还有著名的马尾藻海，这片海域由几股不同的洋流相互作用形成了独特的顺时针循环洋流系统。洋流携带着各种海洋植物堆积在这片海域，但这片海域的海水却异常清澈，最高能见度达六十多米，也被称为世界上最干净的海。" },
      { type: "paragraph", text: "广袤平坦的深海平原暴露，点缀着孤立海山。夏威夷群岛-天皇海山链成为长达数千公里的高耸山脉。海底滑坡遗迹清晰可见 这是地球表面最平滑与最险峻共存的地带。热点火山活动轨迹、海底巨型滑坡历史将被直观呈现。" },
      { type: "paragraph", text: "海沟，是抽干海水之前地球最后的蔚蓝，全球大约有30多条海沟，它们是地表最深的地方，深度在6000-11000米左右。全球唯一的水体残留点是马里亚纳海沟，最深处达-11000米。抽干后，挑战者深渊成为陆地最低点，形成深不见底的裂隙 这里是板块俯冲的终极表现，海洋板块在此扎入地幔，塑造出这颗星球上最深的伤痕。2020年11月10日8时12分，中国深潜器“奋斗者号”在马里亚纳海沟成功坐底，测得了10909米的深度。" },
      { type: "paragraph", text: "1、地壳回弹与地震：随着巨量海水被移走，重达约1.4×10¹⁸吨的重量消失，大洋地壳将经历显著的地壳均衡回弹。就像按压的弹簧松开，海底会持续上升。咸海干涸后，地壳每年约上升7毫米，甚至引发了地幔的黏性流动。全球性的减压可能诱发大规模海底地震和滑坡。（就好比你在体育课上了一节课杠铃片训练过后一样😂）" },
      { type: "paragraph", text: "2、对气候的影响：晚上冷成狗，白天热成狗。失去海洋这个巨大的热量储存库，全球气温将急剧极端化，日温差可达上百度。这是因为你可以把海洋看成一个热量储存机器，当热量过多时，它会储存多余的热量，当地球热量太少时，它会放出热量，从而调节地球温度。水循环被彻底破坏，全球将进入永恒的极度干旱。没有氧气，无法呼吸。大气中氧气含量会因海洋浮游植物灭绝而骤降，想想看你和恐龙都是呼吸的同一种生物产生的氧气，是不是挺神奇的？（地球上约百分之七十的氧气来源于海洋中的浮游植物，如蓝藻等藻类）原本的水下奇观，如青海柴达木的水上雅丹，也会随着水去而恢复为原始的土林风貌。" },
      { type: "paragraph", text: "3、对生物的影响：因大气中氧气含量骤降，陆地残存的生物也将迅速灭绝。在深海热泉等海底黑暗生态系统暴露后，依赖化学能合成的微生物将因失去液态水和压力迅速消亡。简单来说，除了某些不需要氧气、耐高温、耐低温的超级生物能活下来之外，大家都完蛋了😈" },
      { type: "paragraph", text: "抽干地球的水，最终会留下一个满目疮痍、地质活动活跃、气候极端、毫无生机的超级荒漠。它不再是蓝色星球，而是由一个灰褐色的死寂世界。" },
    ],
    authorSlug: "ziyue-zhang",
    date: "2026-06-12",
    category: "地球",
    section: "what-if",
    readTime: 5,
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: Category): Article[] {
  return articles.filter((a) => a.category === category);
}

export function getArticlesBySection(section: SectionId): Article[] {
  return articles.filter((a) => a.section === section);
}

export function getFeaturedArticle(): Article {
  return articles.find((a) => a.featured) ?? articles[0];
}

export function getArticleAuthorName(article: Article): string {
  return getAuthorBySlug(article.authorSlug)?.name ?? article.authorSlug;
}

export function getArticleTitle(article: Article, locale: Locale): string {
  if (locale === "en") {
    return articleTranslations[article.slug]?.titleEn ?? article.title;
  }
  return article.title;
}

export function getArticleExcerpt(article: Article, locale: Locale): string {
  if (locale === "en") {
    return articleTranslations[article.slug]?.excerptEn ?? article.excerpt;
  }
  return article.excerpt;
}

export function getArticleTeaser(article: Article, locale: Locale): string {
  if (locale === "en") {
    return articleTranslations[article.slug]?.teaserEn ?? article.teaser;
  }
  return article.teaser;
}

export function getArticleContent(
  article: Article,
  locale: Locale
): ArticleBlock[] {
  if (locale === "en") {
    const enParagraphs = articleTranslations[article.slug]?.contentEn;
    if (!enParagraphs) return article.content;

    let paraIndex = 0;
    return article.content.map((block) => {
      if (block.type === "image") return block;
      const text = enParagraphs[paraIndex] ?? block.text;
      paraIndex += 1;
      return { type: "paragraph" as const, text };
    });
  }
  return article.content;
}

export function getArticleHeroImage(article: Article): string | undefined {
  return article.content.find((block) => block.type === "image")?.src;
}

export function getCategoryLabel(category: Category, locale: Locale): string {
  if (locale === "en") {
    return categoryTranslations[category]?.labelEn ?? category;
  }
  return categories.find((c) => c.id === category)?.label ?? category;
}

export function getCategoryDescription(
  category: Category,
  locale: Locale
): string {
  if (locale === "en") {
    return categoryTranslations[category]?.descriptionEn ?? "";
  }
  return categories.find((c) => c.id === category)?.description ?? "";
}
