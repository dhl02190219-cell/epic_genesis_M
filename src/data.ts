export const worldData = {
  core: [
    {
      title: "아스테르 (Aster)",
      description: "배경이 되는 행성의 이름. 태초부터 존재한 거목 '엘라(Elah)'의 힘으로 유지되는 행성입니다. 엘라가 발산하는 생명의 에너지는 행성 전역으로 퍼져나가 각기 다른 환경과 생태계를 조성했으며, 이는 각 지역에 거주하는 지성체들의 기원과 특성에도 결정적인 영향을 미쳤습니다.",
      image: "https://picsum.photos/seed/aster/800/600?blur=2"
    },
    {
      title: "엘라 (Elah)",
      description: "아스테르의 물리적, 개념적 중심. 단순한 나무가 아니라 행성의 법칙 그 자체를 관장하는 '초대 악시모스'가 세계의 균형을 유지하기 위해 영원한 시간 속에서 스스로를 나무의 형태로 봉인한 존재입니다. 자신의 힘이 다할 때를 대비해 '열매'를 통해 자신의 권능(성위)을 계승시키는 시스템을 구축했습니다.",
      image: "https://picsum.photos/seed/elah/800/600?blur=2"
    },
    {
      title: "악시모스 (Axiomos / 성위)",
      description: "세계의 법칙을 새로 쓸 수 있는 절대자. 늙지도, 죽지도 않으며 오직 자신의 의지로만 사라질 수 있는 거대한 존재입니다.",
      image: "https://picsum.photos/seed/axiomos/800/600?blur=2"
    },
    {
      title: "오즈 (Oz)",
      description: "아스테르의 생명 에너지가 지성체에게 깃든 형태로, 마나 회로에 가깝습니다. 몸 안에 흐르는 오즈의 양과 질에 따라 발현 가능한 능력의 종류와 규모가 결정됩니다.",
      image: "https://picsum.photos/seed/oz/800/600?blur=2"
    },
    {
      title: "에덴 (Eden)",
      description: "세계 정중앙에 위치한 삼각형의 작은 섬. 엘라가 뿌리를 내리고 있는 태초의 성지입니다. 어떤 분쟁도, 오염도 닿지 않으며 세 개의 클라비스를 모두 소유한 자만이 엘라의 열매를 만질 수 있습니다.",
      image: "https://picsum.photos/seed/eden/800/600?blur=2"
    },
    {
      title: "조용한 공석 (The Silent Vacancy)",
      description: "마지막 악시모스는 869년 12월 31일, 자신의 소멸이 세계에 어떠한 영향도 미치지 않도록 모든 법칙을 안정화시킨 후 조용히 사라졌습니다. 이 진실은 극소수만이 아는 비밀입니다.",
      image: "https://picsum.photos/seed/vacancy/800/600?blur=2"
    }
  ],
  timeline: [
    { period: "태초의 시대", event: "엘라가 아스테르 행성에 뿌리를 내리고, 초대 악시모스가 세계 질서를 설계합니다." },
    { period: "창조의 시대", event: "엘라가 첫 번째 종족 말라크를 창조합니다. 남은 잔여 오즈로 두 번째 종족 룩타토르가 탄생합니다." },
    { period: "진화의 시대", event: "동물에서 스스로 진화한 세 번째 종족 안트로포스가 등장합니다." },
    { period: "문명의 시대", event: "말라크는 신성 질서 중심, 룩타토르는 전사 문화, 안트로포스는 기술 문명(스팀펑크)을 구축합니다." },
    { period: "침묵의 시대", date: "869년 12월 31일", event: "마지막 악시모스가 세계 법칙을 안정화한 뒤 스스로 소멸합니다. (조용한 공석)" },
    { period: "현재", date: "870년 1월 1일", event: "세 종족의 클라비스가 공명하며 성위 계승 전쟁이 시작됩니다. 안트로포스는 왕자 이브라힘을 찾아냅니다." }
  ],
  races: [
    {
      id: "malakh",
      name: "말라크 (Malakh)",
      subtitle: "신의 뜻을 전하는 전령",
      nation: "샤마임 / 귀족공화정",
      concept: "그리스·로마풍, 화려하고 엄격한 귀족 문화",
      keywords: ["첫 번째 창조물", "타고난 강자", "오즈의 소유자", "질서에 대한 강박"],
      background: "엘라의 첫 번째 창조물인 말라크는 '오즈'라는 권능을 가장 순수하고 풍부하게 부여받았습니다. 태어나는 순간부터 각자 고유한 힘을 지니며, '선택받았다'는 사실은 그들에게 질서와 원칙을 수호해야 한다는 강박에 가까운 사명감을 심어주었습니다.",
      belief: "우리가 지켜야만 해. (The Burden of Order)\n현재의 '안정'이야말로 초대 악시모스가 원했던 가장 이상적인 질서라고 믿으며, 자신들이 엘라의 유일한 적통 후계자라고 생각합니다.",
      goal: "수호 전쟁\n새로운 악시모스가 되어 이 질서를 '영원히' 고정하고 모든 변수를 통제하는 것.",
      clavis: "하프 (상징: 월계관, 오망성)",
      poster: "https://i.postimg.cc/L89Tk66C/seullaideu1.png",
      themeColor: "from-amber-500/20 to-yellow-900/40",
      textColor: "text-amber-400"
    },
    {
      id: "luctator",
      name: "룩타토르 (Luctator)",
      subtitle: "분투하는 자",
      nation: "게엔나 / 전제군주정",
      concept: "동양풍 의복, 거친 환경에서 단련된 전사들",
      keywords: ["두 번째 창조물", "결핍된 자들의 연대", "숭고한 투쟁", "약자의 분노"],
      background: "말라크를 창조하고 남은 미약하고 불완전한 권능으로 태어났습니다. 개개인이 지닌 '오즈'는 미미하여 생존 자체가 투쟁이었습니다. 그들은 척박한 땅 게엔나에 모여 서로를 의지하며 살아남는 법을 터득했습니다.",
      belief: "우리가 세상을 바꿔야만 해. (The Crusade for Justice)\n현재의 '안정'은 강자인 말라크에게만 유리한 기만적인 평화이자 억압의 굴레입니다. 기존 질서에 대한 전면적인 반역을 꿈꿉니다.",
      goal: "혁명 전쟁\n지배가 아닌 '구원'. 새로운 악시모스가 되어 '강자와 약자'의 개념 자체를 파괴하고 창조 원리를 재기입하는 것.",
      clavis: "뿔나팔 (상징: 가시왕관, 검, 불)",
      poster: "https://i.postimg.cc/7ZZ3GsKD/seullaideu2.png",
      themeColor: "from-red-900/40 to-black/60",
      textColor: "text-red-500"
    },
    {
      id: "anthropos",
      name: "안트로포스 (Anthropos)",
      subtitle: "위를 바라보는 자",
      nation: "가이아 / 입헌군주제",
      concept: "스팀펑크, 기계 장치와 증기 문명",
      keywords: ["창조되지 않은 자", "유한한 생명", "지식에 대한 갈망", "세대 단위의 진화"],
      background: "스스로 동물에서 진화했으며, 아스테르 지성체 중 유일하게 '죽음'이라는 한계를 지닌 종족입니다. 권능(오즈)이 없어 가장 약하지만, 지능과 창의성으로 스팀펑크 문명을 탄생시켰습니다.",
      belief: "우리는 살아남아야만 해. (The Struggle for Existence)\n영원을 사는 자들의 거창한 이념 충돌 속에서 유한한 생명을 가진 안트로포스는 언제나 첫 번째 희생자가 될 것입니다. 이를 거부하는 처절한 생존 본능이 우선합니다.",
      goal: "생존 전쟁\n엘라의 힘을 영원한 생명이나 압도적 방어막을 제공할 궁극의 '생존 자원'으로 손에 넣어 종족의 존망을 보장하는 것.",
      clavis: "오르골 (상징: 회중시계, 톱니바퀴, 황금비율)",
      poster: "https://i.postimg.cc/D0hs2BWy/seullaideu3.png",
      themeColor: "from-orange-800/30 to-stone-900/50",
      textColor: "text-orange-400"
    }
  ],
  characters: [
    // Malakh
    {
      id: "michael",
      raceId: "malakh",
      name: "미하엘",
      title: "최고집정관 세라핌",
      position: "귀족회의 1석",
      appearance: "짧은 금발, 녹안, 반쯤 감은 무심한 눈매, 머리 위 뚜렷한 금빛 헤일로. 양어깨 금빛 술 견장, 오른쪽 어깨에서 길게 내려오는 금색 장식줄, 중앙에 별/십자 문양 박힌 두꺼운 금장 허리띠, 검은색 긴 소매+뾰족한 디자인의 검은색 장갑, 등 뒤로 넓게 덮이는 흰색 망토",
      personality: "MBTI: INTJ | DISC: CD | Enneagram: 1w9 | Strengths: Strategic",
      speech: "권위적",
      image: "https://e1t.uk/BA01.webp"
    },
    {
      id: "uriel",
      raceId: "malakh",
      name: "유리엘",
      title: "재판관 케루빔",
      position: "귀족회의 2석",
      appearance: "뒷머리가 살짝 긴 금발(묶거나 뒤로 넘긴 형태), 벽안, 반쯤 감은 차분한 눈매. 양어깨 화려한 금빛 술 견장, 넓고 두꺼운 금색 허리띠, 검은색 긴 소매, 손등을 덮는 흰색/금색 배색 장갑, 왼쪽 어깨에서 바닥으로 길게 떨어지는 흰색 망토",
      personality: "MBTI: ISTJ | DISC: CS | Enneagram: 1w9 | Strengths: Discipline",
      speech: "권위적",
      image: "https://e1t.uk/BB01.webp"
    },
    {
      id: "ophiel",
      raceId: "malakh",
      name: "오피엘",
      title: "대도서관장 오파님",
      position: "귀족회의 3석",
      appearance: "짧은 금발, 탁한 벽안, 반쯤 감은 차분한 눈매, 왼쪽 눈에 얇은 금태 모노클, 머리 뒤쪽을 감싸는 은은한 헤일로(광배), 4명 중 유일하게 맨팔 드러낸 근육질 체형. 양어깨 금빛 술 견장, 오른쪽 어깨 고정하는 둥근 금장식, 어두운 색 얇은 허리띠, 하박에 연한 하늘색/흰색 토시 착용",
      personality: "MBTI: INTP | DISC: SC | Enneagram: 5w4 | Strengths: Learner",
      speech: "조용함",
      image: "https://e1t.uk/BC01.webp"
    },
    {
      id: "raguel",
      raceId: "malakh",
      name: "라겔",
      title: "견습전령 안젤루스",
      position: "견습전령",
      appearance: "짧고 단정한 금발, 밝은 벽안, 부드러운 웃는 눈매, 작은 날개. 양어깨 둥근 금색 브로치/버튼 장식, 얇은 금색 허리띠, 화려한 견장이나 망토 없음, 검은색 긴 소매 이너 위에 흰색 의상 가볍게 착용, 손등 반쯤 덮는 검은색 장갑(이너와 연결된 형태)",
      personality: "MBTI: ESFJ | DISC: IS | Enneagram: 2w1 | Strengths: Empathy",
      speech: "공손하고 밝음, 존댓말",
      image: "https://e1t.uk/BD01.webp"
    },
    // Luctator
    {
      id: "lucifer",
      raceId: "luctator",
      name: "루시펠",
      title: "군주 대적자",
      position: "군주",
      appearance: "약간 헝클어진 짧은 흑발, 은근한 미소, 머리 우측 상단에 붉은색 오니가면. 어깨에 풍성한 검은색 털 장식 붉은 하오리, 장식 없이 깔끔하고 넓은 붉은 오비",
      personality: "MBTI: INFJ | DISC: ID | Enneagram: 8w9 | Strengths: Activator",
      speech: "무협지풍 권위적, 본좌 같은 단어",
      image: "https://e1t.uk/BE01.webp"
    },
    {
      id: "aros",
      raceId: "luctator",
      name: "아로스",
      title: "책사",
      position: "책사",
      appearance: "단정하게 뒤로 넘겨 묶은 흑발, 차분한 미소, 머리 좌측 상단에 붉은 무늬 있는 흰색 여우가면. 어깨에 검은색 털 장식 붉은 하오리, 붉은 오비 위에 매듭 장식 끈 추가",
      personality: "MBTI: INTJ | DISC: CD | Enneagram: 5w6 | Strengths: Strategic",
      speech: "고혹적, 나긋나긋",
      image: "https://e1t.uk/BF01.webp"
    },
    {
      id: "asmodeus",
      raceId: "luctator",
      name: "아스모데스",
      title: "별동대장",
      position: "별동대장",
      appearance: "길게 풀어헤친 흑발, 여유로운 미소, 머리 좌측 상단에 붉은색 여우가면. 4명 중 유일하게 민소매 이너라 어깨와 팔 드러남, 검은색 털 장식 붉은 하오리, 오비에 흰색 띠와 붉은 끈 장식 추가",
      personality: "MBTI: ESTP | DISC: DI | Enneagram: 8w7 | Strengths: Command",
      speech: "고혹적, 나긋나긋, 화끈함",
      image: "https://e1t.uk/BG01.webp"
    },
    {
      id: "cain",
      raceId: "luctator",
      name: "카인",
      title: "견습병사",
      position: "견습병사",
      appearance: "붉은 비녀를 꽂아 위로 틀어 올린 흑발(반묶음), 자신감 있는 눈매+미소, 가면. 털 장식 없는 깔끔한 붉은 하오리, 붉은 오비를 리본 형태로 묶어 길게 늘어뜨림",
      personality: "MBTI: ESFP | DISC: IS | Enneagram: 7w6 | Strengths: Positivity",
      speech: "활발, 반말, 장난기",
      image: "https://e1t.uk/BH01.webp"
    },
    // Anthropos
    {
      id: "adam",
      raceId: "anthropos",
      name: "아담",
      title: "총리",
      position: "총리",
      appearance: "단정하게 뒤로 묶은 은발/백발, 짙은 회색 눈동자. 흰색 셔츠 위에 핏되는 갈색 베스트, 목에 푸른색 보석 박힌 볼로타이/크라바트 핀 장식, 허리 벨트에 금장 회중시계 부착, 손가락 노출되는 반장갑 형태 갈색 가죽 장갑",
      personality: "MBTI: ENFJ | DISC: ID | Enneagram: 2w1 | Strengths: Activator",
      speech: "온화하나 단호, 존댓말",
      image: "https://e1t.uk/BI01.webp"
    },
    {
      id: "isaac",
      raceId: "anthropos",
      name: "아이작",
      title: "발명가 + 의원",
      position: "의원",
      appearance: "헝클어진 분홍색 머리, 감은 눈(웃는 표정), 머리 위 고글. 베이지색 반팔 티셔츠 위에 카키/올리브색 자켓을 한쪽 어깨에만 걸침, 카고팬츠 스타일 바지, 갈색 가죽 장갑",
      personality: "MBTI: ENTP | DISC: ID | Enneagram: 7w8 | Strengths: Ideation",
      speech: "경쾌하고 거침없음, 반말",
      image: "https://e1t.uk/BJ01.webp"
    },
    {
      id: "ibrahim",
      raceId: "anthropos",
      name: "이브라힘",
      title: "왕자",
      position: "왕자",
      appearance: "깔끔하게 빗어 넘긴 짧은 은회색 머리, 짙은 색 눈동자. 소매 걷어 올린 깔끔한 흰색 셔츠, 갈색 서스펜더, 심플한 볼로타이 장식, 바지 벨트 고리에 은장 회중시계 부착, 4명 중 유일하게 장갑 없음",
      personality: "MBTI: INFP | DISC: SI | Enneagram: 4w5 | Strengths: Harmony",
      speech: "내성적이고 조용함, 문학적",
      image: "https://e1t.uk/BK01.webp"
    },
    {
      id: "felix",
      raceId: "anthropos",
      name: "펠릭스",
      title: "시민",
      position: "시민",
      appearance: "뻗친 스타일의 짧은 갈색 머리, 갈색 눈동자, 양 볼 주근깨. 목에 두른 회색 스카프 위에 걸친 고글, 베이지색 베스트 안에 소매 걷어 올린 짙은 갈색 셔츠, 짙은 갈색 가죽 장갑",
      personality: "MBTI: ISFJ | DISC: SC | Enneagram: 9w1 | Strengths: Empathy",
      speech: "조용하고 공손, 소심함",
      image: "https://e1t.uk/BL01.webp"
    }
  ]
};
