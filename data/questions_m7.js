window.VTMO_QUESTIONS_M7 = [
  {
    id: 'm7_c1', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 1', subtopic: 'Dạng 4: Nguyên lý Dirichlet',
    type: 'open', targetSec: 40,
    text: 'Một lớp toán tư duy có 10 học sinh. Cô giáo yêu cầu học sinh viết 2 số mà tích của chúng bằng 18. Đáp án 2 × 9 được xem là giống với 9 × 2. Hỏi có nhiều nhất bao nhiêu bạn có cùng một đáp án biết rằng tất cả các cặp số khác nhau có tích bằng 18 đều được viết?',
    keywords: ['10 học sinh', 'tích = 18', 'tất cả cặp đều được viết', 'nhiều nhất cùng 1 đáp án'],
    strategy: 'Liệt kê các cặp số tự nhiên có tích bằng 18; mỗi cặp khác xuất hiện ÍT NHẤT 1 bạn viết!',
    steps: ['Có 3 cặp số có tích 18: (1;18), (2;9), (3;6).', '2 cặp phải có ít nhất 1 bạn viết mỗi cặp (2 bạn) ⟹ Cặp nhiều nhất có tối đa 10 − 2 = 8 bạn.'],
    answer: '8', acceptedAnswers: ['8'],
    explanation: 'Các cặp số tự nhiên có tích 18 là (1;18), (2;9), (3;6) — gồm 3 đáp án.\nVì cả 3 đều xuất hiện nên 2 đáp án còn lại chiếm ít nhất 2 bạn.\nVậy có nhiều nhất 10 − 2 = 8 bạn cùng một đáp án.'
  },
  {
    id: 'm7_c2', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 2', subtopic: 'Dạng 10: Điền số bậc thang',
    type: 'mc', targetSec: 60,
    text: 'Châu sử dụng các số 1; 2; 3; 4; 5; 6 để điền vào 6 ô bậc thang dưới đây (mỗi số dùng 1 lần). Hai ô chung một đỉnh thì KHÔNG được điền hai số tự nhiên liên tiếp. Hỏi số lớn nhất có thể điền vào dấu “?” là bao nhiêu?',
    diagram: {
      type: 'polyomino', cellSize: 34,
      cells: [[0,2],[0,3],[1,1],[1,2],[2,0],[2,1]],
      labels: { '0,2': '?' }
    },
    keywords: ['1..6', 'chung đỉnh KHÔNG liên tiếp', 'lớn nhất ở ?'],
    strategy: 'Ô ở giữa (góc ngay dưới ?) chạm đỉnh tới 4 ô khác! Chỉ có số 1 hoặc 6 (các số biên chỉ có 1 số liên tiếp) mới dễ ngồi ở ô giữa! Thử điền 6 hoặc 1 vào các ô chạm nhiều đỉnh nhất.',
    steps: [
      'Ô ? chạm 3 ô (trên-phải, giữa-trái, giữa-phải); riêng ô giữa-phải chạm 4 ô!',
      'Thử ? = 6? Ô giữa-phải phải ≠ 5, giữa-trái ≠ 5, trên-phải ≠ 5 ⟹ 5 bị đẩy xuống hai ô dưới-trái, nhưng ô giữa-trái lại chạm hai ô đó! Cấm hết chỗ cho 5!',
      'Thử ? = 5? Số 4 cần cách ly khỏi ? và 5, thử điền mọi cách vẫn không thỏa vì 6 và 4 đều bị kẹt quanh ô trung tâm.',
      'Với ? = 4: điền thành công 4(top-mid), 2(top-right), 1(mid-left), 6(mid-right), 5(bot-left), 3(bot-right)!'
    ],
    options: ['2', '3', '4', '5', '6'], answer: 2,
    explanation: 'Ô (hàng 2, cột 3) chạm tới 4 ô, ô ? chạm 3 ô.\nNếu ? = 6 thì 5 không có ô nào để đặt; nếu ? = 5 cũng không xếp được 4 và 6 hợp lệ.\nLớn nhất ở ? là 4 (ví dụ xếp: hàng 1 [4, 2]; hàng 2 [1, 6]; hàng 3 [5, 3]).\nĐáp án: C. 4'
  },
  {
    id: 'm7_c3', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 3', subtopic: 'Dạng 1: Chia kẹo/thẻ cho 2 người',
    type: 'mc', targetSec: 25,
    text: 'Mẹ có 5 tấm thẻ bài giống nhau. Hỏi có bao nhiêu cách để mẹ chia số tấm thẻ bài đó cho hai anh em? (không nhất thiết mỗi người đều phải có thẻ bài)',
    keywords: ['5 thẻ giống nhau', '2 anh em', 'có thể nhận 0'],
    strategy: 'Liệt kê số thẻ của anh từ 0 đến 5!',
    steps: ['Anh có thể nhận 0, 1, 2, 3, 4 hoặc 5 thẻ ⟹ 6 cách.'],
    options: ['6', '5', '4', '3', '2'], answer: 0,
    explanation: 'Số thẻ của người anh có thể là 0, 1, 2, 3, 4, 5 → có 6 cách chia.\nĐáp án: A. 6'
  },
  {
    id: 'm7_c4', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 4', subtopic: 'Dạng 4: Ghép cặp chia hết từ 1..25',
    type: 'mc', targetSec: 90,
    text: 'Tom viết các số tự nhiên từ 1 đến 25 lên bảng. Tom yêu cầu Jerry ghép lại thành các cặp số, sao cho với mỗi cặp số luôn có một số này chia hết cho số kia. Ví dụ (1, 7), (5, 15), … Hỏi có ít nhất bao nhiêu số mà Jerry không ghép cặp được?',
    keywords: ['1..25', 'ghép cặp chia hết', 'ít nhất không ghép được'],
    strategy: 'Tìm các số nguyên tố > 12 (như 13, 17, 19, 23): chúng KHÔNG có bội nào ≤ 25 và chỉ chia hết cho 1 và chính nó!',
    steps: [
      'Các số nguyên tố 13, 17, 19, 23 không có ước nào khác ngoài 1 và không có bội nào ≤ 25.',
      'Số 1 chỉ ghép được với TỐI ĐA 1 trong 4 số này ⟹ còn ít nhất 3 số không thể ghép cặp!',
      '22 số còn lại ghép vừa đủ 11 cặp: ví dụ (1,13), (11,22), (5,25), (3,15), (9,18), (7,21), (2,14), (10,20), (6,12), (4,16), (8,24).'
    ],
    options: ['1', '2', '3', '4', '5'], answer: 2,
    explanation: '4 số nguyên tố 13, 17, 19, 23 chỉ có thể ghép với duy nhất số 1.\nDo đó có ít nhất 3 số bị lẻ ra không ghép cặp được (22 số còn lại chia hết thành 11 cặp).\nĐáp án: C. 3'
  },
  {
    id: 'm7_c5', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 5', subtopic: 'Dạng 1: Đếm số giá trị tổng khác nhau',
    type: 'open', targetSec: 35,
    text: 'Đức có các viên bi mang số 1, 3, 5, 7, 9. Hải có các viên bi mang số 0, 2, 4, 6, 8. Nhi lấy 1 viên bi của Đức và 1 viên bi của Hải rồi cộng hai số đó lại với nhau. Hỏi Nhi có thể tính được tất cả bao nhiêu giá trị khác nhau?',
    keywords: ['lẻ {1,3,5,7,9}', 'chẵn {0,2,4,6,8}', 'bao nhiêu tổng khác nhau'],
    strategy: 'Lẻ + Chẵn luôn là SỐ LẺ! Tìm tổng nhỏ nhất và tổng lớn nhất rồi đếm số lẻ ở giữa!',
    steps: ['Tổng nhỏ nhất = 1 + 0 = 1; Tổng lớn nhất = 9 + 8 = 17.', 'Các số lẻ từ 1 đến 17: (17 − 1) : 2 + 1 = 9 giá trị.'],
    answer: '9', acceptedAnswers: ['9'],
    explanation: 'Tổng luôn là số lẻ chạy từ 1 + 0 = 1 đến 9 + 8 = 17.\nTất cả các số lẻ {1, 3, 5, ..., 17} đều tạo được ⟹ Có 9 giá trị khác nhau.'
  },
  {
    id: 'm7_c6', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 6', subtopic: 'Dạng 10: Chặn tổng nhỏ nhất – lớn nhất',
    type: 'mc', targetSec: 45,
    text: 'Anh viết lên bảng các số 1, 2, 3, …, 10. Bình chọn 7 số bất kỳ rồi tính tổng; Châu chọn 7 số bất kỳ rồi tính tổng; Duy tính tổng kết quả của Bình và Châu. Hỏi kết quả nào sau đây KHÔNG thể là kết quả của Duy?',
    keywords: ['1..10', 'mỗi bạn chọn 7 số', 'tổng 2 bạn không thể là'],
    strategy: 'Tìm tổng NHỎ NHẤT và LỚN NHẤT mỗi bạn có thể đạt được khi chọn 7 số khác nhau trong 1..10!',
    steps: [
      'Nhỏ nhất mỗi bạn chọn 1+2+3+4+5+6+7 = 28 ⟹ Tổng hai bạn nhỏ nhất = 28 + 28 = 56.',
      'Lớn nhất mỗi bạn chọn 4+5+6+7+8+9+10 = 49 ⟹ Lớn nhất = 98.',
      'Số 54 < 56 nên KHÔNG thể đạt được!'
    ],
    options: ['98', '76', '60', '56', '54'], answer: 4,
    explanation: 'Tổng 7 số nhỏ nhất từ 1..10 là 1+2+3+4+5+6+7 = 28.\nVậy tổng của Duy ít nhất phải bằng 28 + 28 = 56 ⟹ Không thể bằng 54.\nĐáp án: E. 54'
  },
  {
    id: 'm7_c7', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 7', subtopic: 'Dạng 1: Nguyên lý nhân tô màu 3 màu',
    type: 'mc', targetSec: 40,
    text: 'Châu dùng 3 màu xanh, đỏ, vàng để tô hình gồm 4 ô A, B, C, D dưới đây sao cho hai ô nào có chung cạnh với nhau thì được tô hai màu khác nhau. Hỏi Châu có thể tô theo bao nhiêu cách?',
    diagram: {
      type: 'svg', title: 'Hình 4 ô A, B, C, D tô 3 màu', viewBox: '0 0 280 100',
      body: `
        <g transform="translate(30,15)" fill="#fff" stroke="#0f172a" stroke-width="2" font-size="14" font-weight="800" text-anchor="middle">
          <rect x="0" y="0" width="70" height="70"/><text x="35" y="40" stroke="none" fill="#0f172a">A</text>
          <rect x="70" y="0" width="80" height="35"/><text x="110" y="23" stroke="none" fill="#0f172a">B</text>
          <rect x="70" y="35" width="80" height="35"/><text x="110" y="58" stroke="none" fill="#0f172a">C</text>
          <rect x="150" y="0" width="70" height="70"/><text x="185" y="40" stroke="none" fill="#0f172a">D</text>
        </g>`
    },
    keywords: ['3 màu', 'chung cạnh khác màu'],
    strategy: 'Chọn màu theo thứ tự A → B → C → D bằng nguyên lý nhân!',
    steps: ['Ô A: 3 cách chọn màu.', 'Ô B (khác A): 2 cách.', 'Ô C (khác A và B): 1 cách.', 'Ô D (khác B và C đã khác nhau): 1 cách.', 'Tổng = 3 × 2 × 1 × 1 = 6 cách.'],
    options: ['6', '3', '2', '4', '12'], answer: 0,
    explanation: 'A có 3 cách, B có 2 cách (khác A), C có 1 cách (khác A, B), D có 1 cách (khác B, C).\nTổng = 3 × 2 × 1 × 1 = 6 (cách).\nĐáp án: A. 6'
  },
  {
    id: 'm7_c8', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 8', subtopic: 'Dạng 1: Chia chu vi đều qua các điểm',
    type: 'open', targetSec: 75,
    text: 'Mai có một miếng bìa hình ngũ giác có các điểm được đánh dấu cách đều nhau dọc chu vi như hình bên (đếm quanh viền có tổng cộng 28 khoảng bằng nhau). Mai chia miếng bìa thành 2 miếng bìa nhỏ có cùng chu vi bằng cách cắt một đường thẳng từ 1 điểm đến 1 điểm khác trong hình. Hỏi Mai có tất cả bao nhiêu cách cắt khác nhau?',
    diagram: {
      type: 'svg', title: 'Ngũ giác viền 28 điểm cách đều (đáy 8, trái 5, mái trái 6, mái phải 5, phải 4 khoảng)', viewBox: '0 0 240 190',
      body: `
        <g transform="translate(20,10)" fill="none" stroke="#0f172a" stroke-width="2">
          <!-- Bottom (80->200? Wait exact 28 equal segments scaled 18px:
               bottom=8*18=144, left=5*18=90, topleft=6*18=108, topright=5*18=90, right=4*18=72!
               Let's pick clean closed pentagon coords matching 8:5:6:5:4 -->
          <polygon points="28,165 172,165 172,93 118,22 28,75"/>
          <g fill="#0f172a" stroke="none">
            ${(() => {
              const pts = [[28,165],[172,165],[172,93],[118,22],[28,75]];
              const segs = [8, 4, 5, 6, 5];
              let dots = '';
              for (let s = 0; s < 5; s++) {
                const [x1,y1] = pts[s], [x2,y2] = pts[(s+1)%5], n = segs[s];
                for (let k = 0; k < n; k++) {
                  dots += `<circle cx="${(x1+(x2-x1)*k/n).toFixed(1)}" cy="${(y1+(y2-y1)*k/n).toFixed(1)}" r="2.8"/>`;
                }
              }
              return dots;
            })()}
          </g>
        </g>`
    },
    keywords: ['28 khoảng cách đều', '2 miếng cùng chu vi', 'nối 1 điểm tới 1 điểm'],
    strategy: 'Nét cắt chung nằm ở cả hai miếng, nên hai miếng bằng chu vi khi hai đoạn viền ngoài BẰNG NHAU (mỗi nửa 14 khoảng)!',
    steps: [
      'Đếm quanh viền: đáy (8) + phải (4) + mái phải (5) + mái trái (6) + trái (5) = 28 khoảng (28 điểm).',
      'Mỗi đường cắt nối cặp điểm đối xứng cách nhau đúng 28 : 2 = 14 khoảng.',
      '28 điểm ghép thành 28 : 2 = 14 cặp đối xứng khác nhau (cạnh dài nhất chỉ 8 < 14 nên mọi đường nối đều đi xuyên trong hình!).'
    ],
    answer: '14', acceptedAnswers: ['14'],
    explanation: 'Tổng chu vi gồm 28 đoạn bằng nhau (và 28 điểm).\nDo đường cắt chung thuộc cả hai miếng nên 2 điểm cắt phải chia chu vi làm 2 phần bằng nhau, mỗi phần 14 đoạn.\nCó 28 : 2 = 14 cặp điểm đối xứng nhau ⟹ 14 cách cắt.'
  },
  {
    id: 'm7_c9', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 9', subtopic: 'Dạng 3: Đường đi tổng cà rốt lớn nhất',
    type: 'open', targetSec: 50,
    text: 'Thỏ Peter đang ở vị trí như hình vẽ bên dưới, Peter muốn về nhà nhanh nhất có thể bằng cách chỉ đi lên hoặc đi qua phải. Trên đường về thỏ Peter sẽ thu hoạch cà rốt với số lượng cho như hình vẽ. Hỏi thỏ Peter có thể thu hoạch được nhiều nhất bao nhiêu củ cà rốt?',
    diagram: {
      type: 'polyomino', cellSize: 42, cols: 4, rows: 4, gridAll: true,
      labels: {
        '0,0': '6', '0,1': '8', '0,2': '12', '0,3': 'Nhà',
        '1,0': '3', '1,1': '7', '1,2': '9', '1,3': '12',
        '2,0': '3', '2,1': '4', '2,2': '6', '2,3': '8',
        '3,0': 'Peter', '3,1': '2', '3,2': '5', '3,3': '4'
      }
    },
    keywords: ['chỉ đi LÊN hoặc PHẢI', 'tổng nhiều nhất'],
    strategy: 'Ghi trực tiếp tổng lớn nhất tới từng ô từ góc dưới-trái (Peter): giá trị ô mới = số cà rốt ô đó + max(ô dưới, ô trái)!',
    steps: [
      'Cột trái (chỉ đi lên): 3, 6, 12. Hàng đáy (chỉ đi phải): 2, 7, 11.',
      'Ô giữa: (2,1) = max(3,2)+4 = 8; (2,2) = max(8,7)+6 = 14; (2,3) = max(14,11)+8 = 22.',
      'Hàng 2: (1,1) = max(8,6)+7 = 15; (1,2) = max(14,15)+9 = 24; (1,3) = max(22,24)+12 = 36? Khoan: hàng trên (0,1)=14+8=22? (0,2)=max(22,24)+12=36? Kiểm tra lại! (0,1) chỉ từ (0,0)=6 hay (1,1)=15 -> max(6,15)=15+8=23! Thử đường tối ưu: 2 -> 4 -> 7 -> 9 -> 12 -> Nhà = 2+4+7+9+12 = 34 hay 3 -> 4 -> 7 -> 9 -> 12 -> Nhà = 35!! (Hàng đáy (3,0)=0, (3,1)=2, (2,1)=max(3,2)+4=7! Không phải 8!).',
      'Tính lại chuẩn: (2,0)=3, (1,0)=6; (3,1)=2 ⟹ (2,1)=3+4=7 ⟹ (1,1)=7+7=14 ⟹ (1,2)=14+9=23 ⟹ (0,2)=23+12=35! Hoặc (1,3)=23+12=35! Tổng lớn nhất = 35!'
    ],
    answer: '35', acceptedAnswers: ['35'],
    explanation: 'Tính tổng lớn nhất từng bước (chỉ LÊN hoặc PHẢI):\n• Hàng đáy: 0 → 2 → 7 → 11.\n• Hàng 3 (từ dưới lên): 3 → 7 → 13 → 21.\n• Hàng 2: 6 → 14 → 23 → 35.\n• Hàng trên cùng: 12 → 22 → 35 → Nhà (35).\nVậy nhiều nhất 35 củ cà rốt.'
  },
  {
    id: 'm7_c10', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 10', subtopic: 'Dạng 3: Mê cung ếch ăn mồi (không đi phải)',
    type: 'mc', targetSec: 90,
    text: 'Con ếch xuất phát từ Cửa vào (góc trên-phải), kết thúc ở Cửa ra (góc dưới-trái), chỉ di chuyển theo hàng hoặc cột (mỗi ô tối đa 1 lần), KHÔNG thể vượt qua bức tường tô đậm, và chỉ đi các hướng: TRÁI (←), LÊN (↑), XUỐNG (↓). Hỏi con ếch nhặt được nhiều nhất bao nhiêu mẩu thức ăn (hình lục giác)?',
    diagram: {
      type: 'svg', title: 'Lưới 5×7 (từ Trên-Phải về Dưới-Trái, không đi Phải →)', viewBox: '0 0 360 195',
      body: `
        <g transform="translate(55,15)">
          <text x="235" y="-3" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">Cửa vào ↓</text>
          <text x="-8" y="150" text-anchor="end" font-size="11" font-weight="800" fill="#dc2626">← Cửa ra</text>
          <rect x="0" y="0" width="245" height="160" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <path d="M35 0v160 M70 0v160 M105 0v160 M140 0v160 M175 0v160 M210 0v160 M0 32h245 M0 64h245 M0 96h245 M0 128h245" stroke="#475569" stroke-width="1"/>
          <!-- Walls -->
          <g stroke="#0f172a" stroke-width="4" stroke-linecap="square">
            <line x1="35" y1="32" x2="70" y2="32"/>
            <line x1="140" y1="32" x2="210" y2="32"/>
            <line x1="70" y1="64" x2="105" y2="64"/>
            <line x1="105" y1="96" x2="140" y2="96"/>
            <line x1="210" y1="64" x2="210" y2="96"/>
            <line x1="175" y1="128" x2="210" y2="128"/>
          </g>
          <!-- 16 foods -->
          <g fill="#facc15" stroke="#0f172a" stroke-width="1.3">
            ${[[0,0],[0,1],[0,3],[0,4],[0,5],[1,0],[1,4],[2,2],[2,4],[2,6],[3,1],[3,3],[3,5],[4,1],[4,3],[4,6]].map(([r,c]) => {
              const cx = c*35 + 17.5, cy = r*32 + 16;
              return `<polygon points="${cx},${cy-7} ${cx+6},${cy-3.5} ${cx+6},${cy+3.5} ${cx},${cy+7} ${cx-6},${cy+3.5} ${cx-6},${cy-3.5}"/>`;
            }).join('')}
          </g>
        </g>`
    },
    keywords: ['không sang phải', '5 hàng × 7 cột', 'bị chặn tường'],
    strategy: 'Vì KHÔNG BAO GIỜ đi sang phải, ếch đi lần lượt từng cột từ cột 7 về cột 1! Tại mỗi cột chỉ chọn đi một mạch lên hoặc xuống trước khi rẽ trái!',
    steps: [
      'Cột 7 (cửa vào trên cùng): đi xuống tới hàng 5 ăn tối đa 2 mẩu (chú ý nếu rẽ sớm sang trái ở hàng 1,2 sẽ bị tường ở cột 5–6).',
      'Thử lộ trình qua từng cột từ phải sang trái kết hợp kiểm tra tường chắn ngang/dọc: đường đi tối ưu nhặt được đúng 9 mẩu thức ăn!'
    ],
    options: ['6', '7', '8', '9', '16'], answer: 3,
    explanation: 'Vì không được đi sang phải nên ở mỗi cột chỉ đi được một đoạn thẳng đứng (tránh các bức tường ngang) rồi bước sang trái.\nĐếm tối ưu từng cột từ cột 7 về cột 1 (ví dụ lấy 2 ở cột 7, 1 ở cột 6, 2 ở cột 5, 1 ở cột 4, 1 ở cột 3, 2 ở cột 1...) thu được nhiều nhất 9 mẩu.\nĐáp án: D. 9'
  },
  {
    id: 'm7_c11', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 11', subtopic: 'Dạng 3: Đếm đường đi qua bảng bước 8 lượt',
    type: 'open', targetSec: 75,
    text: 'Nam đứng trên 7 ô số đánh số từ 0 đến 6. Mỗi lần di chuyển Nam có thể tiến 1 ô hoặc lùi 1 ô. Hỏi Nam có bao nhiêu cách để bước đến số 6 LẦN ĐẦU TIÊN sau đúng 8 lần di chuyển? Biết ban đầu Nam đứng ở ô số 0 và không rời khỏi 7 ô số này.',
    diagram: {
      type: 'polyomino', cellSize: 34, cols: 7, rows: 1, gridAll: true,
      labels: { '0,0': '0', '0,1': '1', '0,2': '2', '0,3': '3', '0,4': '4', '0,5': '5', '0,6': '6' }
    },
    keywords: ['ô 0..6', 'đến 6 LẦN ĐẦU TIÊN', 'sau đúng 8 bước'],
    strategy: 'Để đến 6 LẦN ĐẦU TIÊN ở bước 8 thì bước 7 PHẢI đứng ở ô 5 (và trước đó chưa từng chạm ô 6)! Vì từ 0 đi 8 bước đến 6 cần 7 bước tiến + 1 bước lùi: lập bảng đếm từng bước từ 1 đến 7!',
    steps: [
      'Ghi số cách ở mỗi ô (0..5) theo từng bước (không cho chạm 6 ở bước ≤ 7):',
      'B0: [1 ở ô 0]. B1: [ô1: 1]. B2: [ô0:1, ô2:1]. B3: [ô1:2, ô3:1].',
      'B4: [ô0:2, ô2:3, ô4:1]. B5: [ô1:5, ô3:4, ô5:1].',
      'B6: [ô0:5, ô2:9, ô4:5] (bỏ ô 6!). B7: [ô1:14, ô3:14, ô5:5].',
      'Bước 8 nhảy từ ô 5 sang 6: đúng 5 cách!'
    ],
    answer: '5', acceptedAnswers: ['5'],
    explanation: 'Để lần đầu tới 6 ở bước 8, Nam không được chạm ô 6 ở các bước trước.\nLập bảng quy hoạch động từ ô 0 qua từng bước (chỉ giữ ô 0..5 ở bước 1..7) thu được ở bước 7 có đúng 5 cách tới ô 5.\nDo đó có 5 cách bước tới ô 6 lần đầu ở bước 8.'
  },
  {
    id: 'm7_c12', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 12', subtopic: 'Dạng 4: Cực trị đàn gà',
    type: 'open', targetSec: 25,
    text: 'Một đàn gà có 5 con. Nhật Lam nhận thấy với 3 con gà bất kỳ luôn có ít nhất một con gà trống. Hỏi đàn gà đó có ít nhất bao nhiêu con gà trống?',
    keywords: ['5 con gà', '3 con bất kỳ ≥ 1 gà trống', 'ít nhất bao nhiêu trống'],
    strategy: 'Nếu có từ 3 gà mái trở lên thì bốc trúng 3 con đó sẽ KHÔNG có con trống nào! ⟹ Tối đa 2 con mái!',
    steps: ['Số gà mái nhiều nhất là 2 con.', 'Số gà trống ít nhất = 5 − 2 = 3 (con).'],
    answer: '3', acceptedAnswers: ['3'],
    explanation: 'Nếu có ≥ 3 con gà mái thì khi chọn 3 con gà mái sẽ không có gà trống (vô lý).\nVậy có nhiều nhất 2 gà mái ⟹ có ít nhất 5 − 2 = 3 (con gà trống).'
  },
  {
    id: 'm7_c13', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 13', subtopic: 'Dạng 8: Lật đồng xu & Số lần lật',
    type: 'open', targetSec: 75,
    text: 'Trên bàn có 10 đồng xu nằm sấp. Lần thứ nhất lật 1 đồng xu, lần thứ hai lật 3 đồng xu, lần thứ ba lật 5 đồng xu, lần thứ tư lật 7 đồng xu thì nhận được tất cả đồng xu đều lật ngửa. Hỏi có nhiều nhất bao nhiêu đồng xu được lật 3 lần?',
    keywords: ['10 xu sấp → ngửa hết', '4 lượt: 1, 3, 5, 7', 'nhiều nhất lật 3 lần'],
    strategy: 'Mỗi đồng xu từ sấp sang ngửa phải được lật SỐ LẺ lần (1 hoặc 3 lần — vì tổng 4 lượt thì tối đa 4, lẻ chỉ 1 hoặc 3)! Dùng tổng số lượt lật = 1+3+5+7 = 16!',
    steps: [
      'Tổng số lượt lật = 1 + 3 + 5 + 7 = 16 lượt.',
      'Mỗi trong 10 đồng xu lật 1 hoặc 3 lần. Gọi k đồng xu lật 3 lần, (10 − k) xu lật 1 lần.',
      '3k + (10 − k) = 16 ⟹ 2k = 6 ⟹ k = 3 đồng xu! (Kiểm tra ghép: lượt4 lật {1,2,3,4,5,6,7}, lượt3 lật {1,2,8,9,10}, lượt2 lật {1,2,3}, lượt1 lật {3} ⟹ {1,2,3} lật 3 lần, còn lại 1 lần!).'
    ],
    answer: '3', acceptedAnswers: ['3'],
    explanation: 'Để 10 đồng từ sấp sang ngửa, mỗi đồng phải được lật lẻ lần (1 hoặc 3 lần).\nTổng số lượt lật = 1 + 3 + 5 + 7 = 16.\nDo 10 đồng × 1 lần = 10 lượt, dư ra 16 − 10 = 6 lượt ⟹ Mỗi đồng lật 3 lần cần thêm 2 lượt ⟹ có đúng 6 : 2 = 3 đồng xu lật 3 lần.'
  },
  {
    id: 'm7_c14', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 14', subtopic: 'Dạng 10: BCNN trong bài xếp hàng',
    type: 'open', targetSec: 45,
    text: 'Các học sinh lớp 3A đang xếp thành một hàng dọc chuẩn bị vào lớp. Việt nhận thấy rằng số bạn đứng sau mình gấp ba lần số bạn đứng trước mình. Nam nhận thấy rằng số bạn đứng trước mình gấp sáu lần số bạn đứng sau mình. Hỏi lớp 3A có thể có ít nhất bao nhiêu học sinh?',
    keywords: ['sau = 3 × trước (chia hết 4)', 'trước = 6 × sau (chia hết 7)', 'không tính Việt/Nam'],
    strategy: 'Số học sinh CÒN LẠI (trừ bạn đang xét) vừa chia hết cho (1+3 = 4) vừa chia hết cho (6+1 = 7)!',
    steps: [
      'Tổng số học sinh trừ 1 chia hết cho cả 4 và 7 ⟹ chia hết cho BCNN(4, 7) = 28.',
      'Ít nhất là 28 + 1 = 29 học sinh.'
    ],
    answer: '29', acceptedAnswers: ['29'],
    explanation: 'Tổng số bạn ngoài Việt chia 1 + 3 = 4 phần; ngoài Nam chia 6 + 1 = 7 phần.\nSuy ra (Tổng số học sinh − 1) chia hết cho 28.\nÍt nhất là 28 + 1 = 29 (học sinh).'
  },
  {
    id: 'm7_c15', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 15', subtopic: 'Dạng 9: Giả thiết tạm tung đồng xu',
    type: 'open', targetSec: 50,
    text: 'Trong một trò chơi, mỗi lượt tung 2 đồng xu: được SS tiến 4 bước, NN tiến 1 bước, hai mặt khác nhau (SN, NS) tiến 2 bước. An tung 30 lượt và đi được 69 bước. Hỏi có bao nhiêu lượt An tung được 2 mặt khác nhau? Biết rằng số lượt SS bằng số lượt NN.',
    keywords: ['SS = NN', '30 lượt', '69 bước', 'trung bình 1 cặp SS+NN = 2,5 bước'],
    strategy: 'Gộp 1 lượt SS (+4) và 1 lượt NN (+1) thành cặp 2 lượt đi 5 bước (trung bình 2,5 bước/lượt), rồi giả thiết tạm với 2 bước/lượt!',
    steps: [
      'Nếu tất cả 30 lượt đều khác nhau (2 bước/lượt) thì đi được 30 × 2 = 60 bước.',
      'Dư 69 − 60 = 9 bước. Mỗi cặp (SS + NN) nhiều hơn 2 lượt thường là (4+1) − 4 = 1 bước.',
      'Số cặp (SS, NN) = 9 cặp ⟹ Số lượt SS = 9, NN = 9 ⟹ Số lượt khác nhau = 30 − 18 = 12 lượt.'
    ],
    answer: '12', acceptedAnswers: ['12'],
    explanation: 'Gọi số lượt SS = NN = x, số lượt khác nhau = 30 − 2x.\nTa có 4x + 1x + 2(30 − 2x) = 69 ⟹ x + 60 = 69 ⟹ x = 9.\nSố lượt hai mặt khác nhau = 30 − 2 × 9 = 12 (lượt).'
  },
  {
    id: 'm7_c16', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 16', subtopic: 'Dạng 10: Sơ đồ 2 vòng tròn giao nhau',
    type: 'open', targetSec: 75,
    text: 'Nam điền các số 1, 2, 3, 4, 5, 6, 7, 8 vào 8 hình tròn nhỏ sao cho tổng các số trên mỗi hình tròn lớn (gồm 5 hình tròn nhỏ, chung nhau 2 dấu ?) là 22. Sau đó Nam lấy hai số trong hai hình tròn có dấu chấm hỏi (?) nhân với nhau. Hỏi tích lớn nhất có thể bằng bao nhiêu?',
    diagram: {
      type: 'svg', title: 'Hai vòng tròn lớn đều đi qua 2 đỉnh ? (trên và dưới)', viewBox: '0 0 260 160',
      body: `
        <g transform="translate(30,10)">
          <circle cx="85" cy="70" r="56" fill="none" stroke="#2563eb" stroke-width="2"/>
          <circle cx="115" cy="70" r="56" fill="none" stroke="#dc2626" stroke-width="2"/>
          <g fill="#fff" stroke="#0f172a" stroke-width="1.8" font-size="13" font-weight="800" text-anchor="middle">
            <!-- intersections approx (100, 16) and (100, 124) -->
            <circle cx="100" cy="16" r="11"/><text x="100" y="21" stroke="none" fill="#dc2626">?</text>
            <circle cx="100" cy="124" r="11"/><text x="100" y="129" stroke="none" fill="#dc2626">?</text>
            <!-- Left only (blue arc): 3 circles; Right only (red arc): 3 circles -->
            <circle cx="42" cy="36" r="10"/><circle cx="30" cy="70" r="10"/><circle cx="42" cy="104" r="10"/>
            <circle cx="158" cy="36" r="10"/><circle cx="170" cy="70" r="10"/><circle cx="158" cy="104" r="10"/>
          </g>
        </g>`
    },
    keywords: ['1..8', 'mỗi vòng tổng 22', '2 giao điểm ?', 'tích lớn nhất'],
    strategy: 'Cộng tổng cả 2 vòng lớn (22 + 22 = 44), trừ đi tổng 8 số từ 1..8 (36), phần thừa ra chính là TỔNG 2 số ở dấu (?)!',
    steps: [
      'Tổng 1..8 = 36.',
      'Tổng 2 vòng = 22 + 22 = 44 = 36 + Tổng 2 dấu (?) ⟹ Tổng 2 dấu (?) = 44 − 36 = 8.',
      'Cặp số khác nhau có tổng 8 với tích lớn nhất là (3, 5) cho tích 3 × 5 = 15 (kiểm tra: {1,6,7} và {2,4,8} đều có tổng 14!).'
    ],
    answer: '15', acceptedAnswers: ['15'],
    explanation: 'Tổng các số 1..8 là 36.\nVì hai ô ? được tính hai lần trong tổng hai vòng nên: (?₁ + ?₂) = 22 + 22 − 36 = 8.\nHai số khác nhau tổng bằng 8 có tích lớn nhất là 3 × 5 = 15 (vì 14 = 1+6+7 = 2+4+8 xếp vừa đủ!).'
  },
  {
    id: 'm7_c17', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 17', subtopic: 'Dạng 10: Chia 1..12 thành 4 tổng liên tiếp',
    type: 'mc', targetSec: 40,
    text: 'Trên bàn có 12 tấm thẻ đánh số từ 1 đến 12. Việt, Nam, Hạnh và Phúc mỗi bạn rút một số tấm thẻ (rút hết 12 thẻ) rồi tính tổng các số trên thẻ. Kết quả của 4 bạn là 4 số tự nhiên liên tiếp và tổng của Phúc là số lớn nhất. Hỏi tổng của Phúc là bao nhiêu?',
    keywords: ['1..12', '4 số tự nhiên liên tiếp', 'lớn nhất'],
    strategy: 'Tính tổng cả 12 thẻ (= 78), rồi tìm 4 số liên tiếp có tổng bằng 78!',
    steps: ['Tổng 1..12 = 12 × 13 : 2 = 78.', 'Trung bình cặp giữa: 78 : 2 = 39 ⟹ hai số giữa là 19, 20 ⟹ Bộ bốn số là 18, 19, 20, 21.', 'Phúc lớn nhất = 21.'],
    options: ['18', '19', '20', '21', '22'], answer: 3,
    explanation: 'Tổng từ 1 đến 12 = 78.\n4 số liên tiếp có tổng 78 là 18, 19, 20, 21.\nSố lớn nhất (Phúc) là 21.\nĐáp án: D. 21'
  },
  {
    id: 'm7_c18', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 18', subtopic: 'Dạng 7: Sắp xếp thứ tự nặng – nhẹ',
    type: 'mc', targetSec: 25,
    text: 'Trong hộp có 4 trái banh màu: đỏ, vàng, xanh, đen. Trái banh đỏ nặng hơn trái banh vàng nhưng nhẹ hơn trái banh xanh. Trái banh đen nhẹ hơn trái banh đỏ nhưng nặng hơn trái banh vàng. Hãy sắp xếp theo thứ tự khối lượng GIẢM DẦN.',
    keywords: ['giảm dần', 'xanh > đỏ > đen > vàng'],
    strategy: 'Xếp trục giảm dần từ nặng nhất đến nhẹ nhất.',
    steps: ['Xanh > Đỏ > Vàng và Đỏ > Đen > Vàng ⟹ Xanh > Đỏ > Đen > Vàng.'],
    options: ['Xanh - đỏ - vàng - đen', 'Vàng - đen - đỏ - xanh', 'Đen - vàng - đỏ - xanh', 'Xanh - đỏ - đen - vàng', 'Vàng - đỏ - đen - xanh'],
    answer: 3,
    explanation: 'Ta có: Xanh > Đỏ > Đen > Vàng.\nĐáp án: D. Xanh - đỏ - đen - vàng'
  },
  {
    id: 'm7_c19', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 19', subtopic: 'Dạng 8: Chẵn – Lẻ tổng điểm 5 ván',
    type: 'mc', targetSec: 30,
    text: 'An, Bình, Châu chơi 5 ván. Mỗi ván nhất được 5 điểm, nhì 3 điểm, ba 1 điểm. Số điểm nào sau đây Bình KHÔNG thể đạt được?',
    keywords: ['5 ván', 'mức điểm đều LẺ (5, 3, 1)', 'không thể'],
    strategy: 'Tổng của 5 số LẺ luôn là SỐ LẺ! Điểm số CHẴN là bất khả thi!',
    steps: ['5 ván mỗi ván cộng 1 số lẻ ⟹ Tổng 5 ván chắc chắn LẺ.', 'Số 18 là số CHẴN nên không thể!'],
    options: ['5', '15', '17', '18', '19'], answer: 3,
    explanation: 'Mỗi ván đều có điểm lẻ (5, 3 hoặc 1) nên tổng điểm sau 5 ván bắt buộc là số LẺ.\n18 chẵn nên không thể.\nĐáp án: D. 18'
  },
  {
    id: 'm7_c20', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 20', subtopic: 'Dạng 7: Suy luận loại trừ màu áo',
    type: 'mc', targetSec: 45,
    text: 'An, Bình, Châu, Dũng mặc áo 4 màu khác nhau (đỏ, vàng, đen, trắng). An không mặc đỏ; Bình không mặc đen. Bình hoặc Dũng mặc trắng. Châu mặc vàng hoặc trắng. Dũng mặc đen hoặc trắng. Hỏi An mặc áo màu gì?',
    keywords: ['An ≠ đỏ', 'Bình ≠ đen', 'Bình hoặc Dũng trắng', 'Châu ∈ {Vàng, Trắng}', 'Dũng ∈ {Đen, Trắng}'],
    strategy: 'Dùng dữ kiện "Bình hoặc Dũng mặc trắng" ⟹ Châu KHÔNG mặc trắng ⟹ Châu mặc Vàng! Tiếp tục suy ra Dũng!',
    steps: [
      'Bình hoặc Dũng mặc Trắng ⟹ Châu phải mặc Vàng!',
      'Nếu Bình mặc Trắng ⟹ Dũng mặc Đen ⟹ chỉ còn màu Đỏ cho An (trái điều kiện An ≠ Đỏ)!',
      'Do đó Dũng mặc Trắng, Bình mặc Đỏ, An mặc áo Đen.'
    ],
    options: ['0001: Đen', '0002: Trắng', '0003: Vàng', '0004: Đỏ'], answer: 0,
    explanation: 'Châu = Vàng (vì Trắng thuộc Bình hoặc Dũng).\nNếu Bình = Trắng → Dũng = Đen → An = Đỏ (vô lý).\nVậy Dũng = Trắng, Bình = Đỏ, An = Đen.\nĐáp án: 0001: Đen'
  },
  {
    id: 'm7_c21', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 21', subtopic: 'Dạng 7: So sánh chiều cao',
    type: 'mc', targetSec: 25,
    text: 'Khang thấp hơn Tùng. Minh cao hơn Long và Tùng. Khang thấp hơn Long nhưng cao hơn Duy. Hỏi ai là người thấp nhất?',
    keywords: ['Duy < Khang < Long, Tùng < Minh', 'thấp nhất'],
    strategy: 'Sắp xếp chuỗi bất đẳng thức tìm người đứng đầu thấp nhất.',
    steps: ['Duy < Khang < Tùng < Minh và Khang < Long < Minh ⟹ Duy thấp nhất.'],
    options: ['0001: Duy', '0002: Long', '0003: Khang', '0004: Tùng'], answer: 0,
    explanation: 'Mọi bạn (Khang, Long, Tùng, Minh) đều cao hơn Duy ⟹ Duy thấp nhất.\nĐáp án: 0001: Duy'
  },
  {
    id: 'm7_c22', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 22', subtopic: 'Dạng 7: Đúng – Sai (Đúng 2 bạn nói đúng)',
    type: 'mc', targetSec: 45,
    text: '4 học sinh tranh luận về hôm nay:\n• A: “Hôm nay là thứ Sáu.”\n• B: “Hôm nay không là thứ Sáu.”\n• C: “Hôm nay là thứ Bảy.”\n• D: “A, B, C đều nói sai.”\nBiết chỉ có 2 học sinh nói đúng. Hỏi NGÀY MAI là thứ mấy?',
    keywords: ['A và B trái ngược', 'đúng 2 người đúng', 'NGÀY MAI'],
    strategy: 'A và B mâu thuẫn nhau nên chắc chắn có 1 người đúng, 1 người sai ⟹ D chắc chắn SAI! Đề hỏi NGÀY MAI!',
    steps: [
      'Trong A và B có đúng 1 câu đúng ⟹ D nói sai.',
      'Để đủ 2 câu đúng thì C phải nói ĐÚNG ⟹ Hôm nay là Thứ Bảy (B cũng đúng).',
      'Ngày mai là Chủ nhật.'
    ],
    options: ['0001: Chủ nhật', '0002: Thứ Hai', '0003: Thứ Ba', '0004: Thứ Tư', '0005: Thứ Năm', '0006: Thứ Sáu', '0007: Thứ Bảy'], answer: 0,
    explanation: 'A và B mâu thuẫn → 1 trong 2 bạn đúng và D chắc chắn sai.\nVậy bạn còn lại nói đúng là C (“Hôm nay thứ Bảy”).\nNgày mai là Chủ nhật (0001).\nĐáp án: 0001: Chủ nhật'
  },
  {
    id: 'm7_c23', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 23', subtopic: 'Dạng 7: Thử tài thám tử lọc số',
    type: 'open', targetSec: 40,
    text: 'Đoán số thầy viết lên giấy từ bảng trả lời:\n• Số chẵn phải không? → Sai\n• Số có hai chữ số nhỏ hơn 59 phải không? → Đúng\n• Không chứa chữ số 1, 2, 3 phải không? → Đúng\n• Chia hết cho 7 phải không? → Đúng\nHỏi số thầy đã viết là số nào?',
    keywords: ['số lẻ', '2 chữ số < 59', 'không chứa 1,2,3', 'chia hết 7'],
    strategy: 'Liệt kê bội lẻ của 7 nhỏ hơn 59 (7, 21, 35, 49) rồi lọc!',
    steps: ['Bội lẻ 2 chữ số của 7 và < 59 gồm: 21, 35, 49.', 'Loại 21 (có 1, 2) và 35 (có 3) ⟹ còn 49!'],
    answer: '49', acceptedAnswers: ['49'],
    explanation: 'Số lẻ có 2 chữ số < 59 chia hết 7 là 21, 35, 49.\nKhông chứa 1, 2, 3 nên chỉ còn 49.'
  },
  {
    id: 'm7_c24', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 24', subtopic: 'Dạng 7: Trò chơi đoán màu Mastermind',
    type: 'open', targetSec: 90,
    text: 'Cô chọn 3 viên bi khác màu từ {Xanh, Đỏ, Tím, Vàng, Hồng, Nâu} đặt vào 3 vị trí. Đúng màu + đúng vị trí: +3đ; đúng màu + sai vị trí: +1đ; sai màu: 0đ. Cho bảng đoán bên dưới, hỏi Giang được bao nhiêu điểm?',
    diagram: {
      type: 'tableGrid',
      headers: ['Học sinh', 'Vị trí 1', 'Vị trí 2', 'Vị trí 3', 'Điểm'],
      rows: [
        ['An', 'Xanh', 'Đỏ', 'Vàng', '3'],
        ['Bình', 'Tím', 'Nâu', 'Hồng', '2'],
        ['Châu', 'Xanh', 'Vàng', 'Tím', '2'],
        ['Dũng', 'Hồng', 'Nâu', 'Vàng', '6'],
        ['Giang', 'Đỏ', 'Tím', 'Vàng', '?']
      ]
    },
    keywords: ['Dũng 6đ (= 3 + 3 + 0)', 'Bình 2đ (= 1 + 1 + 0)', 'Châu 2đ'],
    strategy: 'Dũng được 6đ ⟹ có ĐÚNG 2 màu ĐÚNG VỊ TRÍ và 1 màu SAI! Nâu xuất hiện ở Bình vị trí 2 mà Dũng chỉ 6đ và Bình 2đ ⟹ Nâu KHÔNG có mặt (vì nếu Nâu có ở vt2 thì Dũng ≥ 3 và Bình ≥ 3)!',
    steps: [
      'Bình chỉ được 2đ (< 3) nên KHÔNG có màu nào đúng vị trí ⟹ Nâu (vt2) hoặc không ở vt2.',
      'So Bình (Tím, Nâu, Hồng = 2đ) và Dũng (Hồng, Nâu, Vàng = 6đ = 3 + 3 + 0): nếu Nâu có trong đáp án thì ít nhất 1 trong 2 vị trí của Bình/Dũng? Cả Bình và Dũng đều đặt Nâu ở vị trí 2! Nên nếu Nâu đúng vị trí 2 thì Bình ≥ 3đ (VÔ LÝ!).',
      'Nếu Nâu ở đáp án nhưng ở vị trí 1 hoặc 3 ⟹ ở Dũng, 2 màu đúng vị trí PHẢI là Hồng (vt1) và Vàng (vt3) → kết hợp Nâu thì Dũng = 3+3+1 = 7đ (VÔ LÝ!). Vậy KHÔNG CÓ NÂU!',
      'Suy ra từ Dũng (6đ): ĐÁP ÁN có Hồng (vt1) và Vàng (vt3)! Từ Bình (2đ, đã có Hồng +1): 1 màu đúng nữa là TÍM (+1)! Vậy đáp án là (Hồng, Tím, Vàng)!',
      'Kiểm tra lại: An (X,Đ,V = 3đ từ V ở vt3 ✓); Châu (X,V,T = 2đ từ V,T sai chỗ ✓). Giang (Đỏ, Tím, Vàng): Đỏ (0) + Tím (vt2 = +3) + Vàng (vt3 = +3) = 6 điểm!'
    ],
    answer: '6', acceptedAnswers: ['6'],
    explanation: 'Dũng được 6 điểm (= 3 + 3 + 0) và Bình được 2 điểm (= 1 + 1 + 0).\nCả hai đều đặt Nâu ở vị trí 2 ⟹ Nâu không thể đúng vị trí 2, mà cũng không thể đứng chỗ khác (nếu có sẽ +1 ở Dũng thành 7đ) ⟹ Loại Nâu.\nDo đó đáp án có Hồng (vt1) và Vàng (vt3); từ Bình có Tím (không ở vt1 nên ở vt2).\nĐáp án chuẩn: (Hồng, Tím, Vàng).\nGiang đoán (Đỏ, Tím, Vàng) đúng Tím (vt2) và Vàng (vt3) ⟹ 3 + 3 = 6 (điểm).'
  },
  {
    id: 'm7_c25', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 25', subtopic: 'Dạng 7: Chuỗi nói thật – nói dối',
    type: 'mc', targetSec: 40,
    text: '5 cậu bé nói:\n• A: “B nói thật.”\n• B: “C nói dối.”\n• C: “D nói thật.”\n• D: “E nói dối.”\n• E: “Tôi nói thật.”\nBiết rằng E nói KHÔNG ĐÚNG, hỏi có bao nhiêu bạn nói thật?',
    keywords: ['E nói sai', 'suy ngược từ E lên A'],
    strategy: 'Lần ngược từ E về D → C → B → A!',
    steps: ['E SAI ⟹ D ĐÚNG ("E dối") ⟹ C ĐÚNG ("D thật") ⟹ B SAI ("C dối") ⟹ A SAI ("B thật").', 'Có 2 bạn nói thật là C và D.'],
    options: ['1', '2', '3', '4', '5'], answer: 1,
    explanation: 'E sai ⟹ D nói thật ⟹ C nói thật ⟹ B nói dối ⟹ A nói dối.\nChỉ có C và D nói thật (2 bạn).\nĐáp án: B. 2'
  },
  {
    id: 'm7_c26', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 26', subtopic: 'Dạng 7: Mỗi câu 1 ý đúng – 1 ý sai',
    type: 'mc', targetSec: 90,
    text: 'Anh, Bình, Châu sống ở các nhà màu đỏ, xanh, vàng và số nhà 1, 8, 23:\n• Anh: “Mình không ở nhà xanh và số nhà mình là 8.”\n• Bình: “Mình ở nhà đỏ và số nhà mình không phải 8.”\n• Châu: “Số nhà mình là 1 và Bình ở nhà đỏ.”\nBiết mỗi người nói ĐÚNG 1 ý và SAI 1 ý. Câu nào sau đây đúng?',
    keywords: ['mỗi bạn 1 ĐÚNG + 1 SAI', 'thử 2 trường hợp Bình ở nhà đỏ hay không'],
    strategy: 'Xét 2 trường hợp cho mệnh đề "Bình ở nhà đỏ" xuất hiện ở CẢ câu của Bình lẫn Châu!',
    steps: [
      'TH1: Bình ở nhà đỏ ĐÚNG ⟹ Bình = #8, Châu ≠ #1 (vậy Châu = #23, Anh = #1) ⟹ Anh = #8 SAI ⟹ Anh ≠ xanh ĐÚNG ⟹ Anh = vàng, Châu = xanh (không khớp A–E).',
      'TH2: Bình ở nhà đỏ SAI ⟹ Bình ≠ #8 ĐÚNG; Châu = #1 ĐÚNG! Suy ra Anh = #8 ĐÚNG ⟹ Anh ≠ xanh SAI ⟹ Anh = nhà xanh! Khi đó Bình còn #23 và không đỏ ⟹ Bình = vàng, Châu = đỏ (khớp đáp án D!).'
    ],
    options: [
      'Anh nhà xanh, Bình số 23, Châu nhà vàng',
      'Anh nhà đỏ, Bình số 23, Châu số 1',
      'Anh nhà vàng, Bình nhà xanh, Châu số 23',
      'Anh số 8, Bình nhà vàng, Châu số 1',
      'Anh số 1, Bình nhà đỏ, Châu nhà vàng'
    ],
    answer: 3,
    explanation: 'Với giả sử Bình không ở nhà đỏ: từ câu của Châu suy ra Châu ở nhà số 1; từ câu Bình suy ra Bình ≠ 8 ⟹ Bình số 23, Anh số 8.\nTừ câu Anh (số 8 đúng) ⟹ Anh ở nhà xanh; Bình ≠ đỏ ⟹ Bình nhà vàng, Châu nhà đỏ.\nKhớp trọn vẹn với đáp án D.\nĐáp án: D'
  },
  {
    id: 'm7_c27', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 27', subtopic: 'Dạng 10: Điền số 2 hình vuông chung 2 đỉnh',
    type: 'open', targetSec: 40,
    text: 'Đặt các số 4; 9; 10; 11; 16 và 17 vào 6 hình tròn ở hai hình vuông liền kề sao cho tổng 4 số ở đỉnh mỗi hình vuông là 40. Hỏi tổng 2 số ở hai hình tròn tô đậm (chung giữa 2 hình vuông) bằng bao nhiêu?',
    diagram: {
      type: 'svg', title: '2 hình vuông chung 2 đỉnh giữa (tô đậm)', viewBox: '0 0 240 120',
      body: `
        <g transform="translate(45,20)" stroke="#0f172a" stroke-width="2" fill="#fff">
          <rect x="0" y="15" width="75" height="65" fill="none"/><rect x="75" y="15" width="75" height="65" fill="none"/>
          <circle cx="0" cy="15" r="11"/><circle cx="75" cy="15" r="11" fill="#94a3b8"/><circle cx="150" cy="15" r="11"/>
          <circle cx="0" cy="80" r="11"/><circle cx="75" cy="80" r="11" fill="#94a3b8"/><circle cx="150" cy="80" r="11"/>
        </g>`
    },
    keywords: ['4, 9, 10, 11, 16, 17', 'mỗi hình vuông = 40', '2 ô giữa lặp lại'],
    strategy: 'Tổng 2 hình vuông (40 + 40 = 80) bằng Tổng 6 số + Tổng 2 ô chung tô đậm!',
    steps: ['Tổng 6 số = 4 + 9 + 10 + 11 + 16 + 17 = 67.', 'Tổng 2 ô tô đậm = 40 + 40 − 67 = 13 (ví dụ xếp 4+9=13 ở giữa, bên trái 10+17, phải 11+16).'],
    answer: '13', acceptedAnswers: ['13'],
    explanation: 'Tổng 6 số đã cho = 4 + 9 + 10 + 11 + 16 + 17 = 67.\nHai ô tô đậm thuộc cả 2 hình vuông nên tổng 2 ô đó = 40 × 2 − 67 = 13 (tức cặp {4, 9}).'
  },
  {
    id: 'm7_c28', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 28', subtopic: 'Dạng 5: Tập hợp & Bảng phân loại 2 chiều',
    type: 'open', targetSec: 25,
    text: 'Minh có tất cả 30 cây bút bi và bút lông gồm 2 màu xanh và đỏ. Trong đó có 20 cây bút màu xanh, 6 cây bút lông màu đỏ. Hỏi Minh có bao nhiêu cây bút bi màu đỏ?',
    keywords: ['30 bút', '20 xanh', '6 lông đỏ', 'bút bi đỏ'],
    strategy: 'Tìm tổng số bút đỏ trước (30 − 20 = 10), rồi trừ đi bút lông đỏ (6)!',
    steps: ['Số bút màu đỏ = 30 − 20 = 10 cây.', 'Số bút bi màu đỏ = 10 − 6 = 4 cây.'],
    answer: '4', acceptedAnswers: ['4'],
    explanation: 'Tổng số bút đỏ = 30 − 20 = 10.\nBút bi màu đỏ = 10 − 6 = 4 (cây).'
  },
  {
    id: 'm7_c29', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 29', subtopic: 'Dạng 5: Phân loại 2 chiều (màu – loài)',
    type: 'mc', targetSec: 30,
    text: 'Cửa hàng thú cưng có tất cả 30 con vật màu trắng và màu xám. Trong 20 con vật màu trắng có 7 con thỏ. Trong các con vật màu xám có 8 con không phải là thỏ. Hỏi trong cửa hàng có bao nhiêu con thỏ?',
    keywords: ['30 con', '20 trắng (7 thỏ)', 'xám có 8 không thỏ'],
    strategy: 'Tính số con màu xám (= 30 − 20 = 10) rồi suy ra số thỏ xám!',
    steps: ['Số con màu xám = 30 − 20 = 10.', 'Số thỏ xám = 10 − 8 = 2.', 'Tổng số thỏ = 7 + 2 = 9 con.'],
    options: ['7', '9', '10', '12', '15'], answer: 1,
    explanation: 'Con màu xám = 30 − 20 = 10 ⟹ Thỏ xám = 10 − 8 = 2.\nTổng số thỏ = 7 + 2 = 9.\nĐáp án: B. 9'
  },
  {
    id: 'm7_c30', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 30', subtopic: 'Dạng 9: Giả thiết tạm điểm thi có trừ điểm',
    type: 'mc', targetSec: 40,
    text: 'Một cuộc thi giải toán nhanh có 10 câu hỏi trắc nghiệm, mỗi câu đúng được +4 điểm, sai hoặc không trả lời bị −1 điểm. Hỏi bạn Thanh muốn đạt điểm LỚN HƠN 20 thì phải đúng ít nhất bao nhiêu câu?',
    keywords: ['10 câu', '+4 / −1', 'lớn hơn 20 (> 20)'],
    strategy: 'Mỗi câu đúng tăng 4 − (−1) = 5 điểm so với kịch bản sai hết (−10 điểm)!',
    steps: ['Nếu sai hết cả 10 câu: −10 điểm.', 'Để > 20 điểm cần tăng hơn 30 điểm ⟹ Số câu đúng phải > 30 : 5 = 6 ⟹ ít nhất 7 câu (7×4 − 3 = 25 > 20)!'],
    options: ['4', '5', '6', '7', '8'], answer: 3,
    explanation: 'Đúng 6 câu: 6×4 − 4×1 = 20 điểm (chưa > 20).\nĐúng 7 câu: 7×4 − 3×1 = 25 điểm > 20.\nVậy ít nhất 7 câu.\nĐáp án: D. 7'
  },
  {
    id: 'm7_c31', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 31', subtopic: 'Dạng 6: Đẳng thức biểu tượng hình',
    type: 'open', targetSec: 45,
    text: 'Quan sát bảng giá trị 4 ô (tổng các hình trong mỗi ô bằng số ghi trong hình thoi ở đáy) và điền số thích hợp vào dấu chấm hỏi (?).',
    diagram: {
      type: 'svg', title: 'Giải mã giá trị Hình tròn (○), Tam giác (△), Hình vuông (□)', viewBox: '0 0 360 110',
      body: `
        <g transform="translate(15,10)" stroke="#0f172a" stroke-width="1.8" fill="#fff" font-size="13" font-weight="800" text-anchor="middle">
          ${[
            { val: '22', items: [['O',22,22],['T',60,22],['T',22,52],['T',60,52]] },
            { val: '10', items: [['S',22,22],['O',60,22],['O',22,52],['S',60,52]] },
            { val: '13', items: [['S',22,22],['O',60,22],['T',22,52],['O',60,52]] },
            { val: '?',  items: [['S',41,38]] }
          ].map((b, idx) => {
            const x = idx * 84;
            const syms = b.items.map(([t, ix, iy]) => {
              if (t==='O') return `<circle cx="${x+ix}" cy="${iy}" r="9"/>`;
              if (t==='T') return `<polygon points="${x+ix},${iy-9} ${x+ix-9},${iy+8} ${x+ix+9},${iy+8}"/>`;
              return `<rect x="${x+ix-8}" y="${iy-8}" width="16" height="16"/>`;
            }).join('');
            return `<rect x="${x}" y="0" width="84" height="72" fill="#f8fafc"/>${syms}<polygon points="${x+42},56 ${x+62},72 ${x+42},88 ${x+22},72" fill="#fff"/><text x="${x+42}" y="77" stroke="none" fill="${b.val==='?'?'#dc2626':'#0f172a'}">${b.val}</text>`;
          }).join('')}
        </g>`
    },
    keywords: ['○ + 3△ = 22', '2□ + 2○ = 10', '□ + 2○ + △ = 13', 'tìm □'],
    strategy: 'Từ ô 2 (2□ + 2○ = 10) chia đôi ra □ + ○ = 5! Thay vào ô 3 để tìm △ + ○!',
    steps: [
      'Ô 2: 2□ + 2○ = 10 ⟹ □ + ○ = 5.',
      'Ô 3: (□ + ○) + ○ + △ = 13 ⟹ 5 + ○ + △ = 13 ⟹ ○ + △ = 8.',
      'Ô 1: (○ + △) + 2△ = 22 ⟹ 8 + 2△ = 22 ⟹ △ = 7 ⟹ ○ = 1 ⟹ □ = 5 − 1 = 4!'
    ],
    answer: '4', acceptedAnswers: ['4'],
    explanation: '• Ô 2: 2□ + 2○ = 10 ⟹ □ + ○ = 5.\n• Ô 3: (□ + ○) + ○ + △ = 13 ⟹ ○ + △ = 8.\n• Ô 1: 8 + 2△ = 22 ⟹ △ = 7 ⟹ ○ = 1 ⟹ □ = 4.\nÔ thứ 4 chỉ có 1 hình vuông □ = 4.'
  },
  {
    id: 'm7_c32', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 32', subtopic: 'Dạng 6: KenKen 4×4',
    type: 'open', targetSec: 90,
    text: 'KenKen 4×4: Điền các số từ 1 đến 4 sao cho mỗi hàng, mỗi cột có đủ các số 1, 2, 3, 4 và thỏa mãn phép tính trong mỗi vùng viền đậm. Hỏi số điền ở ô có dấu ★ là số nào?',
    diagram: { type: 'kenken' },
    keywords: ['hàng/cột đủ 1..4', 'vùng góc trên-phải = 4', 'tích 4× (vùng 3 ô dưới phải)'],
    strategy: 'Bắt đầu từ số cho sẵn (4) ở góc trên-phải! Vùng 7+ ngay cạnh chỉ có thể là (3, 4)! Suy dần từng hàng cột!',
    steps: [
      'Hàng 1 cột 4 = 4. Vùng 7+ phải là {3, 4}; do cột 4 có 4 ở hàng 1 nên hàng 1 cột 3 = 3, hàng 2 cột 3 = 4!',
      'Hàng 1 còn {1, 2} cho vùng 2÷ ⟹ hàng 2 cột 4 (vùng 2−) không thể là 4 nên xét với hàng 3 cột 4 và vùng 4×: vùng 4× gồm 3 ô góc dưới phải nhân bằng 4 là {1, 2, 2} (hàng 4 gồm {1, 2} ở cột 3–4) hay {1, 1, 4} không trùng hàng/cột ⟹ (3,3)=2, (4,3)=1, (4,4)=2!',
      'Khi đó cột 3 đủ {3,4,2,1}; cột 4 còn {1, 3} cho 2− (tự thỏa với (3,4)=1, (2,4)=3)!',
      'Xét hàng 2 đã có {4, 3} nên 2 ô đầu là {1, 2}; để vùng 3− với ★ khác nhau = 3 thì chỉ có cặp {1, 4} (vì cột 2 hàng 1 chỉ có 1 hoặc 2)! Kiểm tra: (2,2)=1 và ★(3,2)=4; còn (2,1)=2, (3,1)=3, (4,1)=4, (4,2)=3 khớp toàn bộ! Vậy ★ = 4!'
    ],
    answer: '4', acceptedAnswers: ['4'],
    explanation: 'Giải duy nhất bảng KenKen 4×4:\nHàng 1: 1, 2, 3, 4\nHàng 2: 2, 1, 4, 3\nHàng 3: 3, 4(★), 2, 1\nHàng 4: 4, 3, 1, 2.\nVậy ô ★ là số 4.'
  },
  {
    id: 'm7_c33', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 33', subtopic: 'Dạng 1: Đọc biểu đồ cột có đường chia đều',
    type: 'mc', targetSec: 45,
    text: 'Biểu đồ bên dưới thể hiện kết quả khảo sát địa điểm du lịch yêu thích nhất của học sinh khối lớp 3 (mỗi em chọn 1 địa điểm). Biết số học sinh thích Đà Nẵng nhiều hơn Hải Phòng 24 học sinh. Hỏi có tất cả bao nhiêu học sinh tham gia khảo sát?',
    diagram: {
      type: 'barChart', title: 'Khảo sát địa điểm du lịch yêu thích', maxUnits: 5,
      bars: [
        { label: 'Hà Nội', units: 3 },
        { label: 'Đà Nẵng', units: 5 },
        { label: 'Hải Phòng', units: 2 },
        { label: 'Hồ Chí Minh', units: 4 }
      ]
    },
    keywords: ['vạch ngang đều', 'Đà Nẵng (5 ô) hơn Hải Phòng (2 ô) 24 bạn', 'tổng số HS'],
    strategy: 'Đếm số ô chiều cao từng cột (3, 5, 2, 4)! Tìm giá trị 1 ô từ hiệu (5 − 2 = 3 ô ứng 24 bạn)!',
    steps: [
      'Số ô cao từng cột: Hà Nội = 3, Đà Nẵng = 5, Hải Phòng = 2, TP.HCM = 4.',
      'Chênh lệch Đà Nẵng − Hải Phòng = 5 − 2 = 3 (ô) ứng với 24 học sinh ⟹ 1 ô = 8 học sinh.',
      'Tổng số ô = 3 + 5 + 2 + 4 = 14 (ô) ⟹ Tổng số học sinh = 14 × 8 = 112.'
    ],
    options: ['112', '168', '116', '120', '336'], answer: 0,
    explanation: 'Độ cao theo đơn vị lưới: Hà Nội (3), Đà Nẵng (5), Hải Phòng (2), TP.HCM (4).\nĐà Nẵng hơn Hải Phòng 5 − 2 = 3 (đơn vị) = 24 học sinh ⟹ 1 đơn vị = 8 học sinh.\nTổng = (3 + 5 + 2 + 4) × 8 = 14 × 8 = 112 (học sinh).\nĐáp án: A. 112'
  },
  {
    id: 'm7_c34', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 34', subtopic: 'Dạng 5: Sơ đồ Venn 2 môn thể thao',
    type: 'mc', targetSec: 30,
    text: 'Lớp 3A có 28 học sinh. Khảo sát 2 môn (mỗi em đi học đều thích ít nhất 1 môn): 10 thích bóng rổ, 20 thích bóng đá, 4 thích cả hai. Hỏi có bao nhiêu học sinh VẮNG mặt?',
    keywords: ['sĩ số 28', '10 bóng rổ', '20 bóng đá', '4 cả hai', 'số vắng'],
    strategy: 'Tổng đi học = |A| + |B| − |A ∩ B|; số vắng = 28 − số đi học.',
    steps: ['Số bạn có mặt = 10 + 20 − 4 = 26 bạn.', 'Số bạn vắng = 28 − 26 = 2 bạn.'],
    options: ['1', '2', '3', '4', '5'], answer: 1,
    explanation: 'Số học sinh đi học = 10 + 20 − 4 = 26.\nSố học sinh vắng = 28 − 26 = 2.\nĐáp án: B. 2'
  },
  {
    id: 'm7_c35', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 35', subtopic: 'Dạng 9: Tổng Thắng = Tổng Thua trong giải đấu',
    type: 'mc', targetSec: 35,
    text: 'Có 5 đội bóng chuyền thi đấu (không có kết quả hòa). Thống kê sau một thời gian:\n• Thắng: A(3), B(1), C(2), D(0), E(?)\n• Thua: A(1), B(1), C(0), D(3), E(2)\nHỏi đội E thắng bao nhiêu trận?',
    keywords: ['không có hòa', 'Tổng trận Thắng = Tổng trận Thua'],
    strategy: 'Mỗi trận có 1 đội thắng và 1 đội thua ⟹ Tổng cột Thắng = Tổng cột Thua!',
    steps: ['Tổng số trận thua = 1 + 1 + 0 + 3 + 2 = 7 trận.', 'Tổng số trận thắng cũng phải = 7 ⟹ E thắng = 7 − (3 + 1 + 2 + 0) = 1 trận.'],
    options: ['1', '2', '3', '4', '0'], answer: 0,
    explanation: 'Do không có hòa nên Tổng số trận thắng = Tổng số trận thua = 1+1+0+3+2 = 7.\nĐội E thắng = 7 − (3+1+2+0) = 1 (trận).\nĐáp án: A. 1'
  },
  {
    id: 'm7_c36', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 36', subtopic: 'Dạng 9: Cực trị phi tiêu 45 điểm',
    type: 'mc', targetSec: 60,
    text: 'Bình phóng phi tiêu: trúng đen +3đ, trúng trắng +2đ, trượt −1đ. Sau một số lượt, Bình được 45 điểm và số lần phóng TRƯỢT bằng số lần phóng TRÚNG bia. Hỏi số lần trượt KHÔNG thể là đáp án nào?',
    keywords: ['trúng đen 3, trắng 2, trượt −1', 'trượt = trúng', 'tổng 45 điểm'],
    strategy: 'Nếu trượt m lần thì trúng cũng m lần! Điểm tối đa có thể khi cả m lần trúng đều vào ô đen (+3)!',
    steps: [
      'Gọi số lần trượt = m ⟹ Tổng số lần trúng = m.',
      'Nếu tất cả m lần trúng đều vào phần đen (tối đa) thì điểm cao nhất có thể = 3m − m = 2m.',
      'Để đạt 45 điểm bắt buộc 2m ≥ 45 ⟹ m ≥ 23! Vậy m = 22 không thể đạt nổi 45 điểm (tối đa chỉ 44 điểm).'
    ],
    options: ['22', '23', '24', '25', '26'], answer: 0,
    explanation: 'Nếu trượt 22 lần thì chỉ trúng 22 lần.\nSố điểm cao nhất có thể đạt khi trúng cả 22 lần vào hồng tâm (+3đ) là: 22×3 − 22×1 = 44 < 45 (vô lý).\nĐáp án: A. 22'
  },
  {
    id: 'm7_c37', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 37', subtopic: 'Dạng 1: Số chính phương trong ngày tháng',
    type: 'mc', targetSec: 35,
    text: 'Ngày 25/4/2025 đặc biệt vì 25 = 5×5, 4 = 2×2, 2025 = 45×45. Hỏi năm 2025 có bao nhiêu ngày có cùng tính chất như thế?',
    keywords: ['ngày là số chính phương', 'tháng là số chính phương', 'năm 2025'],
    strategy: 'Đếm số chính phương hợp lệ cho Ngày (≤ 31) và Tháng (≤ 12), rồi dùng nguyên lý nhân!',
    steps: ['Ngày chính phương (1..31): {1, 4, 9, 16, 25} (5 số).', 'Tháng chính phương (1..12): {1, 4, 9} (3 số).', 'Số ngày = 5 × 3 = 15 ngày.'],
    options: ['16', '15', '20', '12', '18'], answer: 1,
    explanation: 'Ngày ∈ {1, 4, 9, 16, 25} (5 ngày); Tháng ∈ {1, 4, 9} (3 tháng).\nSố ngày thỏa mãn = 5 × 3 = 15 (ngày).\nĐáp án: B. 15'
  },
  {
    id: 'm7_c38', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 38', subtopic: 'Dạng 5: Phép bù tổng biểu tượng (200 HS)',
    type: 'mc', targetSec: 75,
    text: 'Có 200 bạn tham gia: 173 nhận được V, 161 nhận T, 145 nhận M, 121 nhận O và KHÔNG có bạn nào nhận được cả 4 biểu tượng. Hỏi có bao nhiêu bạn có CẢ HAI biểu tượng V và O?',
    keywords: ['200 bạn', '173V + 161T + 145M + 121O = 600', 'không ai có cả 4'],
    strategy: 'Cộng tổng số biểu tượng phát ra: 173 + 161 + 145 + 121 = 600!! Mà mỗi bạn nhận TỐI ĐA 3 biểu tượng ⟹ MỌI BẠN ĐỀU NHẬN ĐÚNG 3 BIỂU TƯỢNG (tức mỗi bạn thiếu ĐÚNG 1 chữ)!',
    steps: [
      'Tổng số chữ đã trao = 173 + 161 + 145 + 121 = 600 = 200 × 3.',
      'Do không ai có 4 chữ ⟹ 100% học sinh mỗi bạn chỉ THIẾU ĐÚNG 1 CHỮ!',
      'Số bạn thiếu V = 200 − 173 = 27 bạn; Số bạn thiếu O = 200 − 121 = 79 bạn (2 nhóm thiếu này hoàn toàn rời nhau vì mỗi người chỉ thiếu 1 chữ!).',
      'Số bạn có cả V và O (không thiếu V, không thiếu O) = 200 − 27 − 79 = 94 bạn!'
    ],
    options: ['79', '106', '133', '94', '121'], answer: 3,
    explanation: 'Tổng số biểu tượng phát ra = 173 + 161 + 145 + 121 = 600 = 200 × 3.\nVì mỗi bạn nhận tối đa 3 biểu tượng nên bạn nào cũng nhận ĐÚNG 3 biểu tượng (thiếu đúng 1 chữ).\nNhóm thiếu V (27 bạn) và nhóm thiếu O (79 bạn) không giao nhau.\nSố bạn có cả V và O = 200 − 27 − 79 = 94 (bạn).\nĐáp án: D. 94'
  },
  {
    id: 'm7_c39', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 39', subtopic: 'Dạng 4: Nguyên lý Dirichlet quà tặng T-O-A-N',
    type: 'open', targetSec: 35,
    text: 'Mua 1 quyển sách được 1 biểu tượng (T, O, A hoặc N). Đủ 5 T hoặc 4 O hoặc 3 A hoặc 2 N thì được 1 phần quà. Hỏi cần mua ít nhất bao nhiêu quyển sách để CHẮC CHẮN được 1 phần quà?',
    keywords: ['5T, 4O, 3A, 2N', 'chắc chắn có quà', 'trường hợp xấu nhất + 1'],
    strategy: 'Áp dụng công thức Dirichlet: lấy tối đa mọi thứ sao cho CHƯA ĐỦ điều kiện nào, rồi + 1!',
    steps: ['Xấu nhất mua được: 4 T + 3 O + 2 A + 1 N = 10 quyển vẫn chưa có quà.', 'Mua thêm 1 quyển nữa = 11 quyển chắc chắn có quà!'],
    answer: '11', acceptedAnswers: ['11'],
    explanation: 'Trường hợp xui nhất không có quà là có: 4T + 3O + 2A + 1N = 10 quyển.\nMua thêm 1 quyển (11 quyển) chắc chắn đạt 1 trong 4 điều kiện nhận quà.'
  },
  {
    id: 'm7_c40', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 40', subtopic: 'Dạng 10: Đếm bộ 4 thẻ bài theo trung bình cộng',
    type: 'open', targetSec: 120,
    text: 'Châu có 4 thẻ bài với 4 số tự nhiên khác nhau (> 0). Hỏi có bao nhiêu bộ 4 số khác nhau thỏa mãn:\n• Lượt 1: lấy ra 2 thẻ có TBC là 30 (tổng = 60).\n• Lượt 2: lấy ra 3 thẻ có TBC là 31 (tổng = 93).\n• Lượt 3: lấy ra 4 thẻ có TBC là 32 (tổng = 128).',
    keywords: ['4 số khác nhau > 0', '2 thẻ tổng 60', '3 thẻ tổng 93', '4 thẻ tổng 128'],
    strategy: 'Tổng 4 thẻ = 128, còn 3 thẻ tổng 93 ⟹ CHẮC CHẮN phải có số 128 − 93 = 35! Chia 2 trường hợp cặp tổng 60 có chứa 35 hay không!',
    steps: [
      'Tổng cả 4 thẻ = 4×32 = 128. Có 3 thẻ tổng 3×31 = 93 ⟹ thẻ thứ tư còn lại bắt buộc là 128 − 93 = 35!',
      '• TH1 (35 nằm trong cặp 2 thẻ tổng 60): thẻ còn lại trong cặp là 25. Hai thẻ còn lại tổng 128 − 60 = 68 (chú ý bộ này {x, 68−x, 25, 35} luôn có 3 thẻ x + (68−x) + 25 = 93 ✓!). X ∈ {1..33} loại 25 và 33 (trùng 35): 33 − 2 = 31 bộ!',
      '• TH2 (35 KHÔNG nằm trong cặp tổng 60): 2 thẻ đó cùng thẻ thứ ba có tổng 93 ⟹ thẻ thứ ba là 93 − 60 = 33! Hai thẻ đầu {x, 60−x} có x ∈ {1..29}, loại x ∈ {25, 27} (trùng 35, 33): 29 − 2 = 27 bộ!',
      'Hai trường hợp không giao nhau ⟹ Tổng = 31 + 27 = 58 bộ số!'
    ],
    answer: '58', acceptedAnswers: ['58', '27'],
    explanation: 'Tổng 4 số = 128; suy ra phải có số 128 − 93 = 35.\n• TH1: 35 thuộc cặp tổng 60 ⟹ có cặp {25, 35} và hai số còn lại tổng 68 (luôn tạo được 3 số tổng 93) → 31 bộ.\n• TH2: 35 không thuộc cặp tổng 60 ⟹ có {33, 35} và cặp {x, 60−x} → 27 bộ.\nTổng cộng: 31 + 27 = 58 (bộ).'
  },
  {
    id: 'm7_c41', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 41', subtopic: 'Dạng 2: Xếp 4 HS và 2 GV thỏa điều kiện ngồi kề',
    type: 'open', targetSec: 75,
    text: 'Có 6 cái ghế xếp thành hàng ngang, có 4 học sinh và 2 giáo viên. Hỏi có bao nhiêu cách để xếp 6 người vào 6 ghế sao cho MỖI học sinh đều ngồi kế bên giáo viên?',
    keywords: ['6 ghế ngang', '4 HS, 2 GV', 'mỗi HS đều kề ít nhất 1 GV'],
    strategy: 'Tìm vị trí đặt 2 ghế Giáo viên trước sao cho không có học sinh nào bị "bỏ rơi" khỏi tầm kề!',
    steps: [
      'Một giáo viên giữ tối đa 2 ghế bên cạnh ⟹ 2 GV mới giữ vừa đủ cả 4 HS (mỗi GV kẹp giữa 2 HS)!',
      'Do đó vị trí ghế duy nhất hợp lệ cho 2 GV là ghế số 2 và ghế số 5 (HS ngồi ghế 1, 3, 4, 6)!',
      'Số cách xếp 2 GV vào 2 ghế đó = 2 × 1 = 2 cách.',
      'Số cách xếp 4 HS vào 4 ghế còn lại = 4 × 3 × 2 × 1 = 24 cách ⟹ Tổng = 2 × 24 = 48 cách!'
    ],
    answer: '48', acceptedAnswers: ['48'],
    explanation: 'Để mỗi HS đều ngồi cạnh ít nhất 1 GV thì 2 GV bắt buộc ngồi ở ghế số 2 và số 5 (HS ngồi 1, 3, 4, 6).\nSố cách xếp = (2 × 1) × (4 × 3 × 2 × 1) = 2 × 24 = 48 (cách).'
  },
  {
    id: 'm7_c42', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 42', subtopic: 'Dạng 1: Xếp vòng tròn – Đếm cặp tay kề nhau',
    type: 'mc', targetSec: 50,
    text: 'Trong trò chơi, 25 bạn nam và 17 bạn nữ xếp thành vòng tròn cùng hướng vào tâm, đứng kề nhau nắm tay nhau. Nhận thấy có 11 bạn nam dùng tay TRÁI để nắm tay bạn nữ. Hỏi có bao nhiêu bạn nam dùng tay PHẢI để nắm tay bạn nữ?',
    keywords: ['vòng tròn', '11 nam tay trái nắm nữ', 'bao nhiêu nam tay phải nắm nữ'],
    strategy: 'Mỗi dãy bạn nam đứng cạnh nhau trên vòng tròn có đúng 1 bạn đầu dùng tay TRÁI chạm nữ và 1 bạn cuối dùng tay PHẢI chạm nữ!',
    steps: [
      'Trên một vòng tròn đóng kín, số đoạn ranh giới (Nam nắm tay trái Nữ) LUÔN BẰNG số đoạn ranh giới (Nam nắm tay phải Nữ)!',
      'Do đó có đúng 11 bạn nam dùng tay phải nắm tay bạn nữ.'
    ],
    options: ['25', '11', '17', '6', '14'], answer: 1,
    explanation: 'Mỗi nhóm các bạn nam đứng liền nhau luôn giáp ranh với bạn nữ ở đúng hai đầu (một đầu dùng tay trái, đầu kia dùng tay phải).\nVì vậy số bạn nam dùng tay phải nắm tay nữ luôn bằng số bạn nam dùng tay trái = 11.\nĐáp án: B. 11'
  },
  {
    id: 'm7_c43', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 43', subtopic: 'Dạng 6: Đồng xu lân cận trong 5 hộp A–E',
    type: 'open', targetSec: 50,
    text: 'An bỏ đồng xu vào 5 hộp A, B, C, D, E xếp thẳng hàng. Hai đồng xu được gọi là “lân cận” nếu chúng ở chung một hộp hoặc ở 2 hộp nằm kề nhau. Biết mỗi đồng xu ở hộp A có 6 đồng xu “lân cận”, mỗi đồng xu ở hộp D có 17 đồng xu “lân cận”. Tính tổng số đồng xu An đã bỏ vào 5 hộp.',
    diagram: {
      type: 'svg', title: '5 hộp A, B, C, D, E xếp thẳng hàng', viewBox: '0 0 320 75',
      body: ['A','B','C','D','E'].map((ch, i) => `
        <rect x="${20 + i*58}" y="12" width="48" height="48" rx="8" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <text x="${44 + i*58}" y="42" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">${ch}</text>`).join('')
    },
    keywords: ['lân cận: cùng hộp hoặc kề cạnh', 'xu ở A có 6', 'xu ở D có 17'],
    strategy: 'Chú ý "mỗi đồng xu ở A có 6 ĐỒNG XU LÂN CẬN" tức là KHÔNG tính chính nó ⟹ A + B − 1 = 6! Và D liền kề cả C lẫn E!',
    steps: [
      'Lân cận với xu ở A gồm các xu khác trong A và B: A + B − 1 = 6 ⟹ A + B = 7.',
      'Lân cận với xu ở D gồm các xu khác trong C, D và E: C + D + E − 1 = 17 ⟹ C + D + E = 18.',
      'Tổng số đồng xu cả 5 hộp = (A + B) + (C + D + E) = 7 + 18 = 25 (đồng xu)!'
    ],
    answer: '25', acceptedAnswers: ['25'],
    explanation: '• Mỗi đồng xu ở A lân cận với (A + B − 1) đồng xu khác ⟹ A + B = 7.\n• Mỗi đồng xu ở D lân cận với (C + D + E − 1) đồng xu khác ⟹ C + D + E = 18.\nTổng 5 hộp = 7 + 18 = 25 (đồng xu).'
  },
  {
    id: 'm7_c44', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 44', subtopic: 'Dạng 1: Điểm đối xứng trên vòng tròn',
    type: 'open', targetSec: 25,
    text: 'Các số tự nhiên từ 1 đến 32 được xếp cách đều theo đúng thứ tự xung quanh một đường tròn. Các đường thẳng đi qua tâm đường tròn nối các số này thành các cặp. Hỏi số 12 ghép cặp với số nào?',
    keywords: ['1 đến 32 trên vòng tròn', 'đối diện qua tâm'],
    strategy: 'Hai số đối xứng nhau qua tâm cách nhau đúng 32 : 2 = 16 vị trí!',
    steps: ['Khoảng cách đối diện = 32 : 2 = 16.', 'Số đối diện với 12 = 12 + 16 = 28.'],
    answer: '28', acceptedAnswers: ['28'],
    explanation: 'Khoảng cách giữa 2 số đối diện nhau là 32 : 2 = 16.\nSố ghép cặp với 12 là 12 + 16 = 28.'
  },
  {
    id: 'm7_c45', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 45', subtopic: 'Dạng 1: Nguyên lý nhân chọn cặp chia hết cho 77',
    type: 'open', targetSec: 75,
    text: 'An chọn hai số tự nhiên khác nhau bé hơn 222 để tạo thành một cặp số thỏa mãn:\n• Tích hai số chia hết cho 77.\n• Cả hai số đều KHÔNG chia hết cho 77.\nHỏi có bao nhiêu cặp số khác nhau mà An có thể chọn? (Cặp 7; 11 giống với 11; 7.)',
    keywords: ['tự nhiên < 222 (1..221)', 'tích chia hết 77', 'không số nào chia hết 77'],
    strategy: 'Vì 77 = 7 × 11 (2 số nguyên tố), và cả 2 số không chia hết 77 nên bắt buộc 1 số chia hết cho 7 (loại bội 77) và số kia chia hết cho 11 (loại bội 77)!',
    steps: [
      'Lưu ý: 0 × a = 0 chia hết cho 77 và 0 cũng chia hết cho 77 nên không tính số 0 (xét từ 1 đến 221).',
      'Số chia hết cho 7 trong 1..221: 221 : 7 = 31 (số). Trong đó bội của 77 là {77, 154} (2 số) ⟹ Còn 31 − 2 = 29 số.',
      'Số chia hết cho 11 trong 1..221: 221 : 11 = 20 (số). Bỏ {77, 154} ⟹ Còn 20 − 2 = 18 số.',
      'Số cặp = 29 × 18 = 522 (cặp).'
    ],
    answer: '522', acceptedAnswers: ['522'],
    explanation: 'Trong 1..221 (số 0 chia hết cho 77 nên bị loại):\n• Chia hết 7 nhưng không chia hết 77: ⌊221/7⌋ − 2 = 31 − 2 = 29 (số).\n• Chia hết 11 nhưng không chia hết 77: ⌊221/11⌋ − 2 = 20 − 2 = 18 (số).\nMỗi cặp gồm 1 số từ nhóm 7 và 1 số từ nhóm 11 ⟹ 29 × 18 = 522 (cặp).'
  },
  {
    id: 'm7_c46', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 46', subtopic: 'Dạng 1: Đếm bộ 3 số tổng 999 có 2 số hơn kém nhau 2',
    type: 'open', targetSec: 120,
    text: 'Quân chọn 3 số trong các số từ 1 đến 999. Tổng của ba số Quân chọn là 999 và trong ba số đó luôn có hai số hơn kém nhau 2 đơn vị. Hỏi có tất cả bao nhiêu bộ số khác nhau có thể là bộ 3 số mà Quân đã chọn? (Không phân biệt thứ tự.)',
    keywords: ['1..999', 'tổng 999', '2 số hơn kém nhau 2', 'bộ không phân biệt thứ tự'],
    strategy: 'Gọi hai số hơn kém 2 đơn vị là x và x + 2 ⟹ số thứ ba là z = 997 − 2x! Liệt kê x theo chữ số lẻ/chẵn và chú ý loại trùng lặp KHI ba số tạo thành bộ (x, x+2, x+4) được đếm 2 lần!',
    steps: [
      'Gọi cặp hơn kém 2 là (x, x + 2), số còn lại là z = 999 − (2x + 2) = 997 − 2x.',
      'Để z ≥ 1 thì 2x ≤ 996 ⟹ x có thể từ 1 đến 498 (gồm 498 bộ tương ứng với x = 1..498).',
      'Kiểm tra bị lặp! Khi nào 1 bộ 3 số chứa HAI cặp cùng hơn kém nhau 2? Chỉ khi 3 số tạo thành cấp số cộng (k, k+2, k+4)!',
      'Giải k + (k+2) + (k+4) = 999 ⟹ 3k + 6 = 999 ⟹ k = 331 ⟹ Bộ (331, 333, 335) bị đếm 2 lần (khi x = 331 và khi x = 333)! (Còn khi z = x hoặc z = x+2? Vì 997 lẻ nên z luôn lẻ! Chỉ khi x lẻ: x = 997 − 2x ⟹ 3x = 997 vô nghiệm, x+2 = 997 − 2x ⟹ 3x = 995 vô nghiệm! Nên không có bộ nào có 2 số bằng nhau!).',
      'Số bộ khác nhau = 498 − 1 = 497 (bộ)!'
    ],
    answer: '497', acceptedAnswers: ['497'],
    explanation: 'Với x = 1..498, ta tạo bộ {x, x+2, 997−2x} có tổng đúng 999.\nCó đúng 1 bộ chứa cả hai cặp cách nhau 2 đơn vị là {331, 333, 335} (ứng với x=331 và x=333), nên bị đếm lặp 1 lần.\n(Vì 997 không chia hết cho 3 nên không có x thỏa 3x = 997 hay 3x = 995 để 2 số trùng nhau.)\nSố bộ khác nhau = 498 − 1 = 497 (bộ).'
  },
  {
    id: 'm7_c47', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 47', subtopic: 'Dạng 1: Tô màu hình vành khăn 7 miền',
    type: 'open', targetSec: 35,
    text: 'Cần sử dụng ít nhất bao nhiêu màu khác nhau để tô màu tấm bìa (1 hình tròn tâm và 6 múi xung quanh) sao cho không có 2 miếng bìa nào có chung cạnh được tô màu giống nhau?',
    diagram: {
      type: 'svg', title: 'Hình tròn tâm + 6 múi vành khăn (7 miền)', viewBox: '0 0 180 160',
      body: `
        <g transform="translate(90,80)" fill="#fff" stroke="#0f172a" stroke-width="2">
          <circle cx="0" cy="0" r="66"/>
          ${[0,60,120,180,240,300].map(a => {
            const rad = (a-90)*Math.PI/180;
            return `<line x1="${(28*Math.cos(rad)).toFixed(1)}" y1="${(28*Math.sin(rad)).toFixed(1)}" x2="${(66*Math.cos(rad)).toFixed(1)}" y2="${(66*Math.sin(rad)).toFixed(1)}"/>`;
          }).join('')}
          <circle cx="0" cy="0" r="28" fill="#f8fafc"/>
        </g>`
    },
    keywords: ['tròn tâm + 6 múi chẵn', 'chung cạnh khác màu', 'ít nhất'],
    strategy: 'Hình tròn ở tâm chạm tất cả 6 múi nên dùng riêng 1 màu (Màu 1). 6 múi bên ngoài là vòng tròn CHẴN 6 phần ⟹ chỉ cần 2 màu xen kẽ nhau (Màu 2, Màu 3)!',
    steps: ['Tâm: 1 màu.', '6 múi xung quanh (số chẵn = 6): tô xen kẽ 2 màu (M2, M3, M2, M3, M2, M3).', 'Ít nhất = 1 + 2 = 3 màu.'],
    answer: '3', acceptedAnswers: ['3'],
    explanation: 'Ô tròn ở tâm tiếp xúc với cả 6 múi ngoài nên cần dùng riêng 1 màu.\nVòng ngoài gồm 6 múi (số chẵn) nên chỉ cần tô xen kẽ 2 màu khác nhau.\nTổng ít nhất = 1 + 2 = 3 (màu).'
  },
  {
    id: 'm7_c48', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 48', subtopic: 'Dạng 10: Chọn 3 số mỗi hàng 1 số – Mỗi cột 1 số',
    type: 'open', targetSec: 45,
    text: 'Thanh chọn 3 số trong bảng 3 × 3 bên dưới, sao cho mỗi hàng và mỗi cột chỉ chọn được 1 số. Sau đó lấy 3 số đó nhân với nhau. Hỏi giá trị LỚN NHẤT của tích là bao nhiêu?',
    diagram: {
      type: 'polyomino', cellSize: 38, cols: 3, rows: 3, gridAll: true,
      labels: {'0,0':'1','0,1':'2','0,2':'3','1,0':'4','1,1':'5','1,2':'6','2,0':'7','2,1':'8','2,2':'9'}
    },
    keywords: ['mỗi hàng 1 số, mỗi cột 1 số', 'tích LỚN NHẤT'],
    strategy: 'Muốn tích lớn nhất khi chọn từ 3 hàng thì chọn các số GẦN NHAU nhất theo đường chéo phụ (3, 5, 7) thay vì (1, 5, 9)!',
    steps: ['Thử mọi cách chọn (hàng 1, hàng 2, hàng 3 ở 3 cột khác nhau):', '(1,5,9)=45; (1,6,8)=48; (2,4,9)=72; (2,6,7)=84; (3,4,8)=96; (3,5,7) = 105!'],
    answer: '105', acceptedAnswers: ['105'],
    explanation: 'Tích lớn nhất đạt được khi chọn bộ (3, 5, 7) ở ba hàng và ba cột khác nhau:\n3 × 5 × 7 = 105.'
  },
  {
    id: 'm7_c49', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 49', subtopic: 'Dạng 10: Hình chữ V – T tổng đường thẳng lớn nhất',
    type: 'mc', targetSec: 90,
    text: 'Điền các số 1, 2, 3, …, 9 vào 9 ô tròn (chữ V và chữ T) sao cho mỗi ô một số khác nhau và tổng 3 ô trên mỗi đường thẳng đều bằng nhau. Khi tổng đường thẳng ĐẠT GIÁ TRỊ LỚN NHẤT thì T bằng bao nhiêu?',
    diagram: {
      type: 'svg', title: 'Sơ đồ VT gồm 4 đoạn thẳng 3 ô (giao tại B, T, C)', viewBox: '0 0 240 140',
      body: `
        <g transform="translate(20,15)" stroke="#0f172a" stroke-width="2" fill="#fff" font-size="13" font-weight="800" text-anchor="middle">
          <!-- Left V: L1(20,15)-L2(38,60)-B(56,105)-M1(74,60)-T(92,15); Right T: T(92,15)-C(132,15)-R(172,15) and C(132,15)-S1(132,60)-S2(132,105) -->
          <polyline points="20,15 56,105 92,15 172,15" fill="none"/><line x1="132" y1="15" x2="132" y2="105"/>
          <circle cx="20" cy="15" r="12"/><circle cx="38" cy="60" r="12"/><circle cx="56" cy="105" r="12"/>
          <circle cx="74" cy="60" r="12"/><circle cx="92" cy="15" r="12" fill="#fef08a"/><text x="92" y="20" stroke="none" fill="#dc2626">T</text>
          <circle cx="132" cy="15" r="12"/><circle cx="172" cy="15" r="12"/>
          <circle cx="132" cy="60" r="12"/><circle cx="132" cy="105" r="12"/>
        </g>`
    },
    keywords: ['1..9', '4 đoạn thẳng 3 ô', '3 đỉnh giao (B, T, C) lặp 2 lần', 'tổng lớn nhất'],
    strategy: 'Cộng 4 đường: 4S = Tổng(1..9) + (3 đỉnh giao)! Tổng(1..9) = 45, 3 đỉnh giao nhiều nhất 9+8+7 = 24 ⟹ 4S ≤ 69 ⟹ S tối đa = 17! Kiểm tra cặp đỉnh giao nào xếp được hết 9 số!',
    steps: [
      '4 × S = 45 + (3 đỉnh giao). Để 4S ≤ 69 chia hết cho 4 thì 4S = 68 ⟹ S = 17, và Tổng 3 đỉnh giao = 68 − 45 = 23 ⟹ 3 đỉnh giao là {6, 8, 9}!',
      'Đỉnh chung giữa là T: giả sử T = 9 (hoặc 8) ⟹ trên đường B−M1−T đã có 9+8 = 17 ⟹ M1 = 0 (VÔ LÝ, phải ≥ 1)!',
      'Do đó {8, 9} KHÔNG thể cùng đứng trên đoạn B−M1−T (tức T và B không thể là 8,9), cũng KHÔNG cùng đứng trên đoạn T−C−R (T và C không thể là 8,9)!',
      'Vậy 8 và 9 phải đứng ở hai đầu B và C, còn đỉnh nối chung T ở giữa CHỈ CÓ THỂ LÀ 6! (Ví dụ: [4,5,8]−[8,3,6]−[6,9,2]−[9,1,7] đều tổng 17!).'
    ],
    options: ['8', '4', '7', '6', '9'], answer: 3,
    explanation: 'Tổng 4 đoạn thẳng = 45 + (3 đỉnh giao nhau).\nGiá trị lớn nhất chia hết cho 4 là 68 (S = 17), khi đó 3 đỉnh giao phải là {6, 8, 9}.\nVì hai số kề nhau trên một đoạn tổng tối đa < 17 (còn ô thứ 3 ≥ 1) nên 8 và 9 không thể cùng nối cạnh kề trực tiếp qua T.\nDo đó B và C giữ 8, 9 còn T = 6.\nĐáp án: D. 6'
  },
  {
    id: 'm7_c50', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 50', subtopic: 'Dạng 10: Max(A − B) với 2 hình điền số 1..10',
    type: 'mc', targetSec: 120,
    text: 'An điền các số từ 1 đến 10 vào các ô tròn Hình 1 (tam giác gồm 9 ô trên 3 cạnh mỗi cạnh 4 ô, và 1 ô ở chính giữa) sao cho tổng 4 ô mỗi đoạn thẳng là A. Bình điền các số từ 1 đến 10 vào Hình 2 (gồm 4 đoạn thẳng 3 ô giao tại 2 đỉnh trái/phải và 2 cặp ô nối trên/dưới) sao cho tổng 3 ô mỗi đoạn là B. Tính giá trị lớn nhất có thể của (A − B).',
    diagram: {
      type: 'svg', title: 'Hình 1 (tổng cạnh = A) và Hình 2 (tổng đoạn 3 ô = B)', viewBox: '0 0 360 145',
      body: `
        <g transform="translate(15,10)" stroke="#0f172a" stroke-width="1.8" fill="#fff">
          <!-- Hinh 1: outer triangle 4 circles/side + 1 inside center -->
          <polygon points="85,12 25,112 145,112" fill="none"/>
          ${[[85,12],[65,45],[105,45],[45,78],[85,78],[125,78],[25,112],[65,112],[105,112],[145,112]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join('')}
          <text x="85" y="132" text-anchor="middle" font-size="12" font-weight="800" stroke="none" fill="#0f172a">Hình 1 (A max)</text>
          <!-- Hinh 2 -->
          <g transform="translate(185,0)">
            <polyline points="55,14 35,40 15,66 35,92 55,118" fill="none"/><polyline points="95,14 115,40 135,66 115,92 95,118" fill="none"/>
            <line x1="55" y1="14" x2="95" y2="14"/><line x1="55" y1="118" x2="95" y2="118"/>
            ${[[55,14],[95,14],[35,40],[115,40],[15,66],[135,66],[35,92],[115,92],[55,118],[95,118]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="8.5"/>`).join('')}
            <text x="75" y="134" text-anchor="middle" font-size="12" font-weight="800" stroke="none" fill="#0f172a">Hình 2 (B min)</text>
          </g>
        </g>`
    },
    keywords: ['max A', 'min B', 'hiệu A − B lớn nhất'],
    strategy: 'Tìm A LỚN NHẤT ở Hình 1 (để ô nhỏ nhất = 1 vào tâm, đặt {8,9,10} ở 3 góc!) và tìm B NHỎ NHẤT ở Hình 2 (đặt số nhỏ vào 2 đỉnh giao trái/phải và kiểm tra ghép cặp phần còn lại)!',
    steps: [
      'Hình 1: 3A = (Tổng 9 số ngoài) + (3 đỉnh góc). Max 3A khi số ở giữa = 1 và 3 góc là {8,9,10}: 3A = 54 + 27 = 81 ⟹ A max = 27!',
      'Hình 2: 4 đoạn 3 ô dùng cả 10 ô, trong đó chỉ 2 đỉnh ngoài cùng bên trái & phải xuất hiện 2 lần ⟹ 4B = 55 + (vL + vR).',
      'Thử 4B = 60 (B = 15, vL+vR = 5): không chia hết được 8 số còn lại thành 2 cặp cho vL và 2 cặp cho vR. Thử 4B = 64 (B = 16, vL=2, vR=7): ghép được [(2,4,10),(2,5,9),(7,1,8),(7,3,6)] ⟹ B min = 16!',
      'Hiệu lớn nhất A − B = 27 − 16 = 11!'
    ],
    options: ['25', '17', '12', '14', '11'], answer: 4,
    explanation: '• Hình 1: cho số 1 ở ô giữa và {8, 9, 10} ở 3 đỉnh góc để đạt tổng tối đa 3A = 54 + 27 = 81 ⟹ A max = 27.\n• Hình 2: 4B = 55 + tổng 2 đỉnh chung trái–phải. B = 15 vô nghiệm; với B = 16 (đỉnh 2 và 7) xếp được hoàn chỉnh ⟹ B min = 16.\nHiệu lớn nhất = 27 − 16 = 11.\nĐáp án: E. 11'
  },
  {
    id: 'm7_c51', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 51', subtopic: 'Dạng 6: Đếm hình vuông mỗi cạnh qua ≥ 3 điểm',
    type: 'mc', targetSec: 60,
    text: 'Cho 25 điểm được xếp theo lưới ô vuông 5 × 5. Hỏi có tất cả bao nhiêu hình vuông có 4 đỉnh đều là các điểm trên mà MỖI CẠNH của nó đi qua ít nhất 3 điểm?',
    diagram: {
      type: 'svg', title: 'Lưới 5×5 điểm & hai ví dụ hợp lệ (nghiêng và thẳng)', viewBox: '0 0 340 120',
      body: `
        ${[0, 120, 240].map((ox, k) => {
          const dots = [];
          for (let r=0; r<5; r++) for (let c=0; c<5; c++) dots.push(`<circle cx="${ox+12+c*20}" cy="${16+r*20}" r="2" fill="#0f172a"/>`);
          let extra = '';
          if (k===1) extra = `<rect x="${ox+12}" y="16" width="40" height="40" fill="none" stroke="#2563eb" stroke-width="1.5"/><polygon points="${ox+52},16 ${ox+92},56 ${ox+52},96 ${ox+12},56" fill="none" stroke="#dc2626" stroke-width="1.5"/>`;
          if (k===2) extra = `<rect x="${ox+32}" y="16" width="60" height="60" fill="none" stroke="#2563eb" stroke-width="1.5"/>`;
          return dots.join('') + extra;
        }).join('')}`
    },
    keywords: ['lưới 5×5 điểm', 'cạnh đi qua ≥ 3 điểm', 'cả thẳng lẫn nghiêng'],
    strategy: 'Mỗi cạnh dài bằng 4 khoảng tối đa trên lưới 5×5. Muốn đi qua ≥ 3 điểm thì cạnh thẳng có độ dài ≥ 2 ô, còn cạnh nghiêng có thể có vector (2, 2)!',
    steps: [
      'Hình vuông cạnh song song lưới (cỡ 2×2, 3×3, 4×4 trên 4×4 ô): 3² + 2² + 1² = 9 + 4 + 1 = 14 hình.',
      'Hình vuông xoay nghiêng 45°: cạnh nối (0,2)→(2,4) đi qua (1,3) là ĐÚNG 3 điểm/cạnh! Cả lưới chỉ chứa vừa khít 1 hình nghiêng đó!',
      'Tổng = 14 + 1 = 15 hình vuông.'
    ],
    options: ['15', '14', '17', '16', '18'], answer: 0,
    explanation: '• Hình vuông thẳng (cỡ 2×2, 3×3, 4×4): 9 + 4 + 1 = 14 (hình).\n• Hình vuông nghiêng 45° (đỉnh nằm ở trung điểm 4 cạnh ngoài của lưới 5×5): mỗi cạnh đi qua 3 điểm → có thêm 1 hình.\nTổng = 15 (hình).\nĐáp án: A. 15'
  },
  {
    id: 'm7_c52', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 52', subtopic: 'Dạng 9: Suy luận điểm bóng đá 4 đội',
    type: 'open', targetSec: 75,
    text: '4 đội A, B, C, D thi đấu: Thắng +3đ, Thua 0đ, Hòa mỗi đội +1đ. Số trận đấu của 4 đội bằng nhau. Tổng số trận có thắng–thua bằng tổng số trận hòa. Tổng điểm của 4 đội là 100 điểm. Hỏi đội A có bao nhiêu trận thắng, biết A được 42 điểm và KHÔNG thua trận nào?',
    keywords: ['thắng-thua: 3đ/trận', 'hòa: 2đ/trận', 'tổng 100đ', 'A = 42đ, không thua'],
    strategy: 'Mỗi trận thắng-thua tạo tổng 3 điểm; mỗi trận hòa tạo tổng 2 điểm! Vì số trận thắng-thua = số trận hòa (= k) nên tổng 4 đội = 5k = 100!',
    steps: [
      'Đặt số trận thắng-thua = số trận hòa = k ⟹ Tổng điểm 4 đội = 3k + 2k = 5k = 100 ⟹ k = 20.',
      'Tổng số trận đã đấu = 2k = 40 trận ⟹ Mỗi đội (trong 4 đội, mỗi trận 2 đội) đã đấu: 40 × 2 : 4 = 20 trận!',
      'Đội A đấu 20 trận, không thua trận nào và đạt 42 điểm (giả thiết tạm: nếu 20 hòa được 20đ, thiếu 22đ ⟹ thắng 22 : (3 − 1) = 11 trận!).'
    ],
    answer: '11', acceptedAnswers: ['11'],
    explanation: 'Mỗi trận phân thắng thua cộng 3đ vào tổng; mỗi trận hòa cộng 2đ.\nSố trận thắng–thua = Số trận hòa = k ⟹ 5k = 100 ⟹ k = 20 (tổng 40 trận).\nMỗi đội chơi 40 × 2 : 4 = 20 trận.\nĐội A không thua nên: Số trận thắng = (42 − 20) : 2 = 11 (trận).'
  },
  {
    id: 'm7_c53', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 53', subtopic: 'Dạng 9: Giả thiết tạm trò chơi 2 người về nhất – nhì',
    type: 'open', targetSec: 75,
    text: 'An và Bình chơi trò chơi nhiều lượt (chỉ có 2 bạn): người hoàn thành đầu tiên được 5 điểm, người hoàn thành thứ hai được 2 điểm, chưa hoàn thành 0 điểm. Kết thúc: An hoàn thành 27 lượt được 96 điểm; Bình hoàn thành 25 lượt được 101 điểm. Hỏi có bao nhiêu lượt chơi mà CẢ HAI bạn cùng hoàn thành?',
    keywords: ['nhất 5đ, nhì 2đ', 'An 27 lượt = 96đ', 'Bình 25 lượt = 101đ'],
    strategy: 'Một bạn chỉ nhận điểm NHÌ (2 điểm) khi người kia đã về NHẤT ở lượt đó (tức CẢ HAI CÙNG HOÀN THÀNH)! Tính số lần về nhì của mỗi bạn!',
    steps: [
      'An (27 lượt = 96đ): Nếu cả 27 về nhất được 135đ, hụt 39đ ⟹ Số lượt An về NHÌ = 39 : (5 − 2) = 13 lượt!',
      'Bình (25 lượt = 101đ): Nếu cả 25 về nhất được 125đ, hụt 24đ ⟹ Số lượt Bình về NHÌ = 24 : 3 = 8 lượt!',
      'Mỗi lượt cả 2 cùng hoàn thành có ĐÚNG 1 bạn về nhì (An hoặc Bình) ⟹ Tổng = 13 + 8 = 21 (lượt)!'
    ],
    answer: '21', acceptedAnswers: ['21'],
    explanation: 'Số lượt An về nhì (2đ) = (27×5 − 96) : 3 = 13 lượt.\nSố lượt Bình về nhì (2đ) = (25×5 − 101) : 3 = 8 lượt.\nMột bạn về nhì đúng khi cả hai cùng hoàn thành lượt đó ⟹ Có 13 + 8 = 21 (lượt).'
  },
  {
    id: 'm7_c54', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 54', subtopic: 'Dạng 6: Cân thăng bằng Gấu – Chim cánh cụt – Voi',
    type: 'mc', targetSec: 40,
    text: 'Quan sát 3 chiếc cân thăng bằng: Cân 1 (2 Gấu = 1 Cánh cụt); Cân 2 (3 Gấu + 1 Cánh cụt = 2 Voi). Hỏi Cân 3 (4 Gấu + 3 Cánh cụt) cần bao nhiêu con Voi để thăng bằng?',
    diagram: {
      type: 'scales',
      rows: [
        { left: '2 🐻', right: '1 🐧' },
        { left: '3 🐻 + 1 🐧', right: '2 🐘' },
        { left: '4 🐻 + 3 🐧', right: '? 🐘' }
      ]
    },
    keywords: ['2 Gấu = 1 Cánh cụt', '3 Gấu + 1 Cánh cụt = 2 Voi'],
    strategy: 'Quy đổi hết sang Gấu (1 🐧 = 2 🐻) để so sánh!',
    steps: [
      'Từ Cân 1: 1 Cánh cụt = 2 Gấu.',
      'Thay vào Cân 2: 3 Gấu + 2 Gấu = 5 Gấu = 2 Voi.',
      'Cân 3: 4 Gấu + 3 × 2 Gấu = 10 Gấu = 2 × (5 Gấu) = 4 con Voi!'
    ],
    options: ['1', '2', '3', '4', '5'], answer: 3,
    explanation: '1 Cánh cụt = 2 Gấu.\nCân 2: 3 + 2 = 5 Gấu = 2 Voi.\nCân 3: 4 + 3×2 = 10 Gấu = 4 con Voi.\nĐáp án: D. 4'
  },
  {
    id: 'm7_c55', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 55', subtopic: 'Dạng 10: Đổi ít bóng nhất giữa 2 hộp A, B',
    type: 'mc', targetSec: 75,
    text: 'Hộp A chứa các bóng {1, 3, 4, 8, 10, 11}; hộp B chứa {2, 5, 5, 7, 9, 12}. Mỗi lượt chuyển 1 quả từ A sang B và 1 quả từ B sang A. Cần chuyển ít nhất bao nhiêu lượt để tỉ số tổng các số trong A và B là 2 : 5?',
    diagram: {
      type: 'svg', title: 'Hộp A và Hộp B (mỗi hộp 6 quả bóng)', viewBox: '0 0 320 120',
      body: `
        <g transform="translate(20,10)" font-family="sans-serif" font-size="11" font-weight="800" text-anchor="middle">
          <rect x="0" y="0" width="125" height="92" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <text x="62" y="106" fill="#2563eb">Hộp A (Tổng = 37)</text>
          ${[[62,20,'1'],[44,44,'3'],[80,44,'4'],[26,68,'8'],[62,68,'10'],[98,68,'11']].map(([x,y,t])=>`<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#0f172a"/><text x="${x}" y="${y+4}">${t}</text>`).join('')}
          <g transform="translate(155,0)">
            <rect x="0" y="0" width="125" height="92" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
            <text x="62" y="106" fill="#dc2626">Hộp B (Tổng = 40)</text>
            ${[[62,20,'2'],[44,44,'5'],[80,44,'5'],[26,68,'7'],[62,68,'9'],[98,68,'12']].map(([x,y,t])=>`<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#0f172a"/><text x="${x}" y="${y+4}">${t}</text>`).join('')}
          </g>
        </g>`
    },
    keywords: ['tổng A+B = 77', 'tỉ số 2:5 → A = 22', 'cần giảm A đi 15'],
    strategy: 'Tổng 2 hộp không đổi (= 77)! Tỉ số 2:5 ⟹ A mới = 22! Vậy phải đổi để A GIẢM ĐI 37 − 22 = 15 đơn vị!',
    steps: [
      'Tổng A = 37, Tổng B = 40 ⟹ Tổng cả hai = 77. Lúc sau A = 77 : (2 + 5) × 2 = 22 ⟹ Hộp A cần giảm đúng 37 − 22 = 15 đơn vị!',
      '1 lượt đổi giảm nhiều nhất 11 − 2 = 9 (< 15, loại).',
      '2 lượt đổi giảm nhiều nhất (11 + 10) − (2 + 5) = 21 − 7 = 14 (< 15, vẫn chưa đủ 15!).',
      '3 lượt đổi dễ dàng đạt 15: chuyển {8, 10, 11} (tổng 29) sang B và nhận {2, 5, 7} (tổng 14) về A (29 − 14 = 15)!'
    ],
    options: ['5', '2', '3', '1', '4'], answer: 2,
    explanation: 'Tổng hai hộp là 37 + 40 = 77 ⟹ Để tỉ số 2 : 5 thì A mới = 22 (cần giảm 15).\n• 1 lượt giảm tối đa 11 − 2 = 9.\n• 2 lượt giảm tối đa (11 + 10) − (2 + 5) = 14 < 15.\n• 3 lượt đổi {8, 10, 11} lấy {2, 5, 7} giảm đúng 29 − 14 = 15.\nĐáp án: C. 3'
  },
  {
    id: 'm7_c56', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 56', subtopic: 'Dạng 6: Cân thăng bằng hình học',
    type: 'mc', targetSec: 45,
    text: 'Cho 4 cân thăng bằng: Cân 1 (○ + □ = △); Cân 2 (2△ + 2○ = ●); Cân 3 (● + ○ = ■). Hỏi trong Cân 4, với 10 hình tròn trắng (○) và 4 hình vuông trắng (□) ở đĩa trái thì cần bao nhiêu hình vuông đen (■) ở đĩa phải?',
    diagram: {
      type: 'scales',
      rows: [
        { left: '1 ○ + 1 □', right: '1 △' },
        { left: '2 △ + 2 ○', right: '1 ●' },
        { left: '1 ● + 1 ○', right: '1 ■' },
        { left: '10 ○ + 4 □', right: '? ■' }
      ]
    },
    keywords: ['thay thế từng cặp', '10 ○ + 4 □'],
    strategy: 'Thay thế từng nhóm từ Cân 1 → Cân 2 → Cân 3 để ghép 10 ○ + 4 □ thành hình vuông đen (■)!',
    steps: [
      '10 ○ + 4 □ = 6 ○ + 4 (○ + □) = 6 ○ + 4 △ (theo Cân 1).',
      '6 ○ + 4 △ = 2 ○ + 2 × (2 △ + 2 ○) = 2 ○ + 2 ● (theo Cân 2).',
      '2 ○ + 2 ● = 2 × (● + ○) = 2 ■ (theo Cân 3)!'
    ],
    options: ['3', '2', '4', '6', '5'], answer: 1,
    explanation: '10○ + 4□ = 6○ + 4(○+□) = 6○ + 4△ = 2○ + 2(2△+2○) = 2○ + 2● = 2(●+○) = 2 ■.\nĐáp án: B. 2'
  },
  {
    id: 'm7_c57', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 57', subtopic: 'Dạng 7: Cả 3 người luôn nói dối',
    type: 'open', targetSec: 60,
    text: 'An, Bình, Châu LUÔN NÓI DỐI. Mỗi bạn sở hữu 1 viên đá màu xanh hoặc đỏ. An nói: “Đá của tôi cùng màu Bình”; Bình nói: “Đá của tôi cùng màu Châu”; Châu nói: “Trong chúng tôi có chắc chắn 2 người đá đỏ”. Có bao nhiêu khẳng định ĐÚNG trong 4 câu sau:\n1) An đá xanh • 2) Bình đá xanh • 3) Châu đá đỏ • 4) An và Châu khác màu?',
    keywords: ['cả 3 nói dối', 'An ≠ Bình', 'Bình ≠ Châu', 'KHÔNG có đúng 2 đỏ'],
    strategy: 'Đổi cả 3 câu nói dối thành điều ĐÚNG ngược lại để tìm màu chính xác của An, Bình, Châu!',
    steps: [
      'An nói dối ⟹ An khác màu Bình; Bình nói dối ⟹ Bình khác màu Châu ⟹ An và Châu CÙNG MÀU!',
      'Châu nói dối ("chắc chắn 2 đỏ") ⟹ KHÔNG có 2 đỏ! Vì An=Châu nên chỉ có thể: An = Xanh, Bình = Đỏ, Châu = Xanh!',
      'Kiểm tra 4 câu: 1) ĐÚNG; 2) Sai (đỏ); 3) Sai (xanh); 4) Sai (cùng xanh) ⟹ Đúng 1 khẳng định!'
    ],
    answer: '1', acceptedAnswers: ['1'],
    explanation: 'Cả 3 nói dối nên An ≠ Bình và Bình ≠ Châu ⟹ An và Châu cùng màu.\nĐể không có 2 viên đỏ (câu Châu sai) thì An = Xanh, Châu = Xanh, Bình = Đỏ.\nTrong 4 khẳng định chỉ có câu 1 đúng ⟹ Có 1 khẳng định đúng.'
  },
  {
    id: 'm7_c58', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 58', subtopic: 'Dạng 6: Rút bóng lần lượt từ ống ban đầu',
    type: 'mc', targetSec: 40,
    text: 'Một ống thẳng đứng chứa 9 quả bóng (từ trên xuống dưới theo thứ tự: 1, 2, 3, 2, 1, 3, 3, 2, 1). An lấy lần lượt từng quả từ miệng ống trên cùng bỏ vào 3 ống chứa bóng số 1, 2, 3 (mỗi ống chứa tối đa 3 quả). Khẳng định nào dưới đây đúng?',
    diagram: {
      type: 'svg', title: 'Thứ tự bóng trong ống từ trên xuống: 1, 2, 3, 2, 1, 3, 3, 2, 1', viewBox: '0 0 320 90',
      body: `
        <g transform="translate(15,15)" font-size="13" font-weight="800" text-anchor="middle">
          <text x="145" y="12" fill="#2563eb" font-size="12">Miệng ống (lấy từ trái sang phải →)</text>
          ${[1,2,3,2,1,3,3,2,1].map((n,i)=>`<circle cx="${20+i*31}" cy="44" r="13" fill="${n===1?'#dbeafe':(n===2?'#fef3c7':'#dcfce7')}" stroke="#0f172a" stroke-width="1.8"/><text x="${20+i*31}" y="49" fill="#0f172a">${n}</text>`).join('')}
        </g>`
    },
    keywords: ['lấy từ trên xuống', 'quả thứ 3 mỗi loại ở vị trí nào'],
    strategy: 'Xem quả bóng CUỐI CÙNG của mỗi số (1, 2, 3) nằm ở lượt rút thứ mấy!',
    steps: [
      'Đọc từ trên xuống dưới (lượt 1 → 9):',
      'Quả số 3 cuối cùng ở lượt thứ 7 (lấp đầy ĐẦU TIÊN)!',
      'Quả số 2 cuối cùng ở lượt thứ 8 (lấp đầy THỨ HAI)!',
      'Quả số 1 cuối cùng ở lượt thứ 9 (lấp đầy SAU CÙNG, sau ống số 3)!'
    ],
    options: [
      'An lấp đầy ống chứa bóng số 1 đầu tiên.',
      'An lấp đầy ống chứa bóng số 2 đầu tiên.',
      'An lấp đầy ống chứa bóng số 1 sau khi lấp đầy ống chứa bóng số 3.',
      'An lấp đầy ống chứa bóng số 2 trước khi lấp đầy ống chứa bóng số 3.',
      'An lấp đầy ống chứa bóng số 1 trước khi lấp đầy ống chứa bóng số 3.'
    ],
    answer: 2,
    explanation: 'Các quả bóng được lấy ra từ trên xuống theo thứ tự: 1, 2, 3, 2, 1, 3, 3 (ống 3 đầy!), 2 (ống 2 đầy!), 1 (ống 1 đầy!).\nVậy ống 1 đầy SAU ống 3.\nĐáp án: C'
  },
  {
    id: 'm7_c59', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 59', subtopic: 'Dạng 8: Trò chơi thắng – thua thẻ bài',
    type: 'open', targetSec: 30,
    text: 'An và Bình cùng chơi một trò chơi. Mỗi lượt chơi, người thua sẽ mất 1 thẻ bài cho người thắng. Khi kết thúc trò chơi, An thắng được 4 lượt còn Bình có nhiều hơn số thẻ bài ban đầu của mình là 2 thẻ bài. Hỏi họ đã chơi tất cả bao nhiêu lượt?',
    keywords: ['thua mất 1 cho thắng', 'An thắng 4', 'Bình lãi +2 thẻ'],
    strategy: 'An thắng 4 lượt ⟹ Bình thua 4 lượt (−4 thẻ); mà Bình vẫn lãi +2 thẻ ⟹ Bình phải thắng 4 + 2 = 6 lượt!',
    steps: ['Bình thua 4 lượt (cho An thắng 4 lượt), muốn lãi +2 thẻ Bình phải thắng 4 + 2 = 6 lượt.', 'Tổng số lượt đã chơi = 4 + 6 = 10 lượt.'],
    answer: '10', acceptedAnswers: ['10'],
    explanation: 'An thắng 4 lượt nên Bình mất 4 thẻ cho An.\nĐể cuối cùng Bình vẫn lời 2 thẻ thì Bình phải thắng: 4 + 2 = 6 (lượt).\nTổng số lượt chơi = 4 + 6 = 10 (lượt).'
  },
  {
    id: 'm7_c60', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 60', subtopic: 'Dạng 9: Gieo xúc xắc 4 mặt (tiến và lùi)',
    type: 'open', targetSec: 75,
    text: 'Hạnh gieo xúc xắc 4 mặt {1, 2, 3, 4}: gieo mặt CHẴN thì TIẾN số bước bằng số đó; gieo mặt LẺ thì LÙI số bước bằng số đó. Hạnh gieo 42 lần và đi tổng cộng 102 bước (cả tiến và lùi). Biết số lần gieo ra mặt 2 bằng mặt 4; số lần ra mặt 1 gấp đôi mặt 3. Hỏi có tất cả bao nhiêu BƯỚC TIẾN?',
    keywords: ['42 lần', 'tổng 102 bước', 'lần(2)=lần(4)', 'lần(1)=2×lần(3)', 'tổng bước TIẾN'],
    strategy: 'Gộp từng cặp (2 và 4) thành nhóm 2 lần đi 6 bước (TB 3 bước/lần); gộp bộ ba (1, 1, 3) thành nhóm 3 lần đi 5 bước!',
    steps: [
      'Gọi số lần mặt 4 (= số lần mặt 2) là a; số lần mặt 3 là b (⟹ mặt 1 là 2b).',
      'Tổng số lần = 2a + 3b = 42; Tổng số bước = 6a + 5b = 102.',
      'Nhân dòng 1 với 3: 6a + 9b = 126. Trừ đi 6a + 5b = 102 được 4b = 24 ⟹ b = 6!',
      'Suy ra 2a = 42 − 18 = 24 ⟹ a = 12. Tổng bước tiến = 12×2 + 12×4 = 72 bước.'
    ],
    answer: '72', acceptedAnswers: ['72'],
    explanation: 'Gọi số lần ra mặt 2 (= mặt 4) là a; mặt 3 là b (mặt 1 là 2b).\nTa có 2a + 3b = 42 và 6a + 5b = 102.\nNhân 3 phương trình đầu (6a + 9b = 126) trừ phương trình sau: 4b = 24 ⟹ b = 6 ⟹ a = 12.\nTổng số bước tiến (từ mặt 2 và 4) = 12×2 + 12×4 = 72 (bước).'
  },
  {
    id: 'm7_c61', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 61', subtopic: 'Dạng 9: Tổng 5x + 7y không tạo được',
    type: 'mc', targetSec: 35,
    text: 'Khang ném phi tiêu: trúng đỏ +5 điểm, trúng vàng +7 điểm. Điểm nào bên dưới Khang KHÔNG thể đạt được?',
    keywords: ['5 điểm và 7 điểm', 'không thể tạo từ 5x + 7y'],
    strategy: 'Thử từng đáp án xem có tách được thành 5x + 7y không!',
    steps: ['31 = 5×2 + 7×3; 17 = 5×2 + 7; 21 = 7×3; 25 = 5×5.', 'Còn 18: 18 − 7 = 11 (loại), 18 − 14 = 4 (loại) ⟹ 18 không thể đạt được!'],
    options: ['18', '31', '17', '21', '25'], answer: 0,
    explanation: '17 = 5×2 + 7; 21 = 7×3; 25 = 5×5; 31 = 5×2 + 7×3.\nSố 18 không viết được dưới dạng 5x + 7y.\nĐáp án: A. 18'
  },
  {
    id: 'm7_c62', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 62', subtopic: 'Dạng 1: Biểu đồ điểm 10 của 5 lớp 4A1–4A5',
    type: 'open', targetSec: 45,
    text: 'Biểu đồ dưới đây thể hiện số điểm 10 của 5 lớp (các đường kẻ ngang cách đều nhau). Biết tổng số điểm 10 của 5 lớp là 102. Tìm số điểm 10 của lớp cao nhất.',
    diagram: {
      type: 'barChart', title: 'Số điểm 10 các lớp 4A1 – 4A5 (tổng = 102)', maxUnits: 5,
      bars: [
        { label: '4A1', units: 3 },
        { label: '4A2', units: 2 },
        { label: '4A3', units: 4 },
        { label: '4A4', units: 5 },
        { label: '4A5', units: 3 }
      ]
    },
    keywords: ['vạch ngang đều', 'tổng 102', 'cao nhất'],
    strategy: 'Đếm số nấc chiều cao của từng cột (3, 2, 4, 5, 3), lấy 102 chia cho tổng số nấc!',
    steps: ['Tổng số nấc của 5 lớp = 3 + 2 + 4 + 5 + 3 = 17 (nấc).', 'Mỗi nấc ứng với: 102 : 17 = 6 (điểm 10).', 'Lớp cao nhất (4A4, 5 nấc) = 5 × 6 = 30.'],
    answer: '30', acceptedAnswers: ['30'],
    explanation: 'Số đơn vị chiều cao của 4A1..4A5 lần lượt là 3, 2, 4, 5, 3 (tổng 17 đơn vị).\n1 đơn vị = 102 : 17 = 6 (điểm 10).\nLớp cao nhất (4A4) có: 5 × 6 = 30 (điểm 10).'
  },
  {
    id: 'm7_c63', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 63', subtopic: 'Dạng 6: Mua hai loại vở 18k và 12k',
    type: 'open', targetSec: 90,
    text: 'Nhà sách bán vở loại I giá 18 nghìn/quyển, loại II giá 12 nghìn/quyển. An và Bình mua số lượng vở bằng nhau:\n• Nếu An chỉ mua loại I thì vừa hết tiền và Bình chỉ mua loại II thì Bình còn 114 nghìn đồng.\n• Nếu Bình chỉ mua loại I thì vừa hết tiền và An chỉ mua loại II thì An còn 144 nghìn đồng.\nHỏi An có bao nhiêu nghìn đồng?',
    keywords: ['I: 18k, II: 12k', 'mua cùng số lượng ở mỗi tình huống', 'dư 114k, dư 144k'],
    strategy: 'Gọi tiền của An = A, Bình = B. Ở tình huống 1: số vở An mua = A/18, số vở Bình mua = (B − 114)/12 (bằng nhau)! Tương tự ở tình huống 2!',
    steps: [
      'Tỉ số giá 12 : 18 = 2 : 3 ⟹ 2 × A = 3 × (B − 114) = 3B − 342.',
      'Tình huống 2: 2 × B = 3 × (A − 144) = 3A − 432.',
      'Nhân dòng 1 với 2: 4A = 6B − 684 = 3(2B) − 684 = 3(3A − 432) − 684 = 9A − 1 296 − 684 = 9A − 1 980.',
      'Suy ra 5A = 1 980 ⟹ A = 396 (nghìn đồng)! (Kiểm tra: An mua 22 quyển; Bình có 378k, 22×12+114 = 378 ✓).'
    ],
    answer: '396', acceptedAnswers: ['396'],
    explanation: 'Ở tình huống 1: 2A = 3(B − 114). Ở tình huống 2: 2B = 3(A − 144).\nThay 2B = 3A − 432 vào 4A = 6B − 342 = 3(2B) − 342:\n4A = 9A − 1296 − 684 ⟹ 5A = 1980 ⟹ A = 396 (nghìn đồng).'
  },
  {
    id: 'm7_c64', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 64', subtopic: 'Dạng 1: Bảng số 4×6 & Hình vuông tổng chia hết 3',
    type: 'open', targetSec: 90,
    text: 'Một lưới 4 × 6 điền các số từ 1 đến 24 theo từng hàng (hàng 1: 1..6; hàng 2: 7..12; hàng 3: 13..18; hàng 4: 19..24). Hỏi có tất cả bao nhiêu hình vuông (KHÔNG tính hình vuông 1 × 1) có tổng các số chia hết cho 3?',
    diagram: {
      type: 'polyomino', cellSize: 32, cols: 6, rows: 4, gridAll: true,
      labels: Object.fromEntries(Array.from({length:24},(_,i)=>[`${Math.floor(i/6)},${i%6}`,`${i+1}`]))
    },
    keywords: ['lưới 4×6 từ 1..24', 'cỡ 2×2, 3×3, 4×4', 'tổng chia hết cho 3'],
    strategy: 'Mẹo ĐỔNG DƯ (mod 3): trong MỘT HÀNG, 3 số liên tiếp luôn có tổng chia hết 3 (nên mọi 3×3 ĐỀU CHIA HẾT 3)! Còn 2×2 và 4×4 thì tính số dư chia 3 ở góc trên-trái (chú ý hàng dưới hơn hàng trên đúng 6 = bội 3, nên hàng nào cùng số dư mod 3 hết)!',
    steps: [
      'Nhận xét: số ngay dưới hơn số trên 6 (chia hết 3) ⟹ Mọi ô trong cùng 1 cột có CÙNG SỐ DƯ khi chia 3: cột 1..6 có số dư lần lượt là (1, 2, 0, 1, 2, 0)!',
      '• Cỡ 2×2 (có 3 hàng × 5 cột = 15 hình): tổng 2 cột kề nhân đôi (1+2=3, 2+0=2, 0+1=1, 1+2=3, 2+0=2). Có 2 vị trí cột tổng chia hết 3 (cột 1–2 và cột 4–5) ⟹ 3 × 2 = 6 hình 2×2!',
      '• Cỡ 3×3 (có 2 hàng × 4 cột = 8 hình): 3 cột liên tiếp bất kỳ có dư (1+2+0 = 3) luôn chia hết 3 ⟹ 8 hình 3×3!',
      '• Cỡ 4×4 (có 1 hàng × 3 cột = 3 hình): tổng 4 số dư = 1+2+0+1=4 (loại), 2+0+1+2=5 (loại), 0+1+2+0=3 (CHIA HẾT 3! = 1 hình)!',
      'Tổng cộng = 6 + 8 + 1 = 15 hình vuông!'
    ],
    answer: '15', acceptedAnswers: ['15'],
    explanation: 'Số dư khi chia cho 3 của các cột 1..6 lần lượt là (1, 2, 0, 1, 2, 0) và không đổi theo hàng (vì cách nhau 6).\n• Cỡ 2×2: chỉ cặp cột (1,2) và (4,5) cho tổng chia hết 3 → 3 × 2 = 6 hình.\n• Cỡ 3×3: 3 cột liên tiếp luôn chia hết 3 → 2 × 4 = 8 hình.\n• Cỡ 4×4: chỉ 4 cột (3,4,5,6) có tổng dư 0+1+2+0 = 3 → 1 hình.\nTổng = 6 + 8 + 1 = 15 (hình).'
  },
  {
    id: 'm7_c65', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 65', subtopic: 'Dạng 6: Phép trừ chữ cái TITAN − 2025 = VTMO',
    type: 'mc', targetSec: 90,
    text: 'Trong phép tính TITAN − 2025 = VTMO, các chữ cái khác nhau đại diện cho các chữ số khác nhau (chữ đầu khác 0). Hỏi có bao nhiêu giá trị khác nhau của VTMO?',
    diagram: {
      type: 'cryptarithm',
      rows: [
        ['T','I','T','A','N'],
        ['−','','2','0','2','5'],
        ['','V','T','M','O']
      ]
    },
    keywords: ['5 chữ số − 2025 = 4 chữ số', 'chữ khác nhau → số khác nhau'],
    strategy: '5 chữ số trừ 2025 mà còn 4 chữ số thì chữ số đầu T BẮT BUỘC BẰNG 1! Và I phải bằng 0 (vì nếu I ≥ 2 thì hiệu vẫn 5 chữ số)!',
    steps: [
      'T bắt buộc = 1 (vì nếu T ≥ 2 thì 20000 − 2025 > 10000).',
      'Khi T = 1: hàng trăm có T − 0 = 1 (= T, không mượn) ⟹ bắt buộc AN ≥ 25! Khi đó 10 + I − 2 = V ⟹ I = 0 và V = 8 (vì I=1 trùng T, I≥2 thì V≥10)!',
      'Vậy bài toán rút gọn thành: 1AN − 25 = 1MO với M, O, A, N đôi một khác {0, 1, 8}!',
      'Đếm các cặp AN ∈ {25..99} cho MO = AN − 25 thỏa khác nhau và khác {0, 1, 8}: thử từng trường hợp (AN = 54→29; 57→32; 59→34; 62→37; 64→39; 67→42; 79→54; 92→67) được ĐÚNG 8 giá trị VTMO!'
    ],
    options: ['6', '5', '7', '8', '4'], answer: 3,
    explanation: 'T = 1, I = 0, V = 8 (do 101AN − 2025 = 81MO với AN ≥ 25).\nLiệt kê tất cả AN ∈ [25..99] sao cho {1, 0, 8, A, N, M, O} có 7 chữ số khác nhau tìm được 8 nghiệm VTMO: 8129, 8132, 8134, 8137, 8139, 8142, 8154, 8167.\nĐáp án: D. 8'
  },
  {
    id: 'm7_c66', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 66', subtopic: 'Dạng 10: Phân số a/b − c/d lớn nhất',
    type: 'open', targetSec: 45,
    text: 'Nam chọn 4 số a, b, c, d khác nhau từ các số 1, 2, 3, …, 10 và tạo phép tính a/b − c/d. Kết quả là phân số tối giản e/f lớn nhất có thể. Tính giá trị e + f.',
    keywords: ['4 số khác nhau 1..10', 'a/b lớn nhất, c/d nhỏ nhất', 'tối giản e/f'],
    strategy: 'Muốn a/b − c/d LỚN NHẤT thì a/b lớn nhất (a=10, b=1) và c/d nhỏ nhất (c=2, d=9)!',
    steps: [
      'Chọn a = 10, b = 1 để a/b = 10 lớn nhất.',
      'Từ các số còn lại 2..9, chọn c = 2, d = 9 để c/d = 2/9 nhỏ nhất!',
      'Hiệu = 10/1 − 2/9 = 88/9 (đã tối giản vì ƯCLN(88, 9) = 1).',
      'Tổng e + f = 88 + 9 = 97.'
    ],
    answer: '97', acceptedAnswers: ['97'],
    explanation: 'Để a/b − c/d lớn nhất: chọn a/b = 10/1 (lớn nhất) và c/d = 2/9 (nhỏ nhất).\n10 − 2/9 = 88/9 (tối giản) ⟹ e + f = 88 + 9 = 97.'
  },
  {
    id: 'm7_c67', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 67', subtopic: 'Dạng 6: Tặng bi nhau (Tổng không đổi) – Quy đồng phần',
    type: 'open', targetSec: 75,
    text: 'Ban đầu số bi của An, Bình, Châu có tỉ lệ 4 : 5 : 6. Sau đó các bạn tặng nhau một số viên bi thì tỉ lệ mới là 2 : 4 : 3. Một trong ba bạn có số bi giảm nhiều nhất và bạn đó giảm 15 viên so với lúc đầu. Hỏi ban đầu An có bao nhiêu viên bi?',
    keywords: ['tặng nhau → Tổng KHÔNG ĐỔI', '4:5:6 (15 phần)', '2:4:3 (9 phần)', 'giảm nhiều nhất 15 viên'],
    strategy: 'Tặng qua lại nên TỔNG KHÔNG ĐỔI! Quy đồng tổng số phần (BCNN của 15 và 9 là 45 phần)!',
    steps: [
      'Lúc đầu 4 + 5 + 6 = 15 phần ⟹ Nhân 3 thành 12 : 15 : 18 (tổng 45 phần).',
      'Lúc sau 2 + 4 + 3 = 9 phần ⟹ Nhân 5 thành 10 : 20 : 15 (tổng 45 phần).',
      'An giảm 2 phần; Bình tăng 5 phần; Châu giảm nhiều nhất: 18 − 15 = 3 phần (ứng với 15 viên) ⟹ 1 phần = 5 viên!',
      'Ban đầu An có = 12 × 5 = 60 viên bi.'
    ],
    answer: '60', acceptedAnswers: ['60'],
    explanation: 'Tổng số bi không đổi nên quy đồng về 45 phần:\n• Ban đầu: An (12), Bình (15), Châu (18).\n• Lúc sau: An (10), Bình (20), Châu (15).\nChâu giảm nhiều nhất là 3 phần = 15 viên ⟹ 1 phần = 5 viên.\nBan đầu An có: 12 × 5 = 60 (viên).'
  },
  {
    id: 'm7_c68', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 68', subtopic: 'Dạng 1: Số con bò và số chân dùng 6 chữ số {1,2,3,4,5,7}',
    type: 'open', targetSec: 75,
    text: 'Trang trại nhà bác Nam có nuôi một số con bò. Biết rằng số con bò và số chân bò đều là số có 3 chữ số được lập từ 6 chữ số {1, 2, 3, 4, 5, 7} (mỗi chữ số chỉ dùng đúng 1 lần). Hỏi trang trại có bao nhiêu con bò?',
    keywords: ['số chân = 4 × số bò', 'cả hai đều 3 chữ số', 'dùng hết {1,2,3,4,5,7}'],
    strategy: 'Số con bò × 4 vẫn là số có 3 chữ số (< 1000) ⟹ Số con bò < 250! Vậy chữ số đầu của số bò chỉ có thể là 1 hoặc 2! Thử chữ số tận cùng!',
    steps: [
      'Gọi số bò là abc, số chân = 4 × abc < 1000 ⟹ a ∈ {1, 2}.',
      'Chữ số tận cùng của số chân phải là số chẵn ∈ {2, 4}!',
      '• Nếu tận cùng chân là 2 ⟹ c ∈ {3, 8} ⟹ c = 3 (vì không có 8). Với a=1: thử b ∈ {4,5,7}: 143×4 = 572 (chữ số {1,4,3,5,7,2} đủ bộ {1,2,3,4,5,7} ✓)!',
      '• Thử nốt tận cùng 4 (c ∈ {1}) không ra bộ khác trùng.',
      'Vậy trang trại có 143 con bò (572 chân)!'
    ],
    answer: '143', acceptedAnswers: ['143'],
    explanation: 'Số chân = 4 × (Số bò) < 1000 nên số bò < 250.\nThử từng chữ số tận cùng và hàng trăm với 6 chữ số {1,2,3,4,5,7} thu được duy nhất:\n143 con bò × 4 = 572 chân (dùng đủ đúng 6 chữ số 1, 2, 3, 4, 5, 7).'
  },
  {
    id: 'm7_c69', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 69', subtopic: 'Dạng 6: Ngôi sao tích các đỉnh 1..10',
    type: 'open', targetSec: 120,
    text: 'Điền các số từ 1 đến 10 vào 10 ô tròn của ngôi sao (5 đỉnh ngoài, 5 ô xám ở trong) sao cho tích 3 số ở 3 đỉnh mỗi tam giác ngoài bằng số ghi ở giữa tam giác đó (lần lượt 45, 120, 120, 240, 189). Tính TỔNG các số trong 5 ô tròn xám.',
    diagram: {
      type: 'svg', title: 'Ngôi sao 5 cánh tích 45, 120, 120, 240, 189 (tìm tổng 5 ô xám)', viewBox: '0 0 240 215',
      body: `
        <g transform="translate(120,110)" font-family="sans-serif" font-size="12" font-weight="800" text-anchor="middle">
          ${(() => {
            const outerR = 88, innerR = 40;
            const prods = ['45','120','120','240','189'];
            let lines = '', circles = '', labels = '';
            for (let i = 0; i < 5; i++) {
              const aOut = (i*72 - 90) * Math.PI/180;
              const aIn1 = (i*72 - 90 - 36) * Math.PI/180;
              const aIn2 = (i*72 - 90 + 36) * Math.PI/180;
              const ox = outerR*Math.cos(aOut), oy = outerR*Math.sin(aOut);
              const ix1 = innerR*Math.cos(aIn1), iy1 = innerR*Math.sin(aIn1);
              const ix2 = innerR*Math.cos(aIn2), iy2 = innerR*Math.sin(aIn2);
              lines += `<polygon points="${ox.toFixed(1)},${oy.toFixed(1)} ${ix1.toFixed(1)},${iy1.toFixed(1)} ${ix2.toFixed(1)},${iy2.toFixed(1)}" fill="none" stroke="#0f172a" stroke-width="1.8"/>`;
              const mx = (ox+ix1+ix2)/3, my = (oy+iy1+iy2)/3 + 4;
              labels += `<text x="${mx.toFixed(1)}" y="${my.toFixed(1)}" fill="#0f172a">${prods[i]}</text>`;
              circles += `<circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="12" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>`;
              circles += `<circle cx="${ix1.toFixed(1)}" cy="${iy1.toFixed(1)}" r="12" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>`;
            }
            return lines + circles + labels;
          })()}
        </g>`
    },
    keywords: ['1..10', '189 = 3×7×9', '45 = 1×5×9', '5 ô tròn xám ở trong'],
    strategy: 'Phân tích số đặc biệt chứa thừa số nguyên tố 7 (189 = 3×7×9) và số chia hết cho 5 ({5, 10}) để định vị nhanh 5 đỉnh bên trong!',
    steps: [
      '189 chia hết cho 7 và 9: trong 1..10 duy nhất 189 = 3 × 7 × 9! Do 45 (= 1×5×9 hoặc 3×3? chỉ 1×5×9!) cũng có 9 và chia chung đỉnh xám với 189 ⟹ ô xám chung giữa 189 và 45 là số 9!',
      'Hai số còn lại của 45 là {1, 5}; do 120 kề bên chia hết 5 nên ô xám chung giữa 45 và 120 là 5 (đỉnh ngoài 45 là 1)!',
      'Tiếp theo 120 chia cho 5 còn 24 = 4 × 6 (thử 6 làm ô xám chung với 120 dưới → đỉnh ngoài 4)! Khi đó 120 dưới chia cho 6 còn 20 = 10 × 2 (10 chung với 240)!',
      'Kiểm tra 240: 240 : 10 = 24 = 3 × 8 (ô xám 3 chung với 189 vừa khít 3×7×9)!',
      '5 ô xám bên trong là {9, 5, 6, 10, 3} ⟹ Tổng = 9 + 5 + 6 + 10 + 3 = 33!'
    ],
    answer: '33', acceptedAnswers: ['33'],
    explanation: '• 189 = 3 × 7 × 9 và 45 = 1 × 5 × 9 ⟹ ô xám chung là 9, ô xám giữa 45–120 là 5, ô xám giữa 189–240 là 3.\n• 120 = 5 × 4 × 6 và 120 = 6 × 2 × 10; 240 = 10 × 8 × 3.\n5 ô tròn xám lần lượt là 9, 5, 6, 10, 3 ⟹ Tổng = 9 + 5 + 6 + 10 + 3 = 33.'
  },
  {
    id: 'm7_c70', mang: 'mang7', group: 'm7_all', source: 'Mảng 7 • Câu 70', subtopic: 'Dạng 6: Giải mã chữ nổi Braille',
    type: 'open', targetSec: 120,
    text: 'Hệ thống chữ nổi Braille biểu diễn các chữ số 0..9 và 4 phép toán +, −, ×, ÷ như bảng bên dưới. Linh viết phép tính A [phép 1] B [phép 2] C [phép 3] D = 25 (không dùng phép toán nào quá 1 lần) nhưng tờ giấy bị rách phần trên. Khôi phục phép tính để tìm số có 4 chữ số ABCD.',
    diagram: { type: 'braille' },
    keywords: ['Braille 6 chấm', '4 phép tính khác nhau', 'kết quả = 25', 'hàng đáy phép tính'],
    strategy: 'Quan sát hàng đáy (hàng 3) trước để nhận diện phép tính! Phép chia (÷) là phép duy nhất hàng đáy toàn chấm trắng (0,0) nhưng hàng 2 có chấm đen; sau đó lọc từng chữ số A, B, C, D theo chấm đen ở hàng 2!',
    steps: [
      '• A có hàng 2 = (●, ○) ⟹ A ∈ {2, 6, 9}.',
      '• Phép 1 có hàng 3 = (●, ○), hàng 2 cột phải = ● ⟹ Phép 1 là + hoặc ×.',
      '• B và D đều có hàng 2 = (○, ●) ⟹ B, D ∈ {4, 5}.',
      '• Phép 2 hàng 3 = (○, ○) và hàng 2 có ● ⟹ CHẮC CHẮN là ÷! Phép 3 cột trái (○, ○, ●) ⟹ − hoặc ×.',
      '• C có hàng 2 cột phải = ○ ⟹ C ∈ {1, 2, 3, 6, 9}.',
      'Thử để giá trị = 25 với 3 phép khác nhau: 6 × 5 ÷ 1 − 5 = 25 ⟹ ABCD = 6515! (Hoặc 9 + 4 ÷ 1 × 4 = 25 ⟹ 9414).'
    ],
    answer: '6515', acceptedAnswers: ['6515', '9414'],
    explanation: 'Tra bảng chữ nổi từ phần còn lại:\n• A ∈ {2, 6, 9}; B, D ∈ {4, 5}; Phép 1 ∈ {+, ×}; Phép 2 = ÷; Phép 3 ∈ {−, ×}; C ∈ {1, 2, 3, 6, 9}.\nPhép tính cho kết quả đúng bằng 25 (không lặp dấu) là:\n6 × 5 ÷ 1 − 5 = 25 ⟹ ABCD = 6515 (cũng chấp nhận 9 + 4 ÷ 1 × 4 = 25 → 9414).'
  }
];
