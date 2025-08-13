const hobbies = [
    {
        id: 1,
        name: "ヨガ",
        icon: "🧘‍♀️",
        category: "sports",
        description: "心と体のバランスを整える、年齢を問わず始められる運動",
        difficulty: "初級",
        cost: "月5,000円〜",
        time: "週2-3回 1時間",
        benefits: ["柔軟性の向上", "ストレス解消", "姿勢改善", "瞑想効果"]
    },
    {
        id: 2,
        name: "陶芸",
        icon: "🏺",
        category: "creative",
        description: "土に触れ、自分だけの器を作る創造的な趣味",
        difficulty: "中級",
        cost: "月8,000円〜",
        time: "週1回 2-3時間",
        benefits: ["創造性の向上", "集中力アップ", "達成感", "実用的な作品"]
    },
    {
        id: 3,
        name: "書道",
        icon: "🖌️",
        category: "culture",
        description: "日本の伝統文化を学び、心を落ち着ける",
        difficulty: "中級",
        cost: "月3,000円〜",
        time: "週1回 2時間",
        benefits: ["集中力向上", "精神統一", "美意識の向上", "文字が美しくなる"]
    },
    {
        id: 4,
        name: "ガーデニング",
        icon: "🌸",
        category: "outdoor",
        description: "花や野菜を育て、自然と触れ合う癒しの時間",
        difficulty: "初級",
        cost: "初期5,000円〜",
        time: "毎日15-30分",
        benefits: ["癒し効果", "達成感", "新鮮な野菜", "運動効果"]
    },
    {
        id: 5,
        name: "料理教室",
        icon: "👩‍🍳",
        category: "creative",
        description: "新しいレシピに挑戦し、料理の腕を磨く",
        difficulty: "初級",
        cost: "1回3,000円〜",
        time: "月2-4回 2時間",
        benefits: ["実用的スキル", "創造性", "交流の場", "家族に喜ばれる"]
    },
    {
        id: 6,
        name: "フラダンス",
        icon: "🌺",
        category: "sports",
        description: "優雅な動きで体幹を鍛える、年齢を問わないダンス",
        difficulty: "初級",
        cost: "月6,000円〜",
        time: "週1回 1.5時間",
        benefits: ["体幹強化", "姿勢改善", "リズム感", "仲間づくり"]
    },
    {
        id: 7,
        name: "写真撮影",
        icon: "📷",
        category: "creative",
        description: "日常の美しさを切り取る、感性を磨く趣味",
        difficulty: "初級",
        cost: "初期3万円〜",
        time: "自由",
        benefits: ["観察力向上", "思い出作り", "芸術性", "SNS活用"]
    },
    {
        id: 8,
        name: "読書会",
        icon: "📚",
        category: "culture",
        description: "本を通じて新しい世界と出会い、仲間と語り合う",
        difficulty: "初級",
        cost: "本代のみ",
        time: "月1回 2時間",
        benefits: ["知識の向上", "語彙力アップ", "交流", "視野の拡大"]
    },
    {
        id: 9,
        name: "ピラティス",
        icon: "🤸‍♀️",
        category: "sports",
        description: "インナーマッスルを鍛え、しなやかな体を作る",
        difficulty: "初級",
        cost: "月8,000円〜",
        time: "週1-2回 1時間",
        benefits: ["体幹強化", "姿勢改善", "柔軟性", "腰痛改善"]
    },
    {
        id: 10,
        name: "刺繍",
        icon: "🧵",
        category: "creative",
        description: "一針一針に想いを込める、繊細な手仕事",
        difficulty: "中級",
        cost: "初期3,000円〜",
        time: "自由",
        benefits: ["集中力", "創造性", "達成感", "プレゼントに最適"]
    },
    {
        id: 11,
        name: "ウォーキング",
        icon: "🚶‍♀️",
        category: "sports",
        description: "手軽に始められる、健康維持に最適な運動",
        difficulty: "初級",
        cost: "無料",
        time: "毎日30分〜",
        benefits: ["健康維持", "ストレス解消", "ダイエット", "季節を感じる"]
    },
    {
        id: 12,
        name: "茶道",
        icon: "🍵",
        category: "culture",
        description: "日本の伝統文化を学び、おもてなしの心を養う",
        difficulty: "上級",
        cost: "月5,000円〜",
        time: "月2-3回 2時間",
        benefits: ["作法習得", "精神統一", "美意識", "交流"]
    },
    {
        id: 13,
        name: "アロマテラピー",
        icon: "🕯️",
        category: "relax",
        description: "香りで心と体を癒す、リラックスタイム",
        difficulty: "初級",
        cost: "初期5,000円〜",
        time: "自由",
        benefits: ["リラックス", "睡眠改善", "気分転換", "空間演出"]
    },
    {
        id: 14,
        name: "編み物",
        icon: "🧶",
        category: "creative",
        description: "温かみのある作品を作る、没頭できる手仕事",
        difficulty: "中級",
        cost: "材料費3,000円〜",
        time: "自由",
        benefits: ["集中力", "達成感", "実用的", "プレゼントに"]
    },
    {
        id: 15,
        name: "登山・ハイキング",
        icon: "⛰️",
        category: "outdoor",
        description: "自然を満喫しながら、体力づくりもできる",
        difficulty: "中級",
        cost: "装備1万円〜",
        time: "月1-2回",
        benefits: ["体力向上", "達成感", "絶景", "リフレッシュ"]
    },
    {
        id: 16,
        name: "水彩画",
        icon: "🎨",
        category: "creative",
        description: "色彩豊かな世界を表現する、芸術的な趣味",
        difficulty: "中級",
        cost: "初期5,000円〜",
        time: "週1回 2時間",
        benefits: ["創造性", "観察力", "色彩感覚", "作品として残る"]
    },
    {
        id: 17,
        name: "瞑想",
        icon: "🧘",
        category: "relax",
        description: "心を整え、内なる平穏を見つける時間",
        difficulty: "初級",
        cost: "無料〜",
        time: "毎日10-20分",
        benefits: ["ストレス軽減", "集中力向上", "睡眠改善", "感情コントロール"]
    },
    {
        id: 18,
        name: "社交ダンス",
        icon: "💃",
        category: "sports",
        description: "パートナーと踊る優雅なダンス、姿勢も美しく",
        difficulty: "中級",
        cost: "月8,000円〜",
        time: "週1回 1.5時間",
        benefits: ["姿勢改善", "社交性", "運動効果", "エレガンス"]
    },
    {
        id: 19,
        name: "ボランティア活動",
        icon: "🤝",
        category: "culture",
        description: "社会貢献を通じて、新しい価値観と出会う",
        difficulty: "初級",
        cost: "無料",
        time: "月1-2回",
        benefits: ["社会貢献", "交流", "経験", "やりがい"]
    },
    {
        id: 20,
        name: "手作りアクセサリー",
        icon: "💍",
        category: "creative",
        description: "オリジナルのアクセサリーを作る楽しさ",
        difficulty: "初級",
        cost: "材料費2,000円〜",
        time: "自由",
        benefits: ["創造性", "プレゼント", "副業可能", "個性表現"]
    },
    {
        id: 21,
        name: "パッチワーク",
        icon: "🧩",
        category: "creative",
        description: "布を繋いで作る、温かみのある作品",
        difficulty: "中級",
        cost: "材料費3,000円〜",
        time: "自由",
        benefits: ["創造性", "リサイクル", "達成感", "実用的"]
    },
    {
        id: 22,
        name: "ベリーダンス",
        icon: "💫",
        category: "sports",
        description: "女性らしい動きで体幹と柔軟性を高める",
        difficulty: "中級",
        cost: "月7,000円〜",
        time: "週1回 1時間",
        benefits: ["体幹強化", "女性らしさ", "柔軟性", "自信向上"]
    },
    {
        id: 23,
        name: "盆栽",
        icon: "🌲",
        category: "outdoor",
        description: "小さな自然を育て、美を追求する日本の芸術",
        difficulty: "上級",
        cost: "初期1万円〜",
        time: "毎日15分",
        benefits: ["忍耐力", "美意識", "癒し", "伝統文化"]
    },
    {
        id: 24,
        name: "カリグラフィー",
        icon: "✒️",
        category: "creative",
        description: "美しい文字を書く西洋の書道",
        difficulty: "中級",
        cost: "初期3,000円〜",
        time: "週1-2回 1時間",
        benefits: ["集中力", "芸術性", "カード作り", "文字の美しさ"]
    },
    {
        id: 25,
        name: "薬膳料理",
        icon: "🥗",
        category: "culture",
        description: "食材の効能を活かした健康的な料理",
        difficulty: "中級",
        cost: "月5,000円〜",
        time: "週2-3回",
        benefits: ["健康管理", "知識向上", "美容効果", "家族の健康"]
    },
    {
        id: 26,
        name: "太極拳",
        icon: "☯️",
        category: "sports",
        description: "ゆっくりとした動きで心身を整える中国武術",
        difficulty: "初級",
        cost: "月4,000円〜",
        time: "週1-2回 1時間",
        benefits: ["バランス感覚", "リラックス", "筋力維持", "転倒予防"]
    },
    {
        id: 27,
        name: "ハーブ栽培",
        icon: "🌿",
        category: "outdoor",
        description: "香り豊かなハーブを育て、料理や癒しに活用",
        difficulty: "初級",
        cost: "初期2,000円〜",
        time: "毎日10分",
        benefits: ["香りの癒し", "料理活用", "虫除け効果", "緑のある生活"]
    },
    {
        id: 28,
        name: "フラワーアレンジメント",
        icon: "💐",
        category: "creative",
        description: "花を美しく飾る、季節を感じる芸術",
        difficulty: "初級",
        cost: "1回3,000円〜",
        time: "月2回 2時間",
        benefits: ["色彩感覚", "季節を感じる", "空間演出", "プレゼント"]
    },
    {
        id: 29,
        name: "着付け教室",
        icon: "👘",
        category: "culture",
        description: "日本の伝統衣装を美しく着こなす技術",
        difficulty: "中級",
        cost: "月6,000円〜",
        time: "月2-3回 2時間",
        benefits: ["日本文化", "所作の美しさ", "特別な日の装い", "資格取得可"]
    },
    {
        id: 30,
        name: "ボードゲーム",
        icon: "🎲",
        category: "relax",
        description: "戦略と運を楽しむ、大人の知的な遊び",
        difficulty: "初級",
        cost: "ゲーム代3,000円〜",
        time: "週末2-3時間",
        benefits: ["思考力", "コミュニケーション", "家族団らん", "脳トレ"]
    },
    {
        id: 31,
        name: "バードウォッチング",
        icon: "🦜",
        category: "outdoor",
        description: "野鳥を観察し、自然の美しさを発見",
        difficulty: "初級",
        cost: "双眼鏡1万円〜",
        time: "週末数時間",
        benefits: ["自然観察", "忍耐力", "季節を感じる", "写真撮影"]
    },
    {
        id: 32,
        name: "ワイン教室",
        icon: "🍷",
        category: "culture",
        description: "ワインの知識を深め、楽しみ方を学ぶ",
        difficulty: "初級",
        cost: "1回5,000円〜",
        time: "月1-2回 2時間",
        benefits: ["知識向上", "味覚の向上", "社交", "食事の楽しみ"]
    },
    {
        id: 33,
        name: "俳句・短歌",
        icon: "📝",
        category: "culture",
        description: "日本の伝統的な詩歌で感性を表現",
        difficulty: "中級",
        cost: "月3,000円〜",
        time: "月2回 2時間",
        benefits: ["言語感覚", "季節感", "表現力", "仲間との交流"]
    },
    {
        id: 34,
        name: "ジム・筋トレ",
        icon: "💪",
        category: "sports",
        description: "健康的な体作りと体力向上",
        difficulty: "初級",
        cost: "月8,000円〜",
        time: "週2-3回 1時間",
        benefits: ["筋力向上", "基礎代謝アップ", "姿勢改善", "骨密度向上"]
    },
    {
        id: 35,
        name: "手話",
        icon: "🤟",
        category: "culture",
        description: "新しいコミュニケーション方法を学ぶ",
        difficulty: "中級",
        cost: "月4,000円〜",
        time: "週1回 2時間",
        benefits: ["コミュニケーション", "社会貢献", "脳トレ", "表現力"]
    },
    {
        id: 36,
        name: "ネイルアート",
        icon: "💅",
        category: "creative",
        description: "指先を美しく彩る、自分磨きの時間",
        difficulty: "初級",
        cost: "初期5,000円〜",
        time: "週1回 1時間",
        benefits: ["美意識", "リラックス", "自己表現", "副業可能"]
    },
    {
        id: 37,
        name: "サイクリング",
        icon: "🚴‍♀️",
        category: "outdoor",
        description: "風を感じながら健康的に楽しむ",
        difficulty: "初級",
        cost: "自転車3万円〜",
        time: "週末2-3時間",
        benefits: ["有酸素運動", "探索", "エコ", "脚力強化"]
    },
    {
        id: 38,
        name: "演劇・ミュージカル鑑賞",
        icon: "🎭",
        category: "culture",
        description: "生の舞台芸術を楽しみ、感性を磨く",
        difficulty: "初級",
        cost: "1回3,000円〜",
        time: "月1-2回",
        benefits: ["感性", "非日常体験", "文化教養", "感動体験"]
    },
    {
        id: 39,
        name: "温泉巡り",
        icon: "♨️",
        category: "relax",
        description: "日本各地の温泉を楽しみ、心身をリフレッシュ",
        difficulty: "初級",
        cost: "1回2,000円〜",
        time: "月1-2回",
        benefits: ["リラックス", "美肌効果", "旅行", "健康増進"]
    },
    {
        id: 40,
        name: "スキンケア研究",
        icon: "🧴",
        category: "relax",
        description: "美容知識を深め、自分に合ったケアを見つける",
        difficulty: "初級",
        cost: "月5,000円〜",
        time: "毎日30分",
        benefits: ["美肌", "アンチエイジング", "自己投資", "知識向上"]
    },
    {
        id: 41,
        name: "語学学習",
        icon: "🗣️",
        category: "culture",
        description: "新しい言語を学び、世界を広げる",
        difficulty: "中級",
        cost: "月5,000円〜",
        time: "毎日30分",
        benefits: ["脳トレ", "旅行で活用", "キャリアアップ", "国際交流"]
    },
    {
        id: 42,
        name: "DIY・日曜大工",
        icon: "🔨",
        category: "creative",
        description: "家具や小物を自分で作る楽しさ",
        difficulty: "中級",
        cost: "材料費5,000円〜",
        time: "週末3-4時間",
        benefits: ["達成感", "節約", "オリジナル家具", "問題解決力"]
    },
    {
        id: 43,
        name: "囲碁・将棋",
        icon: "♟️",
        category: "culture",
        description: "戦略的思考を鍛える伝統的なゲーム",
        difficulty: "上級",
        cost: "月3,000円〜",
        time: "週1-2回 2時間",
        benefits: ["思考力", "集中力", "先読み力", "交流"]
    },
    {
        id: 44,
        name: "マッサージ・整体",
        icon: "🤲",
        category: "relax",
        description: "体の疲れを癒し、健康管理を学ぶ",
        difficulty: "初級",
        cost: "月1万円〜",
        time: "月2-4回",
        benefits: ["健康管理", "リラックス", "体の知識", "家族ケア"]
    },
    {
        id: 45,
        name: "占い・タロット",
        icon: "🔮",
        category: "relax",
        description: "神秘的な世界を学び、自己理解を深める",
        difficulty: "中級",
        cost: "初期5,000円〜",
        time: "週1-2時間",
        benefits: ["自己理解", "直感力", "カウンセリング", "趣味の仕事化"]
    },
    {
        id: 46,
        name: "御朱印集め",
        icon: "⛩️",
        category: "culture",
        description: "神社仏閣を巡り、日本の文化に触れる",
        difficulty: "初級",
        cost: "御朱印帳2,000円〜",
        time: "月1-2回",
        benefits: ["歴史学習", "パワースポット", "旅行", "コレクション"]
    },
    {
        id: 47,
        name: "ペン字・美文字",
        icon: "✍️",
        category: "culture",
        description: "美しい文字を書く技術を身につける",
        difficulty: "初級",
        cost: "月3,000円〜",
        time: "毎日15分",
        benefits: ["字が綺麗に", "集中力", "手紙が書ける", "履歴書に活用"]
    },
    {
        id: 48,
        name: "コーヒー・紅茶",
        icon: "☕",
        category: "relax",
        description: "本格的な淹れ方を学び、味わいを楽しむ",
        difficulty: "初級",
        cost: "初期1万円〜",
        time: "毎日30分",
        benefits: ["リラックス", "味覚向上", "おもてなし", "カフェ気分"]
    },
    {
        id: 49,
        name: "キャンプ",
        icon: "🏕️",
        category: "outdoor",
        description: "自然の中で過ごす非日常体験",
        difficulty: "中級",
        cost: "初期3万円〜",
        time: "月1回 1泊2日",
        benefits: ["自然体験", "家族の絆", "料理スキル", "ストレス解消"]
    },
    {
        id: 50,
        name: "水泳・アクアビクス",
        icon: "🏊‍♀️",
        category: "sports",
        description: "全身運動で健康的な体作り",
        difficulty: "初級",
        cost: "月8,000円〜",
        time: "週1-2回 1時間",
        benefits: ["全身運動", "関節に優しい", "心肺機能向上", "ダイエット"]
    }
];

let currentFilter = 'all';

function renderHobbies(filter = 'all') {
    const grid = document.getElementById('hobbiesGrid');
    grid.innerHTML = '';
    
    const filteredHobbies = filter === 'all' 
        ? hobbies 
        : hobbies.filter(hobby => hobby.category === filter);
    
    filteredHobbies.forEach(hobby => {
        const card = document.createElement('div');
        card.className = 'hobby-card';
        card.onclick = () => showModal(hobby);
        
        const difficultyClass = hobby.difficulty === '初級' ? 'easy' : 
                               hobby.difficulty === '中級' ? 'medium' : 'hard';
        
        card.innerHTML = `
            <div class="hobby-icon">${hobby.icon}</div>
            <h3>${hobby.name}</h3>
            <p>${hobby.description}</p>
            <div class="hobby-tags">
                <span class="tag difficulty-${difficultyClass}">${hobby.difficulty}</span>
                <span class="tag">${hobby.time}</span>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

function showModal(hobby) {
    const modal = document.getElementById('hobbyModal');
    document.getElementById('modalTitle').textContent = hobby.name;
    document.getElementById('modalDescription').textContent = hobby.description;
    document.getElementById('modalDifficulty').textContent = hobby.difficulty;
    document.getElementById('modalCost').textContent = hobby.cost;
    document.getElementById('modalTime').textContent = hobby.time;
    
    const benefitsList = document.getElementById('modalBenefits');
    benefitsList.innerHTML = '';
    hobby.benefits.forEach(benefit => {
        const li = document.createElement('li');
        li.textContent = benefit;
        benefitsList.appendChild(li);
    });
    
    modal.classList.add('show');
}

document.addEventListener('DOMContentLoaded', () => {
    renderHobbies();
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.category;
            renderHobbies(currentFilter);
        });
    });
    
    const modal = document.getElementById('hobbyModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.onclick = () => {
        modal.classList.remove('show');
    };
    
    window.onclick = (event) => {
        if (event.target === modal) {
            modal.classList.remove('show');
        }
    };
});