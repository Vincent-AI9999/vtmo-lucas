window.VTMO_QUESTIONS_M4 = [
  {
    id: 'm4_c1', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 1', subtopic: 'Dạng 1: Phân số & Chia đều',
    type: 'mc', targetSec: 45,
    text: 'Mẹ có 6 cái bánh giống nhau. Hỏi mẹ cắt mỗi cái bánh ít nhất thành mấy phần bằng nhau để chia đều hết số bánh cho 8 đứa trẻ?',
    keywords: ['6 cái bánh giống nhau', 'ít nhất thành mấy phần bằng nhau', 'chia đều', '8 đứa trẻ'],
    strategy: 'Rút gọn phân số 6/8 về tối giản: mẫu số tối giản chính là số phần ít nhất cần cắt mỗi bánh!',
    steps: [
      'Mỗi đứa trẻ được nhận 6/8 cái bánh.',
      'Rút gọn phân số 6/8 = 3/4 (chia cả tử và mẫu cho 2).',
      'Mỗi cái bánh cắt làm 4 phần bằng nhau (có 24 phần, mỗi bé nhận 3 phần).'
    ],
    options: ['4', '6', '2', '3', '10'], answer: 0,
    explanation: 'Mỗi trẻ được 6/8 = 3/4 cái bánh.\nĐể cắt mỗi cái bánh ít phần bằng nhau nhất thì cắt thành 4 phần (tổng 6 × 4 = 24 phần, chia 8 bé được 3 phần/bé).\nĐáp án: A. 4'
  },
  {
    id: 'm4_c2', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 2', subtopic: 'Dạng 1: Phân số & Lượng nước',
    type: 'mc', targetSec: 75,
    text: 'Có hai bình giống nhau. Nếu rót 15 lít nước ở bình I sang bình II thì lượng nước ở mỗi bình bằng một nửa thể tích của chúng. Nếu rót 30 lít nước ở bình II sang bình I thì bình I sẽ đầy. Hỏi ban đầu bình I có bao nhiêu lít nước?',
    keywords: ['hai bình giống nhau', 'rót 15 lít ở I sang II', 'một nửa thể tích', 'rót 30 lít ở II sang I thì bình I đầy'],
    strategy: 'Khi mỗi bình còn 1/2 thể tích thì tổng nước hai bình đúng bằng thể tích 1 bình! Sau khi rót 30l vào bình I thì bình I đầy ⟹ bình II vừa hết 30l.',
    steps: [
      'Nếu bình I cho bình II 15l thì mỗi bình chứa 1/2 bình ⟹ Tổng nước cả hai bình đúng bằng 1 bình đầy (và bình I đang có nhiều hơn nửa bình là 15l).',
      'Khi đổ 30l từ II sang I thì bình I đầy ⟹ lượng nước còn trống của bình I lúc đầu là 30l (cũng bằng đúng lượng nước bình II lúc đầu).',
      'Thể tích 1 bình = 30 × 2 + 30? Khoan: bình I có 1/2V + 15, bình II có 1/2V − 15. Khoảng trống của I = V − (1/2V + 15) = 1/2V − 15 = 30 ⟹ 1/2V = 45 ⟹ V = 90l!'
    ],
    options: ['30', '45', '60', '90', '180'], answer: 3,
    explanation: 'Gọi dung tích mỗi bình là V.\nKhi rót 15l từ I sang II, mỗi bình có V/2 nên ban đầu bình I có V/2 + 15, bình II có V/2 − 15.\nĐể bình I đầy cần thêm: V − (V/2 + 15) = V/2 − 15 = 30 lít ⟹ V/2 = 45 ⟹ V = 90 (lít)? Khoan: đọc kỹ câu hỏi! Hỏi ban đầu BÌNH I có bao nhiêu!\nBan đầu bình I có: 45 + 15 = 60 (lít)! (Kiểm tra: 60 − 15 = 45 = 90/2; bình II có 30l, 30 + 15 = 45; đổ 30l từ II sang I thì 60 + 30 = 90 đầy!)\nĐáp án: C. 60'
  },
  {
    id: 'm4_c3', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 3', subtopic: 'Dạng 1: Phân số phần tô màu',
    type: 'mc', targetSec: 35,
    text: 'Tìm phân số thể hiện phần hình được tô đen so với tổng số hình.',
    diagram: {
      type: 'svg', title: '3 hình thoi ghép từ 6 tam giác đều bằng nhau', viewBox: '0 0 360 150',
      body: `
        <g stroke="#1e293b" stroke-width="2" stroke-linejoin="round">
          <polygon points="30,75 75,15 120,75" fill="#94a3b8"/>
          <polygon points="30,75 75,135 120,75" fill="#ffffff"/>
          <polygon points="135,75 180,15 225,75" fill="#ffffff"/>
          <polygon points="135,75 180,135 225,75" fill="#94a3b8"/>
          <polygon points="240,75 285,15 330,75" fill="#ffffff"/>
          <polygon points="240,75 285,135 330,75" fill="#ffffff"/>
        </g>`
    },
    keywords: ['tô đen', 'tổng số hình', '3 hình thoi', '6 tam giác'],
    strategy: 'Đếm số tam giác bằng nhau đã tô màu trên tổng số tam giác bằng nhau.',
    steps: [
      'Cả 3 hình thoi gồm 6 tam giác bằng nhau.',
      'Có 2 tam giác được tô đen.',
      'Phân số = 2/6 = 1/3.'
    ],
    options: ['1/3', '1/2', '2/4', '2/5', '2/3'], answer: 0,
    explanation: 'Có tổng cộng 6 tam giác bằng nhau, tô đen 2 tam giác.\nPhân số phần tô đen là 2/6 = 1/3.\nĐáp án: A. 1/3'
  },
  {
    id: 'm4_c4', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 4', subtopic: 'Dạng 1: Phân số diện tích 1/2',
    type: 'mc', targetSec: 45,
    text: 'Chọn hình có phần diện tích được tô là một nửa diện tích của hình.',
    diagram: {
      type: 'svg', title: '5 hình A, B, C, D, E', viewBox: '0 0 420 190',
      body: `
        <!-- A: 3x3 grid cross shaded (5/9) -->
        <g transform="translate(15,15)">
          <text x="-12" y="45" font-size="14" font-weight="800" fill="#1e293b">A</text>
          <rect x="6" y="0" width="66" height="66" fill="#fff" stroke="#1e293b" stroke-width="2"/>
          <rect x="28" y="0" width="22" height="22" fill="#0f172a"/><rect x="6" y="22" width="66" height="22" fill="#0f172a"/><rect x="28" y="44" width="22" height="22" fill="#0f172a"/>
          <path d="M28 0v66 M50 0v66 M6 22h66 M6 44h66" stroke="#1e293b" stroke-width="1.5" fill="none"/>
        </g>
        <!-- B: Circle with top/bot dark caps (< or != 1/2 clearly asymmetric) -->
        <g transform="translate(145,15)">
          <text x="-12" y="45" font-size="14" font-weight="800" fill="#1e293b">B</text>
          <circle cx="40" cy="33" r="30" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
          <rect x="9" y="24" width="62" height="18" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
          <circle cx="40" cy="33" r="30" fill="none" stroke="#1e293b" stroke-width="2"/>
        </g>
        <!-- C: Square + roof with top triangle and bottom triangle shaded -->
        <g transform="translate(275,15)">
          <text x="-12" y="45" font-size="14" font-weight="800" fill="#1e293b">C</text>
          <polygon points="10,24 40,2 70,24" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
          <rect x="10" y="24" width="60" height="44" fill="#fff" stroke="#1e293b" stroke-width="2"/>
          <line x1="10" y1="24" x2="70" y2="68" stroke="#1e293b" stroke-width="1.5"/>
          <line x1="70" y1="24" x2="10" y2="68" stroke="#1e293b" stroke-width="1.5"/>
          <polygon points="10,68 40,46 70,68" fill="#0f172a" stroke="#1e293b" stroke-width="1.5"/>
        </g>
        <!-- D: Square with inscribed midpoint diamond (exact 1/2!) -->
        <g transform="translate(45,105)">
          <text x="-14" y="45" font-size="14" font-weight="800" fill="#1e293b">D</text>
          <rect x="8" y="0" width="70" height="70" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
          <polygon points="43,0 78,35 43,70 8,35" fill="#fff" stroke="#1e293b" stroke-width="2"/>
        </g>
        <!-- E: 10-square staircase, 4 shaded (2/5) -->
        <g transform="translate(215,100)">
          <text x="-14" y="50" font-size="14" font-weight="800" fill="#1e293b">E</text>
          <g stroke="#1e293b" stroke-width="1.5">
            <rect x="6" y="54" width="18" height="18" fill="#fff"/>
            <rect x="24" y="36" width="18" height="18" fill="#fff"/><rect x="24" y="54" width="18" height="18" fill="#0f172a"/>
            <rect x="42" y="18" width="18" height="18" fill="#fff"/><rect x="42" y="36" width="18" height="18" fill="#0f172a"/><rect x="42" y="54" width="18" height="18" fill="#fff"/>
            <rect x="60" y="0" width="18" height="18" fill="#fff"/><rect x="60" y="18" width="18" height="18" fill="#0f172a"/><rect x="60" y="36" width="18" height="18" fill="#fff"/><rect x="60" y="54" width="18" height="18" fill="#0f172a"/>
          </g>
        </g>`
    },
    keywords: ['một nửa diện tích', '1/2'],
    strategy: 'Kiểm tra từng hình xem phần tô đen có ghép vừa khít với phần trắng không!',
    steps: [
      'Hình A có 5/9 ô vuông tô đen (≠ 1/2). Hình E có 4/10 ô tô đen (≠ 1/2).',
      'Hình B và C phần trắng lớn hơn phần đen.',
      'Hình D: hình thoi trắng ghép từ 4 tam giác vuông bằng đúng 4 tam giác đen ở 4 góc ⟹ đúng 1/2!'
    ],
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D', 'Hình E'], answer: 3,
    explanation: 'Ở Hình D, nối hai đường chéo hình vuông sẽ chia thành 8 tam giác bằng nhau: 4 tam giác trong hình thoi trắng và 4 tam giác đen ở 4 góc.\nVậy phần tô đen đúng bằng 4/8 = 1/2 hình.\nĐáp án: D. Hình D'
  },
  {
    id: 'm4_c5', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 5', subtopic: 'Dạng 1: Phân số 1/3 diện tích',
    type: 'open', targetSec: 75,
    text: 'Có bao nhiêu hình trong các hình dưới đây được tô đậm 1/3 diện tích?',
    diagram: {
      type: 'svg', title: '5 hình phân số (1/3 diện tích?)', viewBox: '0 0 460 110',
      body: `
        <!-- 1: Hexagon 2/6 -->
        <g transform="translate(45,55)" stroke="#1e293b" stroke-width="1.8">
          <polygon points="40,0 20,34.6 -20,34.6 -40,0 -20,-34.6 20,-34.6" fill="#fff"/>
          <polygon points="0,0 -40,0 -20,-34.6" fill="#475569"/>
          <polygon points="0,0 20,34.6 -20,34.6" fill="#475569"/>
          <line x1="-40" y1="0" x2="40" y2="0"/><line x1="-20" y1="-34.6" x2="20" y2="34.6"/><line x1="20" y1="-34.6" x2="-20" y2="34.6"/>
        </g>
        <!-- 2: Triangle 2/4 -->
        <g transform="translate(135,55)" stroke="#1e293b" stroke-width="1.8">
          <polygon points="0,-36 -40,34 40,34" fill="#fff"/>
          <polygon points="0,-36 -20,-1 20,-1" fill="#475569"/>
          <polygon points="0,34 20,-1 40,34" fill="#475569"/>
          <line x1="-20" y1="-1" x2="0" y2="34"/>
        </g>
        <!-- 3: Triangle split into 3 equal height horizontal strips, middle dark (3/9 = 1/3) -->
        <g transform="translate(230,55)" stroke="#1e293b" stroke-width="1.8">
          <polygon points="0,-36 -45,36 45,36" fill="#fff"/>
          <polygon points="-15,-12 15,-12 30,12 -30,12" fill="#475569"/>
        </g>
        <!-- 4: Tilted square split into 3 equal parallel strips (1/3) -->
        <g transform="translate(320,55) rotate(45)" stroke="#1e293b" stroke-width="1.8">
          <rect x="-27" y="-27" width="54" height="54" fill="#fff"/>
          <rect x="-9" y="-27" width="18" height="54" fill="#475569"/>
        </g>
        <!-- 5: 3x3 grid with 3 dark cells -->
        <g transform="translate(375,19)" stroke="#1e293b" stroke-width="1.8">
          <rect x="0" y="0" width="72" height="72" fill="#fff"/>
          <rect x="24" y="24" width="24" height="24" fill="#475569"/>
          <rect x="0" y="48" width="24" height="24" fill="#475569"/>
          <rect x="48" y="48" width="24" height="24" fill="#475569"/>
          <path d="M24 0v72 M48 0v72 M0 24h72 M0 48h72" fill="none"/>
        </g>`
    },
    keywords: ['tô đậm 1/3', 'tỉ lệ diện tích', 'băng song song'],
    strategy: 'Chú ý hình thứ 3: tam giác chia làm 3 tầng cao bằng nhau có tỉ lệ diện tích từ trên xuống là 1 : 3 : 5! Hình thứ 4 chia 3 dải bằng nhau.',
    steps: [
      'Hình 1: 2/6 = 1/3 (Đạt). Hình 2: 2/4 = 1/2 (Loại).',
      'Hình 3: Tổng 1 + 3 + 5 = 9 phần bằng nhau; dải giữa chiếm 3/9 = 1/3 (Đạt!).',
      'Hình 4: chia 3 dải chữ nhật rộng bằng nhau ⟹ 1/3 (Đạt). Hình 5: 3/9 = 1/3 (Đạt).'
    ],
    answer: '4', acceptedAnswers: ['4', '4 hinh'],
    explanation: '• Hình 1: 2/6 = 1/3 (Đúng).\n• Hình 2: 2/4 = 1/2 (Sai).\n• Hình 3: Diện tích 3 tầng tam giác có tỉ lệ 1 : 3 : 5 (tổng 9 phần), tầng giữa chiếm 3/9 = 1/3 (Đúng).\n• Hình 4: 3 dải chữ nhật bằng nhau, tô 1 dải = 1/3 (Đúng).\n• Hình 5: 3/9 = 1/3 (Đúng).\nVậy có 4 hình.'
  },
  {
    id: 'm4_c6', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 6', subtopic: 'Dạng 1: Phân số rút gọn',
    type: 'open', targetSec: 75,
    text: 'Cho phân số (1 + 2 + 3 + 4 + … + 9) / (21 + 22 + 23 + 24 + … + 29). Bình xóa 1 số hạng ở tử số và 1 số hạng ở mẫu số thì phân số mới có giá trị bằng 1/5. Hỏi tổng của 2 số mà Bình đã xóa là bao nhiêu?',
    keywords: ['xóa 1 số hạng ở tử', '1 số hạng ở mẫu', 'bằng 1/5', 'tổng của 2 số đã xóa'],
    strategy: 'Tính tổng tử (45) và tổng mẫu (225): thấy ngay 45/225 = 1/5! Vậy hai số bị xóa cũng phải có tỉ số bằng 1/5!',
    steps: [
      'Tổng tử số = (1+9)×9:2 = 45; Tổng mẫu số = (21+29)×9:2 = 225.',
      'Nhận xét 45/225 = 1/5. Khi xóa (a) ở tử và (b) ở mẫu mà phân số mới vẫn là 1/5 thì a/b = 1/5 ⟹ b = 5 × a.',
      'Với a ∈ {1..9} và b ∈ {21..29}, chỉ có a = 5, b = 25 thỏa mãn ⟹ Tổng = 5 + 25 = 30.'
    ],
    answer: '30', acceptedAnswers: ['30'],
    explanation: 'Tử = 45, Mẫu = 225 nên phân số ban đầu đã bằng 1/5.\nKhi xóa số a (1 ≤ a ≤ 9) và b (21 ≤ b ≤ 29) mà giá trị vẫn bằng 1/5 thì (45 − a)/(225 − b) = 1/5 ⟹ b = 5a.\nVì 21 ≤ 5a ≤ 29 nên a = 5 và b = 25.\nTổng hai số đã xóa = 5 + 25 = 30.'
  },
  {
    id: 'm4_c7', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 7', subtopic: 'Dạng 2: Tổng – Tỉ số nguyên',
    type: 'mc', targetSec: 40,
    text: 'Hôm nay bác Nam ra vườn hái cam và bưởi. Biết rằng số quả cam mà bác Nam hái nhiều gấp 3 lần số quả bưởi. Hỏi trong các số bên dưới, số nào có thể là tổng số quả bưởi và cam mà bác Nam đã hái?',
    keywords: ['gấp 3 lần', 'tổng số quả'],
    strategy: 'Bưởi = 1 phần, Cam = 3 phần ⟹ Tổng = 4 phần ⟹ Phải chia hết cho 4!',
    steps: ['Tổng số phần bằng nhau = 1 + 3 = 4 phần.', 'Số chia hết cho 4 trong 5 đáp án là 40.'],
    options: ['30', '35', '40', '45', '50'], answer: 2,
    explanation: 'Tổng số cam và bưởi gấp 3 + 1 = 4 lần số bưởi nên phải chia hết cho 4.\nChỉ có 40 chia hết cho 4.\nĐáp án: C. 40'
  },
  {
    id: 'm4_c8', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 8', subtopic: 'Dạng 2: So sánh nhiều đại lượng',
    type: 'mc', targetSec: 60,
    text: 'An có nhiều hơn Bình 2 quyển sách. Bình có ít hơn Châu 3 quyển sách. Dũng có nhiều hơn Châu 4 quyển sách. Cho biết đáp án nào sau đây không đúng:',
    keywords: ['An > Bình 2', 'Bình < Châu 3', 'Dũng > Châu 4', 'không đúng'],
    strategy: 'Chọn Bình làm mốc (giả sử Bình = 0) để tính nhanh vị trí của An, Châu, Dũng!',
    steps: ['Chọn Bình = 0 ⟹ An = 2, Châu = 3, Dũng = 3 + 4 = 7.', 'So sánh: Châu (3) > An (2) là 1 quyển. Vậy câu D ("An nhiều hơn Châu 1 quyển") là SAI!'],
    options: [
      'Châu nhiều hơn Bình 3 quyển sách.',
      'Châu có nhiều hơn An 1 quyển sách.',
      'Dũng có nhiều hơn Bình 7 quyển sách.',
      'An có nhiều hơn Châu 1 quyển sách.',
      'An có ít hơn Dũng 5 quyển sách.'
    ],
    answer: 3,
    explanation: 'Đặt Bình = 0 quyển ⟹ An = 2, Châu = 3, Dũng = 7.\nThử từng câu thấy Châu nhiều hơn An 3 − 2 = 1 quyển, nên D nói "An có nhiều hơn Châu 1 quyển" là KHÔNG ĐÚNG.\nĐáp án: D'
  },
  {
    id: 'm4_c9', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 9', subtopic: 'Dạng 2: Sơ đồ đoạn thẳng',
    type: 'mc', targetSec: 40,
    text: 'Số kẹo của Dũng và Minh được cho như sơ đồ bên dưới. Hỏi tổng số kẹo của hai bạn bằng bao nhiêu?',
    diagram: {
      type: 'svg', title: 'Sơ đồ đoạn thẳng số kẹo Dũng & Minh', viewBox: '0 0 380 120',
      body: `
        <g font-family="sans-serif" font-size="14" fill="#1e293b">
          <text x="12" y="45" font-weight="700">Dũng</text>
          <text x="12" y="88" font-weight="700">Minh</text>
          <line x1="65" y1="40" x2="215" y2="40" stroke="#0f172a" stroke-width="2.5"/>
          <line x1="65" y1="83" x2="295" y2="83" stroke="#0f172a" stroke-width="2.5"/>
          <line x1="65" y1="34" x2="65" y2="88" stroke="#64748b" stroke-dasharray="4 3"/>
          <line x1="215" y1="34" x2="215" y2="88" stroke="#64748b" stroke-dasharray="4 3"/>
          <path d="M67 28v-5h146v5" fill="none" stroke="#334155" stroke-width="1.5"/>
          <text x="140" y="18" text-anchor="middle" font-weight="700">15 viên</text>
          <path d="M217 70v-5h76v5" fill="none" stroke="#334155" stroke-width="1.5"/>
          <text x="255" y="60" text-anchor="middle" font-weight="700">5 viên</text>
          <path d="M306 38h8v47h-8" fill="none" stroke="#2563eb" stroke-width="2"/>
          <text x="322" y="66" font-weight="800" fill="#2563eb">? viên</text>
        </g>`
    },
    keywords: ['Dũng 15', 'Minh nhiều hơn 5', 'tổng số kẹo'],
    strategy: 'Tìm số kẹo của Minh (= 15 + 5), rồi cộng cả hai bạn.',
    steps: ['Dũng có 15 viên; Minh có 15 + 5 = 20 viên.', 'Tổng = 15 + 20 = 35 viên.'],
    options: ['20', '25', '40', '35', '45'], answer: 3,
    explanation: 'Minh có 15 + 5 = 20 (viên).\nTổng hai bạn có: 15 + 20 = 35 (viên).\nĐáp án: D. 35'
  },
  {
    id: 'm4_c10', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 10', subtopic: 'Dạng 2: Tổng – Hiệu nhiều bước',
    type: 'open', targetSec: 75,
    text: 'Tổng số kẹo của 3 bạn An, Bình và Châu là 50 viên. Tổng số kẹo của Bình và Châu nhiều hơn An là 8 viên. Số kẹo của Bình nhiều hơn Châu 5 viên. Hỏi An nhiều hơn Châu bao nhiêu viên kẹo?',
    keywords: ['tổng 50', 'Bình+Châu hơn An 8', 'Bình hơn Châu 5', 'An nhiều hơn Châu'],
    strategy: 'Áp dụng Tổng – Hiệu hai lần: (An) và (Bình + Châu) trước, sau đó tách Bình và Châu.',
    steps: [
      'An = (50 − 8) : 2 = 21 viên; Tổng (Bình + Châu) = 50 − 21 = 29 viên.',
      'Châu = (29 − 5) : 2 = 12 viên.',
      'An hơn Châu = 21 − 12 = 9 viên.'
    ],
    answer: '9', acceptedAnswers: ['9'],
    explanation: 'An có: (50 − 8) : 2 = 21 (viên).\nBình + Châu có: 50 − 21 = 29 (viên).\nChâu có: (29 − 5) : 2 = 12 (viên).\nAn nhiều hơn Châu: 21 − 12 = 9 (viên).'
  },
  {
    id: 'm4_c11', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 11', subtopic: 'Dạng 2: Chia đều – Bớt người',
    type: 'open', targetSec: 60,
    text: 'Trong buổi tiệc sinh nhật của Nhi, mẹ muốn chia đều số kẹo cho Nhi và 11 người bạn của Nhi. Nếu có một người bạn không đến thì mỗi người được nhận thêm 1 viên kẹo. Hỏi mẹ đã chuẩn bị tất cả bao nhiêu kẹo?',
    keywords: ['Nhi và 11 bạn', '1 bạn không đến', 'nhận thêm 1 viên'],
    strategy: '12 người dự kiến, 1 bạn vắng còn 11 bạn; mỗi bạn tăng 1 viên chính là phần kẹo ban đầu của bạn vắng mặt!',
    steps: [
      'Ban đầu chia cho 1 + 11 = 12 bạn; vắng 1 còn 11 bạn.',
      '11 bạn mỗi bạn được thêm 1 viên ⟹ phần kẹo của người bạn thứ 12 vốn là 11 viên.',
      'Tổng số kẹo = 12 × 11 = 132 viên.'
    ],
    answer: '132', acceptedAnswers: ['132'],
    explanation: 'Ban đầu có 12 bạn. Khi còn 11 bạn, tổng số kẹo chia thêm là 11 × 1 = 11 (viên) — đây chính là phần kẹo dự kiến của 1 người.\nTổng số kẹo = 12 × 11 = 132 (viên).'
  },
  {
    id: 'm4_c12', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 12', subtopic: 'Dạng 2: Tổng không đổi',
    type: 'mc', targetSec: 45,
    text: 'Việt và Nam có tất cả 50 tấm thẻ bài. Sau khi hai bạn đổi thẻ bài cho nhau thì Việt có nhiều hơn Nam 4 tấm thẻ bài. Hỏi lúc này Việt có bao nhiêu tấm thẻ bài?',
    keywords: ['tất cả 50', 'đổi thẻ bài', 'nhiều hơn Nam 4'],
    strategy: 'Đổi thẻ cho nhau thì TỔNG vẫn là 50! Áp dụng Tổng – Hiệu tìm số lớn.',
    steps: ['Tổng không đổi = 50, hiệu lúc này = 4.', 'Việt có = (50 + 4) : 2 = 27.'],
    options: ['23', '25', '27', '29', '30'], answer: 2,
    explanation: 'Khi đổi qua lại, tổng số thẻ vẫn là 50.\nLúc này Việt có: (50 + 4) : 2 = 27 (thẻ).\nĐáp án: C. 27'
  },
  {
    id: 'm4_c13', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 13', subtopic: 'Dạng 2: Thay đổi tổng & giải ngược',
    type: 'mc', targetSec: 60,
    text: 'Bảo và Hải có tất cả 51 viên bi. Bảo cho Hải 5 viên bi nhưng Hải làm mất 3 viên bi, khi đó số viên bi của Bảo và Hải bằng nhau. Hỏi lúc đầu Hải có bao nhiêu viên bi?',
    keywords: ['tổng 51', 'Bảo cho Hải 5', 'Hải mất 3', 'bằng nhau'],
    strategy: 'Tính tổng sau khi mất 3 viên bi (còn 48 viên), suy ra số bi mỗi bạn lúc cuối rồi tính ngược lại lúc đầu của Hải.',
    steps: [
      'Tổng số bi lúc sau = 51 − 3 = 48 viên ⟹ Lúc bằng nhau mỗi bạn có 24 viên.',
      'Trước khi làm mất 3 viên, Hải có 24 + 3 = 27 viên.',
      'Trước khi nhận 5 viên từ Bảo, ban đầu Hải có 27 − 5 = 22 viên.'
    ],
    options: ['21', '22', '23', '24', '25'], answer: 1,
    explanation: 'Tổng số bi còn lại là 51 − 3 = 48 ⟹ Mỗi bạn lúc sau có 48 : 2 = 24 (viên).\nBan đầu Hải có: 24 + 3 − 5 = 22 (viên).\nĐáp án: B. 22'
  },
  {
    id: 'm4_c14', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 14', subtopic: 'Dạng 2: Hiệu số viên mỗi ngày',
    type: 'mc', targetSec: 60,
    text: 'Đào và Hằng có cùng một số viên kẹo. Mỗi ngày Đào ăn 3 viên kẹo, Hằng ăn 2 viên kẹo. Sau một số ngày thì Đào còn lại 5 viên kẹo, Hằng còn lại 13 viên kẹo. Hỏi lúc đầu mỗi bạn có bao nhiêu viên kẹo?',
    keywords: ['cùng số kẹo', '3 viên/ngày', '2 viên/ngày', 'còn 5 và 13'],
    strategy: 'Mỗi ngày Đào ăn nhiều hơn Hằng 1 viên ⟹ Độ chênh lệch số kẹo còn lại chính là số ngày đã ăn!',
    steps: [
      'Mỗi ngày Đào ăn hơn Hằng: 3 − 2 = 1 viên.',
      'Đào còn ít hơn Hằng: 13 − 5 = 8 viên ⟹ Đã trôi qua 8 : 1 = 8 ngày.',
      'Ban đầu mỗi bạn có: 8 × 3 + 5 = 29 viên.'
    ],
    options: ['26', '27', '29', '30', '31'], answer: 2,
    explanation: 'Mỗi ngày Đào ăn hơn Hằng 1 viên, nên sau 13 − 5 = 8 ngày hai bạn mới chênh nhau 8 viên còn lại.\nSố kẹo ban đầu = 8 × 3 + 5 = 29 (viên).\nĐáp án: C. 29'
  },
  {
    id: 'm4_c15', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 15', subtopic: 'Dạng 2: Chia đều – Thêm người',
    type: 'open', targetSec: 60,
    text: 'Thầy giáo có một túi kẹo có thể chia đều cho 8 bạn học sinh thì vừa đủ. Nhưng vì có thêm 4 bạn mới nên khi chia đều cho tất cả thì mỗi bạn nhận được ít hơn 2 viên kẹo so với dự định ban đầu. Hỏi thầy giáo có tất cả bao nhiêu viên kẹo?',
    keywords: ['chia đều 8 bạn', 'thêm 4 bạn', 'ít hơn 2 viên'],
    strategy: '8 bạn nhường mỗi bạn 2 viên (16 viên) đem chia đều cho 4 bạn mới!',
    steps: [
      'Tổng số bạn lúc sau = 8 + 4 = 12 bạn.',
      '8 bạn cũ giảm mỗi bạn 2 viên ⟹ tổng bớt ra 8 × 2 = 16 viên để đưa cho 4 bạn mới.',
      'Vậy lúc sau mỗi bạn được 16 : 4 = 4 viên ⟹ Tổng kẹo = 12 × 4 = 48 viên.'
    ],
    answer: '48', acceptedAnswers: ['48'],
    explanation: 'Khi có thêm 4 bạn (thành 12 bạn), 8 bạn đầu nhường đi 8 × 2 = 16 (viên) cho 4 bạn mới.\nMỗi bạn mới nhận: 16 : 4 = 4 (viên).\nTổng kẹo của thầy = 12 × 4 = 48 (viên).'
  },
  {
    id: 'm4_c16', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 16', subtopic: 'Dạng 3: Tổng – Tỉ',
    type: 'mc', targetSec: 60,
    text: 'Hạnh đã đọc một quyển sách có 99 trang trong 3 ngày. Biết rằng:\n• Ngày thứ nhất Hạnh đã đọc 19 trang của quyển sách;\n• Ngày thứ ba Hạnh đã đọc số trang sách gấp 3 lần số trang sách Hạnh đọc ngày thứ hai.\nHỏi tổng số trang sách mà Hạnh đã đọc ngày thứ nhất và ngày thứ hai là bao nhiêu?',
    keywords: ['99 trang', 'ngày 1 đọc 19', 'ngày 3 gấp 3 ngày 2', 'tổng ngày 1 và ngày 2'],
    strategy: 'Trừ ngày thứ nhất ra trước (còn 80 trang cho ngày 2 + 3), rồi dùng Tổng – Tỉ (1 phần + 3 phần).',
    steps: ['Ngày 2 + Ngày 3 = 99 − 19 = 80 trang.', 'Ngày 2 = 80 : (1 + 3) = 20 trang.', 'Ngày 1 + Ngày 2 = 19 + 20 = 39 trang.'],
    options: ['20', '33', '39', '57', '60'], answer: 2,
    explanation: 'Ngày 2 và ngày 3 đọc: 99 − 19 = 80 (trang).\nNgày 2 đọc: 80 : (1 + 3) = 20 (trang).\nTổng ngày 1 và 2 là: 19 + 20 = 39 (trang).\nĐáp án: C. 39'
  },
  {
    id: 'm4_c17', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 17', subtopic: 'Dạng 2: Thay đổi sau nhiều lượt',
    type: 'mc', targetSec: 75,
    text: 'Ban đầu, số kẹo của Anh, Bình và Châu bằng nhau. Sau đó, cứ 1 lượt thì Anh lấy thêm 3 viên, Bình lấy thêm 4 viên và Châu lấy thêm 9 viên. Hãy tính số kẹo ban đầu của Anh, biết rằng sau 7 lượt lấy như trên thì số kẹo của Châu bằng tổng số kẹo của Anh và Bình.',
    keywords: ['ban đầu bằng nhau', '7 lượt', 'Châu = Anh + Bình'],
    strategy: 'Gọi số kẹo đầu mỗi bạn là x; sau 7 lượt: Anh +21, Bình +28, Châu +63 ⟹ x + 63 = (x + 21) + (x + 28)!',
    steps: [
      'Sau 7 lượt: Anh thêm 7×3 = 21, Bình thêm 7×4 = 28, Châu thêm 7×9 = 63.',
      'Vì tổng (x + 21) + (x + 28) = 2x + 49 bằng x + 63 nên bớt x cả hai vế:',
      'x = 63 − 49 = 14.'
    ],
    options: ['7', '10', '14', '16', '20'], answer: 2,
    explanation: 'Sau 7 lượt: Anh có x + 21, Bình có x + 28, Châu có x + 63.\nTa có x + 63 = 2x + 49 ⟹ x = 63 − 49 = 14.\nĐáp án: C. 14'
  },
  {
    id: 'm4_c18', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 18', subtopic: 'Dạng 2: Suy luận chặn giá trị',
    type: 'mc', targetSec: 90,
    text: 'Việt, Nam, Hạnh và Phúc có tất cả 70 viên kẹo. Nam, Hạnh và Phúc đều có số kẹo ít hơn Việt. Tổng số kẹo của Nam và Hạnh là 45 viên kẹo. Hỏi số kẹo của Việt có thể là bao nhiêu? Biết rằng mỗi bạn đều có kẹo.',
    keywords: ['tổng 70', 'đều ít hơn Việt', 'Nam + Hạnh = 45', 'mỗi bạn đều có kẹo'],
    strategy: 'Chặn dưới và chặn trên cho Việt! Việt + Phúc = 70 − 45 = 25; mặt khác max(Nam, Hạnh) ≥ 23.',
    steps: [
      'Tổng Nam + Hạnh = 45 ⟹ Một trong hai bạn phải có ít nhất 23 viên (vì 22 + 22 = 44 < 45).',
      'Vì Việt nhiều hơn cả Nam và Hạnh nên Việt ≥ 24.',
      'Mặt khác Việt + Phúc = 70 − 45 = 25 và Phúc ≥ 1 ⟹ Việt ≤ 24 ⟹ Việt = 24.'
    ],
    options: ['23', '24', '25', '26', '27'], answer: 1,
    explanation: 'Việt + Phúc = 70 − 45 = 25; vì Phúc ≥ 1 nên Việt ≤ 24.\nMặt khác Nam + Hạnh = 45 nên có ít nhất một bạn ≥ 23, suy ra Việt ≥ 24.\nVậy Việt chỉ có thể có 24 viên.\nĐáp án: B. 24'
  },
  {
    id: 'm4_c19', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 19', subtopic: 'Dạng 5: Trung bình cộng & Số lượt ít nhất',
    type: 'open', targetSec: 75,
    text: 'Ban đầu 5 bạn có số viên bi lần lượt là: 70, 62, 47, 67 và 54 cùng tham gia trò chơi “ai nhanh hơn”. Mỗi lượt gồm 2 người chơi và người thắng sẽ nhận được 1 viên bi từ người thua. Hỏi cần ít nhất bao nhiêu lượt chơi để số bi của các bạn này bằng nhau?',
    keywords: ['70, 62, 47, 67, 54', 'mỗi lượt chuyển 1 bi', 'ít nhất bao nhiêu lượt'],
    strategy: 'Tổng bi không đổi! Tính trung bình cộng (60), tổng số bi dư ra ở các bạn nhiều hơn 60 chính là số lượt ít nhất!',
    steps: [
      'Trung bình mỗi bạn khi bằng nhau: (70 + 62 + 47 + 67 + 54) : 5 = 300 : 5 = 60 viên.',
      'Những bạn đang có > 60 cần cho đi tổng cộng: (70 − 60) + (62 − 60) + (67 − 60) = 10 + 2 + 7 = 19 viên.',
      'Mỗi lượt chuyển tối đa 1 viên từ người dư sang người thiếu ⟹ cần ít nhất 19 lượt.'
    ],
    answer: '19', acceptedAnswers: ['19'],
    explanation: 'Tổng số bi = 300 ⟹ Khi bằng nhau mỗi bạn có 60 viên.\nCác bạn có nhiều hơn 60 dư ra tổng cộng: (70−60) + (62−60) + (67−60) = 19 (viên).\nMỗi lượt chỉ chuyển 1 viên nên cần ít nhất 19 lượt.'
  },
  {
    id: 'm4_c20', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 20', subtopic: 'Dạng 3: Tổng – Tỉ 3 đại lượng',
    type: 'mc', targetSec: 60,
    text: 'An mua tất cả 120 viên kẹo gồm kẹo dâu, kẹo cam và kẹo sữa. Số kẹo dâu thì gấp đôi số kẹo cam. Số kẹo cam hơn số kẹo sữa là 4 viên. Hỏi An có bao nhiêu viên kẹo cam?',
    keywords: ['120 viên', 'dâu gấp đôi cam', 'cam hơn sữa 4'],
    strategy: 'Thêm 4 viên kẹo sữa thì kẹo sữa bằng kẹo cam (1 phần), dâu = 2 phần ⟹ Tổng = 124 (4 phần)!',
    steps: ['Thêm 4 viên kẹo sữa: Tổng mới = 120 + 4 = 124 viên.', 'Khi đó Cam = Sữa = 1 phần, Dâu = 2 phần ⟹ 4 phần = 124 ⟹ Cam = 31.'],
    options: ['31', '32', '33', '34', '35'], answer: 0,
    explanation: 'Nếu thêm 4 viên kẹo sữa thì kẹo sữa = cam (1 phần), dâu = 2 phần.\n4 phần = 120 + 4 = 124 ⟹ Kẹo cam = 124 : 4 = 31 (viên).\nĐáp án: A. 31'
  },
  {
    id: 'm4_c21', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 21', subtopic: 'Dạng 3: Tổng – Tỉ 3 đại lượng',
    type: 'open', targetSec: 45,
    text: 'An, Bình và Châu có tổng cộng 29 viên kẹo. An có gấp 3 lần số kẹo của Bình. Châu có nhiều hơn Bình 4 viên. Hỏi Châu có bao nhiêu viên kẹo?',
    keywords: ['tổng 29', 'An = 3 Bình', 'Châu = Bình + 4'],
    strategy: 'Bớt 4 viên của Châu thì tổng còn 25 viên ứng với 5 phần của Bình!',
    steps: ['Bớt 4 viên ở Châu: 29 − 4 = 25 viên gồm Bình (1), An (3), Châu (1) = 5 phần.', 'Bình = 25 : 5 = 5 viên ⟹ Châu = 5 + 4 = 9 viên.'],
    answer: '9', acceptedAnswers: ['9'],
    explanation: 'Bình có: (29 − 4) : (1 + 3 + 1) = 5 (viên).\nChâu có: 5 + 4 = 9 (viên).'
  },
  {
    id: 'm4_c22', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 22', subtopic: 'Dạng 3: Tỉ số phần & Thay đổi lượng',
    type: 'mc', targetSec: 120,
    text: 'Lan có một vài viên bi xanh, đỏ và vàng. Tính số bi vàng của Lan. Biết rằng tổng số bi ban đầu của Lan là 275 viên.\n• Nếu Lan mua thêm số bi xanh gấp đôi số bi xanh Lan đang có thì số bi xanh chiếm 2/5 so với tổng lúc sau.\n• Nếu Lan mua thêm số bi đỏ gấp ba số bi đỏ Lan đang có thì số bi đỏ chiếm 3/5 so với tổng lúc sau.',
    keywords: ['tổng 275', 'mua thêm gấp đôi bi xanh -> 2/5', 'mua thêm gấp ba bi đỏ -> 3/5', 'bi vàng'],
    strategy: 'Mua thêm gấp đôi bi xanh ⟹ bi xanh lúc sau có 3 phần; nếu chiếm 2/5 tổng mới thì tổng mới là 5 phần ⟹ 3 phần (cả xanh thêm) = ... Hãy quy số phần không đổi (đỏ + vàng)!',
    steps: [
      'TH1: Mua thêm gấp 2 lần bi xanh ⟹ Xanh mới = 3 × Xanh cũ, chiếm 2/5 tổng mới ⟹ (Đỏ + Vàng) chiếm 3/5 tổng mới, tức Xanh mới : (Đỏ + Vàng) = 2 : 3 ⟹ 3 × Xanh cũ : (Đỏ + Vàng) = 2 : 3 ⟹ Xanh cũ : (Đỏ + Vàng) = 2 : 9 ⟹ Xanh chiếm 2/11 tổng 275 = 50 viên!',
      'TH2: Mua thêm gấp 3 lần bi đỏ ⟹ Đỏ mới = 4 × Đỏ cũ = 3/5 tổng mới ⟹ 4 × Đỏ cũ : (Xanh + Vàng) = 3 : 2 ⟹ Đỏ cũ : (Xanh + Vàng) = 3 : 8 ⟹ Đỏ chiếm 3/11 tổng 275 = 75 viên!',
      'Bi vàng = 275 − 50 − 75 = 150 viên.'
    ],
    options: ['210', '175', '120', '75', '150'], answer: 4,
    explanation: '• TH1: Số bi xanh mới gấp 3 lần bi xanh cũ và bằng 2/3 phần còn lại (Đỏ + Vàng). Suy ra Xanh cũ = 2/9 (Đỏ + Vàng) ⟹ Xanh = 2/11 × 275 = 50 (viên).\n• TH2: Số bi đỏ mới gấp 4 lần bi đỏ cũ và bằng 3/2 phần còn lại (Xanh + Vàng). Suy ra Đỏ cũ = 3/8 (Xanh + Vàng) ⟹ Đỏ = 3/11 × 275 = 75 (viên).\n• Bi vàng = 275 − 50 − 75 = 150 (viên).\nĐáp án: E. 150'
  },
  {
    id: 'm4_c23', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 23', subtopic: 'Dạng 2: Cực trị số nguyên',
    type: 'mc', targetSec: 60,
    text: 'Bình, Châu, Hạnh và Khang có tất cả 78 thẻ bài, mỗi bạn có ít nhất 1 thẻ bài và không có 2 bạn nào cùng số thẻ bài. Biết rằng Bình có 37 thẻ bài và Châu là người có nhiều thẻ bài nhất. Hỏi Châu có bao nhiêu thẻ bài?',
    keywords: ['tổng 78', 'ít nhất 1', 'không bằng nhau', 'Bình = 37', 'Châu nhiều nhất'],
    strategy: 'Cho Hạnh và Khang ít nhất có thể (1 và 2 thẻ) để xem Châu có tối đa bao nhiêu, rồi đối chiếu với Bình (37)!',
    steps: [
      'Vì các bạn có ≥ 1 thẻ và đôi một khác nhau nên tổng (Hạnh + Khang) ≥ 1 + 2 = 3.',
      'Do đó Châu ≤ 78 − 37 − 3 = 38.',
      'Mặt khác Châu nhiều nhất (> Bình = 37) ⟹ Châu ≥ 38 ⟹ Châu = 38.'
    ],
    options: ['38', '39', '40', '41', '42'], answer: 0,
    explanation: 'Hạnh + Khang ≥ 1 + 2 = 3 ⟹ Châu ≤ 78 − 37 − 3 = 38.\nVì Châu nhiều hơn Bình (37) nên Châu = 38.\nĐáp án: A. 38'
  },
  {
    id: 'm4_c24', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 24', subtopic: 'Dạng 3: Tỉ số kết hợp',
    type: 'mc', targetSec: 90,
    text: 'An, Bình, Châu được bố và mẹ cho một số tiền. Sau khi nhận tiền bố và mẹ cho thì tỉ số tiền của An, Bình, Châu là 2 : 3 : 5. Hỏi số tiền mẹ đã cho Bình là bao nhiêu? (đơn vị: nghìn đồng)\n• Bố cho mỗi bạn 100 nghìn đồng.\n• Tỉ số tiền mẹ cho An, Bình, Châu lần lượt là 1 : 4 : 10.',
    keywords: ['tổng tỉ 2:3:5', 'bố cho mỗi bạn 100k', 'mẹ cho 1:4:10', 'tiền mẹ cho Bình'],
    strategy: 'Đặt tiền mẹ cho là (1p, 4p, 10p), sau khi cộng 100 thì An : Bình = (100+p) : (100+4p) = 2 : 3!',
    steps: [
      'Đặt tiền mẹ cho An là x, Bình là 4x, Châu là 10x.',
      '3 × (100 + x) = 2 × (100 + 4x) ⟹ 300 + 3x = 200 + 8x ⟹ 5x = 100 ⟹ x = 20.',
      'Mẹ cho Bình = 4 × 20 = 80 nghìn đồng (kiểm tra: 120 : 180 : 300 = 2 : 3 : 5!).'
    ],
    options: ['80', '75', '400', '160', '150'], answer: 0,
    explanation: 'Đặt tiền mẹ cho là 1 phần, 4 phần, 10 phần (mỗi phần x nghìn).\nTa có (100 + x)/(100 + 4x) = 2/3 ⟹ 300 + 3x = 200 + 8x ⟹ x = 20.\nTiền mẹ cho Bình = 4 × 20 = 80 (nghìn đồng).\nĐáp án: A. 80'
  },
  {
    id: 'm4_c25', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 25', subtopic: 'Dạng 3: Thay đổi tỉ số',
    type: 'open', targetSec: 75,
    text: 'Ban đầu tỉ số thẻ bài của An và Bình là 2 : 3, sau đó An có thêm 40 thẻ bài, Bình có thêm 42 thẻ bài thì tỉ số thẻ bài của An và Bình lúc này là 4 : 5. Tính tổng số thẻ bài ban đầu của hai bạn.',
    keywords: ['đầu 2:3', 'An +40', 'Bình +42', 'lúc này 4:5'],
    strategy: 'Nhân chéo: 5 lần An mới = 4 lần Bình mới! Tức 5×(2 phần + 40) = 4×(3 phần + 42).',
    steps: [
      'Đầu: An = 2 phần, Bình = 3 phần.',
      '10 phần + 200 = 12 phần + 168 ⟹ 2 phần = 32 ⟹ 1 phần = 16.',
      'Tổng ban đầu = (2 + 3) × 16 = 80.'
    ],
    answer: '80', acceptedAnswers: ['80'],
    explanation: 'Gấp 5 lần số thẻ mới của An bằng gấp 4 lần số thẻ mới của Bình:\n5 × (2 phần + 40) = 4 × (3 phần + 42)\n10 phần + 200 = 12 phần + 168 ⟹ 2 phần = 32 ⟹ 1 phần = 16.\nTổng ban đầu = 5 × 16 = 80 (thẻ).'
  },
  {
    id: 'm4_c26', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 26', subtopic: 'Dạng 4: Toán tuổi & Khoảng cách',
    type: 'mc', targetSec: 60,
    text: 'Bốn bạn học sinh dự đoán tuổi của thầy hiện nay là: 30 tuổi, 37 tuổi, 42 tuổi và 50 tuổi. Sau đó, thầy nói rằng bốn bạn đã dự đoán số tuổi chênh lệch với tuổi của thầy: 1 tuổi, 6 tuổi, 6 tuổi và 14 tuổi (không viết đúng thứ tự). Hỏi thầy giáo hiện nay bao nhiêu tuổi?',
    keywords: ['30, 37, 42, 50', 'chênh lệch 1, 6, 6, 14'],
    strategy: 'Chú ý có HAI số chênh 6 bằng nhau ⟹ Tuổi thầy nằm ĐÚNG GIỮA hai số nào cách nhau 12!',
    steps: [
      'Tìm hai số đoán cách nhau 6 + 6 = 12: đó là 30 và 42 (vì 42 − 30 = 12)!',
      'Số chính giữa 30 và 42 là 36.',
      'Kiểm tra độ lệch của 36 với {30, 37, 42, 50}: {6, 1, 6, 14} — khớp 100%!'
    ],
    options: ['49', '44', '43', '36', '31'], answer: 3,
    explanation: 'Hai số dự đoán cùng lệch 6 tuổi thì cách nhau 12 tuổi: 42 − 30 = 12 ⟹ Tuổi thầy ở chính giữa là 36.\nKiểm tra lại độ lệch với 36: |30−36|=6, |37−36|=1, |42−36|=6, |50−36|=14.\nĐáp án: D. 36'
  },
  {
    id: 'm4_c27', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 27', subtopic: 'Dạng 4: Toán tuổi cơ bản',
    type: 'open', targetSec: 30,
    text: 'Biết tổng tuổi hiện nay của An và Bình bằng tuổi của An 8 năm sau. Hỏi hiện nay Bình bao nhiêu tuổi?',
    keywords: ['An + Bình = An + 8'],
    strategy: 'Tuổi An 8 năm sau bằng tuổi An hiện nay cộng thêm 8.',
    steps: ['An + Bình = An + 8 ⟹ Bình = 8 tuổi.'],
    answer: '8', acceptedAnswers: ['8'],
    explanation: 'Tuổi An 8 năm sau = Tuổi An + 8.\nVậy tuổi Bình hiện nay = 8 tuổi.'
  },
  {
    id: 'm4_c28', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 28', subtopic: 'Dạng 4: Tổng tuổi n người',
    type: 'mc', targetSec: 35,
    text: 'Hiện nay tổng số tuổi của An, Bình và Châu là 24 tuổi. Hỏi sau bao nhiêu năm nữa thì tổng số tuổi của ba bạn là 30 tuổi?',
    keywords: ['3 bạn', 'tổng hiện nay 24', 'tổng sau 30'],
    strategy: 'Mỗi năm tổng tuổi 3 người tăng thêm 3 tuổi!',
    steps: ['Tổng tuổi tăng: 30 − 24 = 6 tuổi.', 'Số năm = 6 : 3 = 2 năm.'],
    options: ['6', '3', '10', '4', '2'], answer: 4,
    explanation: 'Mỗi năm tổng tuổi 3 bạn tăng 3 tuổi.\nSố năm = (30 − 24) : 3 = 2 (năm).\nĐáp án: E. 2'
  },
  {
    id: 'm4_c29', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 29', subtopic: 'Dạng 4: Tuổi & Độ chênh lệch',
    type: 'mc', targetSec: 60,
    text: 'Bốn bạn học sinh dự đoán tuổi của thầy hiện nay là: 24 tuổi, 29 tuổi, 35 tuổi, 37 tuổi. Sau đó thầy nói rằng bốn bạn đã dự đoán số tuổi chênh lệch với tuổi của thầy: 1 tuổi, 5 tuổi, 6 tuổi và 7 tuổi (không viết đúng thứ tự). Hỏi thầy giáo hiện nay bao nhiêu tuổi?',
    keywords: ['24, 29, 35, 37', 'chênh 1, 5, 6, 7'],
    strategy: 'Số lớn nhất 37 và số nhỏ nhất 24 cách nhau 13 tuổi ⟹ 13 phải bằng tổng độ lệch hai đầu (6 + 7 = 13)!',
    steps: ['Khoảng cách 37 − 24 = 13 = 6 + 7.', 'Tuổi thầy nằm giữa 24 và 37 là 24 + 6 = 30 (hoặc 24 + 7 = 31).', 'Thử 30: độ lệch {6, 1, 5, 7} (đủ bộ!). Thử 31: {7, 2, 4, 6} (loại). Vậy là 30.'],
    options: ['25', '28', '30', '31', '42'], answer: 2,
    explanation: 'Thử các phương án thấy với 30 tuổi, độ chênh lệch với {24, 29, 35, 37} lần lượt là 6, 1, 5, 7 (khớp hoàn toàn!).\nĐáp án: C. 30'
  },
  {
    id: 'm4_c30', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 30', subtopic: 'Dạng 4: Tuổi quá khứ – hiện tại',
    type: 'mc', targetSec: 50,
    text: 'Hiện nay cha 36 tuổi. 10 năm trước, tuổi của cha bằng tổng tuổi của hai con hiện nay. Biết anh hơn em 6 tuổi. Hỏi anh bao nhiêu tuổi?',
    keywords: ['cha 36', '10 năm trước cha = tổng 2 con hiện nay', 'anh hơn em 6'],
    strategy: 'Tìm tổng tuổi hai con (= 36 − 10 = 26) rồi dùng Tổng – Hiệu.',
    steps: ['Tổng tuổi 2 con hiện nay = 36 − 10 = 26 tuổi.', 'Tuổi anh = (26 + 6) : 2 = 16 tuổi.'],
    options: ['16', '15', '14', '13', '12'], answer: 0,
    explanation: 'Tổng tuổi hai con hiện nay = 36 − 10 = 26.\nAnh có số tuổi là: (26 + 6) : 2 = 16.\nĐáp án: A. 16'
  },
  {
    id: 'm4_c31', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 31', subtopic: 'Dạng 4: Hiệu – Tỉ toán tuổi',
    type: 'mc', targetSec: 45,
    text: 'Hiện nay cha 36 tuổi, con 6 tuổi. Hỏi sau bao năm nữa thì tuổi cha gấp 3 lần tuổi con?',
    keywords: ['cha 36', 'con 6', 'gấp 3 lần'],
    strategy: 'Hiệu số tuổi không đổi (= 30). Lúc gấp 3 lần, 2 phần = 30 ⟹ tuổi con = 15!',
    steps: ['Hiệu tuổi cha và con = 36 − 6 = 30 tuổi.', 'Lúc cha gấp 3 con: hiệu là 3 − 1 = 2 phần ⟹ tuổi con = 30 : 2 = 15.', 'Số năm nữa = 15 − 6 = 9 năm.'],
    options: ['30', '15', '6', '9', '12'], answer: 3,
    explanation: 'Hiệu tuổi không đổi = 30.\nKhi cha = 3 × con thì con = 30 : (3 − 1) = 15 tuổi.\nSố năm = 15 − 6 = 9 (năm).\nĐáp án: D. 9'
  },
  {
    id: 'm4_c32', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 32', subtopic: 'Dạng 4: Toán tuổi & Cấu tạo số',
    type: 'open', targetSec: 120,
    text: 'Lúc mẹ sinh Anh thì tuổi của mẹ là số có 2 chữ số khác nhau và lớn hơn 20 tuổi, sau đó khi mẹ sinh Bình thì tuổi của mẹ cũng là 2 chữ số đó nhưng được viết theo thứ tự ngược lại. Hiện nay, tổng số tuổi của Anh và Bình bằng tuổi mẹ và tổng số tuổi của ba người là 110. Hỏi hiện nay Anh bao nhiêu tuổi?',
    keywords: ['sinh Anh ab > 20', 'sinh Bình ba', 'Anh + Bình = Mẹ', 'tổng 3 người 110'],
    strategy: 'Anh + Bình = Mẹ ⟹ 2 × Mẹ = 110 ⟹ Mẹ = 55! Từ đó tuổi mẹ sinh Anh + sinh Bình = Mẹ = 55!',
    steps: [
      'Tổng 3 người = Mẹ + (Anh + Bình) = 2 × Mẹ = 110 ⟹ Tuổi mẹ hiện nay là 55.',
      'Tuổi Anh = 55 − ab; Tuổi Bình = 55 − ba. Vì Anh + Bình = 55 nên ab + ba = 55!',
      '11 × (a + b) = 55 ⟹ a + b = 5. Vì sinh Anh trước (ab < ba) và ab > 20 nên a = 2, b = 3 (ab = 23, ba = 32).',
      'Hiện nay Anh = 55 − 23 = 32 tuổi.'
    ],
    answer: '32', acceptedAnswers: ['32'],
    explanation: 'Tổng 3 người = 2 × Mẹ = 110 ⟹ Mẹ = 55 tuổi.\nMẹ = (55 − ab) + (55 − ba) ⟹ ab + ba = 55 ⟹ 11(a + b) = 55 ⟹ a + b = 5.\nVì ab > 20 và ab < ba nên ab = 23, ba = 32.\nHiện nay Anh: 55 − 23 = 32 (tuổi).'
  },
  {
    id: 'm4_c33', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 33', subtopic: 'Dạng 5: Đổi đồ & Thay đổi tỉ số',
    type: 'open', targetSec: 90,
    text: 'An và Bình có một số thẻ bài. Khi An làm mất 10 thẻ bài thì số thẻ bài của An bằng 1/2 số thẻ bài của Bình. Sau đó, Bình cho An 10 thẻ bài thì số thẻ bài còn lại của Bình bằng 7/5 số thẻ bài của An. Hỏi tổng số thẻ bài ban đầu của hai bạn An và Bình là bao nhiêu?',
    keywords: ['An mất 10 -> 1/2 Bình', 'Bình cho An 10 -> Bình 7/5 An', 'tổng ban đầu'],
    strategy: 'Từ sau khi An mất 10 thẻ đến sau khi Bình cho An 10 thẻ, TỔNG SỐ THẺ KHÔNG ĐỔI! Quy đồng tổng số phần (3 và 12).',
    steps: [
      'Sau khi mất 10: An : Bình = 1 : 2 (tổng 3 phần) = 4 : 8 (tổng 12 phần).',
      'Sau khi Bình cho An 10: An : Bình = 5 : 7 (tổng 12 phần).',
      'An tăng từ 4 phần lên 5 phần (ứng với 10 thẻ) ⟹ 1 phần = 10 thẻ ⟹ Tổng sau khi mất 10 là 120 thẻ.',
      'Tổng ban đầu = 120 + 10 = 130 thẻ.'
    ],
    answer: '130', acceptedAnswers: ['130'],
    explanation: 'Ở giai đoạn giữa (sau khi mất 10 thẻ), tổng không đổi.\nAn : Bình = 1 : 2 = 4 : 8 (12 phần) → chuyển thành 5 : 7 (12 phần) khi An nhận 10 thẻ.\nVậy 1 phần = 10 thẻ ⟹ Tổng lúc sau = 12 × 10 = 120.\nTổng ban đầu = 120 + 10 = 130 (thẻ).'
  },
  {
    id: 'm4_c34', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 34', subtopic: 'Dạng 6: Suy luận ngược',
    type: 'mc', targetSec: 75,
    text: 'Ban đầu, Bình có một số viên bi. Bình cho Hạnh một nửa số bi của mình, tiếp đó Bình cho Khang 1/3 số bi còn lại và cho thêm 2 viên, cuối cùng Bình cho Nam 1/4 số bi còn lại và cho thêm 6 viên, lúc này Bình vừa hết bi. Hỏi ban đầu Bình có bao nhiêu viên?',
    keywords: ['cho một nửa', 'cho 1/3 và 2', 'cho 1/4 và 6', 'vừa hết bi'],
    strategy: 'Đi NGƯỢC từ lúc hết bi (0 viên) quay ngược lại qua từng bước!',
    steps: [
      'Trước lúc cho thêm 6 viên có 6 viên (chính là 3/4 số bi trước bước 3) ⟹ Trước bước 3 có: 6 : 3 × 4 = 8 viên.',
      'Trước lúc cho Khang thêm 2 viên có 8 + 2 = 10 viên (bằng 2/3 số bi trước bước 2) ⟹ Trước bước 2 có: 10 : 2 × 3 = 15 viên.',
      'Sau khi cho Hạnh một nửa còn 15 ⟹ Ban đầu có 15 × 2 = 30 viên.'
    ],
    options: ['30', '28', '26', '32', '34'], answer: 0,
    explanation: 'Tính ngược từ cuối:\n• Trước bước 3: 6 : (1 − 1/4) = 8 (viên).\n• Trước bước 2: (8 + 2) : (1 − 1/3) = 15 (viên).\n• Ban đầu: 15 × 2 = 30 (viên).\nĐáp án: A. 30'
  },
  {
    id: 'm4_c35', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 35', subtopic: 'Dạng 5: Tỉ số không đổi & Hoán đổi',
    type: 'open', targetSec: 120,
    text: 'Ban đầu tỉ số thẻ bài của Bình và Châu là 2 : 3. Mẹ cho Bình và Châu một số thẻ bài lúc này tỉ số thẻ bài của Bình và Châu là 2 : 3. Nếu số thẻ bài mẹ cho Bình và Châu đổi cho nhau thì Bình hơn Châu 12 thẻ bài. Hỏi hiệu của tổng số thẻ bài mẹ đã cho Bình, Châu và tổng số thẻ bài của Bình, Châu lúc đầu là bao nhiêu?',
    keywords: ['đầu 2:3', 'thêm vẫn 2:3', 'đổi cho nhau Bình hơn Châu 12', 'hiệu tổng cho và tổng đầu'],
    strategy: 'Thêm vào mà tỉ số 2:3 KHÔNG ĐỔI ⟹ lượng mẹ cho cũng phải có tỉ số 2 : 3! Gọi phần ban đầu là p, phần cho là k.',
    steps: [
      'Đặt ban đầu Bình = 2p, Châu = 3p (tổng đầu 5p). Vì tỉ số sau vẫn 2:3 nên mẹ cho Bình = 2k, Châu = 3k (tổng cho 5k).',
      'Khi đổi lượng cho nhau: Bình thành 2p + 3k, Châu thành 3p + 2k.',
      'Hiệu lúc này = (2p + 3k) − (3p + 2k) = k − p = 12!',
      'Hiệu giữa tổng cho và tổng đầu = 5k − 5p = 5 × (k − p) = 5 × 12 = 60.'
    ],
    answer: '60', acceptedAnswers: ['60'],
    explanation: 'Đặt đầu (2p, 3p) và mẹ cho (2k, 3k) vì tỉ số giữ nguyên 2:3.\nKhi hoán đổi phần cho: Bình = 2p + 3k, Châu = 3p + 2k ⟹ Bình − Châu = k − p = 12.\nVậy Tổng mẹ cho − Tổng ban đầu = 5k − 5p = 5 × 12 = 60.'
  },
  {
    id: 'm4_c36', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 36', subtopic: 'Dạng 3: Tổng – Tỉ phân số',
    type: 'open', targetSec: 90,
    text: 'Trong bữa tiệc sinh nhật của mình, Quang mời 41 người bạn. Tuy nhiên có một số bạn đi cùng với bạn mình nên số bạn nam tăng thêm 1/5 (so với số bạn nam ban đầu) và số bạn nữ tăng thêm 1/7 (so với số bạn nữ ban đầu). Lúc này số bạn nam bằng bạn nữ (không tính Quang). Hỏi ban đầu Quang mời bao nhiêu bạn nữ?',
    keywords: ['mời 41 bạn', 'nam tăng 1/5', 'nữ tăng 1/7', 'sau bằng nhau'],
    strategy: '6/5 Nam = 8/7 Nữ ⟹ Quy đồng tử số thành 24 để tìm tỉ số Nam : Nữ ban đầu!',
    steps: [
      'Số nam sau = 6/5 Nam đầu; Số nữ sau = 8/7 Nữ đầu.',
      'Vì Nam sau = Nữ sau ⟹ 24/20 Nam đầu = 24/21 Nữ đầu ⟹ Nam đầu = 20 phần, Nữ đầu = 21 phần.',
      'Tổng số phần = 20 + 21 = 41 phần = 41 bạn ⟹ 1 phần = 1 bạn ⟹ Nữ ban đầu = 21 bạn.'
    ],
    answer: '21', acceptedAnswers: ['21'],
    explanation: '6/5 Nam = 8/7 Nữ ⟹ 24/20 Nam = 24/21 Nữ ⟹ Nam đầu có 20 phần, Nữ đầu có 21 phần.\nTổng = 41 phần ứng với 41 bạn ⟹ Có 21 bạn nữ được mời ban đầu.'
  },
  {
    id: 'm4_c37', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 37', subtopic: 'Dạng 6: Phân số phần còn lại',
    type: 'open', targetSec: 60,
    text: 'Ban đầu Nam có một số tiền. Nam cho Bình, Châu và Giang một số tiền theo thứ tự bằng 1/3, 1/4, 1/5 số tiền ban đầu. Lúc này Nam còn lại 156 nghìn đồng. Hỏi ban đầu Nam có bao nhiêu tiền? (đơn vị: nghìn đồng)',
    keywords: ['1/3, 1/4, 1/5 số tiền ban đầu', 'còn 156 nghìn'],
    strategy: 'Chú ý cả 3 phân số đều tính trên SỐ TIỀN BAN ĐẦU! Tìm phân số còn lại = 1 − (1/3 + 1/4 + 1/5).',
    steps: [
      'Tổng phân số đã cho = 1/3 + 1/4 + 1/5 = (20 + 15 + 12)/60 = 47/60.',
      'Phân số còn lại = 1 − 47/60 = 13/60 ứng với 156 nghìn đồng.',
      'Ban đầu có = 156 : 13 × 60 = 12 × 60 = 720 (nghìn đồng).'
    ],
    answer: '720', acceptedAnswers: ['720', '720000'],
    explanation: 'Phần tiền đã cho: 1/3 + 1/4 + 1/5 = 47/60 số tiền ban đầu.\nPhần còn lại: 13/60 ứng với 156 nghìn đồng.\nBan đầu Nam có: 156 : 13 × 60 = 720 (nghìn đồng).'
  },
  {
    id: 'm4_c38', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 38', subtopic: 'Dạng 5: Trung bình cộng',
    type: 'mc', targetSec: 45,
    text: 'Hạnh làm một số bài kiểm tra và còn một bài kiểm tra cuối cùng, nếu bài kiểm tra cuối cùng Hạnh làm được 76 điểm thì số điểm trung bình của bạn là 82 điểm, còn nếu Hạnh làm được 97 điểm thì số điểm trung bình của bạn là 85 điểm. Hỏi Hạnh đã làm tất cả bao nhiêu bài kiểm tra?',
    keywords: ['76 -> TB 82', '97 -> TB 85', 'bao nhiêu bài kiểm tra'],
    strategy: 'Công thức nhanh: Số bài = (Điểm mới − Điểm cũ) : (TB mới − TB cũ).',
    steps: ['Tổng điểm tăng: 97 − 76 = 21 điểm.', 'Trung bình tăng: 85 − 82 = 3 điểm.', 'Số bài kiểm tra = 21 : 3 = 7 bài.'],
    options: ['5', '6', '7', '8', '9'], answer: 2,
    explanation: 'Số bài kiểm tra = (97 − 76) : (85 − 82) = 21 : 3 = 7 (bài).\nĐáp án: C. 7'
  },
  {
    id: 'm4_c39', mang: 'mang4', group: 'm4_all', source: 'Mảng 4 • Câu 39', subtopic: 'Dạng 5: Trung bình cộng thời gian',
    type: 'open', targetSec: 60,
    text: 'Đội bóng lớp 4A gồm 10 thành viên tham gia giải bóng đá của trường. Một trận bóng gồm 2 hiệp, mỗi hiệp 20 phút. Thời gian được đá bóng của các thành viên là như nhau. Hỏi mỗi trận, mỗi bạn đã được đá trong bao nhiêu phút? Biết rằng trong lúc đá bóng có đúng 7 thành viên đang đá trên sân và được thay người tự do.',
    keywords: ['10 thành viên', '2 hiệp × 20 phút', '7 thành viên trên sân', 'như nhau'],
    strategy: 'Tính TỔNG số phút thi đấu của cả 7 vị trí trên sân rồi chia đều cho 10 thành viên!',
    steps: [
      'Tổng thời lượng trận đấu = 2 × 20 = 40 phút.',
      'Tổng lượt phút trên sân của cả đội = 7 × 40 = 280 (phút-người).',
      'Mỗi bạn được đá = 280 : 10 = 28 phút.'
    ],
    answer: '28', acceptedAnswers: ['28'],
    explanation: 'Một trận dài 2 × 20 = 40 (phút).\nTổng thời gian 7 cầu thủ trên sân = 7 × 40 = 280 (phút).\nMỗi bạn trong 10 bạn được đá = 280 : 10 = 28 (phút).'
  }
];
