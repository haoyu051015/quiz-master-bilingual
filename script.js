const questionBank = [
  // 일반 상식 / 常识 (15)
  { category: "general", label: "일반 상식 / 常识", q: "대한민국의 수도는 어디인가요? / 韩国的首都是哪里？", a: ["부산 / 釜山", "서울 / 首尔", "인천 / 仁川", "대전 / 大田"], correct: 1, explain: "서울은 대한민국의 수도입니다. / 首尔是韩国的首都。" },
  { category: "general", label: "일반 상식 / 常识", q: "세계에서 가장 큰 바다는 무엇인가요? / 世界上最大的海洋是什么？", a: ["대서양 / 大西洋", "인도양 / 印度洋", "태평양 / 太平洋", "북극해 / 北冰洋"], correct: 2, explain: "태평양은 지구에서 가장 큰 바다입니다. / 太平洋是地球上最大的海洋。" },
  { category: "general", label: "일반 상식 / 常识", q: "무지개는 보통 몇 가지 색으로 이루어져 있나요? / 彩虹通常有几种颜色？", a: ["5가지 / 5种", "6가지 / 6种", "7가지 / 7种", "8가지 / 8种"], correct: 2, explain: "전통적으로 무지개는 일곱 가지 색으로 구분합니다. / 传统上，彩虹被分为七种颜色。" },
  { category: "general", label: "일반 상식 / 常识", q: "일주일은 며칠인가요? / 一周有多少天？", a: ["5일 / 5天", "6일 / 6天", "7일 / 7天", "8일 / 8天"], correct: 2, explain: "일주일은 7일입니다. / 一周有7天。" },
  { category: "general", label: "일반 상식 / 常识", q: "올림픽은 일반적으로 몇 년마다 개최되나요? / 奥运会通常每隔几年举办一次？", a: ["2년 / 2年", "3년 / 3年", "4년 / 4年", "5년 / 5年"], correct: 2, explain: "하계 올림픽은 일반적으로 4년마다 열립니다. / 夏季奥运会通常每四年举办一次。" },
  { category: "general", label: "일반 상식 / 常识", q: "1년은 몇 개월인가요? / 一年有多少个月？", a: ["10개월 / 10个月", "11개월 / 11个月", "12개월 / 12个月", "13개월 / 13个月"], correct: 2, explain: "1년은 1월부터 12월까지 총 12개월입니다. / 一年从一月到十二月共有12个月。" },
  { category: "general", label: "일반 상식 / 常识", q: "세계에서 국토 면적이 가장 넓은 나라는 어디인가요? / 世界上国土面积最大的国家是哪个？", a: ["캐나다 / 加拿大", "중국 / 中国", "미국 / 美国", "러시아 / 俄罗斯"], correct: 3, explain: "러시아는 세계에서 국토 면적이 가장 넓은 나라입니다. / 俄罗斯是世界上国土面积最大的国家。" },
  { category: "general", label: "일반 상식 / 常识", q: "태양은 어느 방향에서 뜨나요? / 太阳从哪个方向升起？", a: ["동쪽 / 东方", "서쪽 / 西方", "남쪽 / 南方", "북쪽 / 北方"], correct: 0, explain: "지구의 자전으로 태양은 동쪽에서 떠서 서쪽으로 집니다. / 由于地球自转，太阳从东方升起、西方落下。" },
  { category: "general", label: "일반 상식 / 常识", q: "국제 노동절(근로자의 날)은 매년 언제인가요? / 国际劳动节是每年的哪一天？", a: ["3월 1일 / 3月1日", "5월 1일 / 5月1日", "7월 1일 / 7月1日", "10월 1일 / 10月1日"], correct: 1, explain: "매년 5월 1일은 전 세계 많은 나라에서 기념하는 노동절입니다. / 每年的5月1日是国际劳动节。" },
  { category: "general", label: "일반 상식 / 常识", q: "빛의 삼원색에 포함되지 않는 색은 무엇인가요? / 光的三原色不包括以下哪种颜色？", a: ["빨간색 / 红色", "초록색 / 绿色", "파란색 / 蓝色", "노란색 / 黄色"], correct: 3, explain: "빛의 삼원색은 빨강(R), 초록(G), 파랑(B)입니다. / 光的三原色是红（R）、绿（G）、蓝（B）。" },
  { category: "general", label: "일반 상식 / 常识", q: "세계에서 인구가 가장 많은 대륙은 어디인가요? / 世界上人口最多的大洲是哪个？", a: ["유럽 / 欧洲", "아프리카 / 非洲", "아시아 / 亚洲", "남아메리카 / 南美洲"], correct: 2, explain: "아시아는 세계 인구의 절반 이상이 거주하는 가장 인구가 많은 대륙입니다. / 亚洲是世界上人口最多的大洲。" },
  { category: "general", label: "일반 상식 / 常识", q: "표준 피아노 건반은 모두 몇 개인가요? / 标准钢琴一共有多少个琴键？", a: ["76개 / 76个", "84개 / 84个", "88개 / 88个", "96개 / 96个"], correct: 2, explain: "표준 피아노는 흰 건반 52개와 검은 건반 36개, 총 88개의 건반으로 이루어져 있습니다. / 标准钢琴共有52个白键和36个黑键，合计88个琴键。" },
  { category: "general", label: "일반 상식 / 常识", q: "체스판은 모두 몇 칸으로 이루어져 있나요? / 国际象棋棋盘一共有多少个方格？", a: ["36칸 / 36格", "49칸 / 49格", "64칸 / 64格", "81칸 / 81格"], correct: 2, explain: "체스판은 가로 8칸, 세로 8칸으로 총 64칸입니다. / 国际象棋棋盘为8×8结构，共有64个方格。" },
  { category: "general", label: "일반 상식 / 常识", q: "1시간은 몇 초인가요? / 一小时有多少秒？", a: ["600초 / 600秒", "1,800초 / 1,800秒", "3,600초 / 3,600秒", "7,200초 / 7,200秒"], correct: 2, explain: "1시간은 60분이고 1분은 60초이므로 60 × 60 = 3,600초입니다. / 1小时等于60分钟，1分钟等于60秒，因此共3,600秒。" },
  { category: "general", label: "일반 상식 / 常识", q: "한국의 전통 의상은 무엇인가요? / 韩国的传统服饰叫什么？", a: ["기모노 / 和服", "한복 / 韩服", "아오자이 / 奥黛", "사리 / 纱丽"], correct: 1, explain: "한복은 한국의 고유한 전통 의복입니다. / 韩服是韩国的传统民族服饰。" },

  // 과학 / 科学 (15)
  { category: "science", label: "과학 / 科学", q: "물의 화학식은 무엇인가요? / 水的化学式是什么？", a: ["CO₂", "H₂O", "O₂", "NaCl"], correct: 1, explain: "물은 수소 원자 2개와 산소 원자 1개로 이루어져 H₂O입니다. / 水由两个氢原子和一个氧原子组成，化学式为H₂O。" },
  { category: "science", label: "과학 / 科学", q: "빛의 속도에 가장 가까운 것은 무엇인가요? / 以下哪项最接近光速？", a: ["초속 3만 km / 每秒3万公里", "초속 30만 km / 每秒30万公里", "초속 300만 km / 每秒300万公里", "초속 3천 km / 每秒3000公里"], correct: 1, explain: "진공에서 빛의 속도는 약 초속 299,792km입니다. / 光在真空中的速度约为每秒299,792公里。" },
  { category: "science", label: "과학 / 科学", q: "식물이 광합성을 할 때 주로 흡수하는 기체는? / 植物进行光合作用时主要吸收哪种气体？", a: ["산소 / 氧气", "질소 / 氮气", "이산화탄소 / 二氧化碳", "수소 / 氢气"], correct: 2, explain: "식물은 이산화탄소와 물을 이용해 양분을 만듭니다. / 植物利用二氧化碳和水制造养分。" },
  { category: "science", label: "과학 / 科学", q: "태양계에서 가장 큰 행성은 무엇인가요? / 太阳系中最大的行星是哪一颗？", a: ["지구 / 地球", "토성 / 土星", "목성 / 木星", "화성 / 火星"], correct: 2, explain: "목성은 태양계에서 가장 큰 행성입니다. / 木星是太阳系中最大的行星。" },
  { category: "science", label: "과학 / 科学", q: "인간의 심장은 일반적으로 몇 개의 방으로 이루어져 있나요? / 人类的心脏通常由几个腔室组成？", a: ["2개 / 2个", "3개 / 3个", "4개 / 4个", "5개 / 5个"], correct: 2, explain: "인간의 심장은 좌우 심방과 좌우 심실, 총 네 개의 방으로 이루어져 있습니다. / 人类心脏由左右心房和左右心室共四个腔室组成。" },
  { category: "science", label: "과학 / 科学", q: "지구가 태양 주위를 한 바퀴 도는 데 걸리는 시간은 약 며칠인가요? / 地球绕太阳公转一周大约需要多少天？", a: ["30일 / 30天", "180일 / 180天", "365일 / 365天", "730일 / 730天"], correct: 2, explain: "지구의 공전 주기는 약 365일(1년)입니다. / 地球绕太阳公转一周约为365天（一年）。" },
  { category: "science", label: "과학 / 科学", q: "1기압에서 순수한 물이 끓는 온도는 몇 도인가요? / 在1标准大气压下，纯水的沸点是多少摄氏度？", a: ["50°C", "80°C", "100°C", "120°C"], correct: 2, explain: "표준 대기압(1기압)에서 물의 끓는점은 100°C입니다. / 在1标准大气压下，纯水的沸点是100°C。" },
  { category: "science", label: "과학 / 科学", q: "지구 대기 중에 가장 많은 비율을 차지하는 기체는 무엇인가요? / 地球大气中含量最多的气体是什么？", a: ["산소 / 氧气", "질소 / 氮气", "이산화탄소 / 二氧化碳", "아르곤 / 氩气"], correct: 1, explain: "지구 대기의 약 78%는 질소로 이루어져 있습니다. / 地球大气中约78%是氮气。" },
  { category: "science", label: "과학 / 科学", q: "소리가 전달될 수 없는 환경은 무엇인가요? / 声音无法在以下哪种环境中传播？", a: ["공기 / 空气", "물 / 水", "철 / 铁", "진공 / 真空"], correct: 3, explain: "소리는 매질을 통해 전달되므로 진공 상태에서는 전파되지 않습니다. / 声音需要介质传播，因此在真空中无法传播。" },
  { category: "science", label: "과학 / 科学", q: "태양계에서 태양과 가장 가까운 행성은 무엇인가요? / 太阳系中距离太阳最近的行星是哪一颗？", a: ["수성 / 水星", "금성 / 金星", "지구 / 地球", "화성 / 火星"], correct: 0, explain: "수성은 태양계의 8개 행성 중 태양에서 가장 가깝습니다. / 水星是太阳系中距离太阳最近的行星。" },
  { category: "science", label: "과학 / 科学", q: "식물 세포벽의 주성분은 무엇인가요? / 植物细胞壁的主要成分是什么？", a: ["셀룰로스 / 纤维素", "헤모글로빈 / 血红蛋白", "콜레스테롤 / 胆固醇", "글리코겐 / 糖原"], correct: 0, explain: "식물의 세포벽은 주로 셀룰로스(섬유소)로 구성되어 있습니다. / 植物细胞壁主要由纤维素构成。" },
  { category: "science", label: "과학 / 科学", q: "건강한 사람의 정상 체온에 가장 가까운 값은 무엇인가요? / 下列哪项最接近健康人的正常体温？", a: ["32.5°C", "36.5°C", "39.5°C", "42.0°C"], correct: 1, explain: "사람의 정상 체온은 보통 약 36.5°C~37.0°C입니다. / 人的正常体温通常在36.5°C至37.0°C左右。" },
  { category: "science", label: "과학 / 科学", q: "힘(Force)의 국제단위(SI)는 무엇인가요? / 力的国际单位制（SI）单位是什么？", a: ["줄 (J) / 焦耳 (J)", "와트 (W) / 瓦特 (W)", "뉴턴 (N) / 牛顿 (N)", "볼트 (V) / 伏特 (V)"], correct: 2, explain: "힘의 국제단위는 아이작 뉴턴의 이름에서 유래한 뉴턴(N)입니다. / 力的国际单位是牛顿（N），以艾萨克·牛顿命名。" },
  { category: "science", label: "과학 / 科学", q: "햇빛을 쬐면 피부에서 주로 합성되는 비타민은 무엇인가요? / 人体晒太阳时皮肤主要会合成哪种维生素？", a: ["비타민 A / 维生素A", "비타민 B₁ / 维生素B₁", "비타민 C / 维生素C", "비타민 D / 维生素D"], correct: 3, explain: "자외선을 받으면 피부에서 비타민 D가 합성됩니다. / 皮肤在紫外线照射下主要合成维生素D。" },
  { category: "science", label: "과학 / 科学", q: "금의 화학 원소 기호는 무엇인가요? / 金的化学元素符号是什么？", a: ["Ag", "Au", "Fe", "Cu"], correct: 1, explain: "금의 원소 기호는 라틴어 Aurum에서 유래한 Au입니다. / 金的元素符号是Au，源自拉丁语Aurum。" },

  // 역사 / 历史 (15)
  { category: "history", label: "역사 / 历史", q: "훈민정음을 창제한 조선의 왕은 누구인가요? / 创制训民正音（韩文）的朝鲜国王是谁？", a: ["태조 / 太祖", "세종대왕 / 世宗大王", "정조 / 正祖", "영조 / 英祖"], correct: 1, explain: "세종대왕은 1443년에 훈민정음을 창제했습니다. / 世宗大王于1443年创制了训民正音。" },
  { category: "history", label: "역사 / 历史", q: "고대 이집트 문명과 관련이 깊은 건축물은? / 与古埃及文明密切相关的建筑是什么？", a: ["콜로세움 / 罗马斗兽场", "피라미드 / 金字塔", "만리장성 / 长城", "타지마할 / 泰姬陵"], correct: 1, explain: "피라미드는 고대 이집트의 대표적인 건축물입니다. / 金字塔是古埃及最具代表性的建筑之一。" },
  { category: "history", label: "역사 / 历史", q: "제2차 세계대전이 끝난 해는 언제인가요? / 第二次世界大战于哪一年结束？", a: ["1939년 / 1939年", "1942년 / 1942年", "1945년 / 1945年", "1950년 / 1950年"], correct: 2, explain: "제2차 세계대전은 1945년에 끝났습니다. / 第二次世界大战于1945年结束。" },
  { category: "history", label: "역사 / 历史", q: "실크로드는 주로 무엇을 연결했던 교역로인가요? / 丝绸之路主要连接了哪些地区的贸易？", a: ["아시아와 유럽 / 亚洲与欧洲", "남극과 북극 / 南极与北极", "아프리카와 남극 / 非洲与南极", "오세아니아와 북극 / 大洋洲与北极"], correct: 0, explain: "실크로드는 동서양을 연결한 중요한 교역로였습니다. / 丝绸之路是连接东西方的重要贸易路线。" },
  { category: "history", label: "역사 / 历史", q: "중국 북송 시대에 교니 활자 인쇄술을 발명한 인물은 누구인가요? / 中国北宋时期发明胶泥活字印刷术的是谁？", a: ["채륜 / 蔡伦", "필승 / 毕昇", "장형 / 张衡", "조충지 / 祖冲之"], correct: 1, explain: "북송의 필승(毕昇)은 11세기에 교니 활자 인쇄술을 발명했습니다. / 北宋时期的毕昇在11世纪发明了胶泥活字印刷术。" },
  { category: "history", label: "역사 / 历史", q: "1492년 대서양을 건너 아메리카 대륙에 도달한 항해가는 누구인가요? / 1492年横渡大西洋到达美洲的航海家是谁？", a: ["마젤란 / 麦哲伦", "바스코 다 가마 / 达·伽马", "콜럼버스 / 哥伦布", "제임스 쿡 / 库克船长"], correct: 2, explain: "크리스토퍼 콜럼버스는 1492년 서쪽으로 항해해 아메리카에 도달했습니다. / 克里斯托弗·哥伦布于1492年横渡大西洋抵达美洲。" },
  { category: "history", label: "역사 / 历史", q: "근대 산업 혁명이 가장 먼저 시작된 나라는 어디인가요? / 近代工业革命最早起源于哪个国家？", a: ["프랑스 / 法国", "독일 / 德国", "영국 / 英国", "미국 / 美国"], correct: 2, explain: "18세기 후반 증기 기관과 방적 기술의 발전과 함께 영국에서 산업 혁명이 시작되었습니다. / 18世纪下半叶，工业革命最早在英国开始。" },
  { category: "history", label: "역사 / 历史", q: "중국 역사상 최초로 전국을 통일한 제국은 어느 나라인가요? / 中国历史上第一个完成大一统的王朝是哪个？", a: ["상나라 / 商朝", "주나라 / 周朝", "진나라 / 秦朝", "당나라 / 唐朝"], correct: 2, explain: "기원전 221년 진시황이 전국을 통일하며 진나라를 세웠습니다. / 公元前221年，秦始皇统一六国，建立了秦朝。" },
  { category: "history", label: "역사 / 历史", q: "유럽의 르네상스 운동이 가장 먼저 시작된 나라는 어디인가요? / 欧洲文艺复兴运动最早发源于哪个国家？", a: ["스페인 / 西班牙", "이탈리아 / 意大利", "네덜란드 / 荷兰", "포르투갈 / 葡萄牙"], correct: 1, explain: "르네상스는 14세기 무렵 이탈리아 피렌체 등을 중심으로 시작되었습니다. / 文艺复兴于14世纪左右最早兴起于意大利。" },
  { category: "history", label: "역사 / 历史", q: "1969년 인류 최초로 달 표면에 발을 디딘 우주비행사는 누구인가요? / 1969年人类首位登上月球的宇航员是谁？", a: ["유리 가가린 / 尤里·加加林", "닐 암스트롱 / 尼尔·阿姆斯特朗", "버즈 올드린 / 巴兹·奥尔德林", "존 글렌 / 约翰·格伦"], correct: 1, explain: "아폴로 11호의 선장 닐 암스트롱은 1969년 7월 인류 최초로 달에 착륙했습니다. / 1969年7月，阿波罗11号宇航员尼尔·阿姆斯特朗成为首位踏上月球的人类。" },
  { category: "history", label: "역사 / 历史", q: "고려 시대에 제작된 현존 세계 최고(最古)의 금속 활자본은 무엇인가요? / 韩国高丽时代制造的现存世界最古老的金属活字印刷品是什么？", a: ["팔만대장경 / 高丽大藏经", "직지심체요절 / 《直指心体要节》", "삼국사기 / 《三国史记》", "동의보감 / 《东医宝鉴》"], correct: 1, explain: "1377년 청주 흥덕사에서 간행된 《직지심체요절》은 현존하는 가장 오래된 금속 활자 인쇄본입니다. / 1377年刊印的《直指心体要节》是现存最古老的金属活字印本。" },
  { category: "history", label: "역사 / 历史", q: "프랑스 혁명의 시작을 알린 바스티유 감옥 습격 사건은 몇 년에 일어났나요? / 法国大革命标志性事件“攻占巴士底狱”发生在哪一年？", a: ["1776년 / 1776年", "1789년 / 1789年", "1815년 / 1815年", "1848년 / 1848年"], correct: 1, explain: "1789년 7월 14일 바스티유 감옥 습격 사건으로 프랑스 혁명이 본격화되었습니다. / 1789年7月14日攻占巴士底狱标志着法国大革命的爆发。" },
  { category: "history", label: "역사 / 历史", q: "고대 그리스의 소크라테스, 플라톤과 함께 3대 철학자로 꼽히는 인물은 누구인가요? / 与苏格拉底、柏拉图并称“古希腊三贤”的哲学家是谁？", a: ["피타고라스 / 毕达哥拉斯", "아리스토텔레스 / 亚里士多德", "아르키메데스 / 阿基米德", "헤로도토스 / 希罗多德"], correct: 1, explain: "소크라테스, 플라톤, 아리스토텔레스는 고대 그리스 철학의 기틀을 세웠습니다. / 苏格拉底、柏拉图和亚里士多德并称为“古希腊三贤”。" },
  { category: "history", label: "역사 / 历史", q: "1392년 조선 왕조를 건국한 인물은 누구인가요? / 1392年建立朝鲜王朝的是谁？", a: ["왕건 / 王建", "이성계 / 李成桂", "이순신 / 李舜臣", "정도전 / 郑道传"], correct: 1, explain: "이성계(태조)는 1392년 조선을 건국했습니다. / 李成桂（朝鲜太祖）于1392年建立了朝鲜王朝。" },
  { category: "history", label: "역사 / 历史", q: "고대 메소포타미아 문명은 어느 두 강 사이에서 발전했나요? / 古代美索不达米亚文明诞生于哪两条河流之间？", a: ["황허강과 창장강 / 黄河与长江", "나일강과 콩고강 / 尼罗河与刚果河", "티그리스강과 유프라테스강 / 底格里斯河与幼发拉底河", "인더스강과 갠지스강 / 印度河与恒河"], correct: 2, explain: "메소포타미아는 '두 강 사이의 땅'이라는 뜻으로, 티그리스강과 유프라테스강 유역을 말합니다. / 美索不达米亚意为“两河之间的土地”，指底格里斯河与幼发拉底河流域。" },

  // 컴퓨터 / 计算机 (15)
  { category: "technology", label: "컴퓨터 / 计算机", q: "컴퓨터에서 CPU의 주요 역할은 무엇인가요? / CPU在计算机中的主要作用是什么？", a: ["데이터 저장 / 存储数据", "명령어 처리 / 处理指令", "화면 출력 / 显示画面", "소리 재생 / 播放声音"], correct: 1, explain: "CPU는 명령어를 해석하고 실행하는 핵심 처리 장치입니다. / CPU是负责解释和执行指令的核心处理器。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "HTML은 주로 무엇을 만드는 데 사용되나요? / HTML主要用于创建什么？", a: ["웹 페이지 구조 / 网页结构", "사진 편집 / 图片编辑", "운영체제 / 操作系统", "데이터베이스 / 数据库"], correct: 0, explain: "HTML은 웹 페이지의 구조와 콘텐츠를 정의합니다. / HTML用于定义网页的结构和内容。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "이진수에서 사용할 수 있는 숫자는 무엇인가요? / 二进制使用哪些数字？", a: ["0과 1 / 0和1", "1과 2 / 1和2", "0부터 9 / 0到9", "A부터 F / A到F"], correct: 0, explain: "이진수는 0과 1 두 숫자만 사용합니다. / 二进制只使用0和1两个数字。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "웹 브라우저의 역할은 무엇인가요? / 网页浏览器的作用是什么？", a: ["웹 콘텐츠 표시 / 显示网页内容", "전기 공급 / 提供电力", "키보드 제조 / 制造键盘", "파일 압축만 수행 / 只负责压缩文件"], correct: 0, explain: "브라우저는 웹 페이지와 온라인 콘텐츠를 표시하고 이용하게 해 줍니다. / 浏览器用于显示和访问网页及在线内容。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "인터넷 주소를 나타내는 URL의 의미는 무엇인가요? / URL代表什么？", a: ["Uniform Resource Locator / 统一资源定位符", "Universal Robot Link / 通用机器人链接", "User Record List / 用户记录列表", "United Route Line / 联合路线"], correct: 0, explain: "URL은 웹상의 자원 위치를 나타내는 주소입니다. / URL是用于表示网络资源位置的地址。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "1바이트(Byte)는 몇 비트(bit)인가요? / 1字节（Byte）等于多少比特（bit）？", a: ["4비트 / 4比特", "8비트 / 8比特", "16비트 / 16比特", "32비트 / 32比特"], correct: 1, explain: "1바이트는 8비트로 구성됩니다. / 1字节（Byte）由8个比特（bit）组成。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "웹 페이지의 색상, 글꼴, 레이아웃 등 디자인을 담당하는 언어는 무엇인가요? / 用于控制网页颜色、字体和布局等样式的语言是什么？", a: ["CSS", "SQL", "Python", "C++"], correct: 0, explain: "CSS(Cascading Style Sheets)는 HTML 문서의 시각적 스타일을 정의합니다. / CSS（层叠样式表）用于定义网页的外观和布局样式。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "HTTP 프로토콜의 기본 포트 번호는 무엇인가요? / HTTP协议默认使用的端口号是多少？", a: ["21", "22", "80", "3306"], correct: 2, explain: "일반적인 HTTP 통신은 기본적으로 80번 포트를 사용합니다(HTTPS는 443번). / HTTP协议默认使用80端口（HTTPS默认使用443端口）。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "컴퓨터 전원이 꺼지면 RAM(주기억장치)에 있던 데이터는 어떻게 되나요? / 计算机断电后，RAM（随机存取存储器）中的数据会怎样？", a: ["영구 보존된다 / 永久保留", "사라진다 / 会丢失", "자동 인쇄된다 / 自动打印", "SSD로 자동 변환된다 / 自动转为SSD"], correct: 1, explain: "RAM은 휘발성 메모리이므로 전원이 공급되지 않으면 데이터가 지워집니다. / RAM属于易失性存储器，断电后其中保存的数据会丢失。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "소프트웨어 개발에서 Git은 주로 무엇을 위해 사용하나요? / 在软件开发中，Git主要用于什么？", a: ["버전 관리 / 版本控制", "동영상 인코딩 / 视频编码", "하드웨어 냉각 / 硬件散热", "백신 검사 / 病毒查杀"], correct: 0, explain: "Git은 소스 코드의 변경 이력을 추적하고 협업을 돕는 분산 버전 관리 시스템입니다. / Git是一种分布式版本控制系统，用于跟踪代码修改并支持团队协作。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "Windows에서 일반적으로 '복사'에 사용하는 키보드 단축키는 무엇인가요? / 在Windows中，通常用于“复制”的快捷键是什么？", a: ["Ctrl + X", "Ctrl + C", "Ctrl + V", "Ctrl + Z"], correct: 1, explain: "Ctrl + C는 복사, Ctrl + V는 붙여넣기, Ctrl + X는 잘라내기입니다. / Ctrl + C用于复制，Ctrl + V用于粘贴，Ctrl + X用于剪切。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "인공지능을 뜻하는 AI의 영어 원래 표현은 무엇인가요? / 人工智能（AI）的英文全称是什么？", a: ["Auto Interface / 自动接口", "Artificial Intelligence / 人工智能", "Applied Internet / 应用互联网", "Advanced Input / 高级输入"], correct: 1, explain: "AI는 Artificial Intelligence(인공지능)의 약자입니다. / AI是Artificial Intelligence（人工智能）的缩写。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "HTTPS는 HTTP에 비해 무엇이 강화된 프로토콜인가요? / HTTPS相比HTTP主要增加了什么特性？", a: ["암호화 보안 전송 / 加密安全传输", "화면 해상도 / 屏幕分辨率", "배터리 용량 / 电池容量", "하드디스크 속도 / 硬盘速度"], correct: 0, explain: "HTTPS는 TLS/SSL 암호화를 통해 데이터를 안전하게 주고받는 프로토콜입니다. / HTTPS通过TLS/SSL加密传输数据，提升了网络通信的安全性。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "전통적인 이진 단위 기준으로 1KB(1024 기준)는 몇 바이트인가요? / 按传统计算机二进制换算标准，1 KB等于多少字节？", a: ["100바이트 / 100字节", "512바이트 / 512字节", "1,024바이트 / 1,024字节", "2,048바이트 / 2,048字节"], correct: 2, explain: "컴퓨터의 이진 체계에서는 2¹⁰ = 1,024바이트를 1KB로 다루는 경우가 많습니다. / 在计算机二进制体系中，通常将2¹⁰即1,024字节记为1 KB。" },
  { category: "technology", label: "컴퓨터 / 计算机", q: "SQL은 주로 무엇을 다루기 위한 언어인가요? / SQL主要用于管理和查询什么？", a: ["관계형 데이터베이스 / 关系型数据库", "3D 그래픽 모델 / 3D图形模型", "오디오 파일 / 音频文件", "모니터 주사율 / 显示器刷新率"], correct: 0, explain: "SQL(Structured Query Language)은 관계형 데이터베이스에서 데이터를 조회·수정하는 표준 언어입니다. / SQL（结构化查询语言）用于管理和查询关系型数据库中的数据。" }
];

const BEST_SCORE_KEY = "quizMasterBest";
const $ = (id) => document.getElementById(id);

const screens = {
  start: $("start-screen"),
  quiz: $("quiz-screen"),
  result: $("result-screen")
};

let questions = [];
let currentIndex = 0;
let score = 0;
let correctCount = 0;
let answered = false;
let lastModalTrigger = null;

function getBestScore() {
  try {
    const parsed = Number(localStorage.getItem(BEST_SCORE_KEY));
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveBestScore(value) {
  const best = Math.max(value, getBestScore());
  try {
    localStorage.setItem(BEST_SCORE_KEY, String(best));
  } catch {
    // Ignore storage errors in restricted environments
  }
  return best;
}

function updateHomeBestScore() {
  const homeBest = $("home-best-score");
  if (homeBest) homeBest.textContent = getBestScore();
}

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.add("hidden"));
  screens[name].classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startGame() {
  const category = $("category").value;
  const count = Number($("question-count").value);
  const pool = category === "all"
    ? questionBank
    : questionBank.filter((item) => item.category === category);

  questions = shuffle(pool)
    .slice(0, Math.min(count, pool.length))
    .map((item) => {
      const options = shuffle(
        item.a.map((text, idx) => ({ text, isCorrect: idx === item.correct }))
      );
      return {
        ...item,
        options,
        correctOptionIndex: options.findIndex((opt) => opt.isCorrect)
      };
    });

  currentIndex = 0;
  score = 0;
  correctCount = 0;
  $("score").textContent = score;
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const item = questions[currentIndex];
  const number = currentIndex + 1;

  $("question-counter").textContent = `문제 ${number} / ${questions.length} · 第 ${number} / ${questions.length} 题`;
  $("question-number").textContent = `문제 ${String(number).padStart(2, "0")} · 第 ${String(number).padStart(2, "0")} 题`;
  $("category-label").textContent = item.label;
  $("question-text").textContent = item.q;
  $("progress-bar").style.width = `${(currentIndex / questions.length) * 100}%`;

  const answersEl = $("answers");
  answersEl.innerHTML = "";
  $("feedback").className = "feedback hidden";
  $("feedback").textContent = "";
  $("next-btn").classList.add("hidden");

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.type = "button";

    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + index);

    const text = document.createElement("span");
    text.textContent = option.text;

    button.append(letter, text);
    button.addEventListener("click", () => chooseAnswer(index));
    answersEl.appendChild(button);
  });
}

function chooseAnswer(selected) {
  if (answered) return;
  answered = true;

  const item = questions[currentIndex];
  const buttons = [...$("answers").querySelectorAll("button")];
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.correctOptionIndex) button.classList.add("correct");
    if (index === selected && selected !== item.correctOptionIndex) button.classList.add("wrong");
  });

  const feedback = $("feedback");
  if (selected === item.correctOptionIndex) {
    score += 10;
    correctCount++;
    feedback.textContent = `정답입니다! +10점 · 答对了！+10分\n${item.explain}`;
    feedback.className = "feedback good";
  } else {
    const correctText = item.options[item.correctOptionIndex].text;
    feedback.textContent = `아쉽지만 오답입니다. · 很遗憾，答错了。\n정답 / 正确答案：${correctText}\n${item.explain}`;
    feedback.className = "feedback bad";
  }

  $("score").textContent = score;
  $("progress-bar").style.width = `${((currentIndex + 1) / questions.length) * 100}%`;

  const nextLabel = currentIndex === questions.length - 1
    ? "결과 보기 / 查看结果"
    : "다음 문제 / 下一题";
  const nextBtn = $("next-btn");
  nextBtn.querySelector("span").textContent = nextLabel;
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  if (!answered) return;
  currentIndex++;
  if (currentIndex < questions.length) renderQuestion();
  else showResults();
}

function showResults() {
  const total = questions.length;
  const wrong = total - correctCount;
  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const best = saveBestScore(score);

  $("final-score").textContent = score;
  $("correct-count").textContent = correctCount;
  $("wrong-count").textContent = wrong;
  $("accuracy").textContent = `${accuracy}%`;
  $("best-score").textContent = best;
  $("result-icon").textContent = accuracy === 100 ? "🏆" : accuracy >= 60 ? "🎉" : "💪";
  $("result-message").textContent = accuracy === 100
    ? "완벽합니다! 모든 문제를 맞혔어요. / 完美！你答对了所有题目。"
    : accuracy >= 60
      ? "훌륭합니다! 계속 도전해 보세요. / 做得很好！继续挑战吧。"
      : "좋은 시작입니다. 다시 도전해 보세요! / 这是一个好的开始，再挑战一次吧！";
  $("progress-bar").style.width = "100%";
  updateHomeBestScore();
  showScreen("result");
}

function goHome() {
  closeQuitModal(false);
  updateHomeBestScore();
  showScreen("start");
}

function isQuitModalOpen() {
  return !$("quit-modal").classList.contains("hidden");
}

function openQuitModal() {
  lastModalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  $("quit-modal").classList.remove("hidden");
  $("cancel-quit-btn").focus();
}

function closeQuitModal(restoreFocus = true) {
  $("quit-modal").classList.add("hidden");
  if (restoreFocus && lastModalTrigger && lastModalTrigger.isConnected) {
    lastModalTrigger.focus();
  }
  lastModalTrigger = null;
}

$("start-btn").addEventListener("click", startGame);
$("next-btn").addEventListener("click", nextQuestion);
$("quit-btn").addEventListener("click", openQuitModal);
$("cancel-quit-btn").addEventListener("click", () => closeQuitModal(true));
$("confirm-quit-btn").addEventListener("click", goHome);
$("quit-modal").addEventListener("click", (event) => {
  if (event.target === $("quit-modal")) closeQuitModal(true);
});
document.addEventListener("keydown", (event) => {
  if (!isQuitModalOpen()) return;
  if (event.key === "Escape") {
    closeQuitModal(true);
    return;
  }
  if (event.key === "Tab") {
    const focusables = [$("cancel-quit-btn"), $("confirm-quit-btn")];
    const currentIdx = focusables.indexOf(document.activeElement);
    event.preventDefault();
    if (event.shiftKey) {
      const prevIdx = currentIdx <= 0 ? focusables.length - 1 : currentIdx - 1;
      focusables[prevIdx].focus();
    } else {
      const nextIdx = currentIdx === -1 || currentIdx >= focusables.length - 1 ? 0 : currentIdx + 1;
      focusables[nextIdx].focus();
    }
  }
});
$("brand-home").addEventListener("click", (event) => {
  event.preventDefault();
  if (!screens.quiz.classList.contains("hidden")) openQuitModal();
  else goHome();
});
$("restart-btn").addEventListener("click", startGame);
$("home-btn").addEventListener("click", goHome);

updateHomeBestScore();
