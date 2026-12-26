window.VTMO_QUESTIONS_M5 = [
  {
    id: 'm5_c1', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 1', subtopic: 'Dạng 1: Mua bán – Thừa thiếu',
    type: 'mc', targetSec: 40,
    text: 'Minh mua 3 quyển vở thì còn lại 5 000 đồng. Nếu Minh mua 5 quyển vở thì thiếu 19 000 đồng. Hỏi Minh mua một quyển vở giá bao nhiêu đồng?',
    keywords: ['3 quyển còn 5 000', '5 quyển thiếu 19 000', 'giá 1 quyển'],
    strategy: 'Số tiền chênh lệch giữa "còn thừa" và "bị thiếu" chính là giá của số quyển vở mua thêm!',
    steps: [
      'Số vở mua thêm: 5 − 3 = 2 (quyển).',
      'Tiền mua thêm 2 quyển = 5 000 + 19 000 = 24 000 (đồng).',
      'Giá 1 quyển vở = 24 000 : 2 = 12 000 (đồng).'
    ],
    options: ['5 000', '10 000', '12 000', '19 000', '24 000'], answer: 2,
    explanation: 'Mua thêm 5 − 3 = 2 quyển tốn thêm: 5 000 + 19 000 = 24 000 (đồng).\nGiá 1 quyển = 24 000 : 2 = 12 000 (đồng).\nĐáp án: C. 12 000'
  },
  {
    id: 'm5_c2', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 2', subtopic: 'Dạng 1: Góp tiền mua chung',
    type: 'open', targetSec: 35,
    text: 'Tí muốn mua một quyển sách nhưng thiếu 15 nghìn. Sửu muốn mua cùng quyển sách đó nhưng thiếu 20 nghìn. Tí và Sửu cùng góp tiền lại thì vừa đủ tiền để mua quyển sách. Hỏi quyển sách giá bao nhiêu nghìn đồng?',
    keywords: ['Tí thiếu 15 nghìn', 'Sửu thiếu 20 nghìn', 'góp lại vừa đủ'],
    strategy: 'Góp lại vừa đủ ⟹ số tiền Sửu có đúng bằng phần Tí thiếu (15 nghìn)!',
    steps: [
      'Số tiền Sửu đang có đúng bằng phần Tí thiếu là 15 nghìn.',
      'Mà Sửu còn thiếu 20 nghìn mới đủ mua ⟹ Giá sách = 15 + 20 = 35 nghìn đồng.'
    ],
    answer: '35', acceptedAnswers: ['35'],
    explanation: 'Vì hai bạn góp lại vừa đủ mua sách nên tiền của Sửu đúng bằng tiền Tí còn thiếu (15 nghìn).\nGiá quyển sách = 15 + 20 = 35 (nghìn đồng).'
  },
  {
    id: 'm5_c3', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 3', subtopic: 'Dạng 3: Đổi vỏ lon',
    type: 'open', targetSec: 50,
    text: 'Một cửa hàng tiện lợi đang có chương trình khuyến mãi như sau: “Cứ 3 vỏ lon nước ngọt thì đổi được một lon nước ngọt”. Số tiền của Thanh vừa đủ mua được 11 lon nước ngọt. Hỏi với chương trình khuyến mãi như thế thì Thanh có được nhiều nhất bao nhiêu lon nước ngọt từ cửa hàng này?',
    keywords: ['3 vỏ đổi 1 lon', 'mua 11 lon', 'nhiều nhất bao nhiêu lon'],
    strategy: 'Đổi theo từng đợt và nhớ: lon mới đổi được sau khi uống hết LẠI CÓ VỎ để đổi tiếp!',
    steps: [
      'Mua 11 lon ⟹ uống hết được 11 vỏ.',
      'Đợt 1: 11 vỏ đổi 3 lon (dư 2 vỏ). Uống 3 lon có tổng 3 + 2 = 5 vỏ.',
      'Đợt 2: 5 vỏ đổi 1 lon (dư 2 vỏ). Uống 1 lon có tổng 1 + 2 = 3 vỏ.',
      'Đợt 3: 3 vỏ đổi thêm 1 lon nữa! Tổng = 11 + 3 + 1 + 1 = 16 lon.'
    ],
    answer: '16', acceptedAnswers: ['16'],
    explanation: 'Mua 11 lon.\n• 11 vỏ → đổi 3 lon + dư 2 vỏ (có 5 vỏ).\n• 5 vỏ → đổi 1 lon + dư 2 vỏ (có 3 vỏ).\n• 3 vỏ → đổi 1 lon.\nTổng cộng = 11 + 3 + 1 + 1 = 16 (lon).'
  },
  {
    id: 'm5_c4', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 4', subtopic: 'Dạng 1: Mệnh giá tiền – Nhóm đều',
    type: 'open', targetSec: 50,
    text: 'An và Bình, mỗi người mua một bộ đồ chơi giống nhau. Biết An sử dụng 60 tờ tiền loại $2. Bình sử dụng $1, $2 và $5 với số tờ tiền mỗi loại bằng nhau. Hỏi Bình sử dụng tất cả bao nhiêu tờ tiền để mua món đồ chơi này?',
    keywords: ['60 tờ $2', '$1, $2, $5 số tờ bằng nhau'],
    strategy: 'Tính giá đồ chơi (60 × 2 = $120). Gom mỗi loại 1 tờ thành 1 bộ ($1 + $2 + $5 = $8) rồi chia!',
    steps: [
      'Giá món đồ chơi = 60 × 2 = $120.',
      'Mỗi bộ gồm 1 tờ $1, 1 tờ $2, 1 tờ $5 có giá $8 (gồm 3 tờ).',
      'Số bộ = 120 : 8 = 15 bộ ⟹ Tổng số tờ = 15 × 3 = 45 tờ.'
    ],
    answer: '45', acceptedAnswers: ['45'],
    explanation: 'Giá đồ chơi = 60 × 2 = 120 ($).\nMỗi nhóm gồm 3 tờ ($1, $2, $5) trị giá 8 ($).\nSố nhóm = 120 : 8 = 15 ⟹ Bình dùng 15 × 3 = 45 (tờ).'
  },
  {
    id: 'm5_c5', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 5', subtopic: 'Dạng 1: Ít tờ tiền nhất',
    type: 'mc', targetSec: 60,
    text: 'Dịp Tết năm rồi, tổng số tiền mừng tuổi mà Nhi nhận được là 1 285 000 đồng. Hỏi Nhi có ít nhất bao nhiêu tờ tiền, biết rằng Nhi chỉ có một tờ tiền 500 000 đồng?',
    keywords: ['1 285 000 đồng', 'ít nhất bao nhiêu tờ', 'chỉ có 1 tờ 500 000'],
    strategy: 'Dùng hết tờ lớn trước (500k chỉ 1 tờ), phần còn lại 785k ưu tiên mệnh giá lớn nhất có thể: 200k, 100k, 50k, 20k, 10k, 5k!',
    steps: [
      'Dùng 1 tờ 500k ⟹ còn 1 285 − 500 = 785 (nghìn).',
      'Dùng 3 tờ 200k (= 600k) ⟹ còn 185k.',
      '185k = 1×100k + 1×50k + 1×20k + 1×10k + 1×5k (5 tờ).',
      'Tổng = 1 + 3 + 5 = 9 tờ.'
    ],
    options: ['12', '11', '10', '9', '8'], answer: 3,
    explanation: 'Sau khi dùng đúng 1 tờ 500k còn 785k:\n785k = 3×200k + 1×100k + 1×50k + 1×20k + 1×10k + 1×5k (8 tờ).\nÍt nhất: 1 + 8 = 9 (tờ).\nĐáp án: D. 9'
  },
  {
    id: 'm5_c6', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 6', subtopic: 'Dạng 1: So sánh hóa đơn',
    type: 'mc', targetSec: 40,
    text: 'Hai bạn Tiên, Sơn có cùng số tiền và đi nhà sách mua dụng cụ học tập như sau:\n• Tiên mua 3 bút chì và 4 cuốn tập thì còn dư $7.\n• Sơn mua 3 bút chì và 3 cuốn tập thì còn dư $28.\nHỏi cuốn tập có giá bao nhiêu $?',
    keywords: ['cùng số tiền', '3 bút + 4 tập dư $7', '3 bút + 3 tập dư $28'],
    strategy: 'Cả hai đều mua 3 bút chì giống nhau ⟹ Tiên mua hơn 1 cuốn tập nên tiền dư giảm đúng bằng giá 1 cuốn tập!',
    steps: ['Tiên mua hơn Sơn: 4 − 3 = 1 cuốn tập.', 'Tiền dư ít hơn = 28 − 7 = $21 ⟹ 1 cuốn tập giá $21.'],
    options: ['$7', '$28', '$14', '$35', '$21'], answer: 4,
    explanation: 'Hai bạn có cùng tiền và đều mua 3 bút chì, Tiên mua thêm 1 cuốn tập nên dư ít hơn 28 − 7 = 21 ($).\nGiá 1 cuốn tập là $21.\nĐáp án: E. $21'
  },
  {
    id: 'm5_c7', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 7', subtopic: 'Dạng 1: Mệnh giá tiền & Điều kiện',
    type: 'mc', targetSec: 75,
    text: 'Khánh bỏ tiền tiết kiệm của mình vào 1 con heo đất. Biết các thông tin có được như sau:\n• Mỗi lần chỉ bỏ vào heo đất một trong các tờ tiền có mệnh giá: 1 nghìn đồng, 2 nghìn đồng, 5 nghìn đồng, 10 nghìn đồng hoặc 20 nghìn đồng. Mỗi mệnh giá này đều có ít nhất một lần được bỏ vào;\n• Có tổng cộng 10 lần bỏ tiền vào heo đất;\n• Có 3 lần bỏ tờ tiền mệnh giá 5 nghìn đồng;\n• Số lần bỏ tờ tiền mệnh giá 10 nghìn đồng nhiều hơn số lần bỏ các tờ tiền có mệnh giá khác.\nHỏi Khánh đã bỏ vào heo đất tổng cộng bao nhiêu nghìn đồng?',
    keywords: ['5 mệnh giá đều ≥ 1 lần', 'tổng 10 lần', '5k có 3 lần', '10k nhiều hơn các loại khác'],
    strategy: '4 mệnh giá khác {1k, 2k, 5k, 20k} tốn ít nhất 1 + 1 + 3 + 1 = 6 lần, còn lại tối đa 4 lần cho 10k — vừa khít > 3!',
    steps: [
      'Ít nhất 1k (1 lần), 2k (1 lần), 5k (3 lần), 20k (1 lần) ⟹ đã chiếm 6 lần.',
      'Số lần còn lại là 10 − 6 = 4 lần. Để 10k nhiều hơn mọi loại khác (> 3) thì 10k phải có đúng 4 lần!',
      'Tổng tiền = 1×1 + 1×2 + 3×5 + 4×10 + 1×20 = 78 (nghìn đồng).'
    ],
    options: ['47', '58', '78', '85', '115'], answer: 2,
    explanation: 'Các loại 1k, 2k, 20k mỗi loại ≥ 1 lần, loại 5k đúng 3 lần, loại 10k phải > 3 (tức ≥ 4).\nVì 1 + 1 + 3 + 4 + 1 = 10 vừa đủ tổng số lần nên số lần của {1k, 2k, 5k, 10k, 20k} lần lượt là 1, 1, 3, 4, 1.\nTổng = 1 + 2 + 15 + 40 + 20 = 78 (nghìn).\nĐáp án: C. 78'
  },
  {
    id: 'm5_c8', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 8', subtopic: 'Dạng 1: Đơn giá chữ cái & chữ số',
    type: 'open', targetSec: 75,
    text: 'Nam và Phúc đã đến một cửa hàng quà lưu niệm. Trong cửa hàng có bán các chữ cái có giá bằng nhau và các chữ số có giá bằng nhau để ghép lại thành vòng đeo tay.\n• Nam đã mua một vòng tay có các kí tự “NAM08” giá 31 nghìn đồng;\n• Phúc đã mua một vòng tay có các kí tự “PHUC2023” với giá 44 nghìn đồng.\nHỏi chiếc vòng tay có các kí tự “VTMO080123” giá bao nhiêu nghìn đồng?',
    keywords: ['NAM08 (3 chữ, 2 số) = 31', 'PHUC2023 (4 chữ, 4 số) = 44', 'VTMO080123 (4 chữ, 6 số)'],
    strategy: 'Gấp đôi vòng của Nam để có 4 số giống vòng Phúc, rồi trừ đi để tìm giá 1 chữ cái!',
    steps: [
      'NAM08 gồm 3 chữ + 2 số = 31 ⟹ Gấp đôi: 6 chữ + 4 số = 62.',
      'PHUC2023 gồm 4 chữ + 4 số = 44.',
      'Hiệu = 2 chữ = 62 − 44 = 18 ⟹ 1 chữ cái = 9 nghìn; 1 chữ số = (31 − 27) : 2 = 2 nghìn.',
      'VTMO080123 gồm 4 chữ + 6 số = 4×9 + 6×2 = 48 nghìn đồng.'
    ],
    answer: '48', acceptedAnswers: ['48'],
    explanation: '2×(3 chữ + 2 số) − (4 chữ + 4 số) = 2 chữ = 62 − 44 = 18 ⟹ 1 chữ = 9.\n1 số = (31 − 3×9) : 2 = 2.\n“VTMO080123” gồm 4 chữ + 6 số = 4×9 + 6×2 = 48 (nghìn đồng).'
  },
  {
    id: 'm5_c9', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 9', subtopic: 'Dạng 2: Phân chia tối đa học sinh',
    type: 'mc', targetSec: 75,
    text: 'Cô giáo có 90 quyển vở. Sau khi cô cho An 5 quyển vở thì cô đem số vở còn lại phát cho Bình, Châu, Dũng mỗi bạn 10 cuốn. Tất cả số vở còn lại cô phát cho các bạn trong lớp sao cho mỗi bạn còn lại đều có vở và có số vở khác nhau. Hỏi lớp của An có nhiều nhất là bao nhiêu học sinh?',
    keywords: ['90 vở', 'An 5, Bình Châu Dũng mỗi người 10', 'còn lại khác nhau ≥1', 'nhiều nhất bao nhiêu HS'],
    strategy: 'Muốn chia cho nhiều bạn nhất thì phát từ nhỏ nhất có thể: 1, 2, 3, 4... cho đến hết số vở còn lại (55 quyển)!',
    steps: [
      'Số vở còn lại sau 4 bạn đầu = 90 − 5 − 3×10 = 55 quyển.',
      'Phát lần lượt 1 + 2 + 3 + ... + 10 = 55 vừa tròn cho thêm 10 bạn!',
      'Tổng số học sinh nhiều nhất = 4 + 10 = 14 bạn.'
    ],
    options: ['11', '14', '15', '16', '20'], answer: 1,
    explanation: 'Còn lại: 90 − 5 − 30 = 55 (quyển).\nVì 1 + 2 + ... + 10 = 55 nên phát được nhiều nhất cho 10 bạn khác nhau nữa.\nCả lớp có nhiều nhất: 4 + 10 = 14 (học sinh).\nĐáp án: B. 14'
  },
  {
    id: 'm5_c10', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 10', subtopic: 'Dạng 2: Quy luật ghép bàn',
    type: 'mc', targetSec: 45,
    text: 'Trong buổi tiệc sinh nhật, Thanh dùng các bàn nhỏ ghép lại thành một bàn dài như hình vẽ bên dưới. Nếu Thanh mời 20 người bạn, hỏi cần bao nhiêu cái bàn nhỏ để ghép lại thành một bàn dài?',
    diagram: {
      type: 'svg', title: '3 bàn nhỏ ghép thành bàn dài ngồi được 8 người', viewBox: '0 0 340 140',
      body: `
        <g transform="translate(80,45)">
          <rect x="0" y="0" width="60" height="48" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
          <rect x="60" y="0" width="60" height="48" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
          <rect x="120" y="0" width="60" height="48" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
        </g>
        <g fill="#f8fafc" stroke="#0f172a" stroke-width="2">
          <circle cx="110" cy="24" r="14"/><circle cx="170" cy="24" r="14"/><circle cx="230" cy="24" r="14"/>
          <circle cx="110" cy="114" r="14"/><circle cx="170" cy="114" r="14"/><circle cx="230" cy="114" r="14"/>
          <circle cx="58" cy="69" r="14"/><circle cx="282" cy="69" r="14"/>
        </g>
        <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
          <text x="110" y="28">🙂</text><text x="170" y="28">🙂</text><text x="230" y="28">🙂</text>
          <text x="110" y="118">🙂</text><text x="170" y="118">🙂</text><text x="230" y="118">🙂</text>
          <text x="58" y="73">🙂</text><text x="282" y="73">🙂</text>
        </g>`
    },
    keywords: ['ghép bàn dài', '20 người bạn'],
    strategy: '2 người ngồi ở hai đầu bàn dài; mỗi bàn nhỏ thêm vào giữ 2 chỗ ngồi ở hai bên (trên và dưới)!',
    steps: [
      'Số chỗ trên và dưới (không tính 2 đầu): 20 − 2 = 18 người.',
      'Mỗi bàn chứa 2 người (1 trên, 1 dưới) ⟹ Số bàn = 18 : 2 = 9 cái bàn.'
    ],
    options: ['10', '9', '11', '8', '5'], answer: 1,
    explanation: 'Hai đầu bàn ngồi 2 người. Còn lại 20 − 2 = 18 người chia đều hai bên trên/dưới, mỗi bàn ngồi 2 người.\nSố bàn cần dùng = 18 : 2 = 9 (bàn).\nĐáp án: B. 9'
  },
  {
    id: 'm5_c11', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 11', subtopic: 'Dạng 2: Đóng gói có dư',
    type: 'mc', targetSec: 30,
    text: 'Cô giáo mua một số quyển vở để làm quà tặng cho các bạn học sinh giỏi trong lớp. Mỗi phần quà gồm 15 quyển vở. Cô gói được 12 phần quà và còn dư 10 quyển vở. Hỏi cô đã mua tất cả bao nhiêu quyển vở?',
    keywords: ['15 quyển/phần', '12 phần', 'dư 10'],
    strategy: 'Tổng = Số phần × Số vở mỗi phần + Phần dư.',
    steps: ['12 × 15 + 10 = 180 + 10 = 190.'],
    options: ['180', '170', '200', '190', '210'], answer: 3,
    explanation: 'Số vở cô đã mua = 12 × 15 + 10 = 190 (quyển).\nĐáp án: D. 190'
  },
  {
    id: 'm5_c12', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 12', subtopic: 'Dạng 2: Chia nhóm 2 lượt',
    type: 'open', targetSec: 50,
    text: 'Thầy tổ chức trò chơi “kết đoàn” cho học sinh nhóm lớp 3 như sau:\n• Lượt thứ nhất: Thầy yêu cầu kết thành các nhóm, mỗi nhóm gồm 1 nam và 1 nữ. Kết quả không học sinh nào bị loại.\n• Lượt thứ hai: Thầy yêu cầu kết thành các nhóm, mỗi nhóm gồm 1 nam và 2 nữ. Kết quả có 4 bạn nam bị loại.\nHỏi có tất cả bao nhiêu học sinh tham gia trò chơi?',
    keywords: ['1 nam 1 nữ đủ hết', '1 nam 2 nữ dư 4 nam'],
    strategy: 'Lượt 1 đủ hết ⟹ Nam = Nữ! Lượt 2 thừa 4 nam ⟹ số bạn nữ còn ít bằng nửa số nam ghép nhóm...',
    steps: [
      'Lượt 1 ⟹ Số nam = Số nữ.',
      'Lượt 2: mỗi bạn nam ghép nhóm cần 2 bạn nữ; cứ 2 nhóm lại dư 1 nam! Cụ thể: mỗi nam ghép đôi mất thêm 1 nữ so với nam ⟹ số bạn nam thừa ra (4 bạn) ứng với 4 nhóm được tạo!',
      'Số nhóm tạo ở lượt 2 là 4 nhóm ⟹ Có 4 × 2 = 8 bạn nữ và 8 bạn nam ⟹ Tổng 16 học sinh.'
    ],
    answer: '16', acceptedAnswers: ['16'],
    explanation: 'Lượt 1 cho thấy Số nam = Số nữ.\nỞ lượt 2, có 4 bạn nam bị loại (dù số nam = số nữ ban đầu), chứng tỏ số nam ghép được vào nhóm đúng bằng nửa số nữ, phần nửa còn lại là 4 bạn nam bị loại!\nVậy có 4 nhóm ⟹ 8 bạn nam và 8 bạn nữ ⟹ Tổng = 16 học sinh.'
  },
  {
    id: 'm5_c13', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 13', subtopic: 'Dạng 2: Hai loại hộp & Điều kiện tổng',
    type: 'open', targetSec: 75,
    text: 'Hạnh bỏ 50 viên bi vào hai loại hộp có kích thước khác nhau. Hộp nhỏ đựng được 4 viên bi và hộp lớn đựng được 6 viên bi. Hỏi có bao nhiêu hộp lớn được sử dụng? Biết rằng các hộp sử dụng đều được xếp đầy bi và tổng số hộp nhỏ hơn 10.',
    keywords: ['50 viên bi', 'nhỏ 4, lớn 6', 'tổng số hộp < 10', 'bao nhiêu hộp lớn'],
    strategy: 'Chú ý cụm từ "tổng số hộp nhỏ hơn 10" (tức hộp nhỏ + hộp lớn < 10)! Tìm số hộp lớn lớn nhất có thể.',
    steps: [
      '4x + 6y = 50 ⟹ 2x + 3y = 25 (y phải lẻ vì 2x chẵn).',
      'Thử y lẻ giảm dần: y = 7 ⟹ 2x = 4 ⟹ x = 2 (tổng 2 + 7 = 9 < 10, ĐẠT!).',
      'Thử y = 5 ⟹ x = 5 (tổng 10, KHÔNG < 10); y = 3 ⟹ x = 8 (11, loại).'
    ],
    answer: '7', acceptedAnswers: ['7'],
    explanation: 'Gọi số hộp nhỏ là x, hộp lớn là y (x + y < 10).\n4x + 6y = 50 ⟹ 2x + 3y = 25.\n• Nếu y = 7 thì x = 2 ⟹ tổng 9 < 10 (thỏa mãn).\n• Nếu y = 5 thì x = 5 ⟹ tổng 10 (loại).\nVậy có 7 hộp lớn.'
  },
  {
    id: 'm5_c14', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 14', subtopic: 'Dạng 4: So sánh phương án giá vé',
    type: 'open', targetSec: 45,
    text: 'Dịp lễ vừa rồi, Khang đi chơi ở một khu vui chơi giải trí có 2 lựa chọn cho giá vé như sau:\nPHƯƠNG ÁN 1: Vé cổng 150 nghìn, trò chơi 30 nghìn/trò.\nPHƯƠNG ÁN 2: Trọn gói 350 nghìn (bao gồm vé cổng và không hạn chế trò chơi).\nKhang chọn cho mình phương án 1 và đó là lựa chọn tốt hơn phương án 2. Hỏi số trò chơi tối đa mà Khang đã chơi là bao nhiêu?',
    keywords: ['PA1 150 + 30/trò', 'PA2 350', 'PA1 tốt hơn (rẻ hơn)', 'tối đa'],
    strategy: 'Tìm số trò tối đa sao cho tiền PA1 < 350 nghìn!',
    steps: ['Chênh lệch giá tối đa = 350 − 150 = 200 nghìn.', '200 : 30 = 6 dư 20 ⟹ chơi tối đa 6 trò (tốn 330k < 350k).'],
    answer: '6', acceptedAnswers: ['6'],
    explanation: 'Hiệu số tiền còn lại cho trò chơi để PA1 rẻ hơn PA2 là dưới 350 − 150 = 200 (nghìn).\nVới 200 nghìn: 200 : 30 = 6 dư 20.\nVậy Khang chơi tối đa 6 trò (tổng 330 nghìn < 350 nghìn).'
  },
  {
    id: 'm5_c15', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 15', subtopic: 'Dạng 4: Chẵn – Lẻ & Tối ưu số lượt',
    type: 'open', targetSec: 75,
    text: 'Bác thợ cần chuyển 87 viên gạch từ dưới đất lên tầng cao. Số viên gạch mỗi lần bác di chuyển là một số lẻ và ít hơn 19 viên gạch. Hỏi bác thợ cần ít nhất bao nhiêu lượt để chuyển hết 87 viên gạch lên tầng cao?',
    keywords: ['87 viên gạch', 'mỗi lần số lẻ < 19', 'ít nhất bao nhiêu lượt'],
    strategy: 'Số lẻ lớn nhất < 19 là 17. Nhưng CẨN THẬN TÍNH CHẴN LẺ: 87 là số LẺ, nên tổng số lượt cũng phải là SỐ LẺ!',
    steps: [
      'Mỗi lần chuyển nhiều nhất 17 viên ⟹ 87 : 17 = 5 dư 2 (5 lượt không đủ).',
      'Thử 6 lượt? Tổng của 6 số lẻ là số CHẴN, không thể bằng 87 (lẻ)!',
      'Vậy cần ít nhất 7 lượt (ví dụ: 17, 17, 17, 17, 9, 5, 5 hoặc 17×4 + 7×2 + 5 = 87).'
    ],
    answer: '7', acceptedAnswers: ['7'],
    explanation: 'Mỗi lượt chuyển tối đa 17 viên nên 5 lượt chỉ được tối đa 85 < 87.\nVì tổng 6 số lẻ luôn chẵn (≠ 87) nên 6 lượt cũng không thể hết đúng 87 viên.\nVới 7 lượt hoàn toàn được (vd: 17 + 17 + 17 + 17 + 7 + 7 + 5 = 87). Vậy ít nhất 7 lượt.'
  },
  {
    id: 'm5_c16', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 16', subtopic: 'Dạng 5: Chu kỳ 7 ngày',
    type: 'mc', targetSec: 35,
    text: 'Sinh nhật của An vào ngày thứ tư. Sinh nhật của Bình sau An 17 ngày. Hỏi sinh nhật của Bình vào thứ mấy?',
    keywords: ['thứ Tư', 'sau 17 ngày'],
    strategy: 'Lấy 17 chia 7 tìm số dư rồi cộng từ Thứ Tư!',
    steps: ['17 : 7 = 2 tuần dư 3 ngày.', 'Thứ Tư + 3 ngày = Thứ Bảy.'],
    options: ['Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy', 'Chủ nhật'], answer: 3,
    explanation: '17 : 7 = 2 (dư 3).\nSau Thứ Tư 3 ngày là Thứ Bảy.\nĐáp án: D. Thứ bảy'
  },
  {
    id: 'm5_c17', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 17', subtopic: 'Dạng 5: Suy luận thứ trong tuần',
    type: 'open', targetSec: 40,
    text: 'Biết rằng ngày trước của ngày hôm qua là ngày chủ nhật. Hỏi thêm bao nhiêu ngày nữa tính từ ngày hôm nay thì đến ngày chủ nhật? Ví dụ, từ thứ hai đến thứ tư được tính là 2 ngày.',
    keywords: ['ngày trước của hôm qua là Chủ nhật', 'từ hôm nay đến Chủ nhật'],
    strategy: 'Tìm xem hôm nay là thứ mấy trước!',
    steps: ['Ngày trước của hôm qua là CN ⟹ Hôm qua là Thứ Hai ⟹ Hôm nay là Thứ Ba.', 'Từ Thứ Ba đến Chủ nhật tới: 7 − 2 = 5 ngày nữa (tức +5 ngày).'],
    answer: '5', acceptedAnswers: ['5'],
    explanation: 'Hôm kia (trước hôm qua) là Chủ nhật ⟹ Hôm qua là Thứ Hai ⟹ Hôm nay là Thứ Ba.\nTừ Thứ Ba đến Chủ nhật còn 5 ngày nữa.'
  },
  {
    id: 'm5_c18', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 18', subtopic: 'Dạng 5: Tháng 2 năm nhuận có 5 Chủ nhật',
    type: 'mc', targetSec: 75,
    text: 'Một năm nào đó, tháng 2 có 5 ngày Chủ nhật. Hỏi ngày 13 tháng 1 năm đó là thứ mấy?',
    keywords: ['tháng 2 có 5 Chủ nhật', 'ngày 13 tháng 1'],
    strategy: 'Tháng 2 bình thường có 28 ngày = 4 tuần đúng ⟹ chỉ có 4 Chủ nhật! Muốn có 5 Chủ nhật thì tháng 2 PHẢI có 29 ngày và 01/02 là Chủ nhật!',
    steps: [
      'Tháng 2 có 5 Chủ nhật ⟹ Năm nhuận (29 ngày), và ngày 01/02 (cũng như 29/02) là Chủ nhật.',
      'Từ 13/01 đến 01/02 có: (31 − 13) + 1 = 19 ngày.',
      '19 : 7 = 2 tuần dư 5 ngày. Lùi 5 ngày từ Chủ nhật (hoặc tiến 2 ngày) ⟹ Thứ Ba!'
    ],
    options: ['Chủ nhật (0001)', 'Thứ Hai (0002)', 'Thứ Ba (0003)', 'Thứ Tư (0004)', 'Thứ Năm (0005)', 'Thứ Sáu (0006)', 'Thứ Bảy (0007)'],
    answer: 2,
    explanation: 'Để tháng 2 có 5 ngày Chủ nhật thì năm đó phải nhuận (29 ngày) và ngày 01/02 là Chủ nhật (cũng như 08, 15, 22, 29/02).\nTừ 13/01 đến 01/02 cách 19 ngày; 19 : 7 = 2 dư 5.\nLùi 5 ngày từ Chủ nhật được Thứ Ba.\nĐáp án: Thứ Ba (0003)'
  },
  {
    id: 'm5_c19', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 19', subtopic: 'Dạng 5: Đếm ngày chẵn – lẻ trong năm',
    type: 'open', targetSec: 60,
    text: 'Ngày 10 tháng 01 được xem là ngày chẵn, ngày 11 tháng 4 được xem là ngày lẻ. Hỏi trong năm 2021 số ngày lẻ nhiều hơn số ngày chẵn bao nhiêu ngày?',
    keywords: ['năm 2021 (không nhuận)', 'ngày lẻ nhiều hơn ngày chẵn'],
    strategy: 'Mỗi tháng có 30 ngày thì số ngày lẻ = số ngày chẵn (15 = 15); mỗi tháng có 31 ngày thì dư ra 1 ngày LẺ (ngày 31); riêng tháng 2 năm 2021 có 28 ngày (14 = 14)!',
    steps: [
      'Năm 2021 là năm thường nên tháng 2 có 28 ngày (14 chẵn, 14 lẻ, chênh 0).',
      'Các tháng 30 ngày (4, 6, 9, 11) có 15 lẻ = 15 chẵn (chênh 0).',
      'Có 7 tháng có 31 ngày (1, 3, 5, 7, 8, 10, 12), mỗi tháng dư thêm 1 ngày lẻ (ngày 31) ⟹ Hơn 7 ngày!'
    ],
    answer: '7', acceptedAnswers: ['7'],
    explanation: 'Tháng 2/2021 (28 ngày) và bốn tháng 30 ngày có số ngày chẵn = số ngày lẻ.\nChỉ có 7 tháng có 31 ngày (1, 3, 5, 7, 8, 10, 12), mỗi tháng dư 1 ngày lẻ (ngày 31).\nVậy số ngày lẻ nhiều hơn 7 ngày.'
  },
  {
    id: 'm5_c20', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 20', subtopic: 'Dạng 5: Đếm ngày tổng chữ số',
    type: 'open', targetSec: 90,
    text: 'Ngày 24/01/2023 là một ngày mà tổng các chữ số dùng để viết ngày và tháng bằng tổng các chữ số dùng để viết năm (2 + 4 + 0 + 1 = 2 + 0 + 2 + 3). Hỏi trong năm 2023 có tất cả bao nhiêu ngày thoả yêu cầu như trên?',
    keywords: ['tổng chữ số ngày + tháng = 7', 'năm 2023'],
    strategy: 'Cần S(ngày) + S(tháng) = 7. Liệt kê theo từng tháng 1..12 (chú ý tổng chữ số ngày S(d) = 7 − S(m) và giới hạn số ngày mỗi tháng)!',
    steps: [
      'Tháng 01 (S=1) và Tháng 10 (S=1) cần S(ngày) = 6: có {06, 15, 24} ⟹ mỗi tháng 3 ngày (2×3 = 6 ngày).',
      'Tháng 02 (28 ngày), 11: S(m)=2 ⟹ cần S(ngày) = 5: có {05, 14, 23} ⟹ 2×3 = 6 ngày.',
      'Tháng 03, 12: S(m)=3 ⟹ cần S(ngày) = 4: có {04, 13, 22, 31} ⟹ mỗi tháng 4 ngày (2×4 = 8 ngày!).',
      'Tháng 04 (S=4): cần S(ngày)=3 ({03, 12, 21, 30} ⟹ 4 ngày); Tháng 05 (S=5): cần 2 ({02, 11, 20} ⟹ 3 ngày); Tháng 06 (S=6): cần 1 ({01, 10} ⟹ 2 ngày); Tháng 07..09: S(m)≥7 mà ngày≥01 nên S>7 (0 ngày).',
      'Tổng = 6 + 6 + 8 + 4 + 3 + 2 = 29 ngày.'
    ],
    answer: '29', acceptedAnswers: ['29'],
    explanation: 'Tổng chữ số năm 2023 là 2 + 0 + 2 + 3 = 7.\n• Tháng 01, 10 (S_th=1) → S_ng=6 {06,15,24}: 3+3 = 6 ngày.\n• Tháng 02, 11 (S_th=2) → S_ng=5 {05,14,23}: 3+3 = 6 ngày.\n• Tháng 03, 12 (S_th=3) → S_ng=4 {04,13,22,31}: 4+4 = 8 ngày.\n• Tháng 04 (S_th=4) → S_ng=3 {03,12,21,30}: 4 ngày.\n• Tháng 05 (S_th=5) → S_ng=2 {02,11,20}: 3 ngày.\n• Tháng 06 (S_th=6) → S_ng=1 {01,10}: 2 ngày.\n• Tháng 07, 08, 09: S_th ≥ 7, cộng ngày ≥ 1 luôn > 7 (0 ngày).\nTổng cộng: 6 + 6 + 8 + 4 + 3 + 2 = 29 (ngày).'
  },
  {
    id: 'm5_c21', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 21', subtopic: 'Dạng 6: Đồng hồ mất điện',
    type: 'open', targetSec: 60,
    text: 'Thanh có hai chiếc đồng hồ trong phòng ngủ. Khi mất điện, cả hai đồng hồ sẽ không hoạt động. Khi điện có trở lại, chiếc đồng hồ thứ nhất sẽ cài đặt lại thành 00:00. Còn chiếc đồng hồ thứ hai sẽ chạy tiếp theo thời gian cũ (mà nó dừng). Có một đêm, điện bị mất vào lúc 2:00 và có điện trở lại sau đó 45 phút sau đó. Hỏi khi Thanh thức giấc lúc 7:00 sáng thì hai đồng hồ lệch nhau bao nhiêu phút?',
    keywords: ['mất điện lúc 2:00', 'có lại sau 45 phút (2:45)', 'đồng hồ 1 về 00:00', 'đồng hồ 2 tiếp 2:00', 'lệch nhau'],
    strategy: 'Sau khi có điện lại (lúc 2:45 sáng), CẢ HAI đồng hồ chạy cùng tốc độ bình thường nên độ chênh giữa chúng KHÔNG ĐỔI!',
    steps: [
      'Lúc có điện lại (2:45), đồng hồ 1 chỉ 00:00, đồng hồ 2 chạy tiếp từ mốc lúc dừng là 02:00.',
      'Từ lúc đó trở đi, hai đồng hồ luôn chênh nhau đúng 2 giờ = 120 phút? Khoan: đọc kỹ câu hỏi — đề hỏi lúc 7:00 sáng chúng lệch nhau BAO NHIÊU PHÚT so với nhau: 02:00 − 00:00 = 2 giờ = 120 phút!'
    ],
    answer: '120', acceptedAnswers: ['120'],
    explanation: 'Tại thời điểm có điện lại (2:45):\n• Đồng hồ thứ nhất chỉ 00:00.\n• Đồng hồ thứ hai chạy tiếp từ lúc dừng là 02:00.\nSau đó cả hai đồng hồ đều chạy đúng tốc độ nên chúng luôn lệch nhau: 02:00 − 00:00 = 2 giờ = 120 phút! (Lúc 7:00 thực tế: đồng hồ 1 chỉ 04:15, đồng hồ 2 chỉ 06:15 ⟹ lệch 120 phút.)'
  },
  {
    id: 'm5_c22', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 22', subtopic: 'Dạng 6: Đọc đồng hồ tính thời gian',
    type: 'mc', targetSec: 35,
    text: 'Giờ toán tư duy của Hưng bắt đầu lúc 14:45. Khi kết thúc giờ học Hưng thấy đồng hồ đang hiển thị giờ như hình bên dưới. Hỏi giờ toán tư duy của Hưng kéo dài bao lâu?',
    diagram: { type: 'analogClock', clocks: [{ label: 'Lúc kết thúc', hour: 3, minute: 35, showNumbers: false }] },
    keywords: ['bắt đầu 14:45', 'đồng hồ chỉ 15:35'],
    strategy: 'Đọc kim ngắn (qua số 3 = 15 giờ) và kim dài (số 7 = 35 phút), rồi trừ 14:45!',
    steps: ['Đồng hồ kết thúc chỉ 3 giờ 35 phút chiều = 15:35.', 'Từ 14:45 đến 15:00 là 15 phút; cộng thêm 35 phút = 50 phút.'],
    options: ['35 phút (mins)', '40 phút (mins)', '45 phút (mins)', '50 phút (mins)', '55 phút (mins)'], answer: 3,
    explanation: 'Đồng hồ chỉ 15:35.\nThời lượng học = 15:35 − 14:45 = 50 phút.\nĐáp án: D. 50 phút'
  },
  {
    id: 'm5_c23', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 23', subtopic: 'Dạng 6: Đồng hồ qua gương',
    type: 'mc', targetSec: 60,
    text: 'Lúc bắt đầu và kết thúc giờ nghỉ trưa, Hải nhìn đồng hồ của lớp qua gương và thấy đồng hồ hiển thị như hình bên dưới. Hỏi thời gian nghỉ trưa của Hải dài bao lâu?',
    diagram: {
      type: 'analogClock',
      clocks: [
        { label: 'Bắt đầu (qua gương)', hour: 10, minute: 15, mirror: true, showNumbers: true },
        { label: 'Kết thúc (qua gương)', hour: 1, minute: 30, mirror: true, showNumbers: true }
      ]
    },
    keywords: ['nhìn qua gương', 'Bắt đầu', 'Kết thúc'],
    strategy: 'Áp dụng đối xứng trục 12–6 (hoặc công thức: Giờ thật = 11:60 − Giờ nhìn nhầm thuận chiều) cho cả 2 đồng hồ!',
    steps: [
      'Hình Bắt đầu qua gương: theo chiều thuận trông giống 1:45 ⟹ Giờ thật = 11:60 − 1:45 = 10:15.',
      'Hình Kết thúc qua gương: theo chiều thuận trông giống 10:30 ⟹ Giờ thật = 11:60 − 10:30 = 1:30 chiều (13:30).',
      'Thời gian nghỉ trưa = 13:30 − 10:15 = 3 giờ 15 phút.'
    ],
    options: ['3 giờ 20 phút', '3 giờ 15 phút', '2 giờ 20 phút', '4 giờ 15 phút', '3 giờ 5 phút'], answer: 1,
    explanation: '• Đồng hồ Bắt đầu chỉ 10 giờ 15 phút thật.\n• Đồng hồ Kết thúc chỉ 1 giờ 30 phút chiều (13:30) thật.\nThời gian nghỉ trưa = 13:30 − 10:15 = 3 giờ 15 phút.\nĐáp án: B. 3 giờ 15 phút'
  },
  {
    id: 'm5_c24', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 24', subtopic: 'Dạng 8: Phân số thời gian',
    type: 'mc', targetSec: 40,
    text: 'Việt hỏi Nam: “Bây giờ là mấy giờ?”. Nam trả lời: “Thời gian từ lúc 8 giờ sáng đến bây giờ bằng 1/3 thời gian từ bây giờ đến 8 giờ tối”. Hỏi thời điểm mà Nam muốn nói là mấy giờ?',
    keywords: ['8 giờ sáng đến bây giờ', '8 giờ tối', 'bằng 1/3'],
    strategy: 'Tổng thời gian từ 8h sáng đến 8h tối là 12 giờ, chia làm 1 + 3 = 4 phần!',
    steps: ['8h sáng → 8h tối dài 12 giờ.', 'Đã qua = 12 : (1 + 3) = 3 giờ ⟹ Bây giờ là 8 + 3 = 11 giờ.'],
    options: ['10 giờ', '11 giờ', '12 giờ', '13 giờ', '14 giờ'], answer: 1,
    explanation: 'Khoảng từ 8h sáng đến 8h tối là 12 giờ.\nKhoảng đã qua = 12 : (1 + 3) = 3 giờ.\nVậy bây giờ là 8 + 3 = 11 giờ.\nĐáp án: B. 11 giờ'
  },
  {
    id: 'm5_c25', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 25', subtopic: 'Dạng 7: Chu kỳ lặp chuông (BCNN)',
    type: 'open', targetSec: 50,
    text: 'Trường A reng chuông 30 phút một lần, trường B reng chuông 35 phút một lần. Nếu cả hai trường cùng reng chuông lúc 08:00, hỏi vào lúc mấy giờ thì cả hai trường cùng reng chuông lần nữa?\n(Hướng dẫn: Nếu đáp án là 08:45 thì nhập 0845.)',
    keywords: ['30 phút/lần', '35 phút/lần', 'cùng lúc 08:00', 'dạng HHMM'],
    strategy: 'Tìm BCNN(30, 35) rồi cộng vào 08:00!',
    steps: ['BCNN(30, 35) = 210 phút = 3 giờ 30 phút.', '08:00 + 3 giờ 30 phút = 11:30 ⟹ nhập 1130.'],
    answer: '1130', acceptedAnswers: ['1130', '11:30'],
    explanation: 'Số nhỏ nhất chia hết cho 30 và 35 là 210 (phút) = 3 giờ 30 phút.\nLần tiếp theo cùng reng là 08:00 + 3h30p = 11:30 (1130).'
  },
  {
    id: 'm5_c26', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 26', subtopic: 'Dạng 7: Chu kỳ 4 đèn LED',
    type: 'open', targetSec: 90,
    text: 'Một hệ thống đèn led có thể hiển thị liên tục màu xanh và màu đỏ, gồm 4 đèn (1), (2), (3), (4). Mỗi đèn được cài đặt sao cho thời gian phát sáng mỗi màu tương ứng với số thứ tự của chúng. Ví dụ đèn số 1 hiển thị màu xanh 1 giây rồi đỏ 1 giây, đèn số 2 xanh 2 giây rồi đỏ 2 giây... Khi bật điện lần đầu tiên thì cả 4 đèn đều hiển thị màu xanh. Hỏi trong 50 giây tính từ lúc bật điện, có bao nhiêu giây cả 4 đèn cùng hiển thị màu xanh (tính cả lần đầu tiên lúc vừa bật điện)?',
    diagram: {
      type: 'svg', title: '4 đèn LED số 1, 2, 3, 4', viewBox: '0 0 320 68',
      body: `
        <g stroke="#0f172a" stroke-width="2" fill="#e2e8f0">
          <circle cx="55" cy="34" r="22"/><circle cx="125" cy="34" r="22"/><circle cx="195" cy="34" r="22"/><circle cx="265" cy="34" r="22"/>
        </g>
        <g font-size="18" font-weight="800" text-anchor="middle" fill="#0f172a">
          <text x="55" y="40">1</text><text x="125" y="40">2</text><text x="195" y="40">3</text><text x="265" y="40">4</text>
        </g>`
    },
    keywords: ['chu kỳ 2, 4, 6, 8 giây', 'trong 50 giây', 'cùng hiển thị màu xanh'],
    strategy: 'Chu kỳ lặp lại giống hệt lúc đầu là BCNN(2, 4, 6, 8) = 24 giây! Nhưng NHỚ kiểm tra xem trong MỘT chu kỳ 24 giây có mấy giây cả 4 đèn đều xanh!',
    steps: [
      'Chu kỳ toàn phần của 4 đèn là BCNN(2, 4, 6, 8) = 24 giây.',
      'Trong chu kỳ 24 giây đầu (giây thứ 1..24): đèn 1 xanh ở giây lẻ (1,3,5,7,9,...). Đèn 2 xanh ở {1,2, 5,6, 9,10,...}. Đèn 3 xanh ở {1,2,3, 7,8,9,...}. Đèn 4 xanh ở {1,2,3,4, 9,10,11,12,...}.',
      'Kiểm tra từng giây lẻ: giây 1 cả 4 cùng xanh! Giây 3 đèn 2 đỏ; giây 5 đèn 3 đỏ; giây 7 đèn 4 đỏ; GIÂY 9 cả 4 cùng XANH! Từ 11..23 đèn 4 hoặc 2/3 đỏ.',
      'Vậy mỗi chu kỳ 24s có 2 giây cùng xanh (tại giây thứ 1 và 9, tức mod 24 ∈ {1, 9}).',
      'Trong 50 giây (1..50): có các giây 1, 9, 25, 33, 49 ⟹ tất cả 5 giây!'
    ],
    answer: '5', acceptedAnswers: ['5'],
    explanation: 'Chu kỳ cả hệ thống = BCNN(2, 4, 6, 8) = 24 giây.\nTrong 24 giây đầu, cả 4 đèn cùng xanh ở giây thứ 1 và giây thứ 9 (2 giây/chu kỳ).\nTrong 50 giây: 50 : 24 = 2 chu kỳ dư 2 giây (gồm giây 49, 50 — trong đó giây 49 cả 4 đều xanh).\nTổng = 2 × 2 + 1 = 5 (giây): là các giây thứ 1, 9, 25, 33, 49.'
  },
  {
    id: 'm5_c27', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 27', subtopic: 'Dạng 4: Phí gửi xe theo giờ',
    type: 'open', targetSec: 40,
    text: 'Phí giữ xe ô tô tại một trung tâm thương mại được tính theo thời gian gửi xe. Trong 2 giờ đầu là 35 nghìn đồng, mỗi giờ tiếp theo phải trả 10 nghìn đồng. Bố của Quang đã gửi 1 chiếc xe ô tô vào trung tâm thương mại này từ lúc 7 giờ 15 phút sáng đến 17 giờ 15 phút cùng ngày. Hỏi bố của Quang cần trả bao nhiêu nghìn đồng cho phí gửi xe?',
    keywords: ['2 giờ đầu 35k', 'giờ tiếp 10k/h', '7:15 đến 17:15'],
    strategy: 'Tính tổng số giờ gửi xe (17h15 − 7h15 = 10 giờ), trừ 2 giờ đầu còn 8 giờ tiếp theo!',
    steps: ['Tổng thời gian gửi = 17:15 − 7:15 = 10 giờ.', 'Tổng phí = 35 + (10 − 2) × 10 = 35 + 80 = 115 (nghìn đồng).'],
    answer: '115', acceptedAnswers: ['115'],
    explanation: 'Thời gian gửi xe: 17 giờ 15 − 7 giờ 15 = 10 (giờ).\nSố tiền phải trả = 35 + (10 − 2) × 10 = 115 (nghìn đồng).'
  },
  {
    id: 'm5_c28', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 28', subtopic: 'Dạng 5: Đếm ngày "siêu chẵn"',
    type: 'mc', targetSec: 75,
    text: 'Ngày 12 tháng 01 năm 2020 được viết theo định dạng ngày/tháng/năm là 12/01/2020. Một ngày được gọi là “siêu chẵn” khi cả ngày, tháng và năm đều là số chẵn. Ví dụ ngày 14/02/2020, 20/10/2020,… là những ngày “siêu chẵn”. Hỏi năm 2020 có bao nhiêu ngày “siêu chẵn”?',
    keywords: ['ngày, tháng, năm đều chẵn', 'năm 2020 (năm nhuận)'],
    strategy: '2020 là năm nhuận (chia hết 4)! Chỉ xét 6 tháng chẵn {2, 4, 6, 8, 10, 12} và đếm ngày chẵn trong mỗi tháng đó!',
    steps: [
      'Năm 2020 chẵn và nhuận (tháng 2 có 29 ngày ⟹ 14 ngày chẵn: 2, 4, ..., 28).',
      'Tháng 4, 6 (30 ngày) và tháng 8, 10, 12 (31 ngày) đều kết thúc bằng ngày chẵn ≤ 30 ⟹ mỗi tháng có 15 ngày chẵn!',
      'Tổng cộng = 14 + 5 × 15 = 14 + 75 = 89 ngày.'
    ],
    options: ['180', '79', '99', '90', '89'], answer: 4,
    explanation: 'Các tháng chẵn: 2, 4, 6, 8, 10, 12.\nNăm 2020 nhuận nên tháng 2 có 29 ngày (14 ngày chẵn).\n5 tháng chẵn còn lại mỗi tháng có 15 ngày chẵn (từ ngày 02 đến 30).\nTổng = 14 + 5 × 15 = 89 (ngày).\nĐáp án: E. 89'
  },
  {
    id: 'm5_c29', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 29', subtopic: 'Dạng 5: Lịch năm nhuận',
    type: 'mc', targetSec: 45,
    text: 'Ngày 07/01/2024 là Chủ nhật. Hỏi ngày 29/02/2024 là thứ mấy?',
    keywords: ['07/01/2024 Chủ nhật', '29/02/2024'],
    strategy: 'Tính tổng số ngày trôi qua từ 07/01 đến 29/02 rồi chia 7 lấy dư.',
    steps: ['Tháng 1 còn: 31 − 7 = 24 ngày; cộng 29 ngày tháng 2 = 53 ngày.', '53 : 7 = 7 tuần dư 4 ⟹ Chủ nhật + 4 ngày = Thứ Năm.'],
    options: ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu'], answer: 3,
    explanation: 'Số ngày từ 07/01 đến 29/02 là (31 − 7) + 29 = 53 (ngày).\n53 : 7 = 7 (dư 4).\nSau Chủ nhật 4 ngày là Thứ Năm.\nĐáp án: D. Thứ Năm'
  },
  {
    id: 'm5_c30', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 30', subtopic: 'Dạng 5: Nhận biết năm nhuận qua đầu-cuối năm',
    type: 'open', targetSec: 60,
    text: 'Ngày 01/01 của một năm nào đó là thứ Ba và ngày 31/12 của năm đó là thứ Tư. Hỏi ngày 01/05 của năm đó là thứ mấy?\n(Nhập tên thứ, ví dụ: Thứ Năm)',
    keywords: ['01/01 Thứ Ba', '31/12 Thứ Tư', '01/05'],
    strategy: 'Năm thường (365 ngày = 52 tuần dư 1) thì 01/01 và 31/12 CÙNG THỨ! Đây 01/01 là Thứ Ba còn 31/12 là Thứ Tư ⟹ Năm NHUẬN (tháng 2 có 29 ngày)!',
    steps: [
      'Do 31/12 lệch +1 thứ so với 01/01 nên năm này có 366 ngày (năm nhuận, tháng 2 có 29 ngày).',
      'Số ngày từ 01/01 đến 01/05: 31 (T1) + 29 (T2) + 31 (T3) + 30 (T4) = 121 ngày.',
      '121 : 7 = 17 tuần dư 2 ⟹ Thứ Ba + 2 = Thứ Năm.'
    ],
    answer: 'Thứ Năm', acceptedAnswers: ['thu nam', 'thu 5', 'thứ năm', 'thứ 5', '5'],
    explanation: 'Vì 31/12 tiến thêm 1 thứ so với 01/01 nên năm đó là năm nhuận (366 ngày, tháng 2 có 29 ngày).\nTừ 01/01 đến 01/05 có 31 + 29 + 31 + 30 = 121 ngày.\n121 : 7 = 17 (dư 2) ⟹ Thứ Ba + 2 = Thứ Năm.'
  },
  {
    id: 'm5_c31', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 31', subtopic: 'Dạng 5: Suy luận năm nhuận từ số ngày tháng',
    type: 'open', targetSec: 60,
    text: 'Một năm nào đó có tổng số ngày của hai tháng liên tiếp nhau là 60 ngày, ngày đầu tiên (ngày 01/01) là Chủ nhật. Hỏi ngày cuối cùng của năm đó là thứ mấy?',
    keywords: ['hai tháng liên tiếp 60 ngày', '01/01 Chủ nhật', '31/12 thứ mấy'],
    strategy: 'Năm thường có tổng Tháng 2 + Tháng 1 (hoặc 3) = 28 + 31 = 59! Chỉ có NĂM NHUẬN (29 + 31 = 60) mới có tổng 60 ngày!',
    steps: ['Hai tháng liên tiếp tổng 60 ngày ⟹ 29 + 31 ⟹ Năm nhuận (366 ngày).', 'Từ 01/01 đến 31/12 cách nhau 365 ngày = 52 tuần dư 1 ⟹ Chủ nhật + 1 = Thứ Hai.'],
    answer: 'Thứ Hai', acceptedAnswers: ['thu hai', 'thu 2', 'thứ hai', 'thứ 2', '2'],
    explanation: 'Tổng hai tháng liên tiếp bằng 60 chỉ xảy ra ở (29 + 31), tức năm nhuận (366 ngày).\nNgày 01/01 là Chủ nhật nên ngày 31/12 (sau đó 365 ngày = 52 tuần dư 1) là Thứ Hai.'
  },
  {
    id: 'm5_c32', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 32', subtopic: 'Dạng 6: Đồng hồ chạy nhanh',
    type: 'open', targetSec: 75,
    text: 'Một đồng hồ báo thức hiển thị dạng HH:MM (từ 00:00 đến 23:59) chạy nhanh 5 phút mỗi giờ. Ví dụ đồng hồ được cài đúng giờ vào lúc 00:00 thì vào lúc 1 giờ đồng hồ sẽ hiển thị 01:05. Vậy hỏi vào lúc 00:00 thì cần cài đặt đồng hồ chỉ thời điểm nào để vào lúc 6:00 sáng đồng hồ vẫn báo thức đúng giờ?\n(Nếu đáp số là 05:15 thì nhập 0515; nếu là 19:20 thì nhập 1920.)',
    keywords: ['chạy nhanh 5 phút/giờ', 'từ 00:00 đến 6:00 sáng (6 giờ)', 'định dạng HHMM'],
    strategy: 'Trong 6 giờ thực tế, đồng hồ chạy nhanh 6 × 5 = 30 phút ⟹ lúc 00:00 phải chỉnh CHẬM đi 30 phút (lùi về 23:30)!',
    steps: ['Từ 00:00 đến 06:00 là 6 giờ.', 'Đồng hồ sẽ chạy nhanh thêm 6 × 5 = 30 phút.', 'Lúc 00:00 phải đặt: 00:00 − 30 phút = 23:30 ⟹ nhập 2330.'],
    answer: '2330', acceptedAnswers: ['2330', '23:30'],
    explanation: 'Trong 6 giờ, đồng hồ chạy nhanh: 6 × 5 = 30 (phút).\nVậy lúc 00:00 cần đặt lùi lại 30 phút tức là 23:30 (2330) để đến 6:00 sáng đồng hồ nhảy đúng tới 06:00.'
  },
  {
    id: 'm5_c33', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 33', subtopic: 'Dạng 8: Trồng cây 2 đầu đường',
    type: 'mc', targetSec: 30,
    text: 'Đoạn đường trước cổng trường dài 27 m. Thầy hiệu trưởng dự định trồng cây trên đoạn đường này. Thầy trồng mỗi cây cách đều và cách nhau 3 m dọc theo đoạn đường, bao gồm cả hai đầu của đoạn đường. Hỏi có tất cả bao nhiêu cây sẽ được trồng? (Chỉ trồng cây ở một bên đường.)',
    keywords: ['dài 27 m', 'cách 3 m', 'cả hai đầu', 'một bên đường'],
    strategy: 'Trồng cả 2 đầu đường: Số cây = Số khoảng + 1.',
    steps: ['Số khoảng = 27 : 3 = 9.', 'Số cây = 9 + 1 = 10 cây.'],
    options: ['9', '11', '10', '8', '12'], answer: 2,
    explanation: 'Số cây = 27 : 3 + 1 = 10 (cây).\nĐáp án: C. 10'
  },
  {
    id: 'm5_c34', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 34', subtopic: 'Dạng 8: Đổi khoảng cách trồng cây – cột đèn',
    type: 'open', targetSec: 50,
    text: 'Dọc theo một con đường ở một phía người ta trồng một hàng cây. Cứ 12 m lại trồng 1 cây. Nếu tính cả hai cây ở hai đầu con đường, có tổng cộng 40 cây. Cũng trên con đường đó người ta đặt 27 trụ đèn đường. Hai đầu đường đều có trụ đèn và khoảng cách giữa các trụ đèn bằng nhau. Hỏi khoảng cách giữa các trụ đèn bằng bao nhiêu (m)?',
    keywords: ['40 cây cách 12 m', '27 trụ đèn', 'hai đầu đều có'],
    strategy: 'Tính độ dài con đường từ 40 cây (39 khoảng × 12 m), rồi chia cho số khoảng của 27 trụ đèn (26 khoảng)!',
    steps: [
      '40 cây hai đầu có 40 − 1 = 39 khoảng ⟹ Con đường dài 39 × 12 = 468 m.',
      '27 trụ đèn có 27 − 1 = 26 khoảng ⟹ Khoảng cách giữa 2 trụ = 468 : 26 = 18 m.'
    ],
    answer: '18', acceptedAnswers: ['18'],
    explanation: 'Độ dài con đường = (40 − 1) × 12 = 39 × 12 = 468 (m).\nKhoảng cách giữa các trụ đèn = 468 : (27 − 1) = 468 : 26 = 18 (m).'
  },
  {
    id: 'm5_c35', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 35', subtopic: 'Dạng 8: Đổi đơn vị khối lượng',
    type: 'mc', targetSec: 45,
    text: 'Mỗi toa tàu có chở một số hàng hóa với khối lượng như hình bên dưới. Hỏi toa tàu nào chở hàng hóa có khối lượng nặng nhất?',
    diagram: {
      type: 'svg', title: '5 toa tàu chở hàng', viewBox: '0 0 460 110',
      body: `
        <g transform="translate(8,22)">
          <!-- Engine -->
          <rect x="0" y="25" width="46" height="32" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <rect x="20" y="8" width="26" height="22" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
          <rect x="6" y="12" width="9" height="14" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="14" cy="64" r="7" fill="#fff" stroke="#0f172a" stroke-width="2"/><circle cx="34" cy="64" r="9" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <!-- Cars A..E -->
          <g font-family="sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0f172a">
            <g transform="translate(56,16)"><line x1="-10" y1="36" x2="0" y2="36" stroke="#0f172a" stroke-width="2"/><rect x="0" y="4" width="66" height="38" rx="4" fill="#fff" stroke="#0f172a" stroke-width="2"/><text x="33" y="27">3 tấn</text><circle cx="18" cy="48" r="6" fill="#fff" stroke="#0f172a" stroke-width="2"/><circle cx="48" cy="48" r="6" fill="#fff" stroke="#0f172a" stroke-width="2"/><text x="33" y="68" font-size="13" fill="#2563eb">Toa A</text></g>
            <g transform="translate(132,16)"><line x1="-10" y1="36" x2="0" y2="36" stroke="#0f172a" stroke-width="2"/><rect x="0" y="4" width="70" height="38" rx="4" fill="#fff" stroke="#0f172a" stroke-width="2"/><text x="35" y="21">23 tạ</text><text x="35" y="34">15 yến</text><circle cx="18" cy="48" r="6" fill="#fff" stroke="#0f172a" stroke-width="2"/><circle cx="52" cy="48" r="6" fill="#fff" stroke="#0f172a" stroke-width="2"/><text x="35" y="68" font-size="13" fill="#2563eb">Toa B</text></g>
            <g transform="translate(212,16)"><line x1="-10" y1="36" x2="0" y2="36" stroke="#0f172a" stroke-width="2"/><rect x="0" y="4" width="70" height="38" rx="4" fill="#fff" stroke="#0f172a" stroke-width="2"/><text x="35" y="21">30 tạ</text><text x="35" y="34">50 kg</text><circle cx="18" cy="48" r="6" fill="#fff" stroke="#0f172a" stroke-width="2"/><circle cx="52" cy="48" r="6" fill="#fff" stroke="#0f172a" stroke-width="2"/><text x="35" y="68" font-size="13" fill="#2563eb">Toa C</text></g>
            <g transform="translate(292,16)"><line x1="-10" y1="36" x2="0" y2="36" stroke="#0f172a" stroke-width="2"/><rect x="0" y="4" width="70" height="38" rx="4" fill="#fff" stroke="#0f172a" stroke-width="2"/><text x="35" y="27">2 700 kg</text><circle cx="18" cy="48" r="6" fill="#fff" stroke="#0f172a" stroke-width="2"/><circle cx="52" cy="48" r="6" fill="#fff" stroke="#0f172a" stroke-width="2"/><text x="35" y="68" font-size="13" fill="#2563eb">Toa D</text></g>
            <g transform="translate(372,16)"><line x1="-10" y1="36" x2="0" y2="36" stroke="#0f172a" stroke-width="2"/><rect x="0" y="4" width="70" height="38" rx="4" fill="#fff" stroke="#0f172a" stroke-width="2"/><text x="35" y="21">19 tạ</text><text x="35" y="34">40 hg</text><circle cx="18" cy="48" r="6" fill="#fff" stroke="#0f172a" stroke-width="2"/><circle cx="52" cy="48" r="6" fill="#fff" stroke="#0f172a" stroke-width="2"/><text x="35" y="68" font-size="13" fill="#2563eb">Toa E</text></g>
          </g>
        </g>`
    },
    keywords: ['tấn, tạ, yến, kg, hg', 'nặng nhất'],
    strategy: 'Đổi tất cả về đơn vị kg để so sánh!',
    steps: [
      'A = 3 tấn = 3 000 kg; B = 2 300 + 150 = 2 450 kg.',
      'C = 3 000 + 50 = 3 050 kg; D = 2 700 kg; E = 1 900 + 4 = 1 904 kg.',
      'Toa C nặng nhất (3 050 kg).'
    ],
    options: ['A', 'B', 'C', 'D', 'E'], answer: 2,
    explanation: 'Đổi sang kg:\nA = 3 000 kg; B = 2 450 kg; C = 3 050 kg; D = 2 700 kg; E = 1 904 kg.\nNặng nhất là toa C.\nĐáp án: C'
  },
  {
    id: 'm5_c36', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 36', subtopic: 'Dạng 8: Hoán đổi thành phần & Cân bằng',
    type: 'open', targetSec: 90,
    text: 'An có một số hộp quà, mỗi hộp đều được gắn một chiếc nơ. Có 10 hộp quà màu xanh được gắn nơ đỏ và 15 hộp quà màu đỏ được gắn nơ xanh, tổng khối lượng là 4 200 g. Biết rằng nếu 1 hộp quà màu xanh được gắn nơ xanh có khối lượng 150 g, nếu 1 hộp quà màu đỏ được gắn nơ đỏ có khối lượng 200 g. Hỏi khối lượng của 1 hộp quà màu xanh được gắn nơ đỏ là bao nhiêu gam?',
    keywords: ['10 xanh-nơ đỏ + 15 đỏ-nơ xanh = 4200g', 'xanh-nơ xanh = 150g', 'đỏ-nơ đỏ = 200g'],
    strategy: 'Đổi chéo nơ của 10 cặp đầu ⟹ (10 hộp xanh-nơ đỏ + 10 hộp đỏ-nơ xanh) có TỔNG KHỐI LƯỢNG BẰNG (10 xanh-nơ xanh + 10 đỏ-nơ đỏ)!',
    steps: [
      '10 hộp xanh + 10 nơ đỏ + 10 hộp đỏ + 10 nơ xanh = 10 × 150 + 10 × 200 = 3 500 g.',
      'Suy ra 5 hộp đỏ-nơ xanh còn dư nặng: 4 200 − 3 500 = 700 g ⟹ 1 hộp đỏ-nơ xanh = 700 : 5 = 140 g.',
      'Mà (1 xanh-nơ đỏ) + (1 đỏ-nơ xanh) = 150 + 200 = 350 g ⟹ 1 hộp xanh-nơ đỏ = 350 − 140 = 210 g.'
    ],
    answer: '210', acceptedAnswers: ['210'],
    explanation: 'Tổng 1 hộp xanh-nơ đỏ và 1 hộp đỏ-nơ xanh bằng 150 + 200 = 350 g.\nDo đó 10 cặp đầu nặng: 10 × 350 = 3 500 g.\n5 hộp đỏ-nơ xanh còn lại nặng: 4 200 − 3 500 = 700 g ⟹ 1 hộp đỏ-nơ xanh = 140 g.\n1 hộp xanh-nơ đỏ = 350 − 140 = 210 (g).'
  },
  {
    id: 'm5_c37', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 37', subtopic: 'Dạng 6: Cộng giờ phút',
    type: 'mc', targetSec: 25,
    text: 'Hôm nay An bắt đầu ngủ trưa lúc 12:15. Thời gian ngủ của An là 1 giờ 25 phút. Hỏi An thức dậy lúc mấy giờ?',
    keywords: ['12:15', 'thêm 1 giờ 25 phút'],
    strategy: 'Cộng giờ với giờ, phút với phút.',
    steps: ['12h15 + 1h25 = 13:40.'],
    options: ['13:30', '13:45', '13:40', '13:50', '13:20'], answer: 2,
    explanation: 'An thức dậy lúc: 12:15 + 1:25 = 13:40.\nĐáp án: C. 13:40'
  },
  {
    id: 'm5_c38', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 38', subtopic: 'Dạng 7: Lịch trình xe buýt',
    type: 'open', targetSec: 40,
    text: 'Tại trạm xe buýt P cứ mỗi 24 phút sẽ có một chuyến xe buýt xuất phát; lúc 06:06 có một chuyến xuất phát. Minh đến trạm xe buýt lúc 06:40. Hỏi anh ấy chờ chuyến xe buýt tiếp theo trong bao lâu (đơn vị là phút)?',
    keywords: ['24 phút/chuyến', '06:06', 'đến lúc 06:40'],
    strategy: 'Liệt kê các chuyến từ 06:06 (+24p, +48p...)',
    steps: ['Chuyến 1: 06:06; Chuyến 2: 06:30 (đã chạy); Chuyến 3: 06:54.', 'Minh đợi: 54 − 40 = 14 phút.'],
    answer: '14', acceptedAnswers: ['14'],
    explanation: 'Các chuyến xuất phát lúc 06:06, 06:30, 06:54...\nMinh đến lúc 06:40 nên chờ đến 06:54 là 14 phút.'
  },
  {
    id: 'm5_c39', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 39', subtopic: 'Dạng 6: Cặp giờ đối xứng',
    type: 'mc', targetSec: 60,
    text: '“Cặp giờ đối xứng” là 2 thời điểm mà trên đồng hồ cả kim giờ và kim phút đều nằm ở vị trí đối xứng qua trục dọc (như 1:15 và 10:45). Một chiếc đồng hồ đang hiện giờ như hình bên dưới, hỏi sau ít nhất bao nhiêu phút nữa đồng hồ sẽ chỉ thời điểm là “cặp giờ đối xứng” với thời điểm hiện tại?',
    diagram: {
      type: 'analogClock',
      clocks: [
        { label: 'Ví dụ đối xứng 1:15', hour: 1, minute: 15, showNumbers: true, verticalAxis: true },
        { label: 'Ví dụ đối xứng 10:45', hour: 10, minute: 45, showNumbers: true, verticalAxis: true },
        { label: 'Đồng hồ hiện tại (5:10)', hour: 5, minute: 10, showNumbers: true }
      ]
    },
    keywords: ['cặp giờ đối xứng 12–6', 'hiện tại 5:10', 'sau ít nhất bao nhiêu phút'],
    strategy: 'Lấy 11:60 trừ đi thời điểm hiện tại để tìm thời điểm đối xứng tiếp theo!',
    steps: ['Hiện tại đồng hồ chỉ 5:10.', 'Thời điểm đối xứng = 11:60 − 5:10 = 6:50.', 'Khoảng thời gian = 6:50 − 5:10 = 1 giờ 40 phút = 100 phút.'],
    options: ['100', '105', '110', '115', '120'], answer: 0,
    explanation: 'Đồng hồ chỉ 5 giờ 10 phút.\nGiờ đối xứng qua trục 12–6 là 11:60 − 5:10 = 6 giờ 50 phút.\nThời gian chờ = 6:50 − 5:10 = 1 giờ 40 phút = 100 phút.\nĐáp án: A. 100'
  },
  {
    id: 'm5_c40', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 40', subtopic: 'Dạng 5: Suy luận ngày trong tuần',
    type: 'mc', targetSec: 40,
    text: 'Nếu 2 ngày trước của ngày hôm qua là thứ Năm. Vậy còn bao nhiêu ngày nữa tính từ hôm nay là đến thứ Tư? (Ví dụ, thứ Hai đến thứ Tư là 2 ngày nữa.)',
    keywords: ['2 ngày trước hôm qua = Thứ Năm', 'hôm nay -> Thứ Tư'],
    strategy: '2 ngày trước của hôm qua = 3 ngày trước của hôm nay!',
    steps: ['Thứ Năm + 3 ngày = Chủ nhật (hôm nay).', 'Từ Chủ nhật đến Thứ Tư: 3 ngày nữa.'],
    options: ['2', '3', '4', '5', '6'], answer: 1,
    explanation: 'Hôm nay sau Thứ Năm đúng 3 ngày ⟹ Hôm nay là Chủ nhật.\nTừ Chủ nhật đến Thứ Tư là 3 ngày nữa.\nĐáp án: B. 3'
  },
  {
    id: 'm5_c41', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 41', subtopic: 'Dạng 5: Quý có số thứ bằng nhau',
    type: 'mc', targetSec: 90,
    text: 'Một năm được chia thành 4 quý: (1,2,3), (4,5,6), (7,8,9), (10,11,12). Trong một năm nào đó, có duy nhất 1 quý có số ngày thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy và Chủ nhật của quý đó bằng nhau. Hỏi ngày đầu tiên của quý đó là thứ mấy? Biết rằng ngày 08/01 năm đó là Chủ nhật.',
    keywords: ['duy nhất 1 quý chia hết 7', '08/01 Chủ nhật'],
    strategy: 'Cả 7 thứ xuất hiện bằng nhau trong một quý ⟹ Tổng số ngày của quý đó phải CHIA HẾT CHO 7! Tính số ngày 4 quý!',
    steps: [
      'Số ngày các quý: Quý I (90 hoặc 91 nếu nhuận); Quý II = 30+31+30 = 91; Quý III = 92; Quý IV = 92.',
      'Chỉ có 91 chia hết cho 7! Để có DUY NHẤT 1 quý thì Quý I ≠ 91 (năm thường, 90 ngày) ⟹ Quý duy nhất là Quý II (bắt đầu 01/04)!',
      '08/01 Chủ nhật ⟹ 01/01 Chủ nhật. Từ 01/01 đến 01/04 là 90 ngày. 90 : 7 = 12 dư 6 ⟹ Chủ nhật + 6 = Thứ Bảy!'
    ],
    options: ['Thứ Hai', 'Chủ nhật', 'Thứ Năm', 'Thứ Bảy', 'Thứ Ba'], answer: 3,
    explanation: 'Số ngày của 4 quý: Quý I (90 hoặc 91), Quý II (91), Quý III (92), Quý IV (92).\nVì duy nhất 1 quý có số ngày chia hết 7 (= 91) nên năm đó thường và quý cần tìm là Quý II (bắt đầu 01/04).\n01/01 là Chủ nhật, cách 01/04 đúng 90 ngày (90 : 7 = 12 dư 6) ⟹ Thứ Bảy.\nĐáp án: D. Thứ Bảy'
  },
  {
    id: 'm5_c42', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 42', subtopic: 'Dạng 5: Hai tháng liên tiếp & Năm nhuận',
    type: 'mc', targetSec: 75,
    text: 'Ngày 01/01 của một năm nào đó là thứ Hai. An thấy rằng nếu tính tổng số ngày của hai tháng liên tiếp bất kỳ trong năm đó thì chỉ thu được kết quả là một trong ba số tự nhiên liên tiếp. Hỏi ngày 31/12 của năm đó là thứ mấy?',
    keywords: ['01/01 Thứ Hai', 'tổng 2 tháng liên tiếp thuộc 3 số tự nhiên liên tiếp'],
    strategy: 'Năm thường có 28+31=59, 30+31=61, 31+31=62 (bộ {59, 61, 62} KHÔNG liên tiếp!). Năm nhuận mới có {60, 61, 62} liên tiếp!',
    steps: [
      'Tổng 2 tháng liên tiếp chỉ nhận 3 số liên tiếp ⟹ {60, 61, 62} ⟹ tháng 2 có 29 ngày (năm nhuận, 366 ngày).',
      '01/01 là Thứ Hai ⟹ 31/12 sau 365 ngày (52 tuần dư 1) là Thứ Ba!'
    ],
    options: ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu'], answer: 1,
    explanation: 'Trong năm thường tổng hai tháng liên tiếp là {59, 61, 62} (không liên tiếp); chỉ ở năm nhuận mới là {60, 61, 62}.\nVậy năm đó nhuận (366 ngày). 01/01 Thứ Hai ⟹ 31/12 là Thứ Ba.\nĐáp án: B. Thứ Ba'
  },
  {
    id: 'm5_c43', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 43', subtopic: 'Dạng 6: Chênh lệch múi giờ',
    type: 'mc', targetSec: 40,
    text: 'Cùng một thời điểm, ở Việt Nam là 11:00 thì ở Hàn Quốc là 13:00 cùng ngày. Một chuyến bay khởi hành lúc 14:30 theo giờ Việt Nam đi từ Thành phố Hồ Chí Minh đến Seoul của Hàn Quốc hết 5 giờ 10 phút. Theo giờ Hàn Quốc, máy bay đến Seoul lúc mấy giờ?',
    keywords: ['VN 11:00 = HQ 13:00 (+2 giờ)', 'bay 14:30 VN', 'hết 5h10p'],
    strategy: 'Đổi giờ khởi hành sang giờ HQ (+2 giờ) rồi cộng thời gian bay 5 giờ 10 phút!',
    steps: ['14:30 giờ VN = 16:30 giờ HQ.', 'Đến Seoul theo giờ HQ = 16:30 + 5:10 = 21:40.'],
    options: ['19:40', '20:40', '18:40', '21:40', '16:40'], answer: 3,
    explanation: 'Hàn Quốc đi trước Việt Nam 2 giờ.\n14:30 giờ VN = 16:30 giờ HQ.\nGiờ đến Seoul = 16:30 + 5:10 = 21:40.\nĐáp án: D. 21:40'
  },
  {
    id: 'm5_c44', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 44', subtopic: 'Dạng 8: Định vị 4 hướng Đông – Tây – Nam – Bắc',
    type: 'open', targetSec: 45,
    text: 'An lái xe về phía Đông 10 km, tiếp tục chạy về phía Bắc 5 km, kế đến chạy về phía Đông 3 km, sau đó chạy về phía Nam 11 km và cuối cùng là phía Tây 13 km. Hỏi hiện tại An cách vị trí xuất phát bao nhiêu kilômét?',
    keywords: ['Đông 10, Đông 3, Tây 13', 'Bắc 5, Nam 11'],
    strategy: 'Gộp riêng hai chiều Đông–Tây và hai chiều Bắc–Nam!',
    steps: [
      'Đông – Tây: đi sang Đông 10 + 3 = 13 km, quay về Tây 13 km ⟹ triệt tiêu vừa bằng 0!',
      'Bắc – Nam: lên Bắc 5 km, xuống Nam 11 km ⟹ còn cách điểm đầu 11 − 5 = 6 km về phía Nam.'
    ],
    answer: '6', acceptedAnswers: ['6'],
    explanation: 'Theo phương Đông–Tây: Đông 10 + 3 = 13 km, Tây 13 km ⟹ về đúng vạch xuất phát.\nTheo phương Bắc–Nam: lệch 11 − 5 = 6 km.\nVậy An cách chỗ xuất phát 6 km.'
  },
  {
    id: 'm5_c45', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 45', subtopic: 'Dạng 8: Số lượt chạy & Khoảng nghỉ',
    type: 'open', targetSec: 90,
    text: 'Buổi sáng, Anh chạy 1 vòng quanh bờ hồ, mỗi lượt chạy Anh chạy đúng 100 m. Sau khi chạy lượt cuối cùng, Anh về đúng vị trí xuất phát. Biết rằng giữa hai lượt chạy liên tiếp Anh nghỉ 30 giây. Buổi chiều Anh cũng chạy 1 vòng quanh bờ hồ đó, mỗi lượt chạy Anh chạy đúng 150 m. Sau khi chạy lượt cuối cùng, Anh về đúng vị trí xuất phát. Biết rằng giữa hai lượt chạy liên tiếp Anh nghỉ 30 giây. Hỏi chiều dài con đường quanh bờ hồ là bao nhiêu mét? Biết rằng tổng thời gian nghỉ của buổi sáng và buổi chiều là 14 phút.',
    keywords: ['sáng 100m/lượt', 'chiều 150m/lượt', 'giữa 2 lượt nghỉ 30s', 'tổng nghỉ 14 phút'],
    strategy: 'Số lượt chạy của mỗi buổi nhiều hơn số lần nghỉ của buổi đó 1 lần ⟹ Tổng số lượt 2 buổi = Tổng số lần nghỉ + 2!',
    steps: [
      '14 phút = 840 giây ⟹ Tổng số lần nghỉ = 840 : 30 = 28 lần.',
      'Mỗi buổi số lượt = số lần nghỉ + 1 ⟹ Tổng số lượt 2 buổi = 28 + 2 = 30 lượt.',
      'Vì cùng vòng hồ nên Tỉ số lượt sáng : lượt chiều = 150 : 100 = 3 : 2 ⟹ Lượt sáng = 30 : 5 × 3 = 18 lượt.',
      'Vòng hồ dài = 18 × 100 = 1 800 m.'
    ],
    answer: '1800', acceptedAnswers: ['1800', '1 800'],
    explanation: 'Tổng số lần nghỉ = 840 : 30 = 28 lần ⟹ Tổng số lượt chạy của 2 buổi = 28 + 2 = 30 (lượt).\nCứ 3 lượt sáng (300 m) ứng với 2 lượt chiều (300 m) ⟹ có 30 : (3+2) = 6 nhóm ⟹ Sáng chạy 18 lượt.\nChu vi bờ hồ = 18 × 100 = 1 800 (m).'
  },
  {
    id: 'm5_c46', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 46', subtopic: 'Dạng 6: Xếp chồng hàng theo thứ tự thời gian (LIFO)',
    type: 'mc', targetSec: 90,
    text: 'Có 5 thùng hàng được đưa đến kho và được xếp chồng lên nhau theo thứ tự thời gian đến (thùng đến sau sẽ ở trên thùng đến trước). Sau đó các nhân viên đến kho và nhận thùng hàng ở trên cùng theo những thời gian khác nhau (mỗi người nhận 1 thùng). Hỏi ai là người nhận thùng hàng thứ ba?',
    diagram: {
      type: 'tableGrid',
      headers: ['Thời gian thùng đến', 'Thùng hàng', 'Thời gian nhận', 'Nhân viên'],
      rows: [
        ['13:45', 'Thứ nhất', '14:25', 'An'],
        ['14:20', 'Thứ hai', '15:40', 'Bình'],
        ['15:00', 'Thứ ba', '16:15', 'Châu'],
        ['15:32', 'Thứ tư', '16:43', 'Việt'],
        ['16:24', 'Thứ năm', '16:52', 'Nam']
      ]
    },
    keywords: ['đến sau ở trên', 'lấy thùng trên cùng', 'ai nhận thùng Thứ ba'],
    strategy: 'Sắp xếp TOÀN BỘ sự kiện ĐẾN (+) và NHẬN (−) theo dòng thời gian từ 13:45 đến 16:52 để theo dõi đỉnh chồng hàng!',
    steps: [
      '13:45 (Đến #1), 14:20 (Đến #2). Chồng: [#1, #2].',
      '14:25 An nhận đỉnh ⟹ An lấy #2! Chồng còn [#1].',
      '15:00 (Đến #3), 15:32 (Đến #4). Chồng: [#1, #3, #4].',
      '15:40 Bình nhận đỉnh (#4). Chồng còn [#1, #3].',
      '16:15 Châu nhận đỉnh (#3)!'
    ],
    options: ['An', 'Bình', 'Châu', 'Việt', 'Nam'], answer: 2,
    explanation: 'Diễn biến chồng hàng:\n• 13:45 đến #1; 14:20 đến #2 → [1, 2]\n• 14:25 An nhận #2 → [1]\n• 15:00 đến #3; 15:32 đến #4 → [1, 3, 4]\n• 15:40 Bình nhận #4 → [1, 3]\n• 16:15 Châu nhận #3.\nĐáp án: C. Châu'
  },
  {
    id: 'm5_c47', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 47', subtopic: 'Dạng 6: Góc nhọn giữa 2 kim đồng hồ',
    type: 'open', targetSec: 90,
    text: 'Người ta xem từ 03:00 đến 03:59 có 60 thời điểm là 03:00, 03:01, 03:02, …, 03:59. Hỏi trong 60 thời điểm có bao nhiêu thời điểm kim giờ và kim phút tạo thành góc nhọn?',
    keywords: ['03:00 đến 03:59', 'tạo thành góc nhọn (0° < góc < 90°)'],
    strategy: 'Lúc 03:00 góc là 90° (góc vuông). Kim phút chạy nhanh hơn 5,5°/phút nên góc nhỏ dần xuống 0° rồi mở ra quá 90° lúc 03:32–03:33!',
    steps: [
      'Góc tại phút thứ m: |90 − 5,5 × m| độ (lưu ý không tính 0° nếu trùng nhau, kiểm tra tại các phút nguyên).',
      'Lúc m = 0 (03:00): góc = 90° (góc vuông, KHÔNG nhọn).',
      'Lúc m = 1..32: với m=16 góc = 2°, m=17 góc = 3,5°, m=32 góc = |90 − 176| = 86° < 90° (NHỌN!).',
      'Lúc m = 33: góc = |90 − 181,5| = 91,5° > 90° (tù). Vậy có từ phút 01 đến phút 32 ⟹ 32 thời điểm.'
    ],
    answer: '32', acceptedAnswers: ['32'],
    explanation: 'Mỗi phút kim phút đi 6°, kim giờ đi 0,5°.\n• Lúc 03:00 góc đúng 90° (góc vuông).\n• Từ 03:01 (84,5°) đến 03:32 (86°), hai kim không bao giờ chập khít (ở phút nguyên) và luôn lệch nhau < 90°.\n• Từ 03:33 trở đi góc ≥ 91,5° (góc tù/bẹt).\nVậy có 32 thời điểm.'
  },
  {
    id: 'm5_c48', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 48', subtopic: 'Dạng 1: Đếm nhóm tiền & Số dư',
    type: 'open', targetSec: 75,
    text: 'An có một số tiền tiết kiệm bao gồm các tờ tiền 1 nghìn đồng, 2 nghìn đồng, 5 nghìn đồng và 10 nghìn đồng. Vào hôm qua An đã đếm và thấy rằng số tờ tiền mỗi loại như nhau. Hôm nay mẹ cho An 2 tờ tiền để tiết kiệm và An thấy rằng tổng số tiền lúc này là 150 nghìn đồng. Hỏi hôm nay mẹ đã cho An bao nhiêu nghìn đồng? Biết rằng các tờ tiền mẹ cho An chỉ có thể là các mệnh giá 1 nghìn đồng, 2 nghìn đồng, 5 nghìn đồng, 10 nghìn đồng.',
    keywords: ['số tờ 1k, 2k, 5k, 10k bằng nhau', 'thêm 2 tờ thành 150k'],
    strategy: 'Mỗi bộ 4 tờ (1k + 2k + 5k + 10k) có giá 18 nghìn ⟹ Tiền ban đầu chia hết cho 18! Tìm số chia hết 18 ngay dưới 150!',
    steps: [
      'Tổng 1 bộ = 1 + 2 + 5 + 10 = 18 nghìn ⟹ Tiền hôm qua là bội của 18.',
      'Các bội của 18 gần 150: 144 (thiếu 6), 126 (thiếu 24 > 20, loại vì 2 tờ nhiều nhất chỉ 20k!).',
      'Với 150 − 144 = 6 nghìn: hoàn toàn ghép được bằng 2 tờ là 1k + 5k!'
    ],
    answer: '6', acceptedAnswers: ['6'],
    explanation: 'Tổng 4 loại mỗi loại 1 tờ = 1 + 2 + 5 + 10 = 18 (nghìn).\nTiền hôm qua chia hết cho 18 và kém 150 nhiều nhất 20 nghìn (vì thêm tối đa 2×10 = 20 nghìn).\nChỉ có 144 chia hết 18 (kém 6 nghìn).\nKiểm tra: 6 = 1 + 5 (đúng 2 tờ hợp lệ). Vậy mẹ cho 6 nghìn đồng.'
  },
  {
    id: 'm5_c49', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 49', subtopic: 'Dạng 2: Giả thiết tạm thưởng – phạt',
    type: 'open', targetSec: 45,
    text: 'Châu làm công việc rửa ly tại một quán cà phê, khi rửa 1 cái ly cô ấy nhận được 2 nghìn đồng, khi làm vỡ ly cô ấy không được nhận tiền rửa cái ly đó và phải bồi thường 25 nghìn đồng cho chủ quán. Trong một tuần cô ấy được giao rửa 812 cái ly và nhận được 1408 nghìn đồng. Hỏi cô ấy đã làm vỡ bao nhiêu cái ly trong tuần đó?',
    keywords: ['812 ly', 'rửa +2k', 'vỡ mất 2k và đền 25k', 'nhận 1408k'],
    strategy: 'Mỗi ly vỡ làm hụt so với kịch bản không vỡ là 2 + 25 = 27 nghìn đồng!',
    steps: [
      'Giả sử không vỡ ly nào: nhận 812 × 2 = 1 624 nghìn.',
      'Số tiền hụt = 1 624 − 1 408 = 216 nghìn.',
      'Số ly bị vỡ = 216 : (2 + 25) = 216 : 27 = 8 cái ly.'
    ],
    answer: '8', acceptedAnswers: ['8'],
    explanation: 'Nếu không vỡ ly nào cô nhận: 812 × 2 = 1 624 (nghìn).\nThực tế hụt đi: 1 624 − 1 408 = 216 (nghìn).\nMỗi ly vỡ hụt 2 + 25 = 27 (nghìn) ⟹ Vỡ 216 : 27 = 8 (cái ly).'
  },
  {
    id: 'm5_c50', mang: 'mang5', group: 'm5_all', source: 'Mảng 5 • Câu 50', subtopic: 'Dạng 4: Bù trừ trung bình giá gạo',
    type: 'open', targetSec: 120,
    text: 'Tại một siêu thị có 3 loại gạo, 1 túi 5 kg có giá 80 nghìn đồng, 1 túi 10 kg có giá 153 nghìn đồng, 1 túi 15 kg có giá 210 nghìn đồng. Hạnh mua một số túi gạo (mỗi loại có ít nhất 1 túi) và khi tính tiền Hạnh thấy trung bình mỗi ki-lô-gam gạo có giá 15 nghìn đồng. Hỏi Hạnh mua ít nhất bao nhiêu túi gạo?',
    keywords: ['5kg: 80k', '10kg: 153k', '15kg: 210k', 'TB 15k/kg', 'ít nhất bao nhiêu túi'],
    strategy: 'So giá từng túi với mức chuẩn 15k/kg: túi 5kg dư +5k, túi 10kg dư +3k, túi 15kg thiếu −15k! Tổng phần dư = tổng phần thiếu!',
    steps: [
      'Chênh lệch mỗi túi so với 15k/kg: 5kg (+5k), 10kg (+3k), 15kg (−15k).',
      'Cần 5x + 3y = 15z với x, y, z ≥ 1 nhỏ nhất.',
      '5x và 15z đều chia hết cho 5 ⟹ 3y chia hết cho 5 ⟹ y nhỏ nhất = 5 (dư +15k).',
      'Để ít túi nhất và x ≥ 1, cần tổng (5x + 15) chia hết 15 ⟹ x nhỏ nhất = 3 (5×3 + 15 = 30k) ⟹ z = 2 túi 15kg.',
      'Ít nhất = 3 + 5 + 2 = 10 túi gạo.'
    ],
    answer: '10', acceptedAnswers: ['10'],
    explanation: 'So với giá TB 15k/kg:\n• Túi 5kg thừa 80 − 75 = +5k.\n• Túi 10kg thừa 153 − 150 = +3k.\n• Túi 15kg thiếu 225 − 210 = 15k.\nCân bằng: 5x + 3y = 15z (x,y,z ≥ 1).\nDo 5x và 15z chia hết 5 nên y chia hết 5 ⟹ y nhỏ nhất = 5.\nKhi đó 5x + 15 = 15z ⟹ x nhỏ nhất = 3 và z = 2.\nTổng số túi ít nhất = 3 + 5 + 2 = 10 (túi).'
  }
];
