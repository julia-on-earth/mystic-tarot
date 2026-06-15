require('dotenv').config({ path: __dirname + '/.env' });
const express = require('express');
const path = require('path');
const https = require('https');
const Anthropic = require('@anthropic-ai/sdk');

const app = express();
app.use(express.json({ limit: '20mb' }));
app.use(express.static(path.join(__dirname)));

const HAS_KEY = !!process.env.ANTHROPIC_API_KEY;
const client = HAS_KEY ? new Anthropic() : null;

// Image proxy — avoids browser ORB blocking for cross-origin Wikimedia images
// Retries up to 2× on 429/5xx (Wikimedia rate-limits or transient CDN errors)
app.get('/img', (req, res) => {
  const url = req.query.u;
  if (!url || !url.startsWith('https://upload.wikimedia.org/')) {
    return res.status(400).end();
  }

  let attempt = 0;
  function tryFetch() {
    attempt++;
    const request = https.get(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MysticTarot/1.0)' }
    }, (upstream) => {
      if (res.headersSent) { upstream.resume(); return; }
      const ct = upstream.headers['content-type'] || '';
      const upStatus = upstream.statusCode;
      if (!ct.startsWith('image/')) {
        upstream.resume();
        if (attempt < 3 && (upStatus === 429 || upStatus >= 500)) {
          return setTimeout(tryFetch, 700 * attempt); // retry: 700ms, 1400ms
        }
        res.setHeader('Cache-Control', 'no-store');
        return res.status(503).end();
      }
      res.setHeader('Content-Type', ct);
      res.setHeader('Cache-Control', 'public, max-age=604800');
      upstream.pipe(res);
    });
    request.on('error', () => {
      if (res.headersSent) return;
      if (attempt < 3) return setTimeout(tryFetch, 700);
      res.status(502).end();
    });
  }
  tryFetch();
});

app.post('/api/reading', async (req, res) => {
  // Fast-fail if no API key configured — client falls back to local reading
  if (!HAS_KEY) return res.status(503).json({ error: 'no_key' });

  const { question, cards, spreadName } = req.body;
  // cards: [{cn, en, reversed, pos, meaning, keywords}]

  const hasQuestion = question && question.trim() && !question.includes('开放式求问');
  const spreadLabel = spreadName || `${cards.length}张牌阵`;
  const cardCount   = cards.length;

  // Card context — essence + full meaning for Claude to weave from
  const cardRef = cards.map((c, i) => {
    const orient  = c.reversed ? '逆位' : '正位';
    const meaning = c.meaning || c.keywords || '';
    return `「${c.pos}」${c.cn} · ${orient}\n  ↳ ${meaning}`;
  }).join('\n\n');

  // Word-count target by spread size
  const wordTarget = cardCount <= 1 ? '180字左右' : cardCount <= 3 ? '280-320字' : '380-430字';

  // ── System: persona, not rules ──────────────────────────
  const system = `你是一位以洞察见长的塔罗占卜师。

你看牌的方式与众不同——你看的不是每张牌单独的意思，而是牌与牌之间的张力：是什么力量把提问者推到了今天这个处境？哪里有阻力，哪里藏着出口？这条隐藏的逻辑线，就是你的解读核心。

你的解读有三个层次，自然融入文字中，不分段落标题：
一、照见现实——承认提问者此刻真实的处境或内心张力，不美化，不回避，让他/她感到被看见；
二、揭示逻辑——这几张牌合在一起，在说一个什么样的因果故事？有什么是提问者还没意识到的盲点或转机？
三、给出出口——不预言命运，而是提供一个具体的、今天就能做的行动。

语言风格：像在跟一个信任你的朋友说话。有温度，不软弱；有深度，不说教；诗意，但每一句都落地。`;

  // ── User: question + cards + what to discover ───────────
  const userMsg = `${hasQuestion
    ? `问题：「${question}」`
    : `提问者以开放的心态求问，没有具体问题——请探索牌阵揭示的内在状态与此刻最值得关注的方向。`
  }

牌阵：${spreadLabel}
${cardRef}

---
在写之前，先在心里推演：这几张牌放在一起，讲的是一个什么故事？${hasQuestion ? `它与「${question}」这个问题有什么内在关联？` : '它们共同指向什么核心课题？'} 有没有牌与牌之间出人意料的呼应或对立？

然后把你的洞察写成流畅的段落。让牌成为叙事的支撑点而非描述对象，让问题成为贯穿始终的主线。以一句提问者明天就能付诸行动的具体建议收尾。

字数约${wordTarget}。直接输出正文。`;

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Transfer-Encoding', 'chunked');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Access-Control-Allow-Origin', '*');

  try {
    const stream = client.messages.stream({
      model:    'claude-opus-4-8',
      max_tokens: 1200,
      thinking: { type: 'adaptive' },   // deep reasoning before writing
      system,
      messages: [{ role: 'user', content: userMsg }],
    });

    for await (const event of stream) {
      if (
        event.type === 'content_block_delta' &&
        event.delta.type === 'text_delta'
      ) {
        res.write(event.delta.text);
      }
    }
    res.end();
  } catch (err) {
    console.error('Claude API error:', err.message);
    res.status(500).end('AI 解读服务暂时不可用，请稍后再试。');
  }
});

// Save canvas PNG for cover image export
app.post('/save-cover', (req, res) => {
  const { data } = req.body; // base64 PNG without the data: prefix
  if (!data) return res.status(400).json({ error: 'no data' });
  const buf = Buffer.from(data, 'base64');
  const outPath = path.join(__dirname, 'cover.png');
  require('fs').writeFileSync(outPath, buf);
  console.log(`✦ Cover saved: ${outPath} (${(buf.length/1024).toFixed(0)} KB)`);
  res.json({ ok: true, path: outPath, size: buf.length });
});

const PORT = 5555;
app.listen(PORT, () => {
  console.log(`✦ Mystic Tarot server running at http://localhost:${PORT}`);
});
