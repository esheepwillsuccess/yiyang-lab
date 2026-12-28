'use strict';
const sentences=[
['Revision','Progress often comes from looking back at our mistakes, not simply from doing more exercises.','进步往往源于回顾自己的错误，而不只是做更多练习。','进步往往来自回顾自己的错误。','often:往往|常常|经常','looking back:回顾|回看|反思','not simply:不只|不单|不仅|不仅仅|并非|不只是'],
['Reading','Only after she compared the two passages did she notice the subtle difference in tone.','直到她对照了两段文字，才注意到语气上的细微差别。','她比较了两段文字，看出了语气上的差别。','only after:才|直到','compared:比较|对照|对比','subtle:细微|微妙|微小'],
['Attention','A quiet room may help us concentrate, but it cannot tell us what matters most.','安静的房间也许能帮我们集中注意力，却无法告诉我们什么最重要。','安静的房间能帮助我们集中注意力。','may:也许|或许|可能','concentrate:专注|集中','cannot:不能|无法|并不能'],
['Memory','What we find easy to recognize can be surprisingly difficult to recall without a hint.','我们一眼就能认出的东西，在没有提示时可能出奇地难以回想起来。','我们熟悉的事情有时很难想起来。','recognize:认出|辨认|识别','recall:回忆|想起|回想','without a hint:没有提示|没有任何提示|无提示'],
['Practice','Rather than hide the wrong answer, she kept it beside the corrected version.','她把错误答案保留在订正版旁边，而没有把它藏起来。','她把错误的答案放在正确答案旁边。','rather than:而没有|而非|并没有|并未|不是','kept:保留|留下|保存在','beside:旁|并列|并排'],
['Research','Although the index was short, it connected ideas that had seemed unrelated.','索引虽短，却把原来看似无关的想法联系起来了。','索引把不同的想法连了起来。','although:虽|尽管','connected:联系|连接|串联|连在','unrelated:无关|不相干|毫不相关']
];
const law={
 attempt:['刑法','犯罪未遂','如何区分犯罪未遂与单纯准备？','是否已着手实行犯罪','准备了几天','事后有没有写下计划',0,'先核对有没有着手实行，再看未得逞的原因是否出于意志以外。','刑法第 22、23 条'],
 force:['刑法','停止原因','已着手实行，因他人及时制止而没能得逞。材料明确给出的原因是什么？','主动放弃','外部制止','没有开始行动',1,'题干中的“他人制止”指向外部原因。','刑法第 23 条'],
 prep:['刑法','犯罪预备','为犯罪准备工具或制造条件，对应哪一个概念？','犯罪既遂','犯罪中止','犯罪预备',2,'留意准备行为的目的和阶段，不能只看是否有工具。','刑法第 22 条'],
 offer:['民法','合同订立','判断一项表示是否为要约，除了内容具体确定，还要核对哪一点？','经承诺后是否愿受该表示约束','是否通过电子邮件发送','是否写满一页',0,'要看相对人承诺之后，发出表示的人是否愿意受其约束。','民法典第 472 条'],
 accept:['民法','承诺','哪一项最能体现承诺的含义？','询问库存数量','受要约人表示同意要约','请求再报一次价格',1,'询问信息与明确同意要约需要区分。','民法典第 479 条'],
 actor:['民法','角色变式','甲向乙发出要约。若乙同意该要约，谁是承诺人？','甲','送信人','乙',2,'先标出要约发出方和接收方，再看谁作出了同意的意思表示。','民法典第 479 条'],
 citizen:['宪法','公民身份','判断是否为中华人民共和国公民，首先应核对哪项信息？','居住城市','国籍','工作年限',1,'公民身份在此以国籍为判断依据。','宪法第 33 条'],
 duty:['宪法','权利与义务','归纳公民与法律的关系，哪组关键词最完整？','享有权利和履行义务','只有权利','只有义务',0,'权利和义务应一并表述。','宪法第 33 条'],
 rule:['法理学','材料分析','“小林有权请求对方交书”中，谁是提出请求的主体？','对方','小林','书',1,'将人物、行为与物分开标注。','自拟材料'],
 relation:['法理学','关系变式','将题干改为“小林应当把书交给小叶”，义务由谁履行？','小叶','两人共同','小林',2,'人物未变，题干中人物的地位发生了变化。','自拟材料'],
 content:['法理学','内容识别','材料写“小林应向小叶返还借来的书”，其中的义务内容是什么？','返还借来的书','小叶','小林',0,'先找人物，再标注应当完成的动作。','自拟材料'],
 tang:['法制史','年代辨析','以下三个朝代中，时间最早的是哪一个？','明','唐','清',1,'按唐、明、清的先后顺序整理制度演变。','年代练习'],
 ming:['法制史','明清对照','按朝代整理法典，《大明律》应编入哪一栏？','清','宋','明',2,'先用书名定位朝代，再对照制度专题。','法典索引'],
 qing:['法制史','史料辨析','整理明清法典时，哪一组应该配对查阅？','大明律和大清律例','大清律例和唐律疏议','唐律疏议和大明律',0,'对照时先校准时间范围。','法典索引'],
 phone:['刑法','事实对照','借用手机通话，机主始终握住手机。判断事实时应该重点记录什么？','手机品牌','谁在实际控制手机','通话时长',1,'题干明确手机仍在机主手中，先核对控制状态。','自拟案例，不推定罪名'],
 change:['刑法','事实变式','改为“机主把手机交给对方，允许其独自带到楼下使用”。变动了哪个事实？','手机价值','付款方式','交付和实际控制方式',2,'本题只问事实变化。确定罪名还需要其他事实。','自拟案例'],
 p1:['政治','材料辨析','资料甲写“本月启动调研”。哪一种复述没有擅自增加进度？','调研已经完成','调研本月开始','结果已经公布',1,'启动、完成、公布对应不同节点。','自拟材料甲'],
 p2:['政治','范围辨析','资料乙称“部分地区先行试点”。哪个表述扩大了范围？','开展试点','部分地区先行','全国全面实施',2,'部分地区和全国的范围不同。','自拟材料乙'],
 p3:['政治','关键词','“预计明年完成”中的哪个词提示结论尚未确定？','预计','明年','完成',0,'注意区分预期目标与既成事实。','自拟材料丙']
};
const quizzes={base:'attempt offer rule citizen tang force duty',civil:'offer accept actor',past:'citizen offer rule attempt ming',two:'prep attempt offer accept content duty',history:'tang ming qing',juris:'rule relation content',daily:'accept duty ming prep relation',dailycrim:'attempt force prep phone change',models:'prep force phone change attempt',scan:'offer attempt citizen ming',politics:'p1 p2 p3',bagua:'phone change force'};
const recallCards={recall:'attempt offer rule duty ming',criminal:'attempt prep force',repeat:'force attempt phone change',long:'rule content relation',mind:'content rule relation'};
const readings={
 contract:[['第 472 条 · 要约','合同编 / 合同订立 / 要约','向他人表达订立合同的意愿。核对具体程度和承诺后的约束意思。','看到报价单时，圈出标的、数量、价格和愿受约束的表述。'],['第 479 条 · 承诺','合同编 / 合同订立 / 承诺','由受要约人表示同意要约。','将发出要约和表示同意的主体分别写在两栏。'],['第 464 条 · 合同','合同编 / 一般规定 / 合同','观察当事人希望通过协议设立、变更或终止什么民事法律关系。','先标主体，再标对象，最后标出法律关系的变化。']],
 library:[['合同的订立','民法 · 示例第 18 页','甲愿意按约定价格出售一套书，乙回信表示同意。分开记录要约和承诺。','要约、承诺、合同'],['合同与关系辨认','法理学 · 示例第 29 页','一份合同可以从主体、内容和客体三个角度建立索引。','合同、法律关系、主体'],['因果与转折','英语 · 示例第 6 页','Although 表示让步。核对主句时注意转折方向。','although、让步、转折'],['犯罪未遂','刑法 · 示例第 8 页','将“着手实行”和“未得逞的原因”分别列为检索词。','刑法、犯罪未遂、原因']],
 visual:[['合同的订立','甲（要约人）|发送要约|乙（受要约人）','甲向乙提出按约定价格卖书。','乙同意要约后再核对双方后续义务。'],['履行安排','甲（卖家）|交付书籍|乙（买家）','约定周五交书，乙按约定支付价款。','切换到付款视角，给付方向正好相反。'],['借用关系','甲（出借人）|交付书籍|乙（借用人）','乙借书使用一周。','到期返还时，书从乙回到甲。']],
 lookup:[['犯罪阶段','停止形态 / 犯罪未遂','第一步看是否已经着手。第二步看是否未得逞，最后检查具体原因。','刑法第 23 条 · 别把准备等同于着手。'],['主观方面','预见与态度 / 过失','区分应当预见而没有预见，和已经预见却轻信可以避免。','刑法第 15 条 · 先问有没有预见。'],['主体辨析','主体 / 单位与个人','整理案例时把单位和具体经办人分开列，逐一核对适用法条。','记忆顺序 · 主体、行为、责任依据。']],
 case:[['书店回函','民法 / 合同订立','甲提出购买书籍，乙回复“请问是否还有其他版本？”这句话是否表达同意？','回函是在询问更多信息，材料没有给出明确同意。对照民法典第 479 条。'],['借用手机','刑法 / 控制事实','同一部手机，由机主始终握着和允许他人带走使用，改变的关键事实是什么？','手机由谁实际控制、交付范围有何变化。仅凭这两句不作定罪结论。'],['借书还书','法理学 / 权利义务','小叶把书借给小林，约定周五归还。谁应该交还书？','小林履行还书义务，小叶是本次还书行为的接收人。']],
 historynotes:[['整理明代立法','元明清 / 明代','先把《大明律》放回明代，再分别整理法典名称、体例与后来的补充材料。','核对资料时先问，当前记录属于律文、注解还是课堂举例？'],['整理清代立法','元明清 / 清代','将《大清律例》与上一讲并列阅读。做横向表时，先统一每列的比较口径。','复述时先说时代和名称，再谈异同。'],['明清对读','朝代对照 / 复习','先按时间整理两部法典，再把同一类制度放在相邻两行。','标记需要回查的内容，避免把老师的口头说明直接写成律文。']],
 lecture:[['从口述到要点','法理学 / 关系辨认','课堂片段（自拟）「这儿呢，先别急着写结论，咱们看谁向谁要什么。」','校订笔记　先列出主体，再写清请求的具体内容。'],['从例子到提纲','刑法 / 犯罪形态','课堂片段（自拟）「到底动手了没有，为什么停了，得分两步看。」','校订笔记　分别列明行为阶段与停止原因。'],['保留疑问','民法 / 课堂图示','课堂片段（自拟）「刚才图上的第二封信，你们回去看。」','待核对　缺少课堂画面，不补写信件内容。']],
 phrases:[['as a result of','因果 / 原因','The delay came as a result of a sudden change in weather.','由于天气突变，行程出现延误。'],['by no means','否定 / 强调','A short reply is by no means a careless one.','简短的回复绝不意味着敷衍。'],['not necessarily','否定 / 范围','More time does not necessarily lead to better results.','花更多时间未必会得到更好的结果。']],
 vocab:[['evidence','阅读 / 论证','The evidence challenges a common belief.','证据　区分 evidence 与个人看法。'],['well-being','家庭 / 幸福感','Rest can improve our sense of well-being.','幸福感　与 improve 连用。'],['exposure','媒体 / 接触','Repeated exposure can change how a story feels.','接触　注意 exposure to 的搭配。']]
};
const writing={
 essay:[['图画作文 · 阅读','描述一位在图书馆做笔记的读者，并说明你对主动阅读的看法。','In the drawing, a reader is making notes in a quiet library.','The habit of asking questions makes reading an active process.'],['图表作文 · 学习','自拟图表中，每周复习笔记的人数从 20 人增长到 45 人。描述变化并提出解释。','The number of students rose from 20 to 45.','One possible explanation is that short reviews fit easily into a busy day.']],
 mail:[['邀请信','邀请同学参加周五的读书会，写明时间并请求回复。','I am writing to invite you to our reading group this Friday.','Please let me know if you can join us.'],['建议信','给新同学写一封信，针对如何复习词汇提出建议。','I would suggest keeping a short list of difficult words.','I hope you find these suggestions useful.']],
 templates:[['第一天 · 描图','先交代画面里的人物与动作。','The drawing shows two students comparing notes.','Both are looking closely at the same page.'],['第二天 · 分析','说明原因并举一个例子。','One reason is that feedback helps us notice small mistakes.','For example, a classmate may spot a missing word.'],['第三天 · 结尾','用具体行动收束。','We can start by setting aside ten minutes each day.','Small changes can become lasting habits.']]
};
