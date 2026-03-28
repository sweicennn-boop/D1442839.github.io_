// ============================================================
//  星語占卜 — script.js
//  ★ 占卜結果資料集中放在最上方，方便日後修改成其他主題 ★
// ============================================================

// ============ 占卜結果資料（至少 10 種） ============
// 每筆資料包含：
//   name  — 運勢類型名稱
//   emoji — 代表 emoji
//   summary — 簡短總結說明
//   work   — 工作運勢分析
//   study  — 學業運勢分析
//   love   — 愛情運勢分析
//   money  — 金錢運勢分析
//   quote  — 有趣或鼓勵性的結語

const FORTUNE_DATA = [
  {
    name: '大吉',
    emoji: '🌟',
    summary: '今天是超級幸運的一天！無論做什麼都順風順水，好運環繞著你。',
    work: '工作表現出色，上司或同事對你刮目相看。接下來的專案會特別順利。',
    study: '腦袋清晰、思路敏捷，是學習新知識的黃金時段。考試有望得到理想成績。',
    love: '桃花朵朵開！單身的人可能遇到心動對象，有伴的人感情更加甜蜜。',
    money: '財運亨通，可能有意外之財或投資回報，但也別忘了量入為出。',
    quote: '🎉 今天是你的幸運日，放膽去做夢想中的事吧！'
  },
  {
    name: '中吉',
    emoji: '✨',
    summary: '運勢不錯的一天，雖然不是頂峰，但好事會悄悄降臨。',
    work: '穩定前行，工作中可能獲得小小的肯定或好消息。持續認真就對了。',
    study: '學習狀態良好，適合複習重點內容。跟同學討論能激發更多靈感。',
    love: '感情和諧，適合約會或跟喜歡的人聊天。小小的體貼會帶來大大的感動。',
    money: '收入穩定，小有驚喜。適合做日常理財規劃，不宜大額消費。',
    quote: '💫 穩穩地走，好運會在不經意間降臨。'
  },
  {
    name: '小吉',
    emoji: '🌸',
    summary: '平穩中帶著小確幸，生活中的小事會讓你微笑。',
    work: '工作進度正常，不會有太大波動。適合處理日常事務和細節整理。',
    study: '適合閱讀和筆記整理，學習效率中等偏上。給自己一些休息時間。',
    love: '感情平淡但溫馨，適合與伴侶享受生活中的小確幸。',
    money: '金錢方面小有收穫，或許會在意想不到的地方省下一筆。',
    quote: '🌿 享受平凡日子裡的小美好，那才是生活的甜味。'
  },
  {
    name: '吉',
    emoji: '☀️',
    summary: '正面能量充足，適合積極行動，把握今天的好機會。',
    work: '充滿幹勁！適合提出新想法、接手新任務，展現主動的一面。',
    study: '精神集中，理解力強。適合挑戰有難度的題目或閱讀深度教材。',
    love: '有魅力的一天！大方展現自己，可能吸引到欣賞你的人。',
    money: '適合處理財務相關事宜。若有想投資或購買的計畫，今天可以仔細評估。',
    quote: '☀️ 陽光普照的日子，你就是自己的好運！'
  },
  {
    name: '末吉',
    emoji: '🍀',
    summary: '運勢偏向平穩，雖然不搶眼，但暗藏轉機。',
    work: '工作節奏穩定，可能要處理一些瑣碎事務。耐心完成手頭的任務。',
    study: '容易分心，建議用番茄鐘等方式管理時間。課後複習效果不錯。',
    love: '感情沒有太大波瀾，但一個溫柔的舉動可能改變一切。試著主動一點。',
    money: '財務平穩，沒有大的支出或收入。是個思考理財方向的好時機。',
    quote: '🍀 運氣藏在堅持裡，不放棄就有可能開花。'
  },
  {
    name: '半吉半凶',
    emoji: '🌗',
    summary: '今天好壞參半，好事壞事可能交替出現，保持平常心是關鍵。',
    work: '可能遇到一些意見分歧，但也是展現溝通能力的好機會。靈活應對。',
    study: '上午頭腦清醒、下午可能有點疲憊。善用精力最好的時段學習。',
    love: '與心儀對象的互動有好有壞。不要太在意一時的反應，真心會被看見。',
    money: '有進有出。可能有一筆計劃外的花費，但同時也可能收到好消息。',
    quote: '🌗 日有陰晴，心存坦然，一切都是最好的安排。'
  },
  {
    name: '小凶',
    emoji: '🌧️',
    summary: '今天運勢稍有低迷，但不必擔心，小心應對就能安然度過。',
    work: '工作中可能有小失誤，多檢查一遍再提交。遇到困難時尋求協助。',
    study: '專注力不太好，不要硬撐。適當休息後再繼續，效率會好很多。',
    love: '感情上可能有一點小摩擦。避免衝動發言，多一點耐心傾聽。',
    money: '謹慎消費，避免衝動購物。今天不太適合做重大財務決策。',
    quote: '🌧️ 雨天也有它的美，記得帶把傘就好。'
  },
  {
    name: '凶',
    emoji: '⛈️',
    summary: '今天挑戰較多，但請記住，暴風雨後必有彩虹。',
    work: '工作壓力可能較大，不要急於求成。一件一件來，穩住就是贏。',
    study: '思路不太清晰，建議做較簡單的複習工作。強迫學習反而效果不佳。',
    love: '感情上可能會有誤會或冷戰。主動溝通，不要讓小問題變大。',
    money: '注意錢包！今天容易有意外的花費。非必要的消費能省則省。',
    quote: '⛈️ 再大的風雨都會過去，你比你想像中更堅強！'
  },
  {
    name: '末凶',
    emoji: '🌫️',
    summary: '略感迷茫的一天，事情看起來不太明朗，但耐心等待會有答案。',
    work: '可能會感覺方向不明確，不要急。把待辦事項列出來，一步步處理。',
    study: '很難進入狀態。試著換個環境學習，或找同學一起讀書。',
    love: '感情中可能有些不確定感。給對方和自己一些空間，時間會給出答案。',
    money: '財運一般，不太適合借貸或大額投資。保守理財比較安心。',
    quote: '🌫️ 迷霧中前行的人，終將看到清晨的曙光。'
  },
  {
    name: '大凶轉吉',
    emoji: '🌈',
    summary: '一開始可能諸事不順，但到後來會出現意想不到的轉機！',
    work: '早上可能手忙腳亂，但下午會逐漸找到節奏。堅持到底就對了。',
    study: '剛開始可能完全看不進去書，但一旦進入狀態，效率爆棚！',
    love: '可能先經歷小風波，但最終會發現對方的真心。溝通是關鍵。',
    money: '先別沮喪，原本以為的損失可能會轉變為收穫。留意新的機會。',
    quote: '🌈 再黑的夜也擋不住黎明，你的好運正在路上！'
  },
  {
    name: '超級大吉',
    emoji: '🏆',
    summary: '這是萬中選一的超級幸運日！快去買彩券吧（誤）。',
    work: '你就是今天的MVP！不管做什麼都能獲得認可，大膽展現實力。',
    study: '堪稱學霸附體的一天！記憶力、理解力、創造力全部拉滿。',
    love: '魅力全開！不論單身還是有伴，今天的你都閃閃發光。',
    money: '財神爺特別眷顧你，可能有意外驚喜。但記得分享好運給身邊的人。',
    quote: '🏆 恭喜你抽到隱藏版好運！今天是你的主場！'
  },
  {
    name: '平平安安',
    emoji: '🕊️',
    summary: '不好不壞的一天，享受這份平靜，平安就是福。',
    work: '工作按部就班，沒有驚喜也沒有意外。適合做例行事務和長期規劃。',
    study: '學習效率中規中矩。不必給自己太大壓力，穩定累積最重要。',
    love: '感情穩定，適合跟另一半或好友吃個飯、聊聊天，享受陪伴的時光。',
    money: '收支平衡。是個適合整理帳單、規劃預算的日子。',
    quote: '🕊️ 平淡的日子最是難得，珍惜每一個安穩的當下。'
  }
];


// ============ 星空背景 ============
(function initStarfield() {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function create() {
    stars = [];
    const count = Math.min(160, Math.floor(canvas.width * canvas.height / 5000));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.4,
        speed: Math.random() * 0.25 + 0.04,
        phase: Math.random() * Math.PI * 2,
        twinkle: Math.random() * 0.018 + 0.004
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      const alpha = (Math.sin(t * s.twinkle + s.phase) * 0.4 + 0.6) * 0.8;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200,180,255,${alpha})`;
      ctx.fill();
      s.y -= s.speed;
      if (s.y < -4) { s.y = canvas.height + 4; s.x = Math.random() * canvas.width; }
    });
    requestAnimationFrame(draw);
  }

  resize(); create(); requestAnimationFrame(draw);
  window.addEventListener('resize', () => { resize(); create(); });
})();


// ============ 水晶球 Canvas 繪製 ============
(function drawCrystalBall() {
  const c = document.getElementById('crystal-canvas');
  const ctx = c.getContext('2d');
  const cx = 100, cy = 95, r = 80;

  // 球體
  const grad = ctx.createRadialGradient(cx - 20, cy - 25, 10, cx, cy, r);
  grad.addColorStop(0, 'rgba(195,155,211,0.5)');
  grad.addColorStop(0.5, 'rgba(60,40,90,0.85)');
  grad.addColorStop(1, 'rgba(13,11,26,0.95)');

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // 邊框
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(155,89,182,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 高光
  ctx.beginPath();
  ctx.ellipse(cx - 22, cy - 30, 22, 14, -0.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fill();

  // 問號文字
  ctx.font = '900 52px "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(240,230,255,0.7)';
  ctx.shadowColor = 'rgba(155,89,182,0.6)';
  ctx.shadowBlur = 15;
  ctx.fillText('？', cx, cy + 2);
  ctx.shadowBlur = 0;

  // 底座
  ctx.beginPath();
  ctx.ellipse(cx, cy + r + 6, 52, 12, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(80,50,110,0.7)';
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx, cy + r + 6, 52, 12, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(155,89,182,0.3)';
  ctx.lineWidth = 1;
  ctx.stroke();
})();


// ============ 占卜邏輯 ============
const crystalBall = document.getElementById('crystal-ball');
const crystalHint = document.getElementById('crystal-hint');
const oracleArea = document.getElementById('oracle-area');
const resultArea = document.getElementById('result-area');
let isAnimating = false;

crystalBall.addEventListener('click', () => {
  if (isAnimating) return;
  isAnimating = true;

  // 播放動畫
  crystalBall.classList.add('animating');
  crystalHint.textContent = '🔮 占卜中…';

  setTimeout(() => {
    crystalBall.classList.remove('animating');

    // 隨機選一個結果
    const fortune = FORTUNE_DATA[Math.floor(Math.random() * FORTUNE_DATA.length)];

    // 填入結果
    document.getElementById('result-type').innerHTML =
      `<span class="type-emoji">${fortune.emoji}</span>` +
      `<span class="type-name">${fortune.name}</span>`;

    document.getElementById('result-summary').textContent = fortune.summary;
    document.getElementById('text-work').textContent = fortune.work;
    document.getElementById('text-study').textContent = fortune.study;
    document.getElementById('text-love').textContent = fortune.love;
    document.getElementById('text-money').textContent = fortune.money;
    document.getElementById('result-quote').textContent = fortune.quote;

    // 切換顯示
    oracleArea.classList.add('hidden');
    resultArea.classList.remove('hidden');

    // 捲動到結果
    resultArea.scrollIntoView({ behavior: 'smooth', block: 'start' });

    isAnimating = false;
  }, 1000);
});

// 再占卜一次
document.getElementById('btn-retry').addEventListener('click', () => {
  resultArea.classList.add('hidden');
  oracleArea.classList.remove('hidden');
  crystalHint.textContent = '✨ 點擊水晶球開始占卜 ✨';
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
