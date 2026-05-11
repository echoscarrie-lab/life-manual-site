const questions = [
  {
    key: "energy",
    label: "能量",
    title: "连续忙了好几天后，你最想怎么把自己捡回来？",
    options: [
      ["一个人静静", "关掉消息，散步、发呆，慢慢把脑子里的声音降下来。", "inner"],
      ["找人说说话", "和喜欢的人聊几句，情绪就像窗户被打开。", "social"],
      ["做点具体的事", "收拾房间、运动、处理待办，完成感会把你托住。", "doer"],
      ["换个新地方", "去没去过的街区、新店、展览，让自己重新亮起来。", "seeker"],
    ],
  },
  {
    key: "stress",
    label: "压力",
    title: "事情突然失控时，你最真实的第一反应是？",
    options: [
      ["先安静一下", "话会变少，需要一点空间把情绪放回原位。", "inner"],
      ["想听一句确认", "希望有人明确告诉你：还没完蛋，我们能处理。", "social"],
      ["立刻找办法", "先列清单、拆步骤，哪怕只解决一个小点也好。", "doer"],
      ["想暂时离场", "想暂停原来的节奏，换口气，别被现场吞掉。", "seeker"],
    ],
  },
  {
    key: "decision",
    label: "决策",
    title: "要做一个很重要的选择时，你会先看什么？",
    options: [
      ["直觉感受", "我很在意这件事在身体里是否顺。", "inner"],
      ["他人反馈", "我想听几个可信的人怎么想。", "social"],
      ["事实证据", "我会看数据、条件、利弊和风险。", "doer"],
      ["可能性", "我会想它会不会打开新的生活。", "seeker"],
    ],
  },
  {
    key: "communication",
    label: "沟通",
    title: "别人用哪种方式跟你说话，你会立刻想关机？",
    options: [
      ["逼我立刻回应", "我需要想清楚，不喜欢被催着表态。", "inner"],
      ["冷处理", "什么都不说会让我很难受。", "social"],
      ["绕来绕去", "我希望话讲清楚，问题讲具体。", "doer"],
      ["控制我", "我不喜欢被安排得没有空间。", "seeker"],
    ],
  },
  {
    key: "praise",
    label: "夸奖",
    title: "如果别人这样夸你，你会偷偷开心很久？",
    options: [
      ["你懂得很深", "别人看见我的细腻和理解力。", "inner"],
      ["和你在一起舒服", "别人喜欢我的温度和陪伴感。", "social"],
      ["你很靠谱", "别人认可我能把事情做好。", "doer"],
      ["你很有生命力", "别人看见我的独特和灵感。", "seeker"],
    ],
  },
  {
    key: "conflict",
    label: "冲突",
    title: "吵架或误会刚发生时，你最像哪一种？",
    options: [
      ["退后想想", "我会先消化，不想在情绪里说错话。", "inner"],
      ["解释清楚", "我希望尽快把误会说开。", "social"],
      ["解决问题", "我会问：现在要怎么处理？", "doer"],
      ["离开现场", "我需要先脱离那个紧绷氛围。", "seeker"],
    ],
  },
  {
    key: "rhythm",
    label: "节奏",
    title: "如果一周过得很舒服，它大概率长什么样？",
    options: [
      ["有留白", "每天最好有不被打扰的空白。", "inner"],
      ["有人气", "有几段真实互动，会让我觉得日子有光。", "social"],
      ["有进度", "我喜欢看见事情一点点被完成。", "doer"],
      ["有变化", "重复太久我会没电，需要新刺激。", "seeker"],
    ],
  },
  {
    key: "love",
    label: "关系",
    title: "在亲密关系里，什么会让你最安心？",
    options: [
      ["被理解", "不用解释太多，也有人懂我为什么这样。", "inner"],
      ["被回应", "我需要稳定、明确、有温度的回应。", "social"],
      ["被支持", "对方愿意一起面对现实问题。", "doer"],
      ["被允许", "我能保有自己，不被过度束缚。", "seeker"],
    ],
  },
  {
    key: "work",
    label: "工作",
    title: "大家一起做事时，你最自然会承担什么角色？",
    options: [
      ["洞察者", "我能看见别人没说出口的东西。", "inner"],
      ["连接者", "我让气氛变顺，让人愿意靠近。", "social"],
      ["推进者", "我把混乱变成步骤，把想法落地。", "doer"],
      ["点火者", "我带来新方向、新表达、新玩法。", "seeker"],
    ],
  },
  {
    key: "boundary",
    label: "边界",
    title: "别人越过你的边界时，你身体会先发出什么信号？",
    options: [
      ["突然沉默", "我会收起来，不太想继续解释。", "inner"],
      ["变得委屈", "我会难过，因为我其实很在乎关系。", "social"],
      ["语气变硬", "我会直接指出哪里不对。", "doer"],
      ["开始疏远", "我会想把距离拉开。", "seeker"],
    ],
  },
  {
    key: "gift",
    label: "天赋",
    title: "别人可能没发现，但你其实很擅长什么？",
    options: [
      ["读懂细节", "我能从小地方看出真正的问题。", "inner"],
      ["照顾感受", "我知道怎么让人放松下来。", "social"],
      ["建立秩序", "我能把复杂的事整理清楚。", "doer"],
      ["制造可能", "我总能想到另一个有趣版本。", "seeker"],
    ],
  },
  {
    key: "fear",
    label: "害怕",
    title: "哪种状态最容易让你心里发紧？",
    options: [
      ["被误解", "我的真实想法没有被看见。", "inner"],
      ["被冷落", "我发出的信号没有被回应。", "social"],
      ["失控", "事情没有结构，也没有明确下一步。", "doer"],
      ["被困住", "生活只剩重复，没有选择。", "seeker"],
    ],
  },
  {
    key: "apology",
    label: "和好",
    title: "对方怎么道歉，你最容易真的放下来？",
    options: [
      ["说出理解", "他能讲出我为什么受伤。", "inner"],
      ["主动靠近", "他愿意表达在乎，而不是等我开口。", "social"],
      ["拿出改变", "他不只说抱歉，也会调整做法。", "doer"],
      ["给我空间", "他尊重我的节奏，不逼我马上好。", "seeker"],
    ],
  },
  {
    key: "weekend",
    label: "周末",
    title: "如果周末完全由你安排，你更想选哪一种？",
    options: [
      ["慢慢过", "睡饱、阅读、整理房间、少社交。", "inner"],
      ["见喜欢的人", "吃饭聊天，和熟悉的人待在一起。", "social"],
      ["完成待办", "把积压的事处理掉，轻松很多。", "doer"],
      ["临时出发", "去新店、新展、新城市边角看看。", "seeker"],
    ],
  },
  {
    key: "message",
    label: "消息",
    title: "朋友发来一大段消息时，你的真实反应更像？",
    options: [
      ["想好再回", "不是不在意，是我需要组织一下。", "inner"],
      ["很看对象", "重要的人我会很在意回复温度。", "social"],
      ["按优先级回", "急事先回，其他会集中处理。", "doer"],
      ["看当下状态", "有时秒回，有时突然消失一会儿。", "seeker"],
    ],
  },
  {
    key: "change",
    label: "变化",
    title: "计划突然被打乱时，你会怎么稳住自己？",
    options: [
      ["先观察", "我会先感受它对我的影响。", "inner"],
      ["找人聊聊", "我需要在交流里确认方向。", "social"],
      ["制定方案", "我会拆成几步，降低不确定。", "doer"],
      ["有点兴奋", "变化也许代表新的可能。", "seeker"],
    ],
  },
  {
    key: "room",
    label: "空间",
    title: "如果你的房间会说话，它会暴露你的哪一面？",
    options: [
      ["安静角落", "有几个让我安心的小物件。", "inner"],
      ["生活痕迹", "东西不一定整齐，但很有人味。", "social"],
      ["功能分区", "该放哪就放哪，找得到最重要。", "doer"],
      ["灵感现场", "会出现很多临时起意的东西。", "seeker"],
    ],
  },
  {
    key: "future",
    label: "未来",
    title: "未来一年，你最想把自己调成哪种状态？",
    options: [
      ["更稳定", "不再那么被外界拉着走。", "inner"],
      ["更亲密", "拥有更真诚、更放心的关系。", "social"],
      ["更有掌控感", "把重要的事真的推进起来。", "doer"],
      ["更自由", "允许自己尝试新的版本。", "seeker"],
    ],
  },
];

const profiles = {
  inner: {
    name: "安静型深水区",
    tag: "慢热、细腻、需要留白",
    summary: "你不是难懂，只是不适合被粗暴地快速阅读。你需要一点空间，才会把真正柔软、敏锐、清醒的部分交出来。",
    mode: "默认模式是先观察、再靠近。你对环境和语气很敏感，常常能捕捉到别人忽略的细节。你不一定会马上表达，但心里其实已经走了很多步。",
    recharge: "最有效的回血方式是独处、低刺激和可控节奏。请给自己安排固定的空白时间，不要把每一次沉默都解释成退缩。",
    stress: "压力过载时，你会变得少话、延迟回复、想把自己收起来。旁人最好不要逼你马上解释，给你一点时间，你反而会更愿意诚实沟通。",
    communicate: "和你沟通的正确方式是具体、温和、留有余地。不要用审问式语气逼问，也不要把你的安静当成冷漠。",
    love: "在关系里，你最需要的是被理解。对方若能记得你的节奏、读懂你的停顿，你会慢慢变得非常稳定而真诚。",
    work: "适合你的合作位置是洞察、策略、文字、研究、体验判断。你擅长发现真正的问题，也能把模糊感受提炼成清晰表达。",
    keyword: "深水",
  },
  social: {
    name: "暖光型连接者",
    tag: "有温度、重回应、会照顾气氛",
    summary: "你像一盏会观察人的灯，常常比别人更早发现气氛冷了、关系远了、谁没有被接住。",
    mode: "默认模式是通过互动确认世界。你很在意回应，不是黏人，而是你把关系里的流动感看得很重要。",
    recharge: "你的能量来自真诚的对话、被惦记的感觉、和喜欢的人共享一些小事。不要假装自己完全不需要陪伴。",
    stress: "压力过载时，你会特别需要确认：我是不是还重要，这段关系是不是还稳。清楚直接的回应会让你迅速安定下来。",
    communicate: "和你沟通时，请不要冷处理。哪怕问题还没解决，先告诉你“我在，我会认真说”，你就能放下一半紧张。",
    love: "在关系里，你需要稳定的表达和可感知的在乎。你不是要很多承诺，而是想知道对方真的在场。",
    work: "你适合连接人、理解用户、经营社群、做服务体验和内容表达。你能让事情有人的温度，这是很稀缺的能力。",
    keyword: "暖光",
  },
  doer: {
    name: "清单型推进器",
    tag: "靠谱、清醒、把混乱变步骤",
    summary: "你对世界的善意，经常表现为把问题处理掉。你不一定说很多漂亮话，但会把事情稳稳往前推。",
    mode: "默认模式是寻找结构、确认目标、拆解步骤。混乱会消耗你，而明确的下一步会让你快速恢复掌控感。",
    recharge: "你的回血方式往往不是完全休息，而是完成一件卡住的小事。看见进度条往前走，会让你的心安下来。",
    stress: "压力过载时，你可能会变得语气直接、容忍度降低。你真正需要的不是更多情绪拉扯，而是一个能被执行的方案。",
    communicate: "和你沟通最好讲重点、讲事实、讲需求。模糊暗示和反复试探会让你疲惫，清楚表达反而能得到你的认真对待。",
    love: "在关系里，你需要可靠和共同面对现实。你会被那些说到做到、愿意一起解决问题的人打动。",
    work: "你适合项目推进、运营管理、产品执行、流程搭建和任何需要从 0 到 1 落地的事。你是让想法变成现实的人。",
    keyword: "进度",
  },
  seeker: {
    name: "风向型探索者",
    tag: "自由、新鲜感、灵感很多",
    summary: "你需要的不是被固定成某一种样子，而是不断确认：生活还有别的版本，我也还有别的可能。",
    mode: "默认模式是寻找可能性。你对新鲜事物敏感，讨厌被过早定义，也不喜欢一眼望到头的生活。",
    recharge: "最有效的回血方式是换场景、换问题、换一种表达方式。新体验会帮你重新点亮自己。",
    stress: "压力过载时，你会想逃离、拖延、突然失联，通常不是不负责，而是感觉空间被挤压到太小。",
    communicate: "和你沟通时，请给你选择感。命令式安排会让你本能反抗，但如果一起讨论可能性，你会变得很有创造力。",
    love: "在关系里，你需要被允许做自己。能给你自由，又能和你共享冒险的人，会让你很珍惜。",
    work: "你适合创意、内容、品牌、策划、探索型产品和任何需要打开想象力的地方。你能把普通事情变得有生命力。",
    keyword: "新风",
  },
};

const blendProfiles = {
  "inner-inner": {
    name: "安静型深水区",
    summary: "你不是难懂，只是不适合被粗暴地快速阅读。你需要一点空间，才会把真正柔软、敏锐、清醒的部分交出来。",
    tags: ["深水", "慢热", "高敏感", "留白"],
  },
  "inner-social": {
    name: "慢热型暖心观察家",
    summary: "你表面安静，心里却一直在认真感受别人。你不是不靠近，只是需要确认这段关系足够安全，才会把温柔交出来。",
    tags: ["慢热", "共情", "细腻", "安全感"],
  },
  "inner-doer": {
    name: "冷静型隐形推进者",
    summary: "你不一定站在最前面，却常常在心里把局面看得很清。你擅长先观察，再用稳稳的行动把事情推到正确位置。",
    tags: ["冷静", "靠谱", "洞察", "秩序"],
  },
  "inner-seeker": {
    name: "内向型灵感潜水员",
    summary: "你的新鲜感不是外放的热闹，而是脑子里不断冒出的微光。你需要安静，也需要远方；需要稳定，也需要想象力。",
    tags: ["灵感", "独处", "想象力", "自由"],
  },
  "social-inner": {
    name: "温柔型深度连接者",
    summary: "你不是只会热情的人，你的温度背后有很深的观察力。你能照顾气氛，也能读懂沉默里真正发生的事。",
    tags: ["温柔", "深度", "连接", "感受力"],
  },
  "social-social": {
    name: "暖光型连接者",
    summary: "你像一盏会观察人的灯，常常比别人更早发现气氛冷了、关系远了、谁没有被接住。",
    tags: ["暖光", "回应", "陪伴", "人情味"],
  },
  "social-doer": {
    name: "靠谱型关系协调员",
    summary: "你不只在乎感受，也在乎问题有没有被解决。你能把关系里的混乱慢慢理顺，让人既被理解，也看见下一步。",
    tags: ["协调", "靠谱", "回应", "解决问题"],
  },
  "social-seeker": {
    name: "发光型气氛制造者",
    summary: "你很容易把一段普通关系变得有趣、有温度。你需要回应，也需要新鲜感；被喜欢的人看见时，你会特别有生命力。",
    tags: ["发光", "社交", "新鲜感", "感染力"],
  },
  "doer-inner": {
    name: "清醒型幕后建筑师",
    summary: "你看起来理性，其实不是没有感受，而是习惯先把感受整理成结构。你会默默搭好框架，让混乱变得可以被承接。",
    tags: ["清醒", "结构", "深思", "稳定"],
  },
  "doer-social": {
    name: "实干型照顾者",
    summary: "你的在乎通常不是说出来的，而是做出来的。你会记得细节、处理问题，也希望自己在重要的人那里是可靠的。",
    tags: ["实干", "照顾", "承诺", "稳定感"],
  },
  "doer-doer": {
    name: "清单型推进器",
    summary: "你对世界的善意，经常表现为把问题处理掉。你不一定说很多漂亮话，但会把事情稳稳往前推。",
    tags: ["进度", "执行", "靠谱", "掌控感"],
  },
  "doer-seeker": {
    name: "行动型开路者",
    summary: "你不是只会做计划的人，你的行动里带着探索欲。你适合把一个新想法拆成步骤，然后真的走出去试一试。",
    tags: ["开路", "行动", "新方向", "落地"],
  },
  "seeker-inner": {
    name: "梦游型内在探险家",
    summary: "你看起来随性，其实内心有很细的雷达。你被新鲜事物吸引，也会在安静时把体验沉淀成自己的理解。",
    tags: ["探险", "敏锐", "自由", "内在世界"],
  },
  "seeker-social": {
    name: "自由型关系冒险家",
    summary: "你喜欢关系里的火花，也需要不被捆住的空间。你最迷人的地方，是能把相处变成一种新鲜又真诚的体验。",
    tags: ["自由", "火花", "真诚", "关系感"],
  },
  "seeker-doer": {
    name: "创意型落地玩家",
    summary: "你有灵感，也不只是停在想象里。只要方向让你兴奋，你就能把看似跳跃的点子变成一个真实可见的东西。",
    tags: ["创意", "落地", "尝试", "可能性"],
  },
  "seeker-seeker": {
    name: "风向型探索者",
    summary: "你需要的不是被固定成某一种样子，而是不断确认：生活还有别的版本，我也还有别的可能。",
    tags: ["新风", "自由", "变化", "生命力"],
  },
};

const blendThemes = {
  "inner-inner": {
    accent: "#6f7f95",
    soft: "#e8edf1",
    ink: "#243041",
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85",
  },
  "inner-social": {
    accent: "#b78375",
    soft: "#f3e6e1",
    ink: "#3f2e31",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=85",
  },
  "inner-doer": {
    accent: "#63715f",
    soft: "#e7ece3",
    ink: "#263127",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85",
  },
  "inner-seeker": {
    accent: "#7d759f",
    soft: "#ece8f3",
    ink: "#302b48",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",
  },
  "social-inner": {
    accent: "#ba7d8e",
    soft: "#f4e5eb",
    ink: "#442c36",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85",
  },
  "social-social": {
    accent: "#c98661",
    soft: "#f5e8dd",
    ink: "#472f25",
    image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=900&q=85",
  },
  "social-doer": {
    accent: "#a06f4d",
    soft: "#efe5d8",
    ink: "#3e3024",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=85",
  },
  "social-seeker": {
    accent: "#d09448",
    soft: "#f5ead6",
    ink: "#4a351c",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=85",
  },
  "doer-inner": {
    accent: "#596d79",
    soft: "#e4eaed",
    ink: "#22313a",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=900&q=85",
  },
  "doer-social": {
    accent: "#9a7658",
    soft: "#eee5dc",
    ink: "#3a2f27",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=85",
  },
  "doer-doer": {
    accent: "#53624b",
    soft: "#e5eadf",
    ink: "#253021",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85",
  },
  "doer-seeker": {
    accent: "#4f8a89",
    soft: "#dfeeee",
    ink: "#1f3d3d",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
  },
  "seeker-inner": {
    accent: "#6d72a8",
    soft: "#e5e6f2",
    ink: "#2c3151",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=85",
  },
  "seeker-social": {
    accent: "#c0718b",
    soft: "#f2e2e9",
    ink: "#452c39",
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=900&q=85",
  },
  "seeker-doer": {
    accent: "#3e8a70",
    soft: "#dcefe8",
    ink: "#1f3d33",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=85",
  },
  "seeker-seeker": {
    accent: "#3e83a0",
    soft: "#dcecf2",
    ink: "#1f3a46",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",
  },
};

const answerInsights = {
  energy: {
    inner: "你的能量恢复依赖低刺激环境，安静不是空白，而是你重新校准自己的方式。",
    social: "你会在真诚互动里恢复生命力，喜欢的人和稳定回应会让你快速亮起来。",
    doer: "你常常通过行动回血，做完一件小事，比空泛安慰更能让你安心。",
    seeker: "你需要新鲜感来重启自己，换场景、换视角，会让你重新有电。",
  },
  stress: {
    inner: "压力来时，你会先收回自己。别人越追问，你越容易关机。",
    social: "压力来时，你很需要确认感。清楚的回应会比大道理更有效。",
    doer: "压力来时，你会本能找方案。最怕的是问题很多，但没有下一步。",
    seeker: "压力来时，你容易想暂时逃离。不是不面对，而是需要重新获得空间。",
  },
  decision: {
    inner: "你做决定时很相信内在感受，身体里的“不对劲”通常会被你认真对待。",
    social: "重要选择前，你会想听可信的人怎么说，交流能帮你看见盲点。",
    doer: "你需要事实和结构来做判断，信息越清楚，你越稳定。",
    seeker: "你会被可能性牵引，一个选择能不能打开新生活，对你很重要。",
  },
  communication: {
    inner: "最不适合你的沟通方式，是逼你马上表态。给你时间，你反而会说得更真。",
    social: "冷处理会明显消耗你。你不怕谈问题，怕的是对方突然不在场。",
    doer: "绕来绕去会让你疲惫。你更喜欢把问题摆到桌面上，一起处理。",
    seeker: "控制感太强的沟通会让你想逃。你需要讨论，而不是被安排。",
  },
  praise: {
    inner: "真正让你开心的夸奖，是别人看见你的深度和细腻。",
    social: "你会被“和你在一起很舒服”这种认可击中，因为那是你自然散发的价值。",
    doer: "“你很靠谱”对你很重要，因为你常常用行动表达在乎。",
    seeker: "你喜欢别人看见你的独特生命力，而不是把你塞进普通标准里。",
  },
  conflict: {
    inner: "冲突里你倾向先退后想想，这能保护你不在情绪高点说错话。",
    social: "冲突里你会想解释清楚，关系里的误会拖太久会让你很难受。",
    doer: "冲突里你会先找处理方式，比起反复感受，你更想知道现在怎么办。",
    seeker: "冲突里你需要先离开紧绷现场，空间感能帮你恢复理智。",
  },
  rhythm: {
    inner: "你需要生活里有留白，连续被安排会让你的心变钝。",
    social: "你需要生活里有人气，真实互动会让你觉得日子不是白过。",
    doer: "你需要生活里有进度，哪怕很小的完成感也能稳定你。",
    seeker: "你需要生活里有变化，重复太久会让你失去兴致。",
  },
  love: {
    inner: "亲密关系里，你最想要的是被理解，而不是被分析或纠正。",
    social: "亲密关系里，你需要稳定回应。被惦记会让你很安心。",
    doer: "亲密关系里，你看重一起面对现实。承诺要能落在行动上。",
    seeker: "亲密关系里，你需要被允许保有自己。爱不能变成笼子。",
  },
  work: {
    inner: "合作中你适合做洞察者，看见深层问题，再给出清晰判断。",
    social: "合作中你适合做连接者，让人愿意说真话，也让气氛变顺。",
    doer: "合作中你适合做推进者，把混乱变成步骤，把想法落地。",
    seeker: "合作中你适合做点火者，带来新方向、新表达和新玩法。",
  },
  boundary: {
    inner: "边界被越过时，你会突然沉默。那不是没事，而是你已经开始后退。",
    social: "边界被越过时，你容易委屈，因为你往往先顾及关系。",
    doer: "边界被越过时，你的语气会变硬。直接，是你保护自己的方式。",
    seeker: "边界被越过时，你会开始疏远。距离，是你重新找回自己的方式。",
  },
  gift: {
    inner: "你的自然天赋是读懂细节，把别人说不清的东西慢慢看清楚。",
    social: "你的自然天赋是照顾感受，让人在你身边更容易放松。",
    doer: "你的自然天赋是建立秩序，把复杂的事整理到可执行。",
    seeker: "你的自然天赋是制造可能，让普通事情冒出新的版本。",
  },
  fear: {
    inner: "你最怕被误解，因为你真正的部分通常不在表面。",
    social: "你最怕被冷落，因为没有回应会让你怀疑关系是否还稳。",
    doer: "你最怕失控，尤其是没有结构、没有标准、没有下一步。",
    seeker: "你最怕被困住，一眼望到头的日子会消耗你的生命力。",
  },
  apology: {
    inner: "让你心软的道歉，是对方真的说出他理解了你为什么受伤。",
    social: "让你心软的道歉，是对方主动靠近，而不是把你晾在那里。",
    doer: "让你心软的道歉，是对方拿出改变，而不是只说几句好听的话。",
    seeker: "让你心软的道歉，是对方给你空间，不逼你马上恢复正常。",
  },
  weekend: {
    inner: "理想周末里，你需要慢下来，把自己从外界噪音里取回来。",
    social: "理想周末里，你希望见喜欢的人，关系感会让你觉得被充电。",
    doer: "理想周末里，处理积压待办会让你整个人轻很多。",
    seeker: "理想周末里，你想临时出发，给生活一点不可预测的亮色。",
  },
  message: {
    inner: "你回复消息常常想好再回。不是冷淡，是你想认真表达。",
    social: "你回复消息很看对象，重要的人会牵动你的情绪温度。",
    doer: "你回复消息会按优先级处理，急事先来，其他集中回复。",
    seeker: "你回复消息看状态，有时很热烈，有时需要短暂消失。",
  },
  change: {
    inner: "面对变化，你会先观察它对你的影响，再决定怎么走。",
    social: "面对变化，你需要找人聊聊，在交流里确认自己不是一个人。",
    doer: "面对变化，你会制定方案，用步骤降低不确定。",
    seeker: "面对变化，你会有点兴奋，因为新局面可能带来新版本的你。",
  },
  room: {
    inner: "你的空间里需要安心角落，那些小物件像你的精神锚点。",
    social: "你的空间会留下生活痕迹，它不一定完美，但有温度。",
    doer: "你的空间讲究功能和顺手，找得到、用得上，比摆拍更重要。",
    seeker: "你的空间像灵感现场，临时起意的东西会不断出现。",
  },
  future: {
    inner: "未来一年，你在练习更稳定，不再那么容易被外界拉走。",
    social: "未来一年，你在练习更亲密，把关系从猜测变成真诚表达。",
    doer: "未来一年，你在练习更有掌控感，把重要的事真的推进起来。",
    seeker: "未来一年，你在练习更自由，允许自己尝试新的版本。",
  },
};

const state = {
  index: 0,
  answers: Array(questions.length).fill(null),
  name: "",
  currentManual: null,
};

const intro = document.querySelector("#intro");
const workspace = document.querySelector("#workspace");
const result = document.querySelector("#result");
const nameInput = document.querySelector("#nameInput");
const startButton = document.querySelector("#startButton");
const sampleButton = document.querySelector("#sampleButton");
const backButton = document.querySelector("#backButton");
const nextButton = document.querySelector("#nextButton");
const restartButton = document.querySelector("#restartButton");
const copyButton = document.querySelector("#copyButton");
const saveButton = document.querySelector("#saveButton");
const downloadCardButton = document.querySelector("#downloadCardButton");
const copyLinkButton = document.querySelector("#copyLinkButton");
const questionKicker = document.querySelector("#questionKicker");
const questionTitle = document.querySelector("#questionTitle");
const optionsEl = document.querySelector("#options");
const progressNumber = document.querySelector("#progressNumber");
const progressFill = document.querySelector("#progressFill");
const workspaceHint = document.querySelector("#workspaceHint");
const manualTitle = document.querySelector("#manualTitle");
const manualSubtitle = document.querySelector("#manualSubtitle");
const coverName = document.querySelector("#coverName");
const coverSummary = document.querySelector("#coverSummary");
const coverTags = document.querySelector("#coverTags");
const manualSections = document.querySelector("#manualSections");

function showWorkspace() {
  state.name = nameInput.value.trim() || "你";
  intro.hidden = true;
  result.hidden = true;
  workspace.hidden = false;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const question = questions[state.index];
  questionKicker.textContent = question.label;
  questionTitle.textContent = question.title;
  progressNumber.textContent = String(state.index + 1);
  progressFill.style.width = `${((state.index + 1) / questions.length) * 100}%`;
  backButton.disabled = state.index === 0;
  nextButton.textContent = state.index === questions.length - 1 ? "生成说明书" : "下一题";
  nextButton.disabled = !state.answers[state.index];

  optionsEl.innerHTML = "";
  question.options.forEach(([title, description, value]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.setAttribute("aria-pressed", String(state.answers[state.index] === value));
    button.innerHTML = `<strong>${title}</strong><span>${description}</span>`;
    button.addEventListener("click", () => {
      state.answers[state.index] = value;
      renderQuestion();
    });
    optionsEl.append(button);
  });
}

function getProfile() {
  const score = { inner: 0, social: 0, doer: 0, seeker: 0 };
  state.answers.forEach((answer) => {
    if (answer) score[answer] += 1;
  });
  const winner = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];
  const secondary = Object.entries(score).sort((a, b) => b[1] - a[1])[1][0];
  return {
    primaryKey: winner,
    secondaryKey: secondary,
    primary: profiles[winner],
    secondary: profiles[secondary],
    blend: blendProfiles[`${winner}-${secondary}`],
    theme: blendThemes[`${winner}-${secondary}`],
    score,
  };
}

function getAnswerPayload() {
  return questions.map((question, index) => {
    const answer = state.answers[index];
    const option = question.options.find((item) => item[2] === answer);
    return {
      key: question.key,
      category: question.label,
      question: question.title,
      choice: option?.[0] || "",
      description: option?.[1] || "",
      value: answer,
    };
  });
}

function section(title, body, bullets = []) {
  const items = bullets.map((item) => `<li>${item}</li>`).join("");
  return `
    <section class="manual-section">
      <h3>${title}</h3>
      <p>${body}</p>
      ${items ? `<ul>${items}</ul>` : ""}
    </section>
  `;
}

function renderManual(manual) {
  state.currentManual = manual;
  manualTitle.textContent = manual.title || "你的说明书生成好了";
  manualSubtitle.textContent = manual.subtitle || "这不是诊断，只是一份更好理解自己的温柔草稿。";
  coverName.textContent = manual.coverTitle || "一个值得被认真阅读的人";
  coverSummary.textContent = manual.coverSummary || "";
  coverTags.innerHTML = (manual.tags || ["相处指南", "个人说明书"])
    .slice(0, 5)
    .map((tag) => `<span>${tag}</span>`)
    .join("");

  manualSections.innerHTML = (manual.sections || [])
    .map((item) => section(item.title, item.body, item.bullets || []))
    .join("");

  intro.hidden = true;
  workspace.hidden = true;
  result.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function applyTheme(theme) {
  if (!theme) return;
  result.style.setProperty("--result-accent", theme.accent);
  result.style.setProperty("--result-soft", theme.soft);
  result.style.setProperty("--result-ink", theme.ink);
  result.style.setProperty("--cover-image", `url("${theme.image}")`);
}

function pickedInsight(key) {
  const index = questions.findIndex((question) => question.key === key);
  const answer = state.answers[index];
  return answerInsights[key][answer];
}

function mixedInsight(keys) {
  return keys.map((key) => pickedInsight(key));
}

function renderResult() {
  const { primary, secondary, blend, theme } = getProfile();
  applyTheme(theme);
  const owner = state.name || "你";
  const title = `${owner}是「${blend.name}」`;
  manualTitle.textContent = `${owner}的说明书生成好了`;
  manualSubtitle.textContent = `主特质：${primary.tag}。辅助特质：${secondary.tag}。这不是诊断，只是一份更好理解自己的温柔草稿。`;
  coverName.textContent = title;
  coverSummary.textContent = blend.summary;
  coverTags.innerHTML = [...blend.tags, "2026 更新版"]
    .map((tag) => `<span>${tag}</span>`)
    .join("");

  manualSections.innerHTML = [
    section("默认运行模式", primary.mode, mixedInsight(["decision", "rhythm", "change"])),
    section("能量补充方式", pickedInsight("energy"), mixedInsight(["weekend", "room"])),
    section("压力预警信号", pickedInsight("stress"), mixedInsight(["boundary", "fear"])),
    section("与我沟通的正确方式", pickedInsight("communication"), mixedInsight(["message", "conflict", "apology"])),
    section("恋爱与亲密关系说明", pickedInsight("love"), [
      `辅助特质里也带着一点「${secondary.name}」：你不只是一种人，你会随着环境切换状态。`,
    ]),
    section("职场与合作说明", pickedInsight("work"), mixedInsight(["gift"])),
    section("隐藏雷区", "你最容易被消耗的时刻，通常不是单一事件，而是你的能量、边界和表达方式同时被忽视。", mixedInsight(["fear", "communication", "boundary"])),
    section("2026 关键词", `你的年度关键词是「${primary.keyword}」。${pickedInsight("future")} 今年不必急着变成另一个人，先学会更准确地使用自己。`),
  ].join("");

  renderManual({
    title: manualTitle.textContent,
    subtitle: manualSubtitle.textContent,
    coverTitle: coverName.textContent,
    coverSummary: coverSummary.textContent,
    tags: [...blend.tags, "2026 更新版"],
    sections: Array.from(manualSections.querySelectorAll(".manual-section")).map((manualSection) => ({
      title: manualSection.querySelector("h3")?.textContent || "",
      body: manualSection.querySelector("p")?.textContent || "",
      bullets: Array.from(manualSection.querySelectorAll("li")).map((li) => li.textContent),
    })),
  });
}

async function renderAiResult() {
  workspaceHint.textContent = "本地 AI 正在写你的说明书，大概需要十几秒。";
  nextButton.disabled = true;
  nextButton.textContent = "生成中...";

  try {
    const response = await fetch("/api/manual", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: getAnswerPayload() }),
    });
    if (!response.ok) {
      throw new Error(await response.text());
    }
    const data = await response.json();
    renderManual(data.manual);
  } catch (error) {
    console.warn("AI generation failed, using local template.", error);
    renderResult();
  } finally {
    workspaceHint.textContent = "不用想得太正确，选最像你平常反应的那个。";
    nextButton.disabled = false;
    nextButton.textContent = "生成说明书";
  }
}

function fillSample() {
  state.name = nameInput.value.trim() || "Carrie";
  const sample = ["inner", "inner", "doer", "inner", "inner", "inner", "inner", "social", "inner", "inner", "inner", "inner", "doer", "inner", "inner", "inner", "inner", "inner"];
  state.answers = sample;
  renderResult();
}

function copySummary() {
  const { primary, secondary } = getProfile();
  const owner = state.name || "我";
  const manual = state.currentManual;
  const text = `${owner}的人生使用说明书：${manual?.coverTitle || primary.name}\n${manual?.coverSummary || primary.summary}\n\n主特质：${primary.tag}\n辅助特质：${secondary.tag}\n年度关键词：${primary.keyword}`;
  navigator.clipboard.writeText(text).then(() => {
    copyButton.textContent = "已复制";
    setTimeout(() => {
      copyButton.textContent = "复制摘要";
    }, 1500);
  });
}

function saveManual() {
  window.print();
}

function copyPlayableLink() {
  navigator.clipboard.writeText(window.location.origin + window.location.pathname).then(() => {
    copyLinkButton.textContent = "已复制链接";
    setTimeout(() => {
      copyLinkButton.textContent = "复制试玩链接";
    }, 1500);
  });
}

function wrapCanvasText(context, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const chars = Array.from(text);
  let line = "";
  let lines = [];

  chars.forEach((char) => {
    const testLine = line + char;
    if (context.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = char;
    } else {
      line = testLine;
    }
  });
  if (line) lines.push(line);

  if (lines.length > maxLines) {
    lines = lines.slice(0, maxLines);
    lines[maxLines - 1] = `${lines[maxLines - 1].slice(0, -1)}…`;
  }

  lines.forEach((lineText, index) => {
    context.fillText(lineText, x, y + index * lineHeight);
  });
}

function drawRoundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

function downloadShareCard() {
  const manual = state.currentManual;
  if (!manual) return;

  const { theme } = getProfile();
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1440;
  const context = canvas.getContext("2d");

  const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, theme.soft);
  gradient.addColorStop(0.58, "#fffdf8");
  gradient.addColorStop(1, theme.soft);
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = theme.accent;
  context.globalAlpha = 0.1;
  context.save();
  context.translate(0, 0);
  context.rotate(-0.18);
  context.fillRect(-120, 190, 1320, 150);
  context.fillRect(-120, 1080, 1320, 110);
  context.restore();
  context.globalAlpha = 1;

  drawRoundRect(context, 90, 100, 900, 1240, 32);
  context.fillStyle = "rgba(255, 253, 248, 0.9)";
  context.fill();
  context.strokeStyle = theme.accent;
  context.globalAlpha = 0.34;
  context.lineWidth = 3;
  context.stroke();
  context.globalAlpha = 1;

  context.fillStyle = theme.accent;
  context.font = "700 30px Inter, sans-serif";
  context.fillText("人生使用说明书", 150, 190);

  context.fillStyle = theme.ink;
  context.font = "700 76px serif";
  wrapCanvasText(context, manual.coverTitle, 150, 310, 780, 90, 3);

  context.fillStyle = "#566172";
  context.font = "500 34px sans-serif";
  wrapCanvasText(context, manual.coverSummary, 150, 610, 760, 54, 5);

  let tagX = 150;
  let tagY = 910;
  context.font = "700 28px sans-serif";
  manual.tags.slice(0, 4).forEach((tag) => {
    const width = context.measureText(tag).width + 44;
    if (tagX + width > 910) {
      tagX = 150;
      tagY += 68;
    }
    drawRoundRect(context, tagX, tagY, width, 48, 24);
    context.fillStyle = theme.accent;
    context.globalAlpha = 0.16;
    context.fill();
    context.globalAlpha = 1;
    context.fillStyle = theme.ink;
    context.fillText(tag, tagX + 22, tagY + 33);
    tagX += width + 14;
  });

  context.fillStyle = theme.ink;
  context.font = "700 34px sans-serif";
  context.fillText("与我相处的正确打开方式", 150, 1120);
  context.fillStyle = "#647084";
  context.font = "500 28px sans-serif";
  wrapCanvasText(context, manual.sections[3]?.body || manual.subtitle, 150, 1178, 760, 44, 3);

  context.fillStyle = theme.accent;
  context.font = "700 24px sans-serif";
  context.fillText("18 个问题生成你的个人相处指南", 150, 1280);

  const safeName = (state.name || "manual").replace(/[^\w\u4e00-\u9fa5-]/g, "");
  const link = document.createElement("a");
  link.download = `${safeName || "manual"}-人生使用说明书.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

startButton.addEventListener("click", showWorkspace);
sampleButton.addEventListener("click", fillSample);
backButton.addEventListener("click", () => {
  if (state.index > 0) {
    state.index -= 1;
    renderQuestion();
  }
});
nextButton.addEventListener("click", () => {
  if (!state.answers[state.index]) return;
  if (state.index === questions.length - 1) {
    renderResult();
    return;
  }
  state.index += 1;
  renderQuestion();
});
restartButton.addEventListener("click", () => {
  state.index = 0;
  state.answers = Array(questions.length).fill(null);
  showWorkspace();
});
copyButton.addEventListener("click", copySummary);
saveButton.addEventListener("click", saveManual);
downloadCardButton.addEventListener("click", downloadShareCard);
copyLinkButton.addEventListener("click", copyPlayableLink);
