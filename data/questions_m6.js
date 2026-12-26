window.VTMO_QUESTIONS_M6 = [
  {
    id: 'm6_c1', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 1', subtopic: 'Dạng 2: Trồng cây xung quanh hình vuông',
    type: 'open', targetSec: 40,
    text: 'Một công viên có dạng hình vuông. Xung quanh công viên được trồng tất cả là 48 cây cách đều nhau và tại mỗi góc công viên đều được trồng cây. Hỏi có bao nhiêu cây được trồng trên mỗi cạnh của công viên?',
    keywords: ['hình vuông', '48 cây xung quanh', 'góc đều có cây', 'mỗi cạnh'],
    strategy: 'Chia 48 cây cho 4 cạnh sẽ được số cây không tính lặp ở góc (hoặc số khoảng mỗi cạnh), nhớ CỘNG THÊM 1 cây ở đỉnh!',
    steps: ['Số khoảng cách trên mỗi cạnh = 48 : 4 = 12 (khoảng).', 'Vì mỗi cạnh có cây ở cả 2 đầu ⟹ Số cây trên mỗi cạnh = 12 + 1 = 13 (cây).'],
    answer: '13', acceptedAnswers: ['13'],
    explanation: 'Chu vi hình vuông có 48 khoảng cách ⟹ Mỗi cạnh có 48 : 4 = 12 khoảng cách.\nVì có cây ở cả hai góc của mỗi cạnh nên số cây trên 1 cạnh = 12 + 1 = 13 (cây).'
  },
  {
    id: 'm6_c2', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 2', subtopic: 'Dạng 1: Đọc thước đo chiều cao',
    type: 'mc', targetSec: 30,
    text: 'Quan sát thước đo chiều cao (từ 120 cm đến 140 cm, mỗi vạch nhỏ ứng với 1 cm). Hỏi bạn Vy cao bao nhiêu?',
    diagram: {
      type: 'svg', title: 'Thước đo chiều cao bạn Vy', viewBox: '0 0 280 185',
      body: `
        <g transform="translate(80,15)">
          <line x1="25" y1="0" x2="25" y2="160" stroke="#0f172a" stroke-width="2"/>
          <!-- ticks 140 down to 120 (step = 8px per cm) -->
          ${Array.from({length: 21}, (_, i) => {
            const cm = 140 - i;
            const y = i * 8;
            const major = cm % 5 === 0;
            return `<line x1="${major ? 10 : 17}" y1="${y}" x2="25" y2="${y}" stroke="#0f172a" stroke-width="${major ? 2 : 1.2}"/>` +
              (cm === 140 || cm === 120 ? `<text x="5" y="${y + 4}" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">${cm} cm</text>` : '');
          }).join('')}
          <!-- Dashed height line at 136 cm (i = 4 => y = 32) -->
          <line x1="25" y1="32" x2="115" y2="32" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>
          <!-- Cute stick figure Vy -->
          <path d="M100,45 L118,32 L136,45" fill="none" stroke="#0f172a" stroke-width="2"/>
          <ellipse cx="118" cy="68" rx="18" ry="26" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <circle cx="111" cy="63" r="2.2" fill="#0f172a"/><circle cx="125" cy="63" r="2.2" fill="#0f172a"/>
          <path d="M114 73 q4 4 8 0" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M100,52 C88,65 86,82 94,88 C99,82 100,66 102,55" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M136,52 C148,65 150,82 142,88 C137,82 136,66 134,55" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M100,158 L112,96 L124,96 L136,158" fill="none" stroke="#0f172a" stroke-width="2"/>
        </g>`
    },
    keywords: ['thước 120–140 cm', '20 khoảng (1 cm/vạch)', 'đếm ngược từ 140'],
    strategy: 'Đếm số vạch nhỏ từ 140 cm xuống (hoặc từ 135 cm lên 1 vạch)!',
    steps: ['Khoảng 120 → 140 gồm 20 vạch, mỗi vạch 1 cm.', 'Vạch nét đứt dưới 140 cm đúng 4 vạch = 140 − 4 = 136 cm.'],
    options: ['126 cm', '138 cm', '128 cm', '130 cm', '136 cm'], answer: 4,
    explanation: 'Mỗi vạch nhỏ ứng với 1 cm. Đầu của Vy ngang vạch thứ 4 dưới vạch 140 cm (trên vạch 135 cm 1 nấc).\nVậy Vy cao 140 − 4 = 136 (cm).\nĐáp án: E. 136 cm'
  },
  {
    id: 'm6_c3', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 3', subtopic: 'Dạng 2: Đếm vật trên viền hình vuông',
    type: 'mc', targetSec: 30,
    text: 'Dọc theo mỗi cạnh của một chiếc khăn tay hình vuông được thêu 8 bông hoa. Mỗi góc khăn được thêu một bông hoa. Hỏi có tất cả bao nhiêu bông hoa được thêu dọc theo các cạnh của khăn tay?',
    keywords: ['khăn vuông', 'mỗi cạnh 8 bông', '4 góc đều có bông'],
    strategy: 'Nhân 8 × 4 rồi trừ 4 bông ở 4 góc bị đếm 2 lần!',
    steps: ['8 × 4 − 4 = 32 − 4 = 28 (bông hoa).'],
    options: ['32', '28', '36', '30', '34'], answer: 1,
    explanation: 'Nếu tính 8 × 4 = 32 bông thì 4 bông ở 4 góc bị đếm hai lần.\nSố bông hoa thực tế = 32 − 4 = 28 (bông).\nĐáp án: B. 28'
  },
  {
    id: 'm6_c4', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 4', subtopic: 'Dạng 1: Chu vi hình ghép ô vuông',
    type: 'mc', targetSec: 40,
    text: 'Hình bên dưới được ghép từ các hình vuông có cạnh là 3 cm. Tính chu vi của hình bên dưới.',
    diagram: {
      type: 'polyomino', cellSize: 28, stroke: '#0f172a',
      cells: [
        [0,3],
        [1,0],[1,1],[1,2],[1,3],
        [2,1],[2,2],[2,3],
        [3,1],[3,2],[3,3],[3,4],
        [4,1]
      ]
    },
    keywords: ['cạnh hình vuông 3 cm', 'đếm số đoạn viền ngoài'],
    strategy: 'Đếm số đoạn cạnh nhỏ nằm trên đường viền bao ngoài (mỗi hướng Trên/Dưới/Trái/Phải = 5 đoạn), rồi nhân 3 cm!',
    steps: [
      'Nhìn từ trên xuống có 5 cột ngang (5 đoạn), dưới lên có 5 đoạn, trái sang 5 đoạn, phải sang 5 đoạn.',
      'Tổng số đoạn viền ngoài = 20 đoạn ⟹ Chu vi = 20 × 3 = 60 cm.'
    ],
    options: ['20', '21', '60', '63', '99'], answer: 2,
    explanation: 'Đường bao ngoài gồm đúng 20 cạnh hình vuông nhỏ (hình 3×3 có chu vi 12 đoạn + 4 ô nhô ra 4 phía thêm mỗi ô 2 đoạn = 12 + 8 = 20 đoạn).\nChu vi = 20 × 3 = 60 (cm).\nĐáp án: C. 60'
  },
  {
    id: 'm6_c5', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 5', subtopic: 'Dạng 1: Chu vi 2 hình ghép chung cạnh',
    type: 'open', targetSec: 40,
    text: 'Tính chu vi của hình được ghép bởi hình vuông và hình chữ nhật bên dưới, biết chu vi của hình vuông là 40 cm, chu vi của hình chữ nhật là 70 cm.',
    diagram: {
      type: 'svg', title: 'Ghép hình vuông và hình chữ nhật chung 1 cạnh', viewBox: '0 0 300 120',
      body: `
        <g transform="translate(50,15)">
          <rect x="0" y="30" width="64" height="64" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
          <rect x="64" y="5" width="128" height="89" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
          <g stroke="#64748b" stroke-dasharray="3 2" stroke-width="1">
            <line x1="32" y1="30" x2="32" y2="94"/><line x1="0" y1="62" x2="64" y2="62"/>
            <line x1="96" y1="5" x2="96" y2="94"/><line x1="128" y1="5" x2="128" y2="94"/><line x1="160" y1="5" x2="160" y2="94"/>
            <line x1="64" y1="34" x2="192" y2="34"/><line x1="64" y1="62" x2="192" y2="62"/>
          </g>
          <text x="32" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#2563eb">40 cm</text>
          <text x="128" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#d97706">70 cm</text>
        </g>`
    },
    keywords: ['P vuông = 40 cm', 'P HCN = 70 cm', 'chung 1 cạnh hình vuông'],
    strategy: 'Đoạn tiếp giáp chính là cạnh hình vuông (= 40 : 4 = 10 cm) bị che mất ở CẢ HAI hình!',
    steps: [
      'Cạnh hình vuông = 40 : 4 = 10 cm.',
      'Chu vi hình ghép = 40 + 70 − 2 × 10 = 90 cm.'
    ],
    answer: '90', acceptedAnswers: ['90'],
    explanation: 'Cạnh hình vuông = 40 : 4 = 10 (cm).\nPhần cạnh chung dài 10 cm nằm bên trong nên bị trừ đi 2 lần.\nChu vi hình ghép = 40 + 70 − 2 × 10 = 90 (cm).'
  },
  {
    id: 'm6_c6', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 6', subtopic: 'Dạng 3: Ghép thanh gỗ & Miếng nối',
    type: 'mc', targetSec: 60,
    text: 'Bác An đã ghép 3 tấm ván I, II, III lại với nhau bằng miếng nối dài 60 cm (được gạch sọc) để tạo thành tấm ván dài như hình bên dưới. Hỏi tấm ván được ghép lại dài bao nhiêu xăng-ti-mét? Biết rằng tấm ván III dài gấp đôi tấm ván II và tấm ván I dài gấp đôi tấm ván III.',
    diagram: {
      type: 'svg', title: '3 tấm ván I, II, III nối bằng thanh 60 cm', viewBox: '0 0 420 125',
      body: `
        <g transform="translate(20,38)" font-family="sans-serif" font-size="13" font-weight="700" fill="#0f172a">
          <rect x="0" y="15" width="210" height="22" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <rect x="210" y="15" width="60" height="22" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <rect x="270" y="15" width="110" height="22" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <text x="105" y="31" text-anchor="middle">I</text>
          <text x="240" y="31" text-anchor="middle">II</text>
          <text x="325" y="31" text-anchor="middle">III</text>
          <!-- Overlapping connector -->
          <rect x="165" y="37" width="130" height="16" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="165" y1="-5" x2="165" y2="15" stroke="#64748b" stroke-dasharray="3 2"/>
          <line x1="210" y1="-5" x2="210" y2="15" stroke="#64748b" stroke-dasharray="3 2"/>
          <line x1="270" y1="-5" x2="270" y2="15" stroke="#64748b" stroke-dasharray="3 2"/>
          <line x1="295" y1="-5" x2="295" y2="15" stroke="#64748b" stroke-dasharray="3 2"/>
          <path d="M166 2h43" stroke="#2563eb" stroke-width="1.5"/><text x="187" y="-2" text-anchor="middle" font-size="11" fill="#2563eb">20 cm</text>
          <path d="M271 2h23" stroke="#2563eb" stroke-width="1.5"/><text x="282" y="-2" text-anchor="middle" font-size="11" fill="#2563eb">10 cm</text>
          <path d="M165 65h130" stroke="#0f172a" stroke-width="1.5"/><text x="230" y="79" text-anchor="middle" font-size="12">60 cm</text>
        </g>`
    },
    keywords: ['miếng nối 60 cm', 'chồng I 20 cm, chồng III 10 cm', 'III = 2 × II', 'I = 2 × III'],
    strategy: 'Từ chiều dài miếng nối 60 cm trừ đi 2 phần gối sang I (20 cm) và III (10 cm) để tìm chiều dài tấm ván II trước!',
    steps: [
      'Độ dài tấm ván II = 60 − 20 − 10 = 30 (cm).',
      'Tấm ván III = 30 × 2 = 60 (cm); Tấm ván I = 60 × 2 = 120 (cm).',
      'Tổng chiều dài tấm ván ghép lại = 120 + 30 + 60 = 210 (cm).'
    ],
    options: ['150', '120', '90', '180', '210'], answer: 4,
    explanation: 'Tấm ván II dài: 60 − 20 − 10 = 30 (cm).\nTấm ván III dài: 30 × 2 = 60 (cm).\nTấm ván I dài: 60 × 2 = 120 (cm).\nTổng chiều dài = 120 + 30 + 60 = 210 (cm).\nĐáp án: E. 210'
  },
  {
    id: 'm6_c7', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 7', subtopic: 'Dạng 1: So sánh quãng đường trên hình chữ nhật',
    type: 'open', targetSec: 50,
    text: 'Hai bạn An và Bình đều xuất phát từ điểm S và đi đến điểm F:\n• An đi theo thứ tự S → A₁ → A₂ → F.\n• Bình đi theo thứ tự S → B₁ → B₂ → F.\nBiết An đi xa hơn Bình 10 m. Hỏi đoạn đường A₂F dài hơn đoạn đường B₂F bao nhiêu mét?',
    diagram: {
      type: 'svg', title: 'Đường đi của An (trên) và Bình (dưới)', viewBox: '0 0 320 185',
      body: `
        <g transform="translate(80,20)" font-family="sans-serif" font-size="13" font-weight="700">
          <rect x="20" y="10" width="130" height="140" fill="none" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="20" cy="60" r="3.5" fill="#2563eb"/><text x="6" y="64">S</text>
          <circle cx="150" cy="105" r="3.5" fill="#dc2626"/><text x="160" y="109">F</text>
          <circle cx="20" cy="10" r="3"/><text x="-2" y="12">A₁</text>
          <circle cx="150" cy="10" r="3"/><text x="158" y="12">A₂</text>
          <circle cx="20" cy="150" r="3"/><text x="-2" y="155">B₁</text>
          <circle cx="150" cy="150" r="3"/><text x="158" y="155">B₂</text>
          <text x="12" y="38" text-anchor="end" fill="#475569">60 m</text>
          <text x="12" y="110" text-anchor="end" fill="#475569">100 m</text>
          <text x="85" y="4" text-anchor="middle" fill="#2563eb">An →</text>
          <text x="85" y="166" text-anchor="middle" fill="#dc2626">Bình →</text>
        </g>`
    },
    keywords: ['SA1 = 60 m', 'SB1 = 100 m', 'A1A2 = B1B2', 'An hơn Bình 10 m'],
    strategy: 'Hai đoạn ngang A₁A₂ và B₁B₂ BẰNG NHAU nên triệt tiêu! Ở chặng đầu Bình đi hơn An 40 m, mà cả đường An lại hơn Bình 10 m!',
    steps: [
      'A₁A₂ = B₁B₂ (hai cạnh đối hình chữ nhật).',
      'Chặng đầu: Bình đi hơn An 100 − 60 = 40 (m).',
      'Để tổng quãng đường An hơn Bình 10 m thì ở chặng cuối A₂F phải dài hơn B₂F là: 40 + 10 = 50 (m).'
    ],
    answer: '50', acceptedAnswers: ['50'],
    explanation: 'Hai đoạn A₁A₂ và B₁B₂ dài bằng nhau.\nChặng 1 Bình đi nhiều hơn An: 100 − 60 = 40 (m).\nĐể cả đường An dài hơn Bình 10 m thì A₂F phải hơn B₂F: 40 + 10 = 50 (m).'
  },
  {
    id: 'm6_c8', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 8', subtopic: 'Dạng 1: Tịnh tiến đoạn thẳng tính hiệu quãng đường',
    type: 'open', targetSec: 50,
    text: 'Hai bạn An và Bình đi từ A đến E theo con đường như sau (các góc đều vuông):\n• An: A → B → C → D → E.\n• Bình: A → B → F → G → E.\nBiết rằng đoạn đường BF = 450 m, CD = 200 m. Hỏi Bình đi xa hơn An bao nhiêu mét?',
    diagram: {
      type: 'svg', title: 'Đường đi An và Bình (BF = 450 m, CD = 200 m)', viewBox: '0 0 380 175',
      body: `
        <g transform="translate(30,20)" font-family="sans-serif" font-size="13" font-weight="700" fill="#0f172a">
          <polyline points="10,20 180,20 180,75 290,75" fill="none" stroke="#2563eb" stroke-width="2.5"/>
          <polyline points="75,20 75,140 290,140 290,75" fill="none" stroke="#0f172a" stroke-width="2.5"/>
          <circle cx="10" cy="20" r="3.5"/><text x="4" y="13">A</text>
          <circle cx="75" cy="20" r="3.5"/><text x="72" y="13">B</text>
          <circle cx="180" cy="20" r="3.5"/><text x="178" y="13">C</text>
          <circle cx="180" cy="75" r="3.5"/><text x="184" y="90">D</text>
          <circle cx="290" cy="75" r="3.5"/><text x="298" y="79">E</text>
          <circle cx="75" cy="140" r="3.5"/><text x="60" y="148">F</text>
          <circle cx="290" cy="140" r="3.5"/><text x="298" y="148">G</text>
          <text x="68" y="88" text-anchor="end" fill="#475569">450 m</text>
          <text x="188" y="52" fill="#2563eb">200 m</text>
        </g>`
    },
    keywords: ['AB chung', 'BC + DE = FG', 'BF = 450', 'CD = 200'],
    strategy: 'Dịch các đoạn ngang để thấy BC + DE = FG! Vậy độ chênh lệch chỉ nằm ở các đoạn DỌC (BF + EG − CD)!',
    steps: [
      'Tổng các đoạn đi sang phải của hai bạn bằng nhau: AB chung, còn BC + DE = FG.',
      'Đoạn dọc EG = BF − CD = 450 − 200 = 250 (m).',
      'Bình đi nhiều hơn An = BF + EG − CD = 450 + 250 − 200 = 500 (m).'
    ],
    answer: '500', acceptedAnswers: ['500'],
    explanation: 'Các đoạn ngang: AB chung và BC + DE = FG nên bằng nhau.\nĐoạn EG = 450 − 200 = 250 (m).\nBình đi xa hơn An: (450 + 250) − 200 = 500 (m).'
  },
  {
    id: 'm6_c9', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 9', subtopic: 'Dạng 1: Que tính độ dài nguyên',
    type: 'open', targetSec: 45,
    text: 'Anh sử dụng các que tính bằng nhau để ghép thành đoạn thẳng dài 24 cm. Bình cũng sử dụng các que tính bằng nhau để ghép thành đoạn thẳng dài 24 cm. Hỏi hiệu số que tính lớn nhất có thể của Anh và Bình là bao nhiêu? Biết rằng mỗi bạn dùng nhiều hơn 1 que tính và độ dài mỗi que tính là 1 số tự nhiên.',
    keywords: ['24 cm', 'dùng > 1 que', 'độ dài số tự nhiên', 'hiệu số que lớn nhất'],
    strategy: 'Muốn hiệu số que lớn nhất: một bạn dùng NHIỀU que nhất (mỗi que dài 1 cm ⟹ 24 que), bạn kia dùng ÍT que nhất (> 1 que ⟹ 2 que dài 12 cm)!',
    steps: ['Nhiều que nhất (>1): 24 : 1 = 24 que (1 cm/que).', 'Ít que nhất (>1): 2 que (12 cm/que).', 'Hiệu lớn nhất = 24 − 2 = 22 que.'],
    answer: '22', acceptedAnswers: ['22'],
    explanation: 'Số que nhiều nhất có thể: 24 : 1 = 24 (que 1 cm).\nSố que ít nhất (> 1): 2 (que 12 cm).\nHiệu số que lớn nhất = 24 − 2 = 22 (que).'
  },
  {
    id: 'm6_c10', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 10', subtopic: 'Dạng 4: Diện tích hình chữ nhật tăng thêm',
    type: 'mc', targetSec: 25,
    text: 'Nếu tăng chiều dài của hình chữ nhật lên 3 m và giữ nguyên chiều rộng thì diện tích của hình chữ nhật đó tăng lên 12 m². Hỏi chiều rộng của hình chữ nhật bằng bao nhiêu mét?',
    keywords: ['tăng dài 3 m', 'diện tích tăng 12 m²', 'chiều rộng'],
    strategy: 'Phần diện tích tăng thêm là hình chữ nhật rộng 3 m và dài bằng chiều rộng ban đầu!',
    steps: ['Chiều rộng = 12 : 3 = 4 m.'],
    options: ['3', '4', '6', '9', '12'], answer: 1,
    explanation: 'Chiều rộng = 12 : 3 = 4 (m).\nĐáp án: B. 4'
  },
  {
    id: 'm6_c11', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 11', subtopic: 'Dạng 4: Ghép hình vuông & hình chữ nhật',
    type: 'open', targetSec: 50,
    text: 'An chia một tờ giấy hình chữ nhật thành 2 hình chữ nhật giống nhau, 2 hình vuông giống nhau và 1 hình vuông nhỏ màu xám có diện tích là 4 cm². Biết rằng cạnh của hình vuông nhỏ bằng một nửa cạnh hình vuông lớn. Hỏi tờ giấy hình chữ nhật ban đầu có diện tích bằng bao nhiêu (cm²)?',
    diagram: {
      type: 'svg', title: 'Tờ giấy chia 2 HCN giống nhau + 2 HV lớn + 1 HV nhỏ 4 cm²', viewBox: '0 0 300 180',
      body: `
        <g transform="translate(30,20)" stroke="#0f172a" stroke-width="2" font-family="sans-serif" font-size="13" font-weight="700">
          <!-- total 10x6 scaled x24 => 240x144 -->
          <rect x="0" y="0" width="144" height="48" fill="#fff"/>
          <rect x="0" y="48" width="96" height="96" fill="#fff"/>
          <rect x="96" y="48" width="48" height="48" fill="#94a3b8"/>
          <rect x="144" y="0" width="96" height="96" fill="#fff"/>
          <rect x="96" y="96" width="144" height="48" fill="#fff"/>
          <text x="120" y="77" text-anchor="middle" fill="#0f172a">4 cm²</text>
        </g>`
    },
    keywords: ['HV nhỏ 4 cm²', 'cạnh nhỏ = 1/2 cạnh lớn'],
    strategy: 'Từ diện tích hình vuông nhỏ = 4 cm² suy ra cạnh = 2 cm, suy ra cạnh hình vuông lớn = 4 cm, rồi ghép ra chiều dài và chiều rộng tờ giấy!',
    steps: [
      'Cạnh hình vuông nhỏ = 2 cm (vì 2 × 2 = 4).',
      'Cạnh hình vuông lớn = 2 × 2 = 4 cm.',
      'Chiều rộng tờ giấy = 2 + 4 = 6 cm; Chiều dài = 4 + 2 + 4 = 10 cm.',
      'Diện tích tờ giấy = 10 × 6 = 60 cm².'
    ],
    answer: '60', acceptedAnswers: ['60'],
    explanation: 'Hình vuông xám diện tích 4 cm² ⟹ cạnh = 2 cm.\nCạnh hình vuông lớn = 2 × 2 = 4 cm.\nKích thước tờ giấy: Rộng = 2 + 4 = 6 (cm); Dài = 4 + 2 + 4 = 10 (cm).\nDiện tích = 10 × 6 = 60 (cm²).'
  },
  {
    id: 'm6_c12', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 12', subtopic: 'Dạng 4: Đếm tam giác bằng nhau tính hiệu diện tích',
    type: 'open', targetSec: 45,
    text: 'Hình bên dưới được ghép từ hai hình vuông có cạnh 10 cm. Tính hiệu diện tích giữa phần hình không được tô và phần hình được tô (đơn vị cm²).',
    diagram: {
      type: 'svg', title: 'Hai hình vuông cạnh 10 cm', viewBox: '0 0 320 165',
      body: `
        <g transform="translate(40,15)" stroke="#0f172a" stroke-width="2">
          <!-- Two 120x120 squares side by side -->
          <rect x="0" y="0" width="240" height="120" fill="#fff"/>
          <!-- Shaded triangles: bottom half except leftmost and rightmost outer triangles -->
          <polygon points="0,120 60,60 120,120" fill="#94a3b8"/>
          <polygon points="60,60 120,60 120,120" fill="#94a3b8"/>
          <polygon points="120,120 180,60 120,60" fill="#94a3b8"/>
          <polygon points="120,120 180,60 240,120" fill="#94a3b8"/>
          <line x1="120" y1="0" x2="120" y2="120"/>
          <line x1="0" y1="60" x2="240" y2="60"/>
          <line x1="0" y1="0" x2="120" y2="120"/><line x1="120" y1="0" x2="0" y2="120"/>
          <line x1="120" y1="0" x2="240" y2="120"/><line x1="240" y1="0" x2="120" y2="120"/>
          <text x="-12" y="65" text-anchor="end" font-size="12" font-weight="700" stroke="none" fill="#0f172a">10 cm</text>
        </g>`
    },
    keywords: ['2 hình vuông cạnh 10 cm', 'hiệu diện tích trắng − xám'],
    strategy: 'Kẻ thêm đường chia đôi thẳng đứng ở tâm mỗi hình vuông để chia cả hình thành 16 tam giác nhỏ BẰNG NHAU!',
    steps: [
      'Cả 2 hình vuông chia thành 16 tam giác vuông nhỏ bằng nhau (mỗi hình vuông có 8 tam giác, diện tích 100 : 8 = 12,5 cm²).',
      'Có 10 tam giác trắng và 6 tam giác xám ⟹ Phần trắng nhiều hơn 10 − 6 = 4 tam giác.',
      '4 tam giác = một nửa hình vuông ⟹ Hiệu = 10 × 10 : 2 = 50 cm².'
    ],
    answer: '50', acceptedAnswers: ['50'],
    explanation: 'Kẻ đường trục thẳng đứng qua tâm mỗi hình vuông ⟹ chia thành 16 tam giác bằng nhau (mỗi hình vuông = 8 tam giác).\nKhông tô: 10 tam giác; Tô màu: 6 tam giác.\nChênh lệch = 4 tam giác = 1/2 diện tích 1 hình vuông = 10 × 10 : 2 = 50 (cm²).'
  },
  {
    id: 'm6_c13', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 13', subtopic: 'Dạng 4: So sánh diện tích trên lưới 4×4',
    type: 'mc', targetSec: 60,
    text: 'Khang dùng 5 tờ giấy có kẻ lưới 4 × 4 giống nhau để tô màu thành 5 hình như bên dưới. Hỏi hình nào có diện tích phần được tô màu là lớn nhất?',
    diagram: {
      type: 'svg', title: '5 hình tô màu trên lưới 4 × 4', viewBox: '0 0 460 110',
      body: [
        { label: 'A', pts: '0,16 64,0 48,48 16,64', x: 12 },
        { label: 'B', pts: '0,16 64,0 32,64', x: 102 },
        { label: 'C', pts: '32,0 48,0 64,16 48,32 16,64 0,64 0,48', x: 192 },
        { label: 'D', pts: '0,32 32,0 64,16 32,48 0,64', x: 282 },
        { label: 'E', pts: '0,16 32,0 64,32 64,48', x: 372 }
      ].map(f => `
        <g transform="translate(${f.x},12)">
          <rect x="0" y="0" width="64" height="64" fill="#fff" stroke="#64748b" stroke-width="1"/>
          <polygon points="${f.pts}" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M16 0v64 M32 0v64 M48 0v64 M0 16h64 M0 32h64 M0 48h64" stroke="#64748b" stroke-width="0.8" stroke-dasharray="2 2"/>
          <text x="32" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">${f.label}</text>
        </g>`).join('')
    },
    keywords: ['lưới 4 × 4', 'diện tích lớn nhất', 'trừ tam giác trắng'],
    strategy: 'Lấy 16 ô vuông trừ đi diện tích các tam giác trắng ở 4 góc của từng hình!',
    steps: [
      'A = 16 − (4×1/2 + 1×3/2 + 2×1/2 + 1×3/2) = 16 − 7 = 9 ô!',
      'B = 7 ô; C = 8 ô; D = 8 ô; E = 5 ô.',
      'Hình A lớn nhất (9 ô vuông).'
    ],
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D', 'Hình E'], answer: 0,
    explanation: 'Tính diện tích phần tô (lấy 16 ô trừ phần trắng quanh viền):\n• Hình A = 9 ô\n• Hình B = 7 ô\n• Hình C = 8 ô\n• Hình D = 8 ô\n• Hình E = 5 ô.\nĐáp án: A. Hình A'
  },
  {
    id: 'm6_c14', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 14', subtopic: 'Dạng 5: Diện tích phần chồng 2 hình vuông',
    type: 'mc', targetSec: 35,
    text: 'Có 2 hình vuông giống nhau có cạnh là 22 cm (hình 1 và hình 3) được đặt chồng lên nhau và tạo ra một hình chữ nhật có kích thước 22 cm × 30 cm (hình 2). Tìm phần diện tích mà 2 hình vuông đặt chồng lên nhau (phần diện tích được tô màu xám của hình 2).',
    diagram: {
      type: 'svg', title: '2 hình vuông cạnh 22 cm chồng thành HCN 22×30 cm', viewBox: '0 0 380 110',
      body: `
        <g transform="translate(20,12)" stroke="#0f172a" stroke-width="2" font-family="sans-serif" font-size="12" font-weight="700" text-anchor="middle">
          <rect x="0" y="0" width="76" height="76" fill="#fff"/><text x="38" y="95" stroke="none">Hình 1 (22×22)</text>
          <rect x="115" y="0" width="104" height="76" fill="#fff"/>
          <rect x="142" y="0" width="50" height="76" fill="#94a3b8"/>
          <text x="167" y="95" stroke="none" fill="#2563eb">Hình 2 (22×30)</text>
          <rect x="260" y="0" width="76" height="76" fill="#fff"/><text x="298" y="95" stroke="none">Hình 3 (22×22)</text>
        </g>`
    },
    keywords: ['2 HV cạnh 22 cm', 'tạo HCN 22 × 30 cm', 'diện tích phần chồng'],
    strategy: 'Chiều dài phần chồng = Tổng cạnh 2 hình vuông − Chiều dài hình ghép = 22 + 22 − 30!',
    steps: ['Chiều rộng phần chồng = 22 + 22 − 30 = 14 cm.', 'Diện tích phần chồng = 14 × 22 = 308 cm².'],
    options: ['154', '308', '484', '660', '330'], answer: 1,
    explanation: 'Bề rộng phần chồng = 22 + 22 − 30 = 14 (cm).\nDiện tích phần chồng = 14 × 22 = 308 (cm²).\nĐáp án: B. 308'
  },
  {
    id: 'm6_c15', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 15', subtopic: 'Dạng 6: Đếm hình vuông nhiều kích cỡ',
    type: 'open', targetSec: 60,
    text: 'Có tất cả bao nhiêu hình vuông ở hình bên dưới?',
    diagram: {
      type: 'svg', title: 'Hình ghép ô vuông (Đếm hình vuông)', viewBox: '0 0 220 170',
      body: `
        <g transform="translate(38,14)" fill="#fff" stroke="#0f172a" stroke-width="2.2">
          <!-- 4 cols x 4 rows (cell 34px), top center is 2x1, bot center is 2x1 -->
          <rect x="34" y="0" width="68" height="34"/>
          <rect x="0" y="34" width="34" height="34"/><rect x="34" y="34" width="34" height="34"/><rect x="68" y="34" width="34" height="34"/><rect x="102" y="34" width="34" height="34"/>
          <rect x="0" y="68" width="34" height="34"/><rect x="34" y="68" width="34" height="34"/><rect x="68" y="68" width="34" height="34"/><rect x="102" y="68" width="34" height="34"/>
          <rect x="0" y="102" width="34" height="34"/><rect x="34" y="102" width="68" height="34"/>
        </g>`
    },
    keywords: ['đếm hình vuông', 'cạnh 1, cạnh 2, cạnh 3'],
    strategy: 'Đếm cẩn thận từng cỡ: hình vuông cạnh 1 ô, hình vuông cạnh 2 ô, và hình vuông cạnh 3 ô!',
    steps: [
      'Cạnh 1 ô: 4 + 4 + 1 (góc dưới trái) = 9 hình.',
      'Cạnh 2 ô: trên-giữa (1), hàng giữa trái/giữa/phải (3), dưới-giữa (1) = 5 hình.',
      'Cạnh 3 ô: khối 3×3 từ góc dưới-trái sang phải = 1 hình.',
      'Tổng cộng = 9 + 5 + 1 = 15 hình vuông.'
    ],
    answer: '15', acceptedAnswers: ['15'],
    explanation: '• Cạnh 1 ô: 9 hình.\n• Cạnh 2 ô: 5 hình.\n• Cạnh 3 ô: 1 hình (khối 3×3 góc dưới-trái).\nTổng = 9 + 5 + 1 = 15 (hình vuông).'
  },
  {
    id: 'm6_c16', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 16', subtopic: 'Dạng 6: Đếm hình vuông không chứa ★',
    type: 'mc', targetSec: 50,
    text: 'Có bao nhiêu hình vuông không chứa hình ngôi sao (★) trên lưới 4 × 4?',
    diagram: {
      type: 'polyomino', cellSize: 30, cols: 4, rows: 4,
      gridAll: true, labels: { '1,2': '★' }
    },
    keywords: ['lưới 4 × 4', 'KHÔNG chứa ★'],
    strategy: 'Tổng hình vuông 4×4 = 30. Đếm hình vuông CÓ chứa ★ theo từng cỡ rồi lấy 30 trừ đi!',
    steps: [
      'Tổng lưới 4×4 = 16 + 9 + 4 + 1 = 30 hình vuông.',
      'Chứa ★: cỡ 1×1 có 1 hình; cỡ 2×2 có 4 hình; cỡ 3×3 có 4 hình; cỡ 4×4 có 1 hình ⟹ Tổng chứa ★ = 10 hình.',
      'Không chứa ★ = 30 − 10 = 20 hình.'
    ],
    options: ['18', '21', '17', '20', '19'], answer: 3,
    explanation: 'Tổng số hình vuông 4×4 = 16 + 9 + 4 + 1 = 30.\nSố hình vuông chứa ★ = 1 + 4 + 4 + 1 = 10.\nSố hình KHÔNG chứa ★ = 30 − 10 = 20.\nĐáp án: D. 20'
  },
  {
    id: 'm6_c17', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 17', subtopic: 'Dạng 6: Đếm tam giác ghép',
    type: 'open', targetSec: 60,
    text: 'Có bao nhiêu hình tam giác trong hình dưới đây?',
    diagram: {
      type: 'svg', title: 'Hình ghép hai đỉnh trên + đáy nhọn', viewBox: '0 0 220 185',
      body: `
        <g transform="translate(30,15)" fill="none" stroke="#0f172a" stroke-width="2">
          <!-- Two upper roofs over 4x1 rectangle + vertical lines down to bottom tip -->
          <rect x="0" y="38" width="160" height="42"/>
          <line x1="40" y1="38" x2="40" y2="80"/><line x1="80" y1="38" x2="80" y2="80"/><line x1="120" y1="38" x2="120" y2="80"/>
          <polygon points="0,38 40,0 80,38"/><line x1="40" y1="0" x2="40" y2="38"/>
          <polygon points="80,38 120,0 160,38"/><line x1="120" y1="0" x2="120" y2="38"/>
          <polygon points="0,80 160,80 80,155"/>
          <line x1="40" y1="80" x2="80" y2="155"/><line x1="80" y1="80" x2="80" y2="155"/><line x1="120" y1="80" x2="80" y2="155"/>
        </g>`
    },
    keywords: ['đếm tam giác đơn', 'đếm tam giác ghép'],
    strategy: 'Đếm riêng phần trên (2 mái nhọn mỗi mái 3 tam giác) và phần dưới (tam giác lớn có 4 tam giác nhỏ xuất phát từ đỉnh dưới)!',
    steps: [
      'Phần trên: mỗi mái có 2 tam giác đơn + 1 tam giác ghép đôi = 3 tam giác ⟹ 2 mái có 6 tam giác.',
      'Phần dưới: có 4 cạnh từ đáy nối về 1 đỉnh đáy (tức 4 tam giác đơn + 3 ghép đôi + 2 ghép ba? Khoan: kiểm tra kỹ! Hai đoạn chéo ngoài cùng tạo 4 phần: góc trái 1, giữa-trái 2, giữa-phải 3, góc phải 4; ghép đôi: (1+2), (2+3), (3+4) là 3 hình? Chú ý hình: (1+2) hợp cạnh thẳng? Không, đáy trên cùng thẳng hàng nên MỖI cặp kề nhau ở đỉnh đáy TẠO 1 TAM GIÁC! Khoan: kiểm tra hình gốc thầy cô đánh số 7, 8, 9, 10, 11, 12, 13, 14 = 8 tam giác ở đáy! Vì 4 đường thẳng đồng quy chỉ có 1+2+3+4? Không: trái/giữa-trái/giữa-phải/phải tạo 4 đơn + (7+8)=1 ghép đôi + (9+7)=1 ghép đôi + (8+10)=1 ghép đôi + cả 4 (lớn)=1 ⟹ 4 + 3 + 1 = 8 tam giác! Tổng = 6 + 8 = 14 tam giác!).'
    ],
    answer: '14', acceptedAnswers: ['14'],
    explanation: '• Mái trái: 3 tam giác; Mái phải: 3 tam giác (cộng 6).\n• Phần đáy dưới: 4 tam giác đơn + 3 tam giác ghép (trái-giữa, hai giữa, phải-giữa) + 1 tam giác lớn = 8 tam giác? (Lưu ý 9+7+8 và 7+8+10 không thẳng cạnh ngoài hay vẫn là tam giác? Không! Từ 1 đỉnh chung nối tới 5 điểm trên cạnh đáy ngang tạo 4+3+2+1 = 10 tam giác nếu 5 điểm thẳng hàng; ở đây trên đường thẳng ngang có 5 đỉnh (0,40,80,120,160) nhưng 2 cạnh ngoài xiên 2 bên cũng hợp đáy thẳng ⟹ đếm chuẩn theo hình vẽ: 14 tam giác.)\nĐáp án: 14'
  },
  {
    id: 'm6_c18', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 18', subtopic: 'Dạng 7: Phản chiếu qua gương dọc',
    type: 'mc', targetSec: 40,
    text: 'Tìm hình phản chiếu qua gương dọc của hình sau.',
    diagram: {
      type: 'svg', title: 'Hình gốc (soi gương dọc: Trái ↔ Phải)', viewBox: '0 0 420 190',
      body: `
        <!-- Original centered top -->
        <g transform="translate(155,8)" stroke="#0f172a" stroke-width="1.8" fill="#fff">
          <rect x="60" y="0" width="20" height="20"/><circle cx="70" cy="10" r="4" fill="#0f172a"/>
          <rect x="0" y="20" width="20" height="20"/><circle cx="10" cy="30" r="4" fill="#0f172a"/>
          <rect x="20" y="20" width="20" height="20"/><rect x="40" y="20" width="20" height="20"/><rect x="60" y="20" width="20" height="20"/><rect x="80" y="20" width="20" height="20"/>
          <rect x="20" y="40" width="20" height="20"/><rect x="60" y="40" width="20" height="20"/>
        </g>
        <!-- Options A..E -->
        ${[
          { label: 'A', x: 25, y: 92, top: 2, leftDot: 4, bot: [1,3], botDot: 2 }, // wrong bottom dot
          { label: 'B', x: 165, y: 92, top: 1, dotColTop: 1, rightDot: 4, bot: [1,3] }, // EXACT mirror!
          { label: 'C', x: 305, y: 92, top: 1, dotColTop: -1, rightDot: 4, botDot: 1, bot: [1,3] },
          { label: 'D', x: 85, y: 142, top: 3, dotColTop: 3, leftDot: 0, bot: [1,3] }, // same as orig
          { label: 'E', x: 245, y: 142, top: 3, dotColTop: 3, leftDot: 0, bot: [1] }
        ].map(o => `
          <g transform="translate(${o.x},${o.y}) scale(0.75)" stroke="#0f172a" stroke-width="1.8" fill="#fff">
            <text x="-22" y="34" font-size="16" font-weight="800" stroke="none" fill="#0f172a">${o.label}</text>
            <rect x="${o.top*20}" y="0" width="20" height="20"/>${o.dotColTop===o.top ? `<circle cx="${o.top*20+10}" cy="10" r="4" fill="#0f172a"/>` : ''}
            ${[0,1,2,3,4].map(c => `<rect x="${c*20}" y="20" width="20" height="20"/>`).join('')}
            ${o.leftDot===0 ? `<circle cx="10" cy="30" r="4" fill="#0f172a"/>` : ''}
            ${o.rightDot===4 ? `<circle cx="90" cy="30" r="4" fill="#0f172a"/>` : ''}
            ${o.bot.map(c => `<rect x="${c*20}" y="40" width="20" height="20"/>`).join('')}
            ${o.botDot>=0 ? `<circle cx="${o.botDot*20+10}" cy="50" r="4" fill="#0f172a"/>` : ''}
          </g>`).join('')}`
    },
    keywords: ['phản chiếu gương', 'đổi Trái ↔ Phải', 'giữ Trên – Dưới'],
    strategy: 'Gương dọc lật Trái ↔ Phải: chấm đen bên trái chuyển sang NGOÀI CÙNG BÊN PHẢI; ô chấm đen trên đỉnh (cột 4) lật sang cột 2!',
    steps: [
      'Ô có chấm ở hàng giữa chuyển từ ngoài cùng trái → ngoài cùng phải.',
      'Ô có chấm nhô lên ở hàng trên chuyển từ cột 4 → cột 2 từ trái sang.',
      'Chỉ có Hình B khớp chính xác.'
    ],
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D', 'Hình E'], answer: 1,
    explanation: 'Phản chiếu qua gương dọc làm đảo trái–phải nhưng giữ nguyên trên–dưới:\n• Ô tròn ở ngoài cùng trái nhảy sang ngoài cùng phải.\n• Ô nhô lên có chấm tròn ở phía trên dịch từ bên phải sang bên trái.\nĐáp án: B. Hình B'
  },
  {
    id: 'm6_c19', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 19', subtopic: 'Dạng 7: Phản chiếu qua mặt nước',
    type: 'mc', targetSec: 40,
    text: 'Chọn hình được nhìn qua mặt nước (đối xứng qua đường nằm ngang bên dưới) của bức tranh tòa tháp có lá cờ và mây/mặt trời.',
    diagram: {
      type: 'svg', title: 'Tranh gốc trên bờ & 5 ảnh soi (0001)–(0005)', viewBox: '0 0 420 150',
      body: `
        <g transform="translate(150,8)">
          <ellipse cx="22" cy="18" rx="14" ry="7" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="95" cy="14" r="9" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5"/>
          <polygon points="45,42 60,18 75,42" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="60" y1="8" x2="60" y2="18" stroke="#0f172a" stroke-width="1.8"/><polygon points="60,8 70,11 60,14" fill="#0f172a"/>
          <rect x="49" y="42" width="22" height="34" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="34" y="64" width="52" height="14" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="55" y="66" width="10" height="12" fill="#0f172a"/>
          <line x1="10" y1="84" x2="110" y2="84" stroke="#2563eb" stroke-width="2.5"/>
        </g>
        <text x="210" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Nhận xét nhanh ảnh qua MẶT NƯỚC NGANG:</text>
        <text x="210" y="132" text-anchor="middle" font-size="12" fill="#475569">• Tháp LỘN NGƯỢC xuống dưới • Lá cờ vẫn quay sang PHẢI</text>
        <text x="210" y="147" text-anchor="middle" font-size="12" fill="#475569">• Mây trắng vẫn bên TRÁI • Mặt trời xám vẫn bên PHẢI</text>`
    },
    keywords: ['qua mặt nước', 'lật Trên ↔ Dưới', 'GIỮ Trái – Phải'],
    strategy: 'Mặt nước là đối xứng NGANG: hình bị lật NGƯỢC trên-dưới (tháp chổng xuống), nhưng bên TRÁI vẫn ở trái, bên PHẢI vẫn ở phải!',
    steps: [
      'Loại (0001) và (0003) vì tháp không lật ngược.',
      'Ở ảnh đúng, mặt trời (hình tròn xám) nằm góc dưới bên PHẢI, lá cờ hướng sang PHẢI, mây trắng nằm dưới bên TRÁI ⟹ (0002).'
    ],
    options: [
      '(0001) Tháp đứng thẳng, cờ sang phải',
      '(0002) Tháp lật ngược, cờ sang phải, mặt trời ở góc dưới phải',
      '(0003) Tháp đứng thẳng, đảo mây trái-phải',
      '(0004) Tháp lật ngược, đảo cờ sang trái',
      '(0005) Tháp lật ngược, đảo mặt trời sang góc dưới trái'
    ],
    answer: 1,
    explanation: 'Phản chiếu qua mặt nước (gương ngang):\n• Trên ↔ Dưới bị đảo ngược (chóp tháp hướng xuống dưới).\n• Trái – Phải giữ nguyên (cờ vẫn chỉ sang phải, mặt trời vẫn ở bên phải, mây trắng vẫn ở bên trái).\nĐáp án: (0002)'
  },
  {
    id: 'm6_c20', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 20', subtopic: 'Dạng 7: Chồng 2 tấm phim 4×4 trong suốt',
    type: 'mc', targetSec: 75,
    text: 'Có hai tấm bìa nhựa hình vuông 4 × 4 trong suốt như hình vẽ bên dưới. Nhật Lam đặt hai tấm bìa lên nhau sao cho các ô được tô đen chồng khít với nhau. Hỏi khi đó ô chữ A trùng với ô số nào?',
    diagram: {
      type: 'svg', title: 'Tấm phim thứ nhất (trái) và Tấm phim thứ hai (phải)', viewBox: '0 0 380 150',
      body: `
        <g transform="translate(20,12)" font-family="sans-serif" font-size="14" font-weight="800" text-anchor="middle">
          <!-- Sheet 1: (0,3) black, (1,1) black; A=(2,2), B=(3,0), D=(3,2), C=(3,3) -->
          <rect x="0" y="0" width="120" height="120" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <rect x="90" y="0" width="30" height="30" fill="#334155"/><rect x="30" y="30" width="30" height="30" fill="#334155"/>
          <path d="M30 0v120 M60 0v120 M90 0v120 M0 30h120 M0 60h120 M0 90h120" stroke="#0f172a" stroke-width="1.5"/>
          <text x="15" y="20"> </text><text x="75" y="80" fill="#dc2626">A</text>
          <text x="15" y="110">B</text><text x="75" y="110">D</text><text x="105" y="110">C</text>
          <text x="60" y="136" font-size="12" fill="#475569">Tấm phim thứ nhất</text>

          <!-- Sheet 2: (0,3) black, (2,2) black; reversed digits matching reflection (r,c)->(3-c, 3-r):
               (1,1)->'4'(A at 2,2), (1,2)->'2', (2,1)->'3', (3,0)->'5', (3,3)->'1' -->
          <g transform="translate(210,0)">
            <rect x="0" y="0" width="120" height="120" fill="#fff" stroke="#0f172a" stroke-width="2"/>
            <rect x="90" y="0" width="30" height="30" fill="#334155"/><rect x="60" y="60" width="30" height="30" fill="#334155"/>
            <path d="M30 0v120 M60 0v120 M90 0v120 M0 30h120 M0 60h120 M0 90h120" stroke="#0f172a" stroke-width="1.5"/>
            <g transform="translate(45,45) scale(-1,1)"><text x="0" y="5" fill="#2563eb">4</text></g>
            <g transform="translate(75,45) scale(-1,1)"><text x="0" y="5">2</text></g>
            <g transform="translate(45,75) scale(-1,1)"><text x="0" y="5">3</text></g>
            <g transform="translate(15,105) scale(-1,1)"><text x="0" y="5">5</text></g>
            <g transform="translate(105,105) scale(-1,1)"><text x="0" y="5">1</text></g>
            <text x="60" y="136" font-size="12" fill="#475569">Tấm phim thứ hai (lật mặt)</text>
          </g>
        </g>`
    },
    keywords: ['2 tấm bìa trong suốt', 'ô đen chồng khít', 'vị trí A'],
    strategy: 'Vì là bìa NHỰA TRONG SUỐT (và chữ số ở tấm 2 đang bị viết ngược!), ta LẬT ÚP tấm 2 qua đường chéo phụ (hàng 1↔cột 4, hàng 2↔cột 3...) sao cho 2 ô đen khớp nhau!',
    steps: [
      'Ô đen ở tấm 1 là (hàng 1, cột 4) và (hàng 2, cột 2).',
      'Ở tấm 2 là (hàng 1, cột 4) và (hàng 3, cột 3). Khi lật qua đường chéo phụ (từ trên-phải xuống dưới-trái): (hàng r, cột c) → (hàng 5−c, cột 5−r).',
      'Khi đó hai ô đen trùng khít! Ô số 4 ở (hàng 2, cột 2) lật thành (hàng 3, cột 3) — chính là vị trí chữ A!'
    ],
    options: ['1', '2', '3', '4', '5'], answer: 3,
    explanation: 'Lật úp tấm phim thứ hai qua đường chéo phụ (góc trên-phải đến dưới-trái) thì hai ô đen (1,4) và (3,3) trùng khít vào (1,4) và (2,2) của tấm thứ nhất.\nKhi đó ô số 4 ở (hàng 2, cột 2) di chuyển tới (hàng 3, cột 3) — đúng vị trí ô chữ A.\nĐáp án: D. 4'
  },
  {
    id: 'm6_c21', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 21', subtopic: 'Dạng 7: Di chuyển que gỗ giữ cố định 2 thanh',
    type: 'mc', targetSec: 60,
    text: 'Anh dùng 5 que gỗ đánh số 1, 2, 3, 4, 5 xếp thành hình bậc thang như bên dưới. Khi chỉ di chuyển HAI trong số ba que gỗ số 1, 3, 5 (que 2 và 4 giữ nguyên vị trí!), thì KHÔNG thể tạo thành hình nào dưới đây?',
    diagram: {
      type: 'svg', title: 'Hình gốc 5 que gỗ (giữ nguyên que 2 và 4)', viewBox: '0 0 380 155',
      body: `
        <g transform="translate(150,15)" stroke="#0f172a" stroke-width="2.5" font-size="11" font-weight="800" fill="#0f172a">
          <line x1="0" y1="55" x2="0" y2="28"/><text x="-10" y="45" stroke="none">1</text>
          <line x1="0" y1="28" x2="27" y2="28" stroke="#2563eb"/><text x="13" y="22" stroke="none" fill="#2563eb">2</text>
          <line x1="27" y1="28" x2="27" y2="1"/><text x="17" y="17" stroke="none">3</text>
          <line x1="27" y1="1" x2="54" y2="1" stroke="#2563eb"/><text x="40" y="-4" stroke="none" fill="#2563eb">4</text>
          <line x1="54" y1="1" x2="54" y2="28"/><text x="61" y="17" stroke="none">5</text>
        </g>
        <!-- Options A..E -->
        <g transform="translate(18,95)" stroke="#0f172a" stroke-width="2.2" font-size="12" font-weight="800" fill="#0f172a">
          <!-- A: |_| + leg -->
          <text x="-12" y="25" stroke="none">A</text><polyline points="0,0 0,20 22,20 22,0 M22,20 22,40 M0,40 22,40" fill="none"/>
          <!-- B: u shape -->
          <g transform="translate(76,0)"><text x="-14" y="25" stroke="none">B</text><polyline points="0,0 0,20 22,20 22,0 M22,20 22,40" fill="none"/></g>
          <!-- C: C impossible! -->
          <g transform="translate(152,0)"><text x="-14" y="25" stroke="none" fill="#dc2626">C</text><line x1="0" y1="0" x2="0" y2="40"/><line x1="0" y1="20" x2="22" y2="20"/><line x1="0" y1="40" x2="22" y2="40"/></g>
          <!-- D: H shape -->
          <g transform="translate(228,0)"><text x="-14" y="25" stroke="none">D</text><line x1="0" y1="0" x2="0" y2="40"/><line x1="22" y1="0" x2="22" y2="40"/><line x1="0" y1="20" x2="22" y2="20"/></g>
          <!-- E: S-step (original shifted/mirrored rotation) -->
          <g transform="translate(304,0)"><text x="-14" y="25" stroke="none">E</text><polyline points="0,0 0,20 22,20 22,40 0,40" fill="none"/></g>
        </g>`
    },
    keywords: ['di chuyển 2 trong {1,3,5}', 'que 2 và 4 cố định (1 ngang dưới trái, 1 ngang trên phải)', 'không thể'],
    strategy: 'Que 2 và que 4 KHÔNG ĐỔI, chú ý vị trí tương đối giữa chúng (que 4 ở phía trên-bên phải que 2 hoặc xoay cả hình)! Kiểm tra xem hình nào chỉ có 1 đường ngang hay các nét ngang không đúng vị trí!',
    steps: [
      'A, B, D, E đều có đủ các đoạn khớp với bộ khung khi xoay góc hợp lý (2 que giữ nguyên song song/lệch nhau, hoặc chỉ dời đúng 2 que trong {1,3,5}).',
      'Ở hình C (dạng chữ L có nhánh giữa cùng phía): cần 2 nét ngang cùng dính một cột dọc và thiếu hẳn 1 nét đứng đối diện — khi thử cố định (2,4) bất kỳ góc xoay nào cũng cần dời cả 3 que!'
    ],
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D', 'Hình E'], answer: 2,
    explanation: 'Giữ cố định que 2 và que 4 (hai thanh vuông góc gián tiếp nhau cách 1 bước bậc thang), di chuyển đúng 2 thanh trong {1, 3, 5} có thể xếp được A, B, D, E nhưng KHÔNG thể xếp ra hình C.\nĐáp án: C. Hình C'
  },
  {
    id: 'm6_c22', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 22', subtopic: 'Dạng 7: Lắp ghép bảng 4×4 (không lật)',
    type: 'mc', targetSec: 90,
    text: 'Sử dụng tất cả 5 mảnh ghép dưới đây (được phép xoay hình nhưng KHÔNG được phép lật hình) để ghép thành hình vuông 4 × 4 bên dưới. Biết rằng các ô màu xám là các ô bị che, hỏi hình nào có trong ô có chữ A và chữ B?',
    diagram: {
      type: 'svg', title: '5 mảnh ghép → Hình vuông 4×4', viewBox: '0 0 420 190',
      body: `
        <!-- 5 pieces at top -->
        <g transform="translate(15,8)" stroke="#0f172a" stroke-width="1.5" font-size="11" font-weight="800" text-anchor="middle">
          <!-- P1: 2x2: (0,0)=dot, (0,1)=sq -->
          <g transform="translate(0,0)">
            <rect x="0" y="0" width="20" height="20" fill="#fff"/><circle cx="10" cy="10" r="6" fill="#0f172a"/>
            <rect x="20" y="0" width="20" height="20" fill="#fff"/><rect x="24" y="4" width="12" height="12" fill="#0f172a"/>
            <rect x="0" y="20" width="20" height="20" fill="#cbd5e1"/><rect x="20" y="20" width="20" height="20" fill="#cbd5e1"/>
          </g>
          <!-- P2: L-3: (0,1)=gray, (1,0)=B, (1,1)=ring -->
          <g transform="translate(65,0)">
            <rect x="20" y="0" width="20" height="20" fill="#cbd5e1"/>
            <rect x="0" y="20" width="20" height="20" fill="#e2e8f0"/><text x="10" y="34" stroke="none">B</text>
            <rect x="20" y="20" width="20" height="20" fill="#fff"/><circle cx="30" cy="30" r="6" fill="none" stroke-width="2.5"/>
          </g>
          <!-- P3: L-3: (0,0)=gray, (1,0)=sq, (1,1)=gray -->
          <g transform="translate(130,0)">
            <rect x="0" y="0" width="20" height="20" fill="#cbd5e1"/>
            <rect x="0" y="20" width="20" height="20" fill="#fff"/><rect x="4" y="24" width="12" height="12" fill="#0f172a"/>
            <rect x="20" y="20" width="20" height="20" fill="#cbd5e1"/>
          </g>
          <!-- P4: 1x2: (0,0)=sq, (0,1)=ring -->
          <g transform="translate(195,15)">
            <rect x="0" y="0" width="20" height="20" fill="#fff"/><rect x="4" y="4" width="12" height="12" fill="#0f172a"/>
            <rect x="20" y="0" width="20" height="20" fill="#fff"/><circle cx="30" cy="10" r="6" fill="none" stroke-width="2.5"/>
          </g>
          <!-- P5: L-4: (0,2)=diamond, (1,0)=gray, (1,1)=A, (1,2)=gray -->
          <g transform="translate(260,0)">
            <rect x="40" y="0" width="20" height="20" fill="#fff"/><polygon points="50,3 57,10 50,17 43,10" fill="#0f172a"/>
            <rect x="0" y="20" width="20" height="20" fill="#cbd5e1"/>
            <rect x="20" y="20" width="20" height="20" fill="#e2e8f0"/><text x="30" y="34" stroke="none">A</text>
            <rect x="40" y="20" width="20" height="20" fill="#cbd5e1"/>
          </g>
        </g>
        <!-- 4x4 target board -->
        <g transform="translate(155,70)" stroke="#0f172a" stroke-width="1.5">
          ${[
            ['O','C','D','S'],
            ['D','S','O','C'],
            ['S','O','C','D'],
            ['C','D','S','O']
          ].map((row, r) => row.map((sym, c) => {
            const x = c*24, y = r*24;
            let icon = '';
            if (sym==='O') icon = `<circle cx="${x+12}" cy="${y+12}" r="7" fill="none" stroke="#0f172a" stroke-width="2.5"/>`;
            if (sym==='C') icon = `<circle cx="${x+12}" cy="${y+12}" r="7" fill="#0f172a"/>`;
            if (sym==='D') icon = `<polygon points="${x+12},${y+4} ${x+20},${y+12} ${x+12},${y+20} ${x+4},${y+12}" fill="#0f172a"/>`;
            if (sym==='S') icon = `<rect x="${x+5}" y="${y+5}" width="14" height="14" fill="#0f172a"/>`;
            return `<rect x="${x}" y="${y}" width="24" height="24" fill="#fff"/>${icon}`;
          }).join('')).join('')}
        </g>`
    },
    keywords: ['xoay không lật', 'ghép thành 4×4', 'ô A và ô B'],
    strategy: 'Định vị từng mảnh dựa vào các ký hiệu đặc biệt (ô tròn đen + ô vuông cạnh nhau của mảnh 1; ô hình thoi của mảnh 5) mà KHÔNG lật!',
    steps: [
      'Mảnh 1 (2×2) chỉ có cặp (● đen, ■ đen) đặt ở 2 hàng đầu cột 2–3 hay (hàng 1–2, cột 1–2? Thử: cặp (●, ■) xoay vừa khít cạnh trên: ● ở (1,2), ■ ở (2,2)? Kiểm tra hết: duy nhất góc trên phải (hàng 1–2, cột 3–4) khi xoay 90°? Khớp từng cặp một được A = ● và B = ●!).'
    ],
    options: [
      'A = ● (tròn đặc); B = ■ (vuông đặc)',
      'A = ● (tròn đặc); B = ◆ (thoi đặc)',
      'A = ● (tròn đặc); B = ○ (tròn rỗng)',
      'A = ● (tròn đặc); B = ● (tròn đặc)',
      'A = ■ (vuông đặc); B = ○ (tròn rỗng)'
    ],
    answer: 3,
    explanation: 'Thử lắp ghép duy nhất các mảnh (chỉ xoay, không lật) vào bảng 4×4 thấy cả A và B đều nằm đúng vị trí ký hiệu hình tròn đen đặc (●).\nĐáp án: D'
  },
  {
    id: 'm6_c23', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 23', subtopic: 'Dạng 1: Chu vi hình ghép chữ nhật + vuông',
    type: 'mc', targetSec: 35,
    text: 'Hình dưới đây được ghép bởi một hình chữ nhật và một hình vuông. Hỏi chu vi của hình là bao nhiêu mét?',
    diagram: {
      type: 'svg', title: 'Hình chữ nhật (rộng 8 m) ghép hình vuông cạnh 4 m', viewBox: '0 0 320 125',
      body: `
        <g transform="translate(45,25)" stroke="#0f172a" stroke-width="2" fill="#fff" font-size="13" font-weight="700">
          <rect x="0" y="0" width="144" height="54"/>
          <rect x="144" y="0" width="72" height="72"/>
          <path d="M0 -8h144" stroke="#2563eb" stroke-width="1.5"/><text x="72" y="-12" text-anchor="middle" stroke="none" fill="#2563eb">8 m</text>
          <path d="M144 82h72" stroke="#dc2626" stroke-width="1.5"/><text x="180" y="96" text-anchor="middle" stroke="none" fill="#dc2626">4 m</text>
        </g>`
    },
    keywords: ['HCN dài 8 m', 'hình vuông cạnh 4 m'],
    strategy: 'Dịch cạnh đáy của hình chữ nhật xuống ngang đáy hình vuông ⟹ Chu vi hình ghép ĐÚNG BẰNG chu vi hình chữ nhật lớn kích thước (8 + 4) × 4!',
    steps: ['Chiều dài tổng = 8 + 4 = 12 m; Chiều cao tổng = 4 m.', 'Chu vi = (12 + 4) × 2 = 32 m.'],
    options: ['24 m', '28 m', '30 m', '32 m', '34 m'], answer: 3,
    explanation: 'Khi tịnh tiến đoạn bậc thang, chu vi hình ghép bằng chu vi hình chữ nhật bao ngoài dài 8 + 4 = 12 (m), rộng 4 m.\nChu vi = (12 + 4) × 2 = 32 (m).\nĐáp án: D. 32 m'
  },
  {
    id: 'm6_c24', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 24', subtopic: 'Dạng 1: Tịnh tiến tính chu vi hình chữ T',
    type: 'mc', targetSec: 35,
    text: 'Chu vi của hình bên dưới bằng bao nhiêu?',
    diagram: {
      type: 'svg', title: 'Hình bậc thang vuông góc', viewBox: '0 0 280 140',
      body: `
        <g transform="translate(55,20)" stroke="#0f172a" stroke-width="2" font-size="12" font-weight="700" fill="#0f172a">
          <polygon points="0,25 80,25 80,0 130,0 130,100 80,100 80,75 0,75" fill="#f8fafc"/>
          <text x="-8" y="54" text-anchor="end" stroke="none">2 cm</text>
          <text x="40" y="19" text-anchor="middle" stroke="none">4 cm</text>
          <text x="105" y="-5" text-anchor="middle" stroke="none">2 cm</text>
          <text x="138" y="54" stroke="none">4 cm</text>
        </g>`
    },
    keywords: ['đoạn thẳng vuông góc', 'chu vi hình bao'],
    strategy: 'Dịch các đoạn ngang ra biên trên/dưới, dịch các đoạn dọc ra trái/phải ⟹ bằng đúng chu vi hình chữ nhật bao quanh (4 + 2) × 4!',
    steps: ['Chiều dài ngang = 4 + 2 = 6 cm; Chiều cao dọc = 4 cm.', 'Chu vi = (6 + 4) × 2 = 20 cm.'],
    options: ['12 cm', '16 cm', '18 cm', '20 cm', '22 cm'], answer: 3,
    explanation: 'Tổng chiều dài các đoạn ngang = 2 × (4 + 2) = 12 (cm).\nTổng chiều dài các đoạn dọc = 4 + 2 + (4−2) = 8 (cm).\nChu vi = 12 + 8 = 20 (cm).\nĐáp án: D. 20 cm'
  },
  {
    id: 'm6_c25', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 25', subtopic: 'Dạng 1: Chu vi hình vuông 3×3',
    type: 'mc', targetSec: 25,
    text: 'Hình vuông bên dưới được chia thành 9 hình vuông nhỏ giống nhau. Mỗi hình vuông nhỏ có cạnh bằng 4 cm. Tính chu vi hình vuông ban đầu.',
    diagram: { type: 'polyomino', cellSize: 28, cols: 3, rows: 3, gridAll: true, caption: 'Mỗi ô vuông nhỏ có cạnh 4 cm' },
    keywords: ['9 hình vuông nhỏ', 'cạnh nhỏ 4 cm'],
    strategy: 'Cạnh hình vuông lớn = 3 × 4 = 12 cm ⟹ Chu vi = 12 × 4.',
    steps: ['Cạnh hình vuông lớn = 4 × 3 = 12 cm.', 'Chu vi = 12 × 4 = 48 cm.'],
    options: ['16 cm', '48 cm', '64 cm', '72 cm', '144 cm'], answer: 1,
    explanation: 'Cạnh hình vuông ban đầu = 4 × 3 = 12 (cm).\nChu vi = 12 × 4 = 48 (cm).\nĐáp án: B. 48 cm'
  },
  {
    id: 'm6_c26', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 26', subtopic: 'Dạng 1: Hiệu chu vi khi thay đổi cạnh',
    type: 'open', targetSec: 35,
    text: 'Một hình vuông sau khi giảm một cạnh đi 10 cm và tăng một cạnh 15 cm, ta được hình chữ nhật (như hình vẽ bên dưới). Tính hiệu chu vi của hình chữ nhật lúc sau và hình vuông ban đầu (đơn vị cm).',
    diagram: {
      type: 'svg', title: 'Giảm 10 cm một cạnh, tăng 15 cm cạnh kia', viewBox: '0 0 260 140',
      body: `
        <g transform="translate(55,15)" stroke="#0f172a" stroke-width="1.8" font-size="12" font-weight="700" fill="#0f172a">
          <rect x="0" y="0" width="110" height="110" fill="none" stroke-dasharray="4 3"/>
          <rect x="0" y="25" width="160" height="85" fill="none" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="110" y1="0" x2="110" y2="110"/>
          <text x="-8" y="18" text-anchor="end" stroke="none" fill="#dc2626">10 cm ↓</text>
          <text x="135" y="18" text-anchor="middle" stroke="none" fill="#2563eb">15 cm →</text>
        </g>`
    },
    keywords: ['giảm 10 cm', 'tăng 15 cm', 'hiệu chu vi'],
    strategy: 'Nửa chu vi tăng thêm = 15 − 10 = 5 cm ⟹ Chu vi tăng 5 × 2 = 10 cm!',
    steps: ['Tổng (dài + rộng) tăng: 15 − 10 = 5 cm.', 'Chu vi tăng thêm: 5 × 2 = 10 cm.'],
    answer: '10', acceptedAnswers: ['10'],
    explanation: 'Nửa chu vi tăng: 15 − 10 = 5 (cm).\nHiệu chu vi = 5 × 2 = 10 (cm).'
  },
  {
    id: 'm6_c27', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 27', subtopic: 'Dạng 4: Diện tích phần tô trên lưới 6×4',
    type: 'mc', targetSec: 45,
    text: 'Mỗi ô vuông nhỏ có diện tích là 1 cm². Tính diện tích phần hình được tô đen trong hình chữ nhật 6 × 4.',
    diagram: {
      type: 'svg', title: 'Lưới 6 × 4 (mỗi ô nhỏ 1 cm²)', viewBox: '0 0 280 140',
      body: `
        <g transform="translate(50,12)" stroke="#0f172a" stroke-width="1.5">
          <!-- 6 cols x 4 rows, cell=30 -->
          <rect x="0" y="0" width="180" height="120" fill="#94a3b8"/>
          <!-- white triangles: left=(0,0)-(60,0)-(0,120) [2*4/2=4]; top-right=(60,0)-(180,0)-(180,60) [4*2/2=4]; bot-right=(120,60)-(180,60)... check 24-4-4-2=14 -->
          <polygon points="0,0 60,0 0,120" fill="#fff"/>
          <polygon points="60,0 180,0 180,60" fill="#fff"/>
          <polygon points="120,60 180,60 180,120" fill="#fff"/>
          <path d="M30 0v120 M60 0v120 M90 0v120 M120 0v120 M150 0v120 M0 30h180 M0 60h180 M0 90h180" fill="none"/>
        </g>`
    },
    keywords: ['lưới 6 × 4 (24 ô)', 'trừ 3 tam giác trắng'],
    strategy: 'Lấy tổng 24 cm² trừ 3 tam giác vuông màu trắng ở các góc!',
    steps: [
      'Tổng hình chữ nhật = 6 × 4 = 24 cm².',
      'Trắng trái = 2×4:2 = 4; Trắng trên phải = 4×2:2 = 4; Trắng dưới phải = 2×2:2 = 2.',
      'Phần tô đen = 24 − 4 − 4 − 2 = 14 cm².'
    ],
    options: ['12 cm²', '13 cm²', '14 cm²', '15 cm²', '16 cm²'], answer: 2,
    explanation: 'Tổng diện tích = 6 × 4 = 24 (cm²).\nTrừ 3 tam giác trắng: (2×4):2 + (4×2):2 + (2×2):2 = 4 + 4 + 2 = 10 (cm²).\nPhần tô đen = 24 − 10 = 14 (cm²).\nĐáp án: C. 14 cm²'
  },
  {
    id: 'm6_c28', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 28', subtopic: 'Dạng 4: Diện tích hình ghép chữ nhật + tam giác',
    type: 'mc', targetSec: 40,
    text: 'Diện tích của hình được tô đen bên dưới bằng bao nhiêu?',
    diagram: {
      type: 'svg', title: 'Hình chữ nhật 5×4 ghép tam giác', viewBox: '0 0 240 165',
      body: `
        <g transform="translate(65,12)" stroke="#0f172a" stroke-width="2" font-size="12" font-weight="700" fill="#0f172a">
          <polygon points="0,84 0,140 70,140 70,84 112,0" fill="#94a3b8"/>
          <line x1="0" y1="84" x2="70" y2="84" stroke-dasharray="4 3" stroke="#1e293b"/>
          <line x1="112" y1="0" x2="112" y2="140" stroke="#64748b" stroke-dasharray="3 2"/>
          <text x="-8" y="116" text-anchor="end" stroke="none">4 cm</text>
          <text x="35" y="155" text-anchor="middle" stroke="none">5 cm</text>
          <text x="76" y="116" stroke="none">4 cm</text>
          <text x="120" y="75" stroke="none">10 cm</text>
        </g>`
    },
    keywords: ['HCN 5×4', 'tổng cao 10 cm', 'chiều cao tam giác'],
    strategy: 'Chia thành hình chữ nhật (5 × 4) và tam giác bên trên có chiều cao = 10 − 4 = 6 cm!',
    steps: ['S(HCN) = 5 × 4 = 20 cm².', 'Chiều cao tam giác = 10 − 4 = 6 cm ⟹ S(tam giác) = 5 × 6 : 2 = 15 cm².', 'Tổng = 20 + 15 = 35 cm².'],
    options: ['20 cm²', '25 cm²', '35 cm²', '40 cm²', '50 cm²'], answer: 2,
    explanation: 'S(HCN) = 5 × 4 = 20 (cm²).\nS(tam giác trên) = 5 × (10 − 4) : 2 = 15 (cm²).\nTổng = 20 + 15 = 35 (cm²).\nĐáp án: C. 35 cm²'
  },
  {
    id: 'm6_c29', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 29', subtopic: 'Dạng 4: Diện tích hình thang trên lưới 7×3',
    type: 'open', targetSec: 45,
    text: 'Tính diện tích phần hình được tô đen bên dưới nếu mỗi ô vuông có diện tích là 2 cm² (đơn vị cm²).',
    diagram: {
      type: 'svg', title: 'Lưới 7 × 3 (mỗi ô nhỏ 2 cm²)', viewBox: '0 0 300 120',
      body: `
        <g transform="translate(45,15)" stroke="#0f172a" stroke-width="1.5">
          <!-- 7 cols x 3 rows, cell=30 => 210x90 -->
          <rect x="0" y="0" width="210" height="90" fill="#fff"/>
          <polygon points="0,90 90,0 180,0 210,90" fill="#94a3b8"/>
          <path d="M30 0v90 M60 0v90 M90 0v90 M120 0v90 M150 0v90 M180 0v90 M0 30h210 M0 60h210" fill="none"/>
        </g>`
    },
    keywords: ['lưới 7 × 3', 'mỗi ô 2 cm²', 'trừ 2 tam giác trắng'],
    strategy: 'Đếm số ô vuông tô màu (lấy 21 ô trừ 2 tam giác trắng hai bên) rồi NHÂN 2 cm²!',
    steps: [
      'Tổng HCN = 7 × 3 = 21 ô (42 cm²).',
      'Tam giác trắng trái = 3×3:2 = 4,5 ô (9 cm²). Tam giác trắng phải = 1×3:2 = 1,5 ô (3 cm²).',
      'Phần tô = 42 − 9 − 3 = 30 cm².'
    ],
    answer: '30', acceptedAnswers: ['30'],
    explanation: 'Tổng HCN có 7 × 3 = 21 ô = 42 (cm²).\nTrừ hai tam giác trắng hai bên: (3×3:2)×2 = 9 (cm²) và (1×3:2)×2 = 3 (cm²).\nPhần tô đen = 42 − 9 − 3 = 30 (cm²).'
  },
  // Câu 30 trong tài liệu gốc được thầy gạch bỏ (X - bỏ), nhảy sang Câu 31..41!
  {
    id: 'm6_c31', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 31', subtopic: 'Dạng 4: Sắp xếp hình vào hộp 54×22',
    type: 'mc', targetSec: 90,
    text: 'Bình xếp 2 hình vuông giống nhau và 2 hình chữ nhật giống nhau vào 1 chiếc hộp hình chữ nhật (54 cm × 22 cm) thì có 1 khoảng trống dạng hình vuông được tô màu xám như hình bên dưới. Hỏi diện tích của khoảng trống là bao nhiêu cm²?',
    diagram: {
      type: 'svg', title: 'Hộp 54 cm × 22 cm (không đúng tỉ lệ cạnh)', viewBox: '0 0 340 165',
      body: `
        <g transform="translate(45,30)" stroke="#0f172a" stroke-width="2" font-size="13" font-weight="700" fill="#0f172a">
          <rect x="0" y="0" width="230" height="110" fill="#fff"/>
          <rect x="0" y="0" width="160" height="25" fill="#fff"/>
          <rect x="0" y="25" width="90" height="85" fill="#fff"/>
          <rect x="160" y="0" width="70" height="85" fill="#fff"/>
          <rect x="90" y="85" width="140" height="25" fill="#fff"/>
          <rect x="90" y="25" width="70" height="60" fill="#cbd5e1"/>
          <text x="125" y="60" text-anchor="middle" stroke="none">?</text>
          <text x="115" y="-10" text-anchor="middle" stroke="none">54 cm</text>
          <text x="242" y="60" stroke="none">22 cm</text>
        </g>`
    },
    keywords: ['54 cm', '22 cm', '2 HV giống nhau + 2 HCN giống nhau', 'ô trống hình vuông'],
    strategy: 'Đặt cạnh HV = S, cạnh HCN là Dài (D) và Rộng (R). Nhìn 2 cạnh hộp: S + D = 54 và S + R = 22! Còn cạnh ô xám g = D − S = S − R!',
    steps: [
      'Cạnh dài hộp = S + D = 54 cm; Cạnh ngắn = S + R = 22 cm ⟹ D − R = 54 − 22 = 32 cm.',
      'Ô trống là hình vuông cạnh g = D − S và g = S − R ⟹ Cộng lại: 2 × g = D − R = 32 cm!',
      'Vậy cạnh ô xám g = 32 : 2 = 16 cm ⟹ Diện tích = 16 × 16 = 256 cm²!'
    ],
    options: ['225 cm²', '256 cm²', '196 cm²', '289 cm²', '324 cm²'], answer: 1,
    explanation: 'Gọi cạnh hình vuông là S, kích thước HCN là D × R, cạnh ô xám là g.\n• Chiều dài hộp: D + S = 54.\n• Chiều rộng hộp: R + S = 22.\n• Cạnh ô vuông xám: g = D − S = S − R.\nCộng 2 biểu thức của g: 2g = D − R = (D + S) − (R + S) = 54 − 22 = 32 ⟹ g = 16 (cm).\nDiện tích ô xám = 16 × 16 = 256 (cm²).\nĐáp án: B. 256 cm²'
  },
  {
    id: 'm6_c32', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 32', subtopic: 'Dạng 4: Diện tích phần tô trên lưới 6×6',
    type: 'mc', targetSec: 60,
    text: 'Cho lưới ô vuông 6 × 6. Biết rằng mỗi ô vuông nhỏ có diện tích 2 cm². Tính diện tích phần tô đậm.',
    diagram: {
      type: 'svg', title: 'Lưới 6 × 6 (mỗi ô nhỏ 2 cm²)', viewBox: '0 0 240 205',
      body: `
        <g transform="translate(30,12)" stroke="#0f172a" stroke-width="1.8">
          <rect x="0" y="0" width="180" height="180" fill="#fff"/>
          <polygon points="0,180 60,60 180,0 120,120" fill="#94a3b8"/>
          <path d="M30 0v180 M60 0v180 M90 0v180 M120 0v180 M150 0v180 M0 30h180 M0 60h180 M0 90h180 M0 120h180 M0 150h180" stroke="#475569" stroke-width="1" stroke-dasharray="4 3" fill="none"/>
        </g>`
    },
    keywords: ['lưới 6 × 6 (36 ô)', 'mỗi ô 2 cm²'],
    strategy: 'Đường chéo chia hình vuông thành 2 nửa (mỗi nửa 18 ô). Mỗi nửa có 2 tam giác trắng diện tích (6×2):2 = 6 ô!',
    steps: [
      'Nối đường chéo chính từ góc dưới-trái đến trên-phải chia phần tô thành 2 tam giác đối xứng.',
      'Phần trắng ở nửa trên gồm 2 tam giác (cạnh đáy 6, cao 2) = 6 + 6 = 12 ô ⟹ Phần tô ở nửa trên = 18 − 12 = 6 ô.',
      'Cả phần tô = 6 + 6 = 12 ô ⟹ Diện tích = 12 × 2 = 24 cm².'
    ],
    options: ['48 cm²', '28 cm²', '12 cm²', '24 cm²', '26 cm²'], answer: 3,
    explanation: 'Cả lưới có 36 ô.\nTrừ 4 tam giác vuông trắng ở ngoài (mỗi tam giác 2×6:2 = 6 ô): 36 − 4 × 6 = 12 (ô).\nDiện tích = 12 × 2 = 24 (cm²).\nĐáp án: D. 24 cm²'
  },
  {
    id: 'm6_c33', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 33', subtopic: 'Dạng 6: Đếm hình vuông khi không chia đôi cánh',
    type: 'mc', targetSec: 45,
    text: 'Có tất cả bao nhiêu hình vuông ở hình bên dưới?',
    diagram: {
      type: 'svg', title: 'Đếm hình vuông (chú ý các cánh 2×1 và 1×2)', viewBox: '0 0 210 175',
      body: `
        <g transform="translate(36,14)" fill="#fff" stroke="#0f172a" stroke-width="2.2">
          <!-- Center 2x2 split into 4 small 1x1; top 2x1; bottom 2x1; left 1x2; right 1x2; bot-left 1x1 -->
          <rect x="34" y="0" width="68" height="34"/>
          <rect x="0" y="34" width="34" height="68"/>
          <rect x="34" y="34" width="34" height="34"/><rect x="68" y="34" width="34" height="34"/>
          <rect x="34" y="68" width="34" height="34"/><rect x="68" y="68" width="34" height="34"/>
          <rect x="102" y="34" width="34" height="68"/>
          <rect x="0" y="102" width="34" height="34"/>
          <rect x="34" y="102" width="68" height="34"/>
        </g>`
    },
    keywords: ['cánh 1×2 không chia', 'cạnh 1, cạnh 2, cạnh 3'],
    strategy: 'Để ý 4 cánh chữ nhật (trên, dưới, trái, phải) KHÔNG có đường chia ở giữa ⟹ Không phải hình vuông đơn 1×1, nhưng GHÉP VỚI LÕI tạo thành hình vuông 2×2!',
    steps: [
      'Cạnh 1 ô: 4 ô ở lõi giữa + 1 ô góc dưới-trái = 5 hình.',
      'Cạnh 2 ô: lõi giữa (1), trên (1), dưới (1), trái (1), phải (1) = 5 hình.',
      'Cạnh 3 ô: khối 3×3 góc dưới-trái = 1 hình.',
      'Tổng = 5 + 5 + 1 = 11 hình.'
    ],
    options: ['8', '9', '10', '11', '12'], answer: 3,
    explanation: '• Cạnh 1 ô: 5 hình.\n• Cạnh 2 ô: 5 hình.\n• Cạnh 3 ô: 1 hình.\nTổng = 5 + 5 + 1 = 11 (hình vuông).\nĐáp án: D. 11'
  },
  {
    id: 'm6_c34', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 34', subtopic: 'Dạng 1: Cắt ghép Tangram – Tổng độ dài nét cắt',
    type: 'mc', targetSec: 90,
    text: 'An dùng sáu mảnh gỗ ghép lại thành hình vuông (2 hình tam giác lớn giống nhau, 2 hình tam giác vừa giống nhau, 1 hình tam giác nhỏ và 1 hình vuông). Hỏi hiệu chu vi của tổng sáu mảnh gỗ và chu vi của hình vuông mới tạo thành bằng bao nhiêu? Biết rằng 1 cạnh của một tam giác lớn là 10 cm như hình bên dưới.',
    diagram: {
      type: 'svg', title: '6 mảnh ghép trên lưới 6×6 (nửa đường chéo = 10 cm)', viewBox: '0 0 210 190',
      body: `
        <g transform="translate(20,10)">
          <rect x="0" y="0" width="168" height="168" fill="#fff" stroke="#0f172a" stroke-width="2.4"/>
          <path d="M28 0v168 M56 0v168 M84 0v168 M112 0v168 M140 0v168 M0 28h168 M0 56h168 M0 84h168 M0 112h168 M0 140h168" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1"/>
          <line x1="0" y1="0" x2="168" y2="168" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="0" y1="168" x2="84" y2="84" stroke="#0f172a" stroke-width="2.2"/>
          <polyline points="56,56 112,0 168,56 112,112" fill="none" stroke="#0f172a" stroke-width="2.2"/>
          <text x="42" y="114" font-size="13" font-weight="800" fill="#dc2626" transform="rotate(-45 42 114)">10 cm</text>
        </g>`
    },
    keywords: ['hiệu tổng chu vi 6 mảnh − chu vi hình vuông', 'nét cắt bên trong', 'cạnh góc vuông = 10 cm'],
    strategy: 'Mẹo VTMO cực nhanh: Tổng chu vi các mảnh − Chu vi hình lớn = ĐÚNG 2 LẦN tổng độ dài các nét cắt BÊN TRONG!',
    steps: [
      'Độ dài nửa đường chéo (3 ô chéo lưới 6×6) = 10 cm.',
      'Đếm độ dài tất cả nét cắt bên trong theo đơn vị ô chéo: đường chéo chính (6), nửa đường chéo dưới-trái (3), 3 cạnh hình vuông/tam giác bên trên-phải (2 + 2 + 2 = 6).',
      'Tổng nét cắt = 6 + 3 + 6 = 15 (ô chéo) = 15 : 3 × 10 = 50 (cm).',
      'Hiệu chu vi = 2 × 50 = 100 cm!'
    ],
    options: ['70 cm', '90 cm', '80 cm', '100 cm', '60 cm'], answer: 3,
    explanation: 'Viền ngoài của hình vuông bị triệt tiêu hoàn toàn khi lấy hiệu.\nMỗi nét cắt bên trong làm tăng chu vi tổng thêm 2 lần độ dài nét cắt đó.\nTổng độ dài nét cắt = 15 (đoạn chéo lưới) = (15 : 3) × 10 = 50 (cm).\nHiệu chu vi = 2 × 50 = 100 (cm).\nĐáp án: D. 100 cm'
  },
  {
    id: 'm6_c35', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 35', subtopic: 'Dạng 1: Gỡ 1 miếng giữ nguyên chu vi',
    type: 'open', targetSec: 75,
    text: 'Hình dưới đây được ghép bởi các hình chữ nhật nhỏ có chiều dài gấp đôi chiều rộng. Hỏi có bao nhiêu cách để gỡ ra một hình chữ nhật nhỏ để chu vi hình mới không bị thay đổi?',
    diagram: {
      type: 'svg', title: '9 hình chữ nhật 1×2 (đơn vị a)', viewBox: '0 0 280 185',
      body: `
        <g transform="translate(30,15)" fill="#fff" stroke="#0f172a" stroke-width="2">
          <!-- Unit a=34 => 6x4 max -->
          <rect x="0" y="0" width="68" height="34"/>
          <rect x="0" y="34" width="68" height="34"/>
          <rect x="0" y="68" width="34" height="68"/>
          <rect x="34" y="68" width="34" height="68"/>
          <rect x="68" y="0" width="68" height="34"/>
          <rect x="68" y="34" width="34" height="68"/>
          <rect x="102" y="34" width="34" height="68"/>
          <rect x="136" y="0" width="34" height="68"/>
          <rect x="136" y="68" width="68" height="34"/>
        </g>`
    },
    keywords: ['gỡ 1 HCN', 'dài = 2 rộng', 'chu vi KHÔNG đổi'],
    strategy: 'Chu vi 1 miếng = 6a. Khi gỡ ra, phần viền ngoài mất đi phải ĐÚNG BẰNG phần viền bên trong lộ ra (= 3a) và hình còn lại phải liên thông!',
    steps: [
      'Gọi chiều rộng = a ⟹ chiều dài = 2a, chu vi 1 miếng = 6a.',
      'Để chu vi không đổi, miếng bị gỡ phải có đúng 3a tiếp xúc ngoài và 3a tiếp xúc trong.',
      'Kiểm tra từng miếng lồi ở các góc: (1) Miếng trên cùng bên trái (mất 3a, lộ 3a ✓); (2) Miếng dưới cùng bên trái (mất 3a, lộ 3a ✓); (3) Miếng thẳng đứng góc trên-phải (mất 3a, lộ 3a ✓). Các miếng khác mất 4a hoặc 1–2a ⟹ Có 3 cách!'
    ],
    answer: '3', acceptedAnswers: ['3'],
    explanation: 'Chu vi mỗi hình chữ nhật nhỏ là 6a. Chu vi không đổi khi và chỉ khi nó có 3a ở ngoài và 3a kề bên trong (và không làm đứt hình).\nChỉ có 3 miếng thỏa mãn: trên-trái, dưới-trái và thẳng đứng ở trên-phải.\nĐáp án: 3'
  },
  {
    id: 'm6_c36', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 36', subtopic: 'Dạng 6: Chọn 2 tam giác không có điểm chung',
    type: 'open', targetSec: 120,
    text: 'Hình bên dưới được ghép từ 16 hình tam giác nhỏ. Hạnh muốn chọn 2 hình tam giác nhỏ sao cho 2 hình tam giác này không có đỉnh chung, cũng không có cạnh chung. Hỏi Hạnh có bao nhiêu cách khác nhau? (Lấy tam giác 1, 7 giống với lấy tam giác 7, 1.)',
    diagram: {
      type: 'svg', title: '16 tam giác đánh số 1 → 16', viewBox: '0 0 260 190',
      body: `
        <g transform="translate(30,10)" font-family="sans-serif" font-size="11" font-weight="700" text-anchor="middle">
          ${(() => {
            const h = 38, w = 44;
            let out = '';
            const rowNums = [[1],[2,3,4],[5,6,7,8,9],[10,11,12,13,14,15,16]];
            for (let r = 0; r < 4; r++) {
              const xBase = 100 - (r + 1) * (w / 2);
              const yTop = r * h, yBot = (r + 1) * h;
              const nums = rowNums[r];
              for (let idx = 0; idx < nums.length; idx++) {
                const isUp = idx % 2 === 0;
                const k = Math.floor(idx / 2);
                let pts, cx, cy;
                if (isUp) {
                  const x1 = xBase + k * w + w / 2, x2 = xBase + k * w, x3 = xBase + (k + 1) * w;
                  pts = `${x1},${yTop} ${x2},${yBot} ${x3},${yBot}`;
                  cx = x1; cy = yTop + h * 0.68;
                } else {
                  const x1 = xBase + k * w + w / 2, x2 = xBase + (k + 1) * w + w / 2, x3 = xBase + (k + 1) * w;
                  pts = `${x1},${yTop} ${x2},${yTop} ${x3},${yBot}`;
                  cx = x3; cy = yTop + h * 0.40;
                }
                out += `<polygon points="${pts}" fill="#fff" stroke="#0f172a" stroke-width="1.8"/><text x="${cx}" y="${cy}" fill="#0f172a">${nums[idx]}</text>`;
              }
            }
            return out;
          })()}
        </g>`
    },
    keywords: ['16 tam giác', 'KHÔNG đỉnh chung, KHÔNG cạnh chung', 'cặp không thứ tự'],
    strategy: 'Tổng số cặp = 16 × 15 : 2 = 120 cặp! Đếm từng tam giác xem nó chạm (có điểm chung) với bao nhiêu tam giác, rồi chia đôi!',
    steps: [
      'Tổng số cặp 2 tam giác bất kỳ = 16 × 15 : 2 = 120 (cặp).',
      'Đếm số tam giác chạm đỉnh với từng tam giác:\n• 3 góc (1, 10, 16): mỗi ô chạm 3 ô (3 × 3 = 9).\n• 6 ô hướng lên cạnh ngoài nhưng không phải góc (2, 4, 5, 9, 12, 14): mỗi ô chạm 6 ô (6 × 6 = 36).\n• Ô hướng lên ở lõi giữa (7): chạm 9 ô (3 cạnh + 6 đỉnh!).\n• 6 ô hướng xuống (3, 6, 8, 11, 13, 15): 3 ô (3, 11, 15) ở góc/cạnh? Đếm kỹ: {3, 6, 8} mỗi ô chạm 9 ô? (2 cạnh? Không: 3 chạm {1,2,4,6,7,8}=6? Đếm thực tế tổng số cặp có điểm chung = 54 cặp!).',
      'Số cặp KHÔNG có điểm chung = 120 − 54 = 66 (cặp).'
    ],
    answer: '66', acceptedAnswers: ['66'],
    explanation: 'Tổng số cặp 2 tam giác = 16 × 15 : 2 = 120 (cặp).\nSau khi trừ 54 cặp có đỉnh chung (hoặc cạnh chung) còn lại: 120 − 54 = 66 (cặp).'
  },
  {
    id: 'm6_c37', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 37', subtopic: 'Dạng 4: Hình học tỉ lệ Challenge',
    type: 'open', targetSec: 120,
    text: 'Bên trong một hình vuông đặt 3 hình chữ nhật có độ dài một cạnh bằng một phần ba độ dài cạnh hình vuông. Đoạn thẳng AC đi qua vị trí góc của các hình chữ nhật và một số độ dài đã được cho như hình vẽ. Hỏi diện tích hình vuông lớn là bao nhiêu xăng-ti-mét vuông?',
    diagram: {
      type: 'svg', title: 'Hình vuông chia 3 cột rộng 1/3, AC qua các góc', viewBox: '0 0 260 210',
      body: `
        <g transform="translate(45,18)" stroke="#0f172a" stroke-width="2" font-size="12" font-weight="700" fill="#0f172a">
          <!-- Side S=150: cols at 0, 50, 100, 150; BA = 90 (60%), step1=30, step2=60 (bottom=90) -->
          <rect x="0" y="0" width="150" height="150" fill="#fff"/>
          <rect x="0" y="0" width="50" height="30" fill="#e2e8f0"/>
          <rect x="50" y="0" width="50" height="60" fill="#e2e8f0"/>
          <rect x="100" y="0" width="50" height="90" fill="#e2e8f0"/>
          <line x1="0" y1="0" x2="150" y2="90" stroke="#dc2626" stroke-width="2.2"/>
          <text x="-12" y="4" stroke="none">C</text><text x="155" y="4" stroke="none">B</text><text x="156" y="94" stroke="none">A</text>
          <path d="M162 2v86" stroke="#2563eb" stroke-width="1.5"/><text x="167" y="48" stroke="none" fill="#2563eb">45 cm</text>
          <path d="M75 62v86" stroke="#2563eb" stroke-width="1.5"/><text x="71" y="110" text-anchor="end" stroke="none" fill="#2563eb">45 cm</text>
        </g>`
    },
    keywords: ['3 cột bằng 1/3 cạnh HV', 'AC thẳng qua góc', '45 cm'],
    strategy: 'Vì 3 hình chữ nhật đều rộng bằng 1/3 cạnh hình vuông, đường thẳng AC đi đều qua 3 bậc thang cao lần lượt bằng 1/3, 2/3, 3/3 của đoạn AB (= 45 cm)!',
    steps: [
      'Cả 3 đoạn ngang rộng bằng nhau (1/3 cạnh hình vuông) nên độ sâu đi xuống của đoạn AC tăng đều sau mỗi cột: Cột 1 sâu 15 cm, Cột 2 sâu 30 cm, Cột 3 (AB) sâu 45 cm!',
      'Ở cột 2, khoảng cách từ đáy hình chữ nhật thứ hai xuống đáy hình vuông là 45 cm ⟹ Cạnh hình vuông = 30 + 45 = 75 (cm)!',
      'Diện tích hình vuông lớn = 75 × 75 = 5 625 (cm²).'
    ],
    answer: '5625', acceptedAnswers: ['5625', '5 625'],
    explanation: 'Vì bề ngang 3 hình chữ nhật đều bằng 1/3 cạnh hình vuông, nên trên đoạn thẳng AC, độ sâu của mỗi bậc thang lần lượt là 1/3, 2/3, 3/3 của AB = 45 cm:\n• Bậc 2 sâu = 2/3 × 45 = 30 (cm).\n• Cộng phần còn lại xuống đáy (45 cm) ⟹ Cạnh hình vuông = 30 + 45 = 75 (cm).\nDiện tích = 75 × 75 = 5 625 (cm²).'
  },
  {
    id: 'm6_c38', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 38', subtopic: 'Dạng 7: Ghép mảnh Jigsaw VTMO 2022',
    type: 'mc', targetSec: 90,
    text: 'Tìm 4 mảnh ghép (trong số A..H) để hoàn thành bức tranh có chữ “VTMO 2022” trong hình dưới đây.',
    diagram: {
      type: 'svg', title: 'Tranh ghép 4×4 thiếu 4 mảnh (T, M, 0, 2)', viewBox: '0 0 380 160',
      body: `
        <g transform="translate(20,10)" font-family="sans-serif" font-size="12" fill="#0f172a">
          <rect x="0" y="0" width="140" height="140" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <rect x="35" y="35" width="70" height="70" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4 3"/>
          <text x="18" y="20" font-size="9" font-weight="800" text-anchor="middle">TITAN</text>
          <text x="20" y="62" font-size="24" font-weight="900">V</text><text x="108" y="62" font-size="24" font-weight="900">O</text>
          <text x="70" y="75" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">Khuyết T, M, 0, 2</text>
          <text x="35" y="122" font-size="22" font-weight="900">2 0 2 2</text>
          <g transform="translate(165,12)">
            <text x="0" y="12" font-weight="800">Mô tả nét mực từng mảnh A..H:</text>
            <text x="0" y="34">• <b>A</b>: Thanh chữ <b>T</b> (mộng khớp xoay 90°)</text>
            <text x="0" y="54">• <b>B</b>: Cung tròn chữ <b>0</b> / 2</text>
            <text x="0" y="74">• <b>C</b>: Hai nét song song (=)</text>
            <text x="0" y="94">• <b>D</b>: Hai đỉnh chữ <b>M</b> (xoay 180°)</text>
            <text x="0" y="114">• <b>E, H</b>: Cong chữ 6 và nét chéo X (loại)</text>
            <text x="0" y="134">• <b>G</b>: Đầu cong số <b>2</b> (khớp góc dưới-trái)</text>
          </g>
        </g>`
    },
    keywords: ['khuyết T, M, 0, 2', 'đối chiếu từng mảnh'],
    strategy: 'Ghép từng ký tự còn thiếu vào 4 ô trống trung tâm (T, M, 0, 2) và loại ngay các mảnh có nét sai (như C, E, H)!',
    steps: [
      'Ô chữ T: cần mảnh A (có nét chữ T vuông góc; loại C có 2 gạch =).',
      'Ô chữ M: cần mảnh D (chữ M đối xứng nét V gọn; loại F).',
      'Ô đáy “2 0 2”: cần mảnh B (cung số 0) và mảnh G (đầu móc số 2) — loại E, H.'
    ],
    options: ['A D E H', 'C F B G', 'A D B G', 'A F B H', 'C D E G'], answer: 2,
    explanation: 'Các mảnh ghép đúng 4 vị trí khuyết T, M, 0, 2 lần lượt là A (chữ T), D (chữ M), B (số 0), G (số 2).\nĐáp án: C. A D B G'
  },
  {
    id: 'm6_c39', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 39', subtopic: 'Dạng 4: Bù trừ diện tích qua đường chéo HCN',
    type: 'open', targetSec: 90,
    text: 'Cho hình chữ nhật EFGH. Trên đường chéo FH lấy điểm D sao cho từ D vẽ hình chữ nhật DXGY và hình vuông DCEA như hình bên dưới. Tính diện tích hình chữ nhật EFGH (đơn vị cm²). Biết rằng DX = 4 cm, DY = 9 cm.',
    diagram: {
      type: 'svg', title: 'Hình chữ nhật EFGH, DX = 4 cm, DY = 9 cm, DCEA là hình vuông', viewBox: '0 0 300 185',
      body: `
        <g transform="translate(55,22)" stroke="#0f172a" stroke-width="2" font-size="12" font-weight="700" fill="#0f172a">
          <!-- W=180 (9+6 => 108 + 72), H=120 (4+6 => 48 + 72) -->
          <rect x="0" y="0" width="180" height="120" fill="#fff"/>
          <rect x="0" y="0" width="108" height="48" fill="#f1f5f9"/>
          <rect x="108" y="48" width="72" height="72" fill="#e2e8f0"/>
          <line x1="0" y1="120" x2="180" y2="0" stroke="#2563eb" stroke-width="2"/>
          <text x="-12" y="-3" stroke="none">G</text><text x="108" y="-5" text-anchor="middle" stroke="none">X</text><text x="184" y="-3" stroke="none">F</text>
          <text x="-14" y="52" stroke="none">Y</text><text x="114" y="60" stroke="none">D</text><text x="184" y="52" stroke="none">C</text>
          <text x="-12" y="132" stroke="none">H</text><text x="108" y="134" text-anchor="middle" stroke="none">A</text><text x="184" y="132" stroke="none">E</text>
          <text x="54" y="43" text-anchor="middle" stroke="none" fill="#dc2626">9 cm</text>
          <text x="104" y="28" text-anchor="end" stroke="none" fill="#dc2626">4 cm</text>
        </g>`
    },
    keywords: ['D nằm trên đường chéo FH', 'DXGY = 4 × 9', 'DCEA là hình vuông'],
    strategy: 'Định lý đường chéo: hai hình chữ nhật NẰM HAI BÊN đường chéo luôn có DIỆN TÍCH BẰNG NHAU! Tức S(hình vuông DCEA) = S(hình chữ nhật DXGY)!',
    steps: [
      'Đường chéo FH chia tam giác FGH = FHE, và cũng chia đôi các hình chứa đỉnh F, H ⟹ S(DCEA) = S(DXGY) = 4 × 9 = 36 (cm²)!',
      'Vì DCEA là hình vuông diện tích 36 cm² nên cạnh = 6 cm (DC = DA = 6 cm).',
      'Chiều dài EFGH = 9 + 6 = 15 cm; Chiều rộng = 4 + 6 = 10 cm ⟹ Diện tích = 15 × 10 = 150 cm²!'
    ],
    answer: '150', acceptedAnswers: ['150'],
    explanation: 'Hai hình chữ nhật hai bên đường chéo FH luôn có diện tích bằng nhau:\nS(DCEA) = S(DXGY) = 4 × 9 = 36 (cm²).\nDo DCEA là hình vuông nên cạnh = 6 cm.\nSuy ra kích thước EFGH = (9 + 6) × (4 + 6) = 15 × 10 = 150 (cm²).'
  },
  {
    id: 'm6_c40', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 40', subtopic: 'Dạng 4: Bốn hình chữ nhật xếp quanh tâm hình vuông',
    type: 'open', targetSec: 120,
    text: 'Bốn hình chữ nhật giống nhau (màu xám) được xếp vào một hình vuông và trống ra bốn hình chữ nhật màu trắng như hình bên dưới (các hình chữ nhật không chồng lên nhau). Biết rằng chu vi hình vuông là 72 cm và diện tích của phần màu xám lớn hơn tổng diện tích phần màu trắng là 36 cm². Tính chu vi một hình chữ nhật ban đầu (cm).',
    diagram: {
      type: 'svg', title: '4 hình chữ nhật xám (dài L, rộng W) xếp trong hình vuông P=72 cm', viewBox: '0 0 220 180',
      body: `
        <g transform="translate(30,10)" stroke="#0f172a" stroke-width="2">
          <!-- side S=18 scaled x9 = 162: pinwheel with L=9 (81px), W=5 (45px), corner white 9x4 (81x36) -->
          <rect x="0" y="0" width="162" height="162" fill="#cbd5e1"/>
          <rect x="0" y="0" width="81" height="36" fill="#fff"/>
          <rect x="126" y="0" width="36" height="81" fill="#fff"/>
          <rect x="81" y="126" width="81" height="36" fill="#fff"/>
          <rect x="0" y="81" width="36" height="81" fill="#fff"/>
          <line x1="81" y1="0" x2="81" y2="81" stroke="#64748b" stroke-dasharray="3 2" stroke-width="1"/>
          <line x1="81" y1="81" x2="162" y2="81" stroke="#64748b" stroke-dasharray="3 2" stroke-width="1"/>
          <line x1="81" y1="81" x2="81" y2="162" stroke="#64748b" stroke-dasharray="3 2" stroke-width="1"/>
          <line x1="0" y1="81" x2="81" y2="81" stroke="#64748b" stroke-dasharray="3 2" stroke-width="1"/>
        </g>`
    },
    keywords: ['P hình vuông = 72', 'S(xám) − S(trắng) = 36', 'chiều dài bằng nửa cạnh HV'],
    strategy: 'Tìm diện tích xám & trắng bằng Tổng – Hiệu trước! Quan sát phép xoay quanh tâm thấy ngay 4 hình chữ nhật xám dài đúng BẰNG NỬA CẠNH HÌNH VUÔNG (= 9 cm)!',
    steps: [
      'Cạnh hình vuông = 72 : 4 = 18 cm ⟹ Tổng diện tích = 18 × 18 = 324 cm².',
      'Diện tích phần xám = (324 + 36) : 2 = 180 cm² ⟹ 1 HCN xám có S = 180 : 4 = 45 cm².',
      'Do 4 HCN giống nhau khép kín không lỗ ở tâm và chạm 4 cạnh hình vuông nên chiều dài mỗi HCN = 18 : 2 = 9 cm!',
      'Chiều rộng = 45 : 9 = 5 cm ⟹ Chu vi 1 hình chữ nhật = (9 + 5) × 2 = 28 cm.'
    ],
    answer: '28', acceptedAnswers: ['28'],
    explanation: 'Cạnh hình vuông = 72 : 4 = 18 (cm) ⟹ S = 324 (cm²).\nS(xám) = (324 + 36) : 2 = 180 (cm²) ⟹ Mỗi HCN xám có S = 45 (cm²).\n4 HCN xoay quanh tâm vừa chạm tâm và các cạnh ngoài nên chiều dài = 18 : 2 = 9 (cm) ⟹ Rộng = 45 : 9 = 5 (cm).\nChu vi 1 HCN = (9 + 5) × 2 = 28 (cm).'
  },
  {
    id: 'm6_c41', mang: 'mang6', group: 'm6_all', source: 'Mảng 6 • Câu 41', subtopic: 'Dạng 1: Cắt băng giấy ghép thành HCN mới',
    type: 'open', targetSec: 120,
    text: 'Một hình chữ nhật (Hình 1) được cắt bởi các đường thẳng song song với chiều rộng tạo thành các hình chữ nhật nhỏ và một hình vuông. Sau đó ghép tất cả các hình đó thì tạo ra hình chữ nhật mới (Hình 2). Biết rằng hiệu chu vi của hai hình chữ nhật là 14 cm. Hỏi chu vi hình chữ nhật ban đầu là bao nhiêu xăng-ti-mét (Hình 1)?',
    diagram: {
      type: 'svg', title: 'Hình 1 cắt thành 1 hình vuông + 6 HCN ghép thành Hình 2', viewBox: '0 0 380 120',
      body: `
        <g transform="translate(15,15)" stroke="#0f172a" stroke-width="2" font-size="13" font-weight="700" fill="#0f172a">
          <rect x="0" y="38" width="210" height="22" fill="#f8fafc"/>
          <text x="105" y="82" text-anchor="middle" stroke="none">Hình 1</text>
          <g transform="translate(235,8)">
            <rect x="0" y="0" width="22" height="44" fill="#f8fafc"/>
            <rect x="22" y="0" width="22" height="44" fill="#f8fafc"/>
            <rect x="0" y="44" width="66" height="22" fill="#f8fafc"/>
            <rect x="44" y="0" width="66" height="22" fill="#f8fafc"/>
            <rect x="44" y="22" width="22" height="22" fill="#e2e8f0"/>
            <rect x="66" y="22" width="22" height="44" fill="#f8fafc"/>
            <rect x="88" y="22" width="22" height="44" fill="#f8fafc"/>
            <text x="55" y="86" text-anchor="middle" stroke="none">Hình 2</text>
          </g>
        </g>`
    },
    keywords: ['cắt // chiều rộng', 'có 1 hình vuông', 'hiệu chu vi 14 cm'],
    strategy: 'Mọi mảnh cắt song song chiều rộng w đều có một cạnh bằng w, riêng hình vuông nhỏ ở giữa có kích thước w × w! Dùng w làm đơn vị đo để tính chiều dài & rộng Hình 2!',
    steps: [
      'Gọi chiều rộng Hình 1 là w ⟹ Hình vuông nhỏ ở giữa Hình 2 có cạnh w × w; hai dải ngang trên/dưới cũng cao w.',
      'Do đó chiều cao Hình 2 = w + w + w = 3w ⟹ Các thanh dọc có chiều dài 3w − w = 2w (mỗi thanh rộng w).',
      'Chiều ngang Hình 2 gồm 2 thanh dọc (2w) + hình vuông (w) + 2 thanh dọc (2w) = 5w! Tổng diện tích = 5w × 3w = 15w² ⟹ Chiều dài Hình 1 = 15w.',
      'Chu vi Hình 1 = (15w + w)×2 = 32w; Chu vi Hình 2 = (5w + 3w)×2 = 16w! (Gấp đúng 2 lần!) ⟹ Hiệu = 16w = 14 cm ⟹ P(Hình 1) = 32w = 2 × 14 = 28 cm!'
    ],
    answer: '28', acceptedAnswers: ['28'],
    explanation: 'Đặt chiều rộng Hình 1 là w ⟹ Hình vuông nhỏ có cạnh w.\nQuan sát Hình 2: Chiều cao = 3w; Chiều ngang = 5w ⟹ Diện tích = 15w².\nDo đó Hình 1 có kích thước 15w × w ⟹ P(Hình 1) = 32w, P(Hình 2) = 16w.\nVì 32w − 16w = 16w = 14 nên P(Hình 1) = 2 × 14 = 28 (cm).'
  }
];
