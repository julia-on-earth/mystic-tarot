const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType,
  LevelFormat, ExternalHyperlink, PageNumber, Header, Footer,
  TableOfContents
} = require('docx');
const fs = require('fs');

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 180 },
    children: [new TextRun({ text, bold: true, size: 36, color: "4A148C", font: "Arial" })]
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 140 },
    children: [new TextRun({ text, bold: true, size: 28, color: "6A1B9A", font: "Arial" })]
  });
}

function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 100 },
    children: [new TextRun({ text, bold: true, size: 24, color: "7B1FA2", font: "Arial" })]
  });
}

function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 160 },
    children: [new TextRun({ text, size: 22, font: "Arial", ...opts })]
  });
}

function bullet(text, level = 0) {
  return new Paragraph({
    numbering: { reference: "bullets", level },
    spacing: { after: 100 },
    children: [new TextRun({ text, size: 22, font: "Arial" })]
  });
}

function divider() {
  return new Paragraph({
    spacing: { before: 160, after: 160 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "CE93D8", space: 1 } },
    children: []
  });
}

function cell(text, isHeader = false, width = 3120) {
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: isHeader ? { fill: "4A148C", type: ShadingType.CLEAR } : { fill: "F3E5F5", type: ShadingType.CLEAR },
    margins: { top: 100, bottom: 100, left: 160, right: 160 },
    children: [new Paragraph({
      children: [new TextRun({
        text, size: 20, font: "Arial",
        bold: isHeader, color: isHeader ? "FFFFFF" : "212121"
      })]
    })]
  });
}

function makeTable(headers, rows, colWidths) {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [
      new TableRow({
        tableHeader: true,
        children: headers.map((h, i) => cell(h, true, colWidths[i]))
      }),
      ...rows.map(row => new TableRow({
        children: row.map((r, i) => cell(r, false, colWidths[i]))
      }))
    ]
  });
}

const doc = new Document({
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }, {
          level: 1, format: LevelFormat.BULLET, text: "◦", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 1080, hanging: 360 } } }
        }]
      }
    ]
  },
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, font: "Arial", color: "4A148C" },
        paragraph: { spacing: { before: 360, after: 180 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "6A1B9A" },
        paragraph: { spacing: { before: 280, after: 140 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Arial", color: "7B1FA2" },
        paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 2 } },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: "✦ Mystic Tarot — Product Requirements Document", size: 18, color: "9C27B0", font: "Arial", italics: true })]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: "第 ", size: 18, font: "Arial", color: "9E9E9E" }),
            new TextRun({ children: [PageNumber.CURRENT], size: 18, font: "Arial", color: "9E9E9E" }),
            new TextRun({ text: " 页", size: 18, font: "Arial", color: "9E9E9E" }),
          ]
        })]
      })
    },
    children: [

      // ── Cover ──────────────────────────────────────────────────────────
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 1200, after: 240 },
        children: [new TextRun({ text: "✦ Mystic Tarot ✦", size: 64, bold: true, color: "4A148C", font: "Arial" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [new TextRun({ text: "沉浸式 3D 塔罗抽卡 Web 应用", size: 36, color: "7B1FA2", font: "Arial" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [new TextRun({ text: "产品需求文档（PRD）v1.0", size: 26, color: "9E9E9E", font: "Arial" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 800 },
        children: [new TextRun({ text: "2026年6月", size: 22, color: "BDBDBD", font: "Arial" })]
      }),

      divider(),

      // ── TOC placeholder ─────────────────────────────────────────────────
      new TableOfContents("目录", { hyperlink: true, headingStyleRange: "1-3" }),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      // 1. 产品概述
      // ══════════════════════════════════════════════════════════════════
      h1("1. 产品概述"),

      h2("1.1 产品定位"),
      p("Mystic Tarot 是一款面向中文用户的沉浸式 Web 塔罗占卜应用，结合 3D 动画、粒子特效与智能解读，为零基础用户和塔罗爱好者提供神秘、优雅的数字占卜体验。产品完全运行于浏览器，无需安装任何客户端。"),

      h2("1.2 目标用户"),
      bullet("塔罗新手：对塔罗感到好奇但不了解规则，需要引导与教育"),
      bullet("轻度爱好者：有一定了解，希望随时做简单牌阵"),
      bullet("仪式感追求者：重视视觉体验与情感共鸣，对美学要求较高"),

      h2("1.3 核心价值主张"),
      bullet("沉浸感：媲美桌面应用的 3D 翻牌动画与粒子特效"),
      bullet("低门槛：新手引导 + 问题提示 + 智能牌义解读"),
      bullet("仪式感：从问题输入到牌面揭晓，全程营造神秘氛围"),
      bullet("即开即用：纯前端，无需注册登录"),

      h2("1.4 竞品参考"),
      p("参考以下市场领先作品进行设计优化："),
      makeTable(
        ["产品", "亮点", "不足", "我们的差异"],
        [
          ["Labyrinthos", "教学体系完整，插画精美", "动画较平面，无 3D 效果", "3D 翻牌 + 更强沉浸感"],
          ["Golden Thread", "极简美学，日记功能好", "牌义解读较浅，无动画", "丰富动效 + AI 解读"],
          ["Phuture Me", "牌阵种类多（50+）", "UI 老旧，交互笨重", "现代视觉 + 流畅动效"],
          ["Mystic Draw", "粒子效果出色，音效", "无 AI 解读，仅英文", "中文 AI 解读 + 3D"],
        ],
        [2340, 2340, 2340, 2340]
      ),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      // 2. 用户旅程 & 功能架构
      // ══════════════════════════════════════════════════════════════════
      h1("2. 用户旅程与功能架构"),

      h2("2.1 完整用户旅程"),
      p("整体流程分为五个阶段，每个阶段都有对应的情绪目标："),
      makeTable(
        ["阶段", "用户动作", "情绪目标", "核心功能"],
        [
          ["① 进入", "打开网页", "神秘感、期待感", "星空粒子背景、入场动画"],
          ["② 问题", "输入今日问题", "专注、仪式感", "问题输入框 + 塔罗小贴士"],
          ["③ 洗牌", "触发洗牌", "期待、随机感", "卡牌散开洗牌动画"],
          ["④ 抽牌", "点击/悬停选牌", "好奇、互动感", "3D 悬浮 + 翻牌动画"],
          ["⑤ 解读", "查看牌义", "顿悟、满足感", "神秘揭幕动画 + 解读文本"],
        ],
        [1400, 2200, 1800, 3960]
      ),

      h2("2.2 功能模块总览"),
      bullet("模块 A：问题输入与新手引导"),
      bullet("模块 B：洗牌动画系统"),
      bullet("模块 C：3D 牌面交互"),
      bullet("模块 D：揭牌仪式动画"),
      bullet("模块 E：牌义解读展示"),
      bullet("模块 F：全局氛围系统（背景、音效、粒子）"),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      // 3. 功能详细需求
      // ══════════════════════════════════════════════════════════════════
      h1("3. 功能详细需求"),

      // A
      h2("模块 A：问题输入与新手引导"),

      h3("A1 问题输入界面"),
      bullet("居中大型文本输入框，placeholder：「今天，你想向宇宙问什么？」"),
      bullet("输入框样式：半透明磨玻璃效果（backdrop-filter: blur），紫金色边框光晕"),
      bullet("字数限制：100 字，实时显示剩余字数"),
      bullet("按下 Enter 或点击「开始抽牌」按钮进入下一阶段"),
      bullet("问题输入完成后文字会以渐隐动画「漂浮」至页面顶部"),

      h3("A2 塔罗新手小贴士"),
      p("在输入框下方设置可折叠的「塔罗指引」区域，默认展开："),
      p("✅ 适合问塔罗的问题（举例）：", { bold: true }),
      bullet("「这段关系对我来说意味着什么？」", 1),
      bullet("「我在事业上需要注意什么？」", 1),
      bullet("「我目前面临的阻碍是什么？」", 1),
      bullet("「我应该如何看待这次变化？」", 1),
      p("❌ 不太适合的问题类型：", { bold: true }),
      bullet("是/否式封闭问题：「我会升职吗？」——可改为「我在职场上应关注什么？」", 1),
      bullet("预测具体结果：「彩票号码是多少？」——塔罗给洞察，非预言", 1),
      bullet("第三方私隐问题：「我的前任在想什么？」——改为聚焦自身感受", 1),
      p("💡 提示：最好的问题是开放式的、聚焦自身的、允许多元解读的。", { italics: true, color: "7B1FA2" }),
      bullet("点击「我明白了，开始」按钮可折叠贴士，进入问题输入模式"),
      bullet("贴士区域支持「下次不再显示」开关（localStorage 存储）"),

      h3("A3 问题类型智能提示（增强功能）"),
      bullet("检测输入问题是否含「会不会」「是否」「几时」等封闭词"),
      bullet("实时浮现温和提示：「塔罗更擅长探索开放性问题，试试把问题改为『我应该如何…』」"),

      // B
      h2("模块 B：洗牌动画系统"),

      h3("B1 洗牌触发"),
      bullet("问题确认后，78张（或22张大阿卡纳）牌从屏幕中央扇形展开"),
      bullet("牌背统一，初始呈叠放状态"),

      h3("B2 洗牌动画（关键体验）"),
      bullet("触发后执行「物理散牌」：牌以随机方向飞散至屏幕各处（CSS transform + 随机位移）"),
      bullet("随即执行「聚拢重组」：牌回归，呈弧形排列等待抽取"),
      bullet("整个洗牌动画时长：2.5 ~ 3 秒"),
      bullet("搭配音效：沙沙洗牌声（可静音）"),
      bullet("粒子效果：洗牌期间金色星尘粒子从牌面飘散"),

      // C
      h2("模块 C：3D 牌面交互"),

      h3("C1 牌面布局"),
      bullet("默认牌阵：三牌阵（过去 / 现在 / 未来）"),
      bullet("可选牌阵（V1.1）：单牌（每日一牌）、凯尔特十字（高级用户）"),
      bullet("牌面以扇形弧线排列，中间牌略高"),

      h3("C2 悬停交互（核心体验）"),
      bullet("鼠标悬停时：牌面向用户倾斜 15° 的 3D 透视效果（perspective + rotateX/Y）"),
      bullet("悬停同时触发：牌面轻微上浮 8px、边缘发出紫金色光晕（box-shadow pulse）"),
      bullet("光标跟随效果：牌面高光随鼠标位置实时移动（模拟光源）"),
      bullet("悬停音效：低沉神秘的单音提示（可选）"),
      bullet("未被悬停的牌：轻微变暗（opacity: 0.75）"),

      h3("C3 选牌确认"),
      bullet("点击后该牌高亮放大至屏幕中央，其余牌退场"),
      bullet("三牌阵需依次选择三张牌，每张选后有小型揭幕动画再进入下一张"),

      // D
      h2("模块 D：揭牌仪式动画（神秘感核心）"),

      h3("D1 翻牌动画"),
      bullet("采用 CSS 3D rotateY 翻转，模拟真实卡牌厚度（transform-style: preserve-3d）"),
      bullet("正面/逆位随机（正位概率 70%，逆位 30%）"),
      bullet("翻牌时长：0.8 秒，缓动函数：cubic-bezier(0.25, 0.8, 0.25, 1)"),

      h3("D2 揭幕特效序列（全屏仪式感）"),
      bullet("阶段一：屏幕整体加深，出现星云旋涡粒子向牌面汇聚（0.5s）"),
      bullet("阶段二：牌面出现，金色光芒从中央向外扩散（radial gradient animation，0.8s）"),
      bullet("阶段三：粒子炸开效果（confetti-like，以牌面颜色为主色调，1s）"),
      bullet("阶段四：牌名以烫金字体从下方滑入（0.4s）"),
      bullet("三牌阵：三张牌依次揭幕，中间有 0.5 秒间隔，最终三牌并排呈现"),
      bullet("全程配合环境音乐渐强（低沉神秘到明亮揭晓）"),

      h3("D3 正逆位视觉区分"),
      bullet("逆位牌面旋转 180° 显示，配合红色细边框"),
      bullet("解读文本中明确标注「（逆位）」"),

      // E
      h2("模块 E：牌义解读展示"),

      h3("E1 解读内容结构"),
      makeTable(
        ["字段", "内容说明", "示例"],
        [
          ["牌名", "中英文牌名", "愚者 / The Fool"],
          ["编号", "大阿卡纳编号", "0"],
          ["关键词", "3~5个核心关键词", "新开始、冒险、天真"],
          ["位置含义", "当前牌在牌阵中的角色", "代表你的「现在」状态"],
          ["牌义解读", "100~150字情境化解读", "愚者提醒你此刻正处于…"],
          ["与问题关联", "结合用户的问题个性化", "针对你提问的「职业方向」…"],
          ["行动建议", "一句可操作的建议", "这周试着做一件你一直犹豫的事"],
        ],
        [1500, 3800, 4060]
      ),

      h3("E2 解读展示动效"),
      bullet("解读文字区域从页面下方以丝绒幕布拉开的方式展开"),
      bullet("文字逐字渐入（typewriter 效果，速度可调）"),
      bullet("背景切换为深紫色羊皮卷纹理"),

      h3("E3 解读来源"),
      bullet("V1.0：本地预设牌义数据（78张 × 正逆位，JSON 文件）"),
      bullet("V1.1：集成 Claude API，根据用户问题 + 抽到的牌做个性化 AI 解读"),
      bullet("V1.1 AI 解读 Prompt 策略：传入「用户问题 + 牌名 + 正逆位 + 位置」，要求输出温暖、不绝对化的解读"),

      h3("E4 解读后操作"),
      bullet("「保存本次解读」：生成图片（html2canvas）供下载/分享"),
      bullet("「再抽一次」：重置至问题输入界面"),
      bullet("「了解这张牌」：展开牌的完整传统释义与历史背景"),

      // F
      h2("模块 F：全局氛围系统"),

      h3("F1 背景与粒子"),
      bullet("背景：星空动态效果，三层视差星点（速度不同，模拟深度）"),
      bullet("粒子库：使用 tsParticles 或自实现 Canvas 粒子引擎"),
      bullet("不同阶段粒子状态：待机（缓慢漂浮）→ 洗牌（快速旋转）→ 揭幕（爆炸聚集）→ 解读（轻柔飘落）"),

      h3("F2 色彩系统"),
      makeTable(
        ["用途", "颜色", "说明"],
        [
          ["主色", "#1A0533", "深紫黑，整体背景"],
          ["强调色", "#9C27B0 / #CE93D8", "紫色系，互动元素"],
          ["金色", "#FFD700 / #FFC107", "牌框、标题、光效"],
          ["文字", "#F3E5F5", "浅紫白，正文"],
          ["警示", "#CF6679", "逆位牌边框"],
        ],
        [2000, 3000, 4360]
      ),

      h3("F3 字体"),
      bullet("标题/牌名：Cinzel Decorative（英文）+ 方正标雅宋（中文）— 古典感"),
      bullet("正文解读：Georgia（英文）+ 思源宋体（中文）— 可读性"),
      bullet("UI 标签：Inter（英文）+ PingFang SC（中文）— 现代清晰"),

      h3("F4 音效系统"),
      bullet("全局静音开关（右上角，状态持久化）"),
      bullet("音效列表：洗牌声、悬停提示音、翻牌声、揭幕宏大音效、背景环境音乐（循环）"),
      bullet("所有音效采用 Web Audio API，支持音量控制"),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      // 4. 技术方案
      // ══════════════════════════════════════════════════════════════════
      h1("4. 技术方案"),

      h2("4.1 技术栈选型"),
      makeTable(
        ["层级", "技术", "选型理由"],
        [
          ["框架", "纯 HTML + CSS + JavaScript（Vanilla）", "零依赖，加载快，部署简单"],
          ["3D 动画", "CSS 3D Transforms + Web Animations API", "无需 WebGL，性能足够，兼容性好"],
          ["粒子特效", "tsParticles（轻量版）", "功能强大，按需加载，5KB gzip"],
          ["牌义数据", "本地 JSON 文件", "零网络请求，响应瞬时"],
          ["图片分享", "html2canvas", "截图生成分享卡片"],
          ["AI 解读（v1.1）", "Claude API（claude-sonnet-4-6）", "中文理解优秀，温和语气可控"],
          ["部署", "GitHub Pages / Vercel", "免费，支持自定义域名"],
        ],
        [1800, 3600, 3960]
      ),

      h2("4.2 塔罗牌数据结构"),
      p("每张牌的 JSON 数据结构如下："),
      new Paragraph({
        spacing: { after: 160 },
        shading: { fill: "1A0533", type: ShadingType.CLEAR },
        children: [new TextRun({
          text: `{
  "id": 0,
  "name_cn": "愚者",
  "name_en": "The Fool",
  "arcana": "major",
  "number": "0",
  "keywords": ["新开始", "冒险", "天真", "自由"],
  "upright": {
    "short": "崭新旅程即将开始，跃入未知吧",
    "full": "愚者象征着纯粹的开始……（150字）"
  },
  "reversed": {
    "short": "鲁莽或逃避，需要更多准备",
    "full": "逆位愚者提示你……（150字）"
  },
  "image": "fool.webp"
}`,
          font: "Courier New", size: 18, color: "CE93D8"
        })]
      }),

      h2("4.3 文件结构"),
      new Paragraph({
        spacing: { after: 160 },
        children: [new TextRun({
          text: `tarot-app/
├── index.html          # 单页应用入口
├── styles/
│   ├── main.css        # 全局样式 & 色彩变量
│   ├── cards.css       # 牌面 3D 样式
│   └── animations.css  # 所有关键帧动画
├── scripts/
│   ├── app.js          # 主控制器（状态机）
│   ├── cards.js        # 牌面渲染 & 交互
│   ├── particles.js    # 粒子系统封装
│   ├── audio.js        # 音效管理
│   └── reader.js       # 解读逻辑（本地+AI）
├── data/
│   └── tarot.json      # 78 张牌完整数据
├── assets/
│   ├── cards/          # 78 张牌正面图（.webp）
│   ├── card-back.webp  # 统一牌背
│   └── sounds/         # 音效文件（.mp3）
└── README.md`,
          font: "Courier New", size: 18, color: "7B1FA2"
        })]
      }),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      // 5. 非功能需求
      // ══════════════════════════════════════════════════════════════════
      h1("5. 非功能需求"),

      h2("5.1 性能"),
      bullet("首屏加载（3G 网络）< 3 秒：使用 WebP 图片格式，懒加载牌面图片"),
      bullet("动画帧率 ≥ 60fps：关键动画使用 will-change、GPU 合成层"),
      bullet("所有牌义数据本地存储，零 API 延迟（V1.0）"),

      h2("5.2 兼容性"),
      bullet("桌面浏览器：Chrome 90+, Safari 15+, Firefox 88+, Edge 90+"),
      bullet("移动端：iOS Safari 15+, Chrome Android 90+（触摸替代悬停交互）"),
      bullet("屏幕尺寸：320px ~ 2560px 全响应式"),

      h2("5.3 无障碍"),
      bullet("所有交互元素有 aria-label"),
      bullet("支持键盘导航（Tab 选牌，Enter 确认）"),
      bullet("动画强度可在设置中降低（prefers-reduced-motion 媒体查询支持）"),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      // 6. 里程碑
      // ══════════════════════════════════════════════════════════════════
      h1("6. 开发里程碑"),

      makeTable(
        ["版本", "周期", "交付内容"],
        [
          ["V0.1 骨架版", "Day 1-2", "HTML 结构、CSS 色彩系统、静态牌面布局"],
          ["V0.2 动画版", "Day 3-4", "3D 翻牌动画、悬停交互、洗牌动画"],
          ["V0.3 数据版", "Day 5", "78 张牌数据 JSON、牌义渲染、正逆位"],
          ["V0.4 特效版", "Day 6-7", "粒子系统、揭幕仪式动画、音效接入"],
          ["V1.0 发布版", "Day 8", "新手引导、响应式、性能优化、部署"],
          ["V1.1 AI 版", "Day 9+", "Claude API 个性化解读、分享图片生成"],
        ],
        [1500, 1500, 6360]
      ),

      divider(),

      // ══════════════════════════════════════════════════════════════════
      // 7. 开放问题
      // ══════════════════════════════════════════════════════════════════
      h1("7. 待确认事项"),
      bullet("塔罗牌图片版权：使用 Rider-Waite 公版图（1910年，已过版权期）还是委托插画师定制？"),
      bullet("AI 解读阶段：是否需要用户填写 API Key，还是产品方代理调用？"),
      bullet("语言支持：V1.0 仅中文？还是中英双语切换？"),
      bullet("数据记录：是否需要抽牌历史（localStorage 本地保存）？"),
      bullet("牌阵选择：V1.0 仅三牌阵，还是同时支持单牌？"),

      divider(),

      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 400, after: 200 },
        children: [new TextRun({ text: "✦  愿星光指引你的开发之旅  ✦", size: 24, italics: true, color: "9C27B0", font: "Arial" })]
      }),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('/Users/lvzijun.1/Desktop/tarot-prd/Mystic_Tarot_PRD.docx', buffer);
  console.log('✅ PRD generated successfully!');
});
