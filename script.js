const phraseCategories = {
    home: [
        { ko: "집에 가요", en: "I'm going home", rom: "jib-e ga-yo" },
        { ko: "밥 먹었어요?", en: "Did you eat?", rom: "bap meog-eoss-eo-yo" },
        { ko: "잘 잤어요?", en: "Did you sleep well?", rom: "jal jass-eo-yo" },
        { ko: "청소했어요", en: "I cleaned", rom: "cheong-so-haess-eo-yo" },
        { ko: "TV 봐요", en: "I'm watching TV", rom: "ti-bi bwa-yo" },
        { ko: "빨래할 거예요", en: "I'm going to do laundry", rom: "ppal-lae-hal geo-ye-yo" },
        { ko: "피곤해요", en: "I'm tired", rom: "pi-gon-hae-yo" },
        { ko: "뭐 만들까요?", en: "What should I cook?", rom: "mwo man-deul-kka-yo" },
        { ko: "배고파요", en: "I'm hungry", rom: "bae-go-pa-yo" },
        { ko: "외출할 거예요", en: "I'm going out", rom: "oe-chul-hal geo-ye-yo" },
        { ko: "이불 덮으세요", en: "Cover yourself with the blanket", rom: "i-bul deop-eu-se-yo" },
        { ko: "창문 열어줄까?", en: "Shall I open the window?", rom: "chang-mun yeor-eo-jul-kka" },
        { ko: "문 잠갔어요", en: "I locked the door", rom: "mun jam-gass-eo-yo" },
        { ko: "불 껐어요", en: "I turned off the light", rom: "bul kkeoss-eo-yo" },
        { ko: "설거지 할게요", en: "I will do the dishes", rom: "seol-geo-ji hal-ge-yo" },
        { ko: "샤워할 시간", en: "It's time to shower", rom: "sya-wo-hal si-gan" },
        { ko: "간식 먹자", en: "Let's have a snack", rom: "gan-sik meog-ja" },
        { ko: "잘 자요", en: "Good night", rom: "jal ja-yo" },
        { ko: "엄마 왔어요", en: "Mom is here", rom: "eom-ma wass-eo-yo" },
        { ko: "혼자 있을게요", en: "I'll be by myself", rom: "hon-ja iss-eul-ge-yo" },
        { ko: "침대", en: "Bed", rom: "chim-dae" },
        { ko: "냉장고", en: "Refrigerator", rom: "naeng-jang-go" },
        { ko: "소파", en: "Sofa", rom: "so-pa" },
        { ko: "식탁", en: "Dining Table", rom: "sik-tak" },
        { ko: "창문", en: "Window", rom: "chang-mun" },
        { ko: "거울", en: "Mirror", rom: "geo-ul" },
        { ko: "부엌", en: "Kitchen", rom: "bu-eok" },
        { ko: "방", en: "Room", rom: "bang" },
        { ko: "화장실", en: "Bathroom", rom: "hwa-jang-sil" },
        { ko: "문", en: "Door", rom: "mun" },
        { ko: "열쇠", en: "Key", rom: "yeol-soe" },
        { ko: "쓰레기통", en: "Trash Can", rom: "sseu-re-gi-tong" },
        { ko: "시계", en: "Clock", rom: "si-gye" },
        { ko: "전화기", en: "Telephone", rom: "jeon-hwa-gi" },
        { ko: "전등", en: "Light", rom: "jeon-deung" },
        { ko: "아침 식사 준비해요", en: "I'm preparing breakfast", rom: "a-chim-sik-sa jun-bi-hae-yo" },
        { ko: "오늘 저녁은 뭐예요?", en: "What's for dinner today?", rom: "o-neul jeo-nyeok-eun mwo-ye-yo" },
        { ko: "이제 잘 시간이야", en: "It's time to sleep now", rom: "i-je jal si-gan-i-ya" },
        { ko: "집에 왔습니다", en: "I've arrived home", rom: "jib-e wass-seum-ni-da" },
        { ko: "옷 갈아입으세요", en: "Please change your clothes", rom: "ot gal-a-ip-eu-se-yo" },
        { ko: "커튼", en: "Curtains", rom: "keo-teun" },
        { ko: "책장", en: "Bookshelf", rom: "chaek-jang" },
        { ko: "옷장", en: "Wardrobe", rom: "ot-jang" },
        { ko: "냉동실", en: "Freezer", rom: "naeng-dong-sil" },
        { ko: "식기세척기", en: "Dishwasher", rom: "sik-gi-se-cheok-gi" },
        { ko: "베개", en: "Pillow", rom: "be-gae" },
        { ko: "담요", en: "Blanket", rom: "dam-yo" },
        { ko: "거실", en: "Living room", rom: "geo-sil" },
        { ko: "현관", en: "Entrance", rom: "hyeon-gwan" },
        { ko: "부엌", en: "Kitchen", rom: "bu-eok" },
        { ko: "침실", en: "Bedroom", rom: "chim-sil" },
        { ko: "욕실", en: "Bathroom", rom: "yok-sil" },
        { ko: "소파", en: "Sofa", rom: "so-pa" },
        { ko: "옷장", en: "Wardrobe", rom: "ot-jang" },
        { ko: "쓰레기통", en: "Trash can", rom: "sseu-re-gi-tong" },
        { ko: "손 씻으세요", en: "Please wash your hands", rom: "son ssit-eu-se-yo" },
        { ko: "같이 먹을까요?", en: "Shall we eat together?", rom: "gat-i meog-eul-kka-yo" },
        { ko: "오늘은 일찍 잘게요", en: "I'll go to bed early today", rom: "o-neul il-jjik jal-ge-yo" },
        { ko: "불 켜 주세요", en: "Please turn on the light", rom: "bul kyeo ju-se-yo" },
        { ko: "내일 아침에 봐요", en: "See you tomorrow morning", rom: "nae-il a-chim-e bwa-yo" },
        { ko: "문을 열어요", en: "I'm opening the door", rom: "mun-eul yeol-eo-yo" },
        { ko: "배달 음식 시킬까요?", en: "Shall we order food delivery?", rom: "bae-dal eum-sik si-kil-kka-yo" },
        { ko: "방이 더러워요", en: "The room is dirty", rom: "bang-i deo-reo-wo-yo" },
        { ko: "옷을 정리했어요", en: "I tidied up my clothes", rom: "os-eul jeong-ri-haess-eo-yo" },
        { ko: "커피 한 잔 마실래요?", en: "Do you want a cup of coffee?", rom: "keo-pi han jan ma-sil-lae-yo" }
    ],
    school: [
        { ko: "학교에 왔어요", en: "I came to school", rom: "hak-gyo-e wass-eo-yo" },
        { ko: "공부해요", en: "I am studying", rom: "gong-bu-hae-yo" },
        { ko: "수업 시작했어요", en: "Class has started", rom: "su-eop si-jak-haess-eo-yo" },
        { ko: "숙제 많아요", en: "I have a lot of homework", rom: "suk-je man-a-yo" },
        { ko: "쉬는 시간", en: "Break time", rom: "swi-neun si-gan" },
        { ko: "시험 어려워요", en: "The exam is difficult", rom: "si-heom eo-ryeo-wo-yo" },
        { ko: "급식 먹어요", en: "I'm eating school lunch", rom: "geup-sik meog-eo-yo" },
        { ko: "선생님, 질문 있어요", en: "Teacher, I have a question", rom: "seon-saeng-nim, jil-mun-i-sseo-yo" },
        { ko: "친구 만났어요", en: "I met a friend", rom: "chin-gu man-nass-eo-yo" },
        { ko: "학교 끝났어요", en: "School is over", rom: "hak-gyo kkeun-nass-eo-yo" },
        { ko: "책 읽어요", en: "I'm reading a book", rom: "chaek ilg-eo-yo" },
        { ko: "펜 빌려줘", en: "Lend me a pen", rom: "pen bil-lyeo-jwo" },
        { ko: "내일 봐요", en: "See you tomorrow", rom: "nae-il bwa-yo" },
        { ko: "교과서 어디 있어?", en: "Where is the textbook?", rom: "gyo-gwa-seo eo-di iss-eo" },
        { ko: "오늘 발표 있어요", en: "I have a presentation today", rom: "o-neul bal-pyo iss-eo-yo" },
        { ko: "점심 같이 먹자", en: "Let's eat lunch together", rom: "jeom-sim gat-i meog-ja" },
        { ko: "운동장에 가자", en: "Let's go to the playground", rom: "un-dong-jang-e ga-ja" },
        { ko: "반가워요", en: "Nice to meet you", rom: "ban-ga-wo-yo" },
        { ko: "늦어서 죄송합니다", en: "Sorry I'm late", rom: "neuj-eo-seo joe-song-ham-ni-da" },
        { ko: "이거 이해가 안 돼요", en: "I don't understand this", rom: "i-geo i-hae-ga an-doe-yo" },
        { ko: "책상", en: "Desk", rom: "chaek-sang" },
        { ko: "의자", en: "Chair", rom: "ui-ja" },
        { ko: "칠판", en: "Blackboard", rom: "chil-pan" },
        { ko: "지우개", en: "Eraser", rom: "ji-u-gae" },
        { ko: "연필", en: "Pencil", rom: "yeon-pil" },
        { ko: "공책", en: "Notebook", rom: "gong-chaek" },
        { ko: "가방", en: "Bag", rom: "ga-bang" },
        { ko: "교실", en: "Classroom", rom: "gyo-sil" },
        { ko: "복도", en: "Corridor", rom: "bok-do" },
        { ko: "도서관", en: "Library", rom: "do-seo-gwan" },
        { ko: "운동장", en: "Playground", rom: "un-dong-jang" },
        { ko: "체육관", en: "Gymnasium", rom: "che-yuk-gwan" },
        { ko: "급식실", en: "Cafeteria", rom: "geup-sik-sil" },
        { ko: "선생님", en: "Teacher", rom: "seon-saeng-nim" },
        { ko: "책", en: "Book", rom: "chaek" },
        { ko: "오늘 무슨 과목 수업이에요?", en: "What subject do we have today?", rom: "o-neul mu-seun gwa-mok su-eop-i-e-yo" },
        { ko: "쉬는 시간에 뭐 할래?", en: "What do you want to do during break time?", rom: "swi-neun si-gan-e mwo hal-lae" },
        { ko: "이 문제 좀 도와줄 수 있어?", en: "Can you help me with this problem?", rom: "i mun-je jom do-wa-jul su iss-eo" },
        { ko: "방과 후 활동", en: "After-school activity", rom: "bang-gwa hu hwal-dong" },
        { ko: "졸업식", en: "Graduation ceremony", rom: "jol-eop-sik" },
        { ko: "과학실", en: "Science lab", rom: "gwa-hak-sil" },
        { ko: "음악실", en: "Music room", rom: "eum-ak-sil" },
        { ko: "체육복", en: "Gym clothes", rom: "che-yuk-bok" },
        { ko: "시간표", en: "Timetable/schedule", rom: "si-gan-pyo" },
        { ko: "학급", en: "Class", rom: "hak-geup" },
        { ko: "수업", en: "Class/Lesson", rom: "su-eop" },
        { ko: "교장선생님", en: "Principal", rom: "gyo-jang-seon-saeng-nim" },
        { ko: "급식", en: "School lunch", rom: "geup-sik" },
        { ko: "시간표", en: "Schedule", rom: "si-gan-pyo" },
        { ko: "칠판", en: "Blackboard", rom: "chil-pan" },
        { ko: "분필", en: "Chalk", rom: "bun-pil" },
        { ko: "교과서", en: "Textbook", rom: "gyo-gwa-seo" },
        { ko: "연필", en: "Pencil", rom: "yeon-pil" },
        { ko: "공책", en: "Notebook", rom: "gong-chaek" },
        { ko: "조용히 하세요", en: "Please be quiet", rom: "jo-yong-hi ha-se-yo" },
        { ko: "다음 페이지를 보세요", en: "Look at the next page", rom: "da-eum pe-i-ji-reul bo-se-yo" },
        { ko: "숙제 다 했어요?", en: "Did you finish your homework?", rom: "suk-je da haess-eo-yo" },
        { ko: "질문 있어요?", en: "Do you have any questions?", rom: "jil-mun iss-eo-yo" },
        { ko: "오늘 날씨가 좋아요", en: "The weather is nice today", rom: "o-neul nal-ssi-ga jo-a-yo" },
        { ko: "같이 공부하자", en: "Let's study together", rom: "gat-i gong-bu-ha-ja" },
        { ko: "선생님 말씀 들으세요", en: "Listen to the teacher's words", rom: "seon-saeng-nim mal-sseum deul-eu-se-yo" },
        { ko: "점심시간이 언제예요?", en: "When is lunchtime?", rom: "jeom-sim-si-gan-i eon-je-ye-yo" },
        { ko: "쉬는 시간이에요", en: "It's break time", rom: "swi-neun si-gan-i-e-yo" },
        { ko: "교과서 가져왔어요?", en: "Did you bring your textbook?", rom: "gyo-gwa-seo ga-jyeo-wass-eo-yo" }
    ],
    company: [
        { ko: "출근했어요", en: "I've come to work", rom: "chul-geun-haess-eo-yo" },
        { ko: "안녕하세요, 김 부장님", en: "Hello, Manager Kim", rom: "an-nyeong-ha-se-yo, gim-bu-jang-nim" },
        { ko: "회의 중이에요", en: "I'm in a meeting", rom: "hoe-ui jung-i-e-yo" },
        { ko: "서류를 주세요", en: "Please give me the document", rom: "seo-ryu-reul ju-se-yo" },
        { ko: "퇴근합니다", en: "I am leaving work", rom: "toe-geun-ham-ni-da" },
        { ko: "점심 시간", en: "Lunch break", rom: "jeom-sim si-gan" },
        { ko: "수고하셨습니다", en: "You've worked hard", rom: "su-go-ha-syeoss-seum-ni-da" },
        { ko: "야근해야 해요", en: "I have to work overtime", rom: "ya-geun-hae-ya-hae-yo" },
        { ko: "보고서 다 썼어요", en: "I finished the report", rom: "bo-go-seo da sseoss-eo-yo" },
        { ko: "커피 한 잔 할까요?", en: "Shall we have a cup of coffee?", rom: "keo-pi han jan hal-kka-yo" },
        { ko: "보고드릴 게 있어요", en: "I have something to report", rom: "bo-go-deu-ril ge iss-eo-yo" },
        { ko: "내일 뵙겠습니다", en: "See you tomorrow (formal)", rom: "nae-il boep-geoss-seum-ni-da" },
        { ko: "명함 있으세요?", en: "Do you have a business card?", rom: "myeong-ham iss-eu-se-yo" },
        { ko: "이메일 보내주세요", en: "Please send me an email", rom: "i-me-il bo-nae-ju-se-yo" },
        { ko: "프린트가 안 돼요", en: "The printer is not working", rom: "peu-rin-teu-ga an-doe-yo" },
        { ko: "휴가 신청했어요", en: "I applied for leave", rom: "hyu-ga sin-cheong-haess-eo-yo" },
        { ko: "오늘 바빠요", en: "I'm busy today", rom: "o-neul ba-ppa-yo" },
        { ko: "잘 부탁드립니다", en: "Please take good care of me", rom: "jal bu-tak-deu-rim-ni-da" },
        { ko: "결재 받으러 갈게요", en: "I'll go get approval", rom: "gyeol-jae bad-eu-reo gal-ge-yo" },
        { ko: "점심 메뉴는 뭐예요?", en: "What's for lunch?", rom: "jeom-sim me-nyu-neun mwo-ye-yo" },
        { ko: "컴퓨터", en: "Computer", rom: "keom-pyu-teo" },
        { ko: "프린터", en: "Printer", rom: "peu-rin-teo" },
        { ko: "서류", en: "Document", rom: "seo-ryu" },
        { ko: "명함", en: "Business Card", rom: "myeong-ham" },
        { ko: "팩스", en: "Fax", rom: "paek-seu" },
        { ko: "전화기", en: "Telephone", rom: "jeon-hwa-gi" },
        { ko: "책상", en: "Desk", rom: "chaek-sang" },
        { ko: "의자", en: "Chair", rom: "ui-ja" },
        { ko: "회의실", en: "Conference Room", rom: "hoe-ui-sil" },
        { ko: "사무실", en: "Office", rom: "sa-mu-sil" },
        { ko: "부장님", en: "Manager", rom: "bu-jang-nim" },
        { ko: "동료", en: "Colleague", rom: "dong-ryo" },
        { ko: "보고서", en: "Report", rom: "bo-go-seo" },
        { ko: "계약서", en: "Contract", rom: "gye-yak-seo" },
        { ko: "출장", en: "Business Trip", rom: "chul-jang" },
        { ko: "오전에 보고하겠습니다", en: "I will report in the morning", rom: "o-jeon-e bo-go-ha-geoss-seum-ni-da" },
        { ko: "프로젝트 진행 상황은?", en: "What's the status of the project?", rom: "peu-ro-jek-teu jin-haeng sang-hwang-eun" },
        { ko: "결정은 언제 내릴까요?", en: "When will we make a decision?", rom: "gyeol-jeong-eun eon-je nae-ril-kka-yo" },
        { ko: "팀 회의는 몇 시인가요?", en: "What time is the team meeting?", rom: "tim hoe-ui-neun myeoch si-in-ga-yo" },
        { ko: "거래처", en: "Client/customer", rom: "geo-rae-cheo" },
        { ko: "상사", en: "Boss/superior", rom: "sang-sa" },
        { ko: "인사과", en: "Human resources department", rom: "in-sa-gwa" },
        { ko: "비즈니스", en: "Business", rom: "bi-jeu-ni-seu" },
        { ko: "복사기", en: "Photocopier", rom: "bok-sa-gi" },
        { ko: "회의", en: "Meeting", rom: "hoe-ui" },
        { ko: "출장", en: "Business trip", rom: "chul-jang" },
        { ko: "보고서", en: "Report", rom: "bo-go-seo" },
        { ko: "명함", en: "Business card", rom: "myeong-ham" },
        { ko: "서류", en: "Document", rom: "seo-ryu" },
        { ko: "부장님", en: "Manager", rom: "bu-jang-nim" },
        { ko: "동료", en: "Colleague", rom: "dong-ryo" },
        { ko: "상사", en: "Superior", rom: "sang-sa" },
        { ko: "부하직원", en: "Subordinate", rom: "bu-ha-jik-won" },
        { ko: "복사기", en: "Copier", rom: "bok-sa-gi" },
        { ko: "회의 시작할게요", en: "I'll start the meeting", rom: "hoe-ui si-jak-hal-ge-yo" },
        { ko: "보고서 제출하세요", en: "Please submit the report", rom: "bo-go-seo je-chul-ha-se-yo" },
        { ko: "수고하셨습니다", en: "You've worked hard", rom: "su-go-ha-syeoss-seum-ni-da" },
        { ko: "이메일 확인했어요?", en: "Did you check the email?", rom: "i-me-il hwag-in-haess-eo-yo" },
        { ko: "오늘 야근해야 해요", en: "I have to work overtime today", rom: "o-neul ya-geun-hae-ya-hae-yo" },
        { ko: "점심 같이 드실래요?", en: "Would you like to have lunch together?", rom: "jeom-sim gat-i deul-sil-lae-yo" },
        { ko: "결재 부탁드립니다", en: "Please approve this", rom: "gyeol-jae bu-tak-deu-rim-ni-da" },
        { ko: "다음 주에 출장 가요", en: "I'm going on a business trip next week", rom: "da-eum ju-e chul-jang ga-yo" },
        { ko: "퇴근하겠습니다", en: "I will leave work", rom: "toe-geun-ha-geoss-seum-ni-da" },
        { ko: "이거 언제까지 끝내야 돼요?", en: "When do I have to finish this?", rom: "i-geo eon-je-kka-ji kkeun-nae-ya-doe-yo" }
    ],
    factory: [
        { ko: "작업 시작", en: "Work begins", rom: "jak-eop si-jak" },
        { ko: "안전 제일", en: "Safety first", rom: "an-jeon je-il" },
        { ko: "잠깐 쉬어요", en: "Let's rest for a bit", rom: "jam-kkan swi-eo-yo" },
        { ko: "기계 점검", en: "Machine inspection", rom: "gi-gye jeom-geom" },
        { ko: "제품 완성", en: "Product completed", rom: "je-pum wan-seong" },
        { ko: "포장해야 해요", en: "I have to pack", rom: "po-jang-hae-ya-hae-yo" },
        { ko: "점심시간입니다", en: "It's lunchtime", rom: "jeom-sim-si-gan-im-ni-da" },
        { ko: "이것 좀 옮겨주세요", en: "Please move this", rom: "i-geos-jom-om-gyeo-ju-se-yo" },
        { ko: "퇴근 시간", en: "Quitting time", rom: "toe-geun si-gan" },
        { ko: "오늘 할당량", en: "Today's quota", rom: "o-neul hal-dang-ryang" },
        { ko: "장갑을 껴야 해요", en: "You have to wear gloves", rom: "jang-ga-beul kkyeo-ya-hae-yo" },
        { ko: "고장 났어요", en: "It's broken", rom: "go-jang nass-eo-yo" },
        { ko: "오늘 생산량", en: "Today's production amount", rom: "o-neul saeng-san-ryang" },
        { ko: "재고 확인", en: "Stock check", rom: "jae-go hwag-in" },
        { ko: "불량품이 나왔어요", en: "A defective product came out", rom: "bul-lyang-pum-i na-wass-eo-yo" },
        { ko: "작업 지시서", en: "Work order sheet", rom: "jak-eop ji-si-seo" },
        { ko: "환풍기 틀어주세요", en: "Please turn on the fan", rom: "hwan-pung-gi teul-eo-ju-se-yo" },
        { ko: "마스크 착용", en: "Wear a mask", rom: "ma-seu-keu chak-yong" },
        { ko: "소리가 너무 커요", en: "The sound is too loud", rom: "so-ri-ga neo-mu keo-yo" },
        { ko: "이거 어디에 놓을까요?", en: "Where should I put this?", rom: "i-geo eo-di-e noh-eul-kka-yo" },
        { ko: "기계", en: "Machine", rom: "gi-gye" },
        { ko: "컨베이어 벨트", en: "Conveyor Belt", rom: "keon-be-i-eo bel-teu" },
        { ko: "안전모", en: "Safety Helmet", rom: "an-jeon-mo" },
        { ko: "작업복", en: "Work Clothes", rom: "jak-eop-bok" },
        { ko: "장갑", en: "Gloves", rom: "jang-gap" },
        { ko: "공구", en: "Tool", rom: "gong-gu" },
        { ko: "부품", en: "Part", rom: "bu-pum" },
        { ko: "완성품", en: "Finished Product", rom: "wan-seong-pum" },
        { ko: "불량품", en: "Defective Product", rom: "bul-lyang-pum" },
        { ko: "창고", en: "Warehouse", rom: "chang-go" },
        { ko: "지게차", en: "Forklift", rom: "ji-ge-cha" },
        { ko: "용접기", en: "Welder", rom: "yong-jeop-gi" },
        { ko: "로봇", en: "Robot", rom: "ro-bot" },
        { ko: "생산 라인", en: "Production Line", rom: "saeng-san ra-in" },
        { ko: "검수", en: "Inspection", rom: "geom-su" },
        { ko: "작업 라인으로 이동하세요", en: "Please move to the production line", rom: "jak-eop ra-in-eu-ro i-dong-ha-se-yo" },
        { ko: "작업화", en: "Work shoes", rom: "jak-eop-hwa" },
        { ko: "안전 수칙을 지키세요", en: "Please follow the safety rules", rom: "an-jeon su-chig-eul ji-ki-se-yo" },
        { ko: "납품 기한이 얼마 남지 않았어요", en: "The delivery deadline is approaching", rom: "nap-pum gi-han-i eol-ma nam-ji anh-ass-eo-yo" },
        { ko: "다음 공정으로 보내주세요", en: "Please send it to the next process", rom: "da-eum gong-jeong-eu-ro bo-nae-ju-se-yo" },
        { ko: "검사", en: "Test/Inspection", rom: "geom-sa" },
        { ko: "작업대", en: "Workbench", rom: "jak-eop-dae" },
        { ko: "수리하다", en: "To repair", rom: "su-ri-ha-da" },
        { ko: "조립", en: "Assembly", rom: "jo-lip" },
        { ko: "공정", en: "Process", rom: "gong-jeong" },
        { ko: "작업복", en: "Work clothes", rom: "jak-eop-bok" },
        { ko: "안전모", en: "Safety helmet", rom: "an-jeon-mo" },
        { ko: "작업대", en: "Workbench", rom: "jak-eop-dae" },
        { ko: "생산 라인", en: "Production line", rom: "saeng-san ra-in" },
        { ko: "부품", en: "Parts", rom: "bu-pum" },
        { ko: "완성품", en: "Finished product", rom: "wan-seong-pum" },
        { ko: "불량품", en: "Defective product", rom: "bul-lyang-pum" },
        { ko: "공구", en: "Tools", rom: "gong-gu" },
        { ko: "검수", en: "Inspection", rom: "geom-su" },
        { ko: "창고", en: "Warehouse", rom: "chang-go" },
        { ko: "안전 수칙을 지키세요", en: "Please follow the safety rules", rom: "an-jeon su-chig-eul ji-ki-se-yo" },
        { ko: "기계를 멈춰 주세요", en: "Please stop the machine", rom: "gi-gye-reul meom-chwo ju-se-yo" },
        { ko: "다음 공정으로 보내세요", en: "Send it to the next process", rom: "da-eum gong-jeong-eu-ro bo-nae-se-yo" },
        { ko: "오늘 목표 생산량은 얼마예요?", en: "What is today's target production quantity?", rom: "o-neul mok-pyo saeng-san-ryang-eun eol-ma-ye-yo" },
        { ko: "이 부품을 교체해야 합니다", en: "You must replace this part", rom: "i bu-pum-eul gyo-che-hae-ya-ham-ni-da" },
        { ko: "이거 누가 담당했나요?", en: "Who was in charge of this?", rom: "i-geo nu-ga dam-dang-haess-na-yo" },
        { ko: "장갑을 꼭 착용하세요", en: "Be sure to wear gloves", rom: "jang-ga-beul kkok chak-yong-ha-se-yo" },
        { ko: "작업 보고서 작성하세요", en: "Write the work report", rom: "jak-eop bo-go-seo jak-seong-ha-se-yo" },
        { ko: "재고를 확인해주세요", en: "Please check the inventory", rom: "jae-go-reul hwag-in-hae-ju-se-yo" },
        { ko: "수고 많으셨습니다", en: "You've worked very hard", rom: "su-go man-eus-yeoss-seum-ni-da" }
    ]
};

let phrases = [];
let shuffledPhrases = [];
let currentPhrase = {};
let buffer = [];

let isSynthReady = false;
let synth = window.speechSynthesis;
let voices = [];
let koreanVoice = null;
let lastUserInteraction = 0;

let recognition = null;
let isRecognizing = false;

// ===== Initialization & Setup =====
function initSpeechSynthesis() {
    if (!synth) {
        console.error("Speech Synthesis API not supported on this browser.");
        return;
    }
    synth.onvoiceschanged = () => {
        voices = synth.getVoices();
        koreanVoice = getKoreanVoice();
        isSynthReady = !!koreanVoice;
        if (!isSynthReady) {
            console.warn("Korean voice not found. Speech functionality may not work.");
        } else {
            console.log("Speech synthesis engine ready.");
        }
    };
    voices = synth.getVoices();
    if (voices.length > 0) {
        synth.onvoiceschanged();
    }
}

function getKoreanVoice() {
    const preferredVoices = ["Google 한국의", "Samsung Korean"];
    for (const name of preferredVoices) {
        const voice = voices.find(v => v.name.includes(name) && v.lang.startsWith("ko"));
        if (voice) return voice;
    }
    const fallbackVoice = voices.find(v => v.lang.startsWith("ko"));
    return fallbackVoice || null;
}

function safeSpeak(text) {
    if (!isSynthReady) {
        console.warn("Speech synthesis engine not ready. Skipping playback.");
        return;
    }
    const now = new Date().getTime();
    if (now - lastUserInteraction > 5000) {
        console.warn("User interaction timed out. Audio might be blocked.");
        return;
    }
    try {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "ko-KR";
        if (koreanVoice) u.voice = koreanVoice;
        u.rate = 0.7;
        u.pitch = 1.0;
        u.onend = () => console.log("Speech finished:", text);
        u.onerror = (e) => console.error(`Speech synthesis error:`, e);
        synth.speak(u);
    } catch(e) {
        console.error("Unexpected speech synthesis failure:", e);
    }
}

function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        console.warn("Speech Recognition API not supported. Voice input disabled.");
        document.querySelector('button[onclick="startRecognition()"]').style.display = 'none';
        return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'ko-KR';
    recognition.interimResults = false;

    recognition.onstart = () => {
        isRecognizing = true;
        document.getElementById('message').innerText = "🎤 Speaking...";
        document.getElementById('message').style.color = 'blue';
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.trim();
        console.log('Recognized:', transcript);
        document.getElementById('input').value = transcript;
        checkAnswer(transcript);
    };

    recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        document.getElementById('message').innerText = `❌ Recognition failed: ${event.error}`;
        document.getElementById('message').style.color = 'red';
        isRecognizing = false;
    };

    recognition.onend = () => {
        isRecognizing = false;
        if (document.getElementById('message').innerText.includes("Speaking")) {
            document.getElementById('message').innerText = "Recognition ended. Try again.";
        }
    };
}

function startRecognition() {
    lastUserInteraction = new Date().getTime();
    if (isRecognizing) {
        recognition.stop();
        return;
    }
    if (recognition) {
        recognition.start();
    }
}

// ===== Game Logic =====
function startGame(category) {
    phrases = [...phraseCategories[category]];
    shufflePhrases();
    document.getElementById("word").innerText = "Game started!";
    setTimeout(nextWord, 500);
}

function shufflePhrases() {
    shuffledPhrases = [...phrases].sort(() => Math.random() - 0.5);
    updateCounter();
}

function updateCounter(){
    document.getElementById("counter").textContent = `Phrases remaining: ${shuffledPhrases.length}`;
}

function nextWord() {
    lastUserInteraction = new Date().getTime();
    if (!shuffledPhrases.length) {
        document.getElementById("word").innerText = "Category complete! Shuffling...";
        shufflePhrases();
        if (!shuffledPhrases.length) {
            document.getElementById("word").innerText = "No phrases available in this category.";
            document.getElementById("translation").innerText = "";
            document.getElementById("romanization").innerText = "";
            return;
        }
    }

    currentPhrase = shuffledPhrases.pop();
    document.getElementById("word").innerText = currentPhrase.ko;
    document.getElementById("translation").innerText = `(${currentPhrase.en})`;
    document.getElementById("romanization").innerText = currentPhrase.rom || "";
    document.getElementById("input").value = "";
    document.getElementById("message").innerText = "";
    document.getElementById("message").style.color = "";
    buffer = [];
    updateCounter();
    setTimeout(() => safeSpeak(currentPhrase.ko), 120);
}

function checkAnswer(userAnswer) {
    lastUserInteraction = new Date().getTime();
    if (!userAnswer) {
        userAnswer = document.getElementById("input").value.trim();
    }

    const messageEl = document.getElementById("message");
    if (!currentPhrase.ko || !userAnswer) return;

    const cleanString = (str) => {
        return str.replace(/[^\uAC00-\uD7AF\u3131-\u318E\s]/g, '');
    };

    const cleanedUserAnswer = cleanString(userAnswer);
    const cleanedCorrectAnswer = cleanString(currentPhrase.ko);

    if (cleanedUserAnswer === cleanedCorrectAnswer) {
        messageEl.innerText = "✅ Correct!";
        messageEl.style.color = "green";
        safeSpeak(currentPhrase.ko);
        setTimeout(nextWord, 1400);
    } else {
        messageEl.innerText = `❌ Wrong! The correct answer is: ${currentPhrase.ko}`;
        messageEl.style.color = "red";
        safeSpeak("Try again.");
    }
}

function press(key) {
    lastUserInteraction = new Date().getTime();
    buffer.push(key);
    updateInput();
}

function backspace(){
    lastUserInteraction = new Date().getTime();
    buffer.pop();
    updateInput();
}
function space(){
    lastUserInteraction = new Date().getTime();
    buffer.push(" ");
    updateInput();
}
function enter(){
    lastUserInteraction = new Date().getTime();
    checkAnswer();
}
function updateInput(){
    document.getElementById("input").value = Hangul.assemble(buffer);
}
function speakWord(){
    lastUserInteraction = new Date().getTime();
    if (currentPhrase.ko) safeSpeak(currentPhrase.ko);
}

// ===== Keyboard Rendering =====
function renderKeyboard(){
    const consonants = { "ㄱ":"g", "ㄲ":"kk", "ㄴ":"n", "ㄷ":"d", "ㄸ":"tt", "ㄹ":"r/l", "ㅁ":"m", "ㅂ":"b", "ㅃ":"pp", "ㅅ":"s", "ㅆ":"ss", "ㅇ":"ng", "ㅈ":"j", "ㅉ":"jj", "ㅊ":"ch", "ㅋ":"k", "ㅌ":"t", "ㅍ":"p", "ㅎ":"h" };
    const vowels = { "ㅏ":"a", "ㅐ":"ae", "ㅑ":"ya", "ㅒ":"yae", "ㅓ":"eo", "ㅔ":"e", "ㅕ":"yeo", "ㅖ":"ye", "ㅗ":"o", "ㅛ":"yo", "ㅜ":"u", "ㅠ":"yu", "ㅡ":"eu", "ㅣ":"i" };

    const cDiv = document.getElementById("consonants");
    const vDiv = document.getElementById("vowels");

    for (const [ko, rom] of Object.entries(consonants)) {
        const btn = document.createElement("button");
        btn.innerHTML = `<span>${ko}</span><span class="roman">${rom}</span>`;
        btn.onclick = () => press(ko);
        cDiv.appendChild(btn);
    }
    for (const [ko, rom] of Object.entries(vowels)) {
        const btn = document.createElement("button");
        btn.innerHTML = `<span>${ko}</span><span class="roman">${rom}</span>`;
        btn.onclick = () => press(ko);
        vDiv.appendChild(btn);
    }
}

// ===== Initialization =====
window.addEventListener("load", () => {
    initSpeechSynthesis();
    initSpeechRecognition();
    renderKeyboard();
    updateCounter();
});