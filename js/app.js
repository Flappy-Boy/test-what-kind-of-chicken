const dimensions = [
  { key: "food", name: "贪吃程度", color: "#e86f84" },
  { key: "sleep", name: "贪睡程度", color: "#5d8fd9" },
  { key: "play", name: "贪玩程度", color: "#f2a23a" },
  { key: "study", name: "学习内卷程度", color: "#8f73d9" },
  { key: "sport", name: "运动程度", color: "#6bbf9b" }
];

const questions = [
  {
    title: "你的作业快到 ddl 了，群里已经有人开始问“写完了吗”，你的选择是？",
    options: [
      { text: "打开文档狂敲，先把框架搭出来再说", scores: { study: 6, sleep: -1 } },
      { text: "点份夜宵，吃饱了才有资格和 ddl 对线", scores: { food: 5, study: 2 } },
      { text: "先刷十分钟短视频，给大脑做个热身", scores: { play: 5, study: 1 } },
      { text: "去操场走两圈，回来再进入战斗状态", scores: { sport: 5, study: 1 } }
    ]
  },
  {
    title: "疯狂星期四到了，你最真实的反应是？",
    options: [
      { text: "立刻研究套餐，今天必须让鸡块知道谁是主人", scores: { food: 7 } },
      { text: "转发段子骗朋友 V 我 50，快乐优先", scores: { play: 6, food: 1 } },
      { text: "忍住不买，把钱留给更重要的计划", scores: { study: 4, food: 1 } },
      { text: "买完顺手走回宿舍，当作轻量运动", scores: { food: 4, sport: 3 } }
    ]
  },
  {
    title: "早八老师突然点名，你刚醒三分钟，你会？",
    options: [
      { text: "秒进会议/教室，装作一直在认真听", scores: { study: 5, sleep: 2 } },
      { text: "先缓一缓，灵魂还在被窝里加载", scores: { sleep: 7 } },
      { text: "给同学发消息求救，顺便聊两句清醒一下", scores: { play: 4, sleep: 2 } },
      { text: "冲刺过去，心率直接替代咖啡", scores: { sport: 6, study: 1 } }
    ]
  },
  {
    title: "食堂今天出了新窗口，你会怎么判断值不值得吃？",
    options: [
      { text: "先看排队长度，再看别人盘子里的成色", scores: { food: 6, study: 1 } },
      { text: "直接冲，人生就是要有试吃精神", scores: { food: 5, play: 2 } },
      { text: "问健身的朋友热量如何，别把训练吃没了", scores: { sport: 5, food: 2 } },
      { text: "不去，吃完容易困，下午还有正事", scores: { study: 5, sleep: 1 } }
    ]
  },
  {
    title: "室友说晚上一起开黑，你明天有小测，你会？",
    options: [
      { text: "先复习到一个节点，再奖励自己打一局", scores: { study: 5, play: 2 } },
      { text: "什么小测，先让今晚快乐完整发生", scores: { play: 7 } },
      { text: "边排队边背知识点，双线程小鸡上线", scores: { study: 4, play: 3 } },
      { text: "拒绝开黑，出去跑步让脑子冷静", scores: { sport: 6, study: 1 } }
    ]
  },
  {
    title: "社团招新摆摊，你最容易被什么吸引过去？",
    options: [
      { text: "桌上摆着免费零食和奶茶券", scores: { food: 7 } },
      { text: "海报写着“每周团建，气氛超好”", scores: { play: 6 } },
      { text: "能学技能、能写简历、还能认识学长学姐", scores: { study: 6 } },
      { text: "有户外活动、比赛和训练计划", scores: { sport: 7 } }
    ]
  },
  {
    title: "图书馆只剩最后一个座位，但旁边有人在吃薯片，你会？",
    options: [
      { text: "坐下学习，薯片声只是环境音", scores: { study: 6 } },
      { text: "被香味击穿，开始思考自己要不要也买一包", scores: { food: 6 } },
      { text: "换地方，顺便找朋友摸鱼十分钟", scores: { play: 5 } },
      { text: "干脆去操场背书，边走边记更清醒", scores: { sport: 6, study: 1 } }
    ]
  },
  {
    title: "期末周你的桌面最可能是什么状态？",
    options: [
      { text: "资料、错题、便利贴分区摆好，像小型指挥部", scores: { study: 7 } },
      { text: "零食包装和复习资料和平共处", scores: { food: 5, study: 3 } },
      { text: "电脑开着课件，手机开着聊天，灵魂左右横跳", scores: { play: 5, study: 2 } },
      { text: "水杯、运动手环、护腰垫，全套续航装备", scores: { sport: 5, study: 2 } }
    ]
  },
  {
    title: "下午没课，你获得了三小时自由时间，你第一件事是？",
    options: [
      { text: "补觉，三小时刚好够灵魂回满", scores: { sleep: 7 } },
      { text: "约饭，顺便把附近新店打卡掉", scores: { food: 6, play: 1 } },
      { text: "约朋友出去玩，不能浪费好天气", scores: { play: 6, sport: 1 } },
      { text: "把待办清掉，晚上才能安心放松", scores: { study: 6 } }
    ]
  },
  {
    title: "小组展示前 20 分钟，PPT 还差一点收尾，你会？",
    options: [
      { text: "接管排版和逻辑，进入救火模式", scores: { study: 7 } },
      { text: "负责活跃气氛，让大家别当场裂开", scores: { play: 5, study: 1 } },
      { text: "把早餐分给大家，先稳住血糖", scores: { food: 6 } },
      { text: "提醒所有人深呼吸，站起来走动别僵住", scores: { sport: 5 } }
    ]
  },
  {
    title: "周末宿舍断网两小时，你最可能？",
    options: [
      { text: "倒头睡觉，断网是宇宙发来的午休通知", scores: { sleep: 7 } },
      { text: "翻出库存零食，举行个人茶话会", scores: { food: 6, sleep: 1 } },
      { text: "拉室友玩桌游或聊天，线下也能整活", scores: { play: 7 } },
      { text: "去自习室，少一个诱惑多一分胜算", scores: { study: 6 } }
    ]
  },
  {
    title: "你在校园路上遇到一只特别淡定的小鸡，你会？",
    options: [
      { text: "拍照发朋友圈，配文“它比我更像大学生”", scores: { play: 6 } },
      { text: "想知道它平时吃什么，伙食看起来不错", scores: { food: 5 } },
      { text: "观察它走路姿势，感觉很有训练痕迹", scores: { sport: 4, play: 1 } },
      { text: "突然悟了：它都这么从容，我也该去学习", scores: { study: 5 } }
    ]
  },
  {
    title: "《魔法少女的魔女审判》里，监牢共同生活第一天，你最先调查哪里？",
    options: [
      { text: "厨房和仓库，先确认大家能吃什么", scores: { food: 7 } },
      { text: "寝室和床位，活下去也得先睡明白", scores: { sleep: 6, study: 1 } },
      { text: "公共区域，找人聊天套情报顺便缓和气氛", scores: { play: 5, study: 2 } },
      { text: "所有可疑路线都走一遍，地图和证据一起记", scores: { study: 6, sport: 2 } }
    ]
  },
  {
    title: "魔女裁判开始，大家的证词互相矛盾，你会怎么推进？",
    options: [
      { text: "把每个人的话按时间线排好，逐条找漏洞", scores: { study: 7 } },
      { text: "观察谁最饿最慌，情绪和饭量都可能是线索", scores: { food: 4, study: 3 } },
      { text: "用聊天打乱节奏，看谁会被钓出破绽", scores: { play: 5, study: 2 } },
      { text: "先站起来走两步，冷静之后再投关键票", scores: { sport: 5, study: 2 } }
    ]
  },
  {
    title: "《重返未来：1999》里“暴雨”将至，作为司辰你会优先做什么？",
    options: [
      { text: "先确认补给和糖果，收容路上不能饿着", scores: { food: 6 } },
      { text: "整理时代线索和异常记录，别让雨幕糊住重点", scores: { study: 7 } },
      { text: "安抚队友情绪，越危险越要有人把气氛撑住", scores: { play: 5, study: 1 } },
      { text: "赶去接应神秘学家，腿脚慢了可追不上时代", scores: { sport: 6, study: 1 } }
    ]
  },
  {
    title: "《明日方舟》博士喊你去基建排班，你最像哪个岗位？",
    options: [
      { text: "食堂后勤，先保证大家吃饱再谈理想", scores: { food: 6 } },
      { text: "宿舍管理，所有干员必须好好休息", scores: { sleep: 6 } },
      { text: "作战记录室，把经验本效率拉满", scores: { study: 6 } },
      { text: "训练室陪练，体能和反应都要练", scores: { sport: 6 } }
    ]
  },
  {
    title: "《明日方舟》危机合约开了，你的第一反应是？",
    options: [
      { text: "研究词条和攻略，今天必须把思路打通", scores: { study: 7 } },
      { text: "先抄一套阵容，打完奖励自己吃东西", scores: { food: 4, study: 3 } },
      { text: "喊朋友围观，失败也要失败得很热闹", scores: { play: 6 } },
      { text: "打不过就先去运动，回来用清醒脑子再打", scores: { sport: 6 } }
    ]
  },
  {
    title: "《原神》新地图开了，你进入提瓦特第一件事是？",
    options: [
      { text: "一路开锚点跑图，看到山就想爬", scores: { sport: 6, play: 2 } },
      { text: "找宝箱、做任务、清清爽爽推进进度", scores: { study: 5, play: 2 } },
      { text: "先截图拍照，风景党开始营业", scores: { play: 6 } },
      { text: "研究新料理，派蒙说好吃那肯定要试", scores: { food: 6 } }
    ]
  },
  {
    title: "《原神》树脂满了，但你今天很累，你会？",
    options: [
      { text: "清完再睡，资源溢出会让我心里发痒", scores: { study: 6, sleep: -1 } },
      { text: "睡醒再说，树脂可以满，人不能碎", scores: { sleep: 7 } },
      { text: "喊朋友速刷，边聊边打比较不痛苦", scores: { play: 6, study: 1 } },
      { text: "先做拉伸再打，久坐玩家也要自救", scores: { sport: 6 } }
    ]
  },
  {
    title: "临近期末，校园里开始流传“老师画重点了”，你会？",
    options: [
      { text: "立刻收集所有版本重点，交叉验证", scores: { study: 7 } },
      { text: "问完重点顺便问哪里有好吃的解压餐", scores: { food: 5, study: 2 } },
      { text: "把重点转发群里，然后开始发表情包", scores: { play: 5, study: 2 } },
      { text: "打印出来边走边背，步数和知识一起涨", scores: { sport: 5, study: 2 } }
    ]
  }
];

const resultTypes = {
  zcy: {
    title: "zcy 鸡",
    text: "双维度 90+，你已经不是普通小鸡了。你是能同时在多个赛道发光的 zcy 鸡：状态一来，啄米都像开了特效，普通评价系统只能在旁边鼓掌。"
  },
  food: {
    title: "干饭小鸡",
    text: "你的人生雷达对香味极其敏感。别人看到困难，你先看到附近有没有小吃；你的快乐不复杂，热的、脆的、甜的、香的，都能把你从低电量拉回满格。"
  },
  sleep: {
    title: "睡觉小鸡",
    text: "你的精神世界很会自我保护，遇事先存档，困了就关机。你不是懒，你只是深刻理解：一只小鸡如果睡不够，连啄米都会失去灵魂。"
  },
  play: {
    title: "贪玩小鸡",
    text: "你自带热闹定位系统，哪里有趣哪里就有你扑腾的身影。你的生活不能只有任务清单，还必须有笑点、朋友和一点点不按套路。"
  },
  study: {
    title: "内卷小鸡",
    text: "你看起来安静，其实脑内已经开了三张计划表。你不是非要卷赢所有人，只是很难忍受自己没有进步，连休息都想休息得更高效。"
  },
  sport: {
    title: "运动小鸡",
    text: "你身体里的发动机比闹钟还可靠。焦虑了就走两步，烦了就跑一圈，能量堵住了就让汗把它疏通，你是很会把日子过顺的小鸡。"
  }
};

let currentQuestion = 0;
let scores = createEmptyScores();

const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const startButton = document.querySelector("#start-button");
const restartButton = document.querySelector("#restart-button");
const questionCount = document.querySelector("#question-count");
const questionTitle = document.querySelector("#question-title");
const progressFill = document.querySelector("#progress-fill");
const optionsGrid = document.querySelector("#options-grid");
const resultType = document.querySelector("#result-type");
const resultCommentary = document.querySelector("#result-commentary");
const scoreList = document.querySelector("#score-list");
const canvas = document.querySelector("#radar-chart");
const ctx = canvas.getContext("2d");

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", startQuiz);

function createEmptyScores() {
  return dimensions.reduce((acc, dimension) => {
    acc[dimension.key] = 0;
    return acc;
  }, {});
}

function startQuiz() {
  currentQuestion = 0;
  scores = createEmptyScores();
  showScreen(quizScreen);
  renderQuestion();
}

function showScreen(target) {
  [startScreen, quizScreen, resultScreen].forEach((screen) => {
    screen.classList.toggle("active", screen === target);
  });
}

function renderQuestion() {
  const question = questions[currentQuestion];
  questionCount.textContent = `Question ${currentQuestion + 1} / ${questions.length}`;
  questionTitle.textContent = question.title;
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

  optionsGrid.innerHTML = "";
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option-button";
    button.type = "button";
    button.innerHTML = `
      <span class="option-label">${String.fromCharCode(65 + index)}</span>
      <span class="option-text">${option.text}</span>
    `;
    button.addEventListener("click", () => selectOption(option));
    optionsGrid.appendChild(button);
  });
}

function selectOption(option) {
  Object.entries(option.scores).forEach(([key, value]) => {
    scores[key] += value;
  });

  currentQuestion += 1;
  if (currentQuestion < questions.length) {
    renderQuestion();
    return;
  }

  renderResult();
}

function renderResult() {
  showScreen(resultScreen);

  const normalized = normalizeScores(scores);
  const winningKey = getResultType(normalized);
  resultType.classList.toggle("zcy-title", winningKey === "zcy");
  resultType.textContent = resultTypes[winningKey].title;
  resultCommentary.textContent = resultTypes[winningKey].text;

  renderScoreList(normalized);
  drawRadarChart(normalized);
}

function normalizeScores(rawScores) {
  const maxScore = Math.max(...dimensions.map((dimension) => rawScores[dimension.key]), 1);
  return dimensions.reduce((acc, dimension) => {
    const raw = Math.max(rawScores[dimension.key], 0);
    acc[dimension.key] = Math.round((raw / maxScore) * 100);
    return acc;
  }, {});
}

function getWinningDimension(normalizedScores) {
  return dimensions.reduce((winner, dimension) => {
    if (normalizedScores[dimension.key] > normalizedScores[winner]) {
      return dimension.key;
    }
    return winner;
  }, dimensions[0].key);
}

function getResultType(normalizedScores) {
  const highScoreCount = dimensions.filter((dimension) => normalizedScores[dimension.key] >= 90).length;
  if (highScoreCount >= 2) {
    return "zcy";
  }
  return getWinningDimension(normalizedScores);
}

function renderScoreList(normalizedScores) {
  scoreList.innerHTML = "";
  dimensions.forEach((dimension) => {
    const item = document.createElement("div");
    item.className = "score-item";
    item.innerHTML = `
      <span class="score-name">${dimension.name}</span>
      <span class="score-value">${normalizedScores[dimension.key]}</span>
    `;
    scoreList.appendChild(item);
  });
}

function drawRadarChart(normalizedScores) {
  const width = canvas.width;
  const height = canvas.height;
  const center = { x: width / 2, y: height / 2 };
  const radius = 188;

  ctx.clearRect(0, 0, width, height);
  ctx.lineWidth = 2;
  ctx.font = "700 22px Microsoft YaHei, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let level = 5; level >= 1; level -= 1) {
    const levelRadius = (radius / 5) * level;
    const points = getPolygonPoints(center, levelRadius);
    ctx.beginPath();
    points.forEach((point, index) => {
      if (index === 0) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
      }
    });
    ctx.closePath();
    ctx.strokeStyle = level === 5 ? "#d7c7aa" : "#eadfca";
    ctx.stroke();
  }

  dimensions.forEach((dimension, index) => {
    const angle = getAngle(index);
    const edge = getPoint(center, radius, angle);
    const label = getPoint(center, radius + 48, angle);
    ctx.beginPath();
    ctx.moveTo(center.x, center.y);
    ctx.lineTo(edge.x, edge.y);
    ctx.strokeStyle = "#eadfca";
    ctx.stroke();

    ctx.fillStyle = dimension.color;
    ctx.fillText(dimension.name, label.x, label.y);
  });

  const valuePoints = dimensions.map((dimension, index) => {
    const valueRadius = (normalizedScores[dimension.key] / 100) * radius;
    return getPoint(center, valueRadius, getAngle(index));
  });

  ctx.beginPath();
  valuePoints.forEach((point, index) => {
    if (index === 0) {
      ctx.moveTo(point.x, point.y);
    } else {
      ctx.lineTo(point.x, point.y);
    }
  });
  ctx.closePath();
  ctx.fillStyle = "rgba(242, 162, 58, 0.34)";
  ctx.strokeStyle = "#df742f";
  ctx.lineWidth = 4;
  ctx.fill();
  ctx.stroke();

  valuePoints.forEach((point, index) => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 7, 0, Math.PI * 2);
    ctx.fillStyle = dimensions[index].color;
    ctx.fill();
    ctx.strokeStyle = "#fffdf7";
    ctx.lineWidth = 3;
    ctx.stroke();
  });
}

function getPolygonPoints(center, radius) {
  return dimensions.map((_, index) => getPoint(center, radius, getAngle(index)));
}

function getAngle(index) {
  return -Math.PI / 2 + (Math.PI * 2 * index) / dimensions.length;
}

function getPoint(center, radius, angle) {
  return {
    x: center.x + Math.cos(angle) * radius,
    y: center.y + Math.sin(angle) * radius
  };
}
