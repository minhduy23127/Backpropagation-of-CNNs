// Dữ liệu 25 slide đầy đủ theo 9 phần của tài liệu & bài thuyết trình gốc
const slides = [
  // ==================== PHẦN I: TỔNG QUAN (0 - 2) ====================
  {
    section: "Phần I · Tổng quan",
    title: "Backpropagation trong Mạng Nơ-ron Tích Chập (CNN)",
    subtitle: "Chain rule · Dòng gradient · Chia sẻ trọng số — Từ công thức đến ví dụ tính tay và code chạy được",
    isCover: true,
    html: `
      <div class="cover-layout">
        <div>
          <span class="cover-tag">DEEP LEARNING · LAN TRUYỀN NGƯỢC</span>
          <h1 class="cover-title">Backpropagation trong CNN</h1>
          <p class="cover-sub">Giải mã cách mạng tích chập tự học bộ lọc (kernel) thông qua quy tắc chuỗi và lan truyền sai số ngược.</p>
          <div class="cover-pills">
            <span class="pill card-blue" style="color:#1e40af;">1. Lan truyền tiến (Forward)</span>
            <span class="pill card-orange" style="color:#9a3412;">2. Lan truyền ngược ($\partial L / \partial W$)</span>
            <span class="pill card-green" style="color:#065f46;">3. Chia sẻ trọng số (Weight Sharing)</span>
          </div>
          <div class="callout" style="margin-top:22px;">
            <strong>Lộ trình 9 phần:</strong> Tổng quan → Backpropagation → Mạng CNN → Nguyên lý cơ bản → Cách CNN học → Ví dụ & Code → Thử thách → Ứng dụng → Kết luận.
          </div>
        </div>
        <div style="text-align:center;">
          <img src="images/conv-3d.jpg" alt="Tích chập 3D và dòng gradient" class="slide-img" style="max-height:390px;" />
          <p style="font-size:12px; color:#64748b; margin-top:6px;">Khối tích chập 3D: trích xuất đặc trưng chiều tiến và truyền gradient chiều ngược.</p>
        </div>
      </div>
    `
  },
  {
    section: "Phần I · Tổng quan",
    title: "Ba khái niệm cần phân biệt",
    subtitle: "Đi từ cái rộng đến cái hẹp: CNN, Backpropagation, rồi Backpropagation bên trong CNN.",
    html: `
      <div class="grid-3" style="margin-bottom:16px;">
        <div class="card-blue">
          <div class="step-num" style="margin-bottom:10px;">1</div>
          <h3 style="font-size:17px; margin-bottom:8px; color:#1e40af;">Mạng nơ-ron tích chập (CNN)</h3>
          <p style="font-size:13.5px; color:#334155;">Mạng truyền thẳng tự học đặc trưng từ dữ liệu bằng cách tối ưu các bộ lọc (kernel).</p>
          <p style="font-size:13px; color:#475569; margin-top:8px;">Tiêu chuẩn thực tế cho thị giác máy tính và xử lý ảnh; cũng áp dụng cho văn bản và âm thanh.</p>
        </div>
        <div class="card-orange">
          <div class="step-num orange" style="margin-bottom:10px;">2</div>
          <h3 style="font-size:17px; margin-bottom:8px; color:#9a3412;">Backpropagation</h3>
          <p style="font-size:13.5px; color:#334155;">Phương pháp tính gradient của hàm mất mát theo trọng số bằng cách lan truyền đạo hàm ngược từng lớp, từ đầu ra về đầu vào.</p>
          <p style="font-size:13px; color:#475569; margin-top:8px;">Cung cấp độ dốc chính xác để cập nhật tham số mạng.</p>
        </div>
        <div class="card-green">
          <div class="step-num green" style="margin-bottom:10px;">3</div>
          <h3 style="font-size:17px; margin-bottom:8px; color:#065f46;">Backpropagation trong CNN</h3>
          <p style="font-size:13.5px; color:#334155;">Thuật toán huấn luyện cốt lõi đưa lỗi ngược qua mạng tích chập để chỉnh kernel và bias ở mọi lớp.</p>
          <p style="font-size:13px; color:#475569; margin-top:8px;">Giúp giảm dần sai số dự đoán và cải thiện độ chính xác theo thời gian.</p>
        </div>
      </div>
      <div class="callout">
        <strong>Lưu ý phạm vi:</strong> Gần đây kiến trúc Transformer thay thế CNN ở một số bài toán thị giác, nhưng bài trình bày này tập trung chuyên sâu vào cơ chế học của CNN.
      </div>
    `
  },
  {
    section: "Phần I · Tổng quan",
    title: "Backpropagation trong CNN làm gì?",
    subtitle: "Bốn việc cụ thể và vòng lặp học khép kín mà chúng nằm trong đó.",
    html: `
      <div class="grid-2">
        <div style="display:flex; flex-direction:column; gap:11px;">
          <div class="step-row">
            <span class="step-num">1</span>
            <div><strong>Tính gradient của hàm mất mát:</strong> Xác định mức độ ảnh hưởng của từng trọng số tới sai số dự đoán.</div>
          </div>
          <div class="step-row">
            <span class="step-num">2</span>
            <div><strong>Tinh chỉnh kernel, trọng số và bias:</strong> Cập nhật các bộ lọc trên từng lớp tích chập và lớp kết nối đầy đủ.</div>
          </div>
          <div class="step-row">
            <span class="step-num">3</span>
            <div><strong>Học đặc trưng ảnh phân cấp:</strong> Từ đường nét, góc cạnh cơ bản ở lớp nông đến bộ phận phức tạp ở lớp sâu.</div>
          </div>
          <div class="step-row">
            <span class="step-num">4</span>
            <div><strong>Giảm dần sai số dự đoán:</strong> Lặp qua nhiều mini-batch và epoch để tăng độ chính xác.</div>
          </div>
        </div>
        <div class="card" style="display:flex; flex-direction:column; align-items:center; justify-content:center;">
          <svg viewBox="0 0 420 270" width="100%" style="max-width:410px;">
            <defs>
              <marker id="arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
              <marker id="arrO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/></marker>
              <marker id="arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>
            </defs>
            <rect x="20" y="20" width="150" height="75" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
            <text x="95" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">01. Dự đoán</text>
            <text x="95" y="70" text-anchor="middle" font-size="12" fill="#334155">Y = X * K + b</text>

            <rect x="250" y="20" width="150" height="75" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
            <text x="325" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">02. Đo Loss</text>
            <text x="325" y="70" text-anchor="middle" font-size="12" fill="#475569">L(y_hat, y)</text>

            <rect x="250" y="165" width="150" height="75" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="325" y="193" text-anchor="middle" font-size="13" font-weight="700" fill="#9a3412">03. Lan truyền ngược</text>
            <text x="325" y="215" text-anchor="middle" font-size="12" fill="#7c2d12">Tính dL/dK, dL/dX</text>

            <rect x="20" y="165" width="150" height="75" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
            <text x="95" y="193" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">04. Cập nhật</text>
            <text x="95" y="215" text-anchor="middle" font-size="12" fill="#064e3b">K ← K − η·dL/dK</text>

            <line x1="175" y1="57" x2="242" y2="57" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrB)"/>
            <line x1="325" y1="100" x2="325" y2="157" stroke="#ea580c" stroke-width="2.5" marker-end="url(#arrO)"/>
            <line x1="245" y1="202" x2="178" y2="202" stroke="#059669" stroke-width="2.5" marker-end="url(#arrG)"/>
            <line x1="95" y1="160" x2="95" y2="103" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrB)"/>
          </svg>
          <span style="font-size:12px; color:#64748b;">Lặp lại qua nhiều mini-batch và nhiều epoch</span>
        </div>
      </div>
    `
  },

  // ==================== PHẦN II: BACKPROPAGATION (3 - 7) ====================
  {
    section: "Phần II · Backpropagation",
    title: "Ý tưởng: Truy lỗi ngược về từng bước",
    subtitle: "Giống tìm xem khâu nào làm món ăn bị mặn: hỏi ngược từng khâu, mỗi khâu góp bao nhiêu.",
    html: `
      <div class="card" style="margin-bottom:16px; padding:16px 20px;">
        <div style="font-size:12px; font-weight:700; color:#2563eb; margin-bottom:6px;">CHIỀU TIẾN: TÍNH DỰ ĐOÁN</div>
        <svg viewBox="0 0 820 115" width="100%">
          <defs>
            <marker id="aB2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
            <marker id="aO2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/></marker>
          </defs>
          <rect x="10" y="25" width="120" height="54" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="70" y="57" text-anchor="middle" font-weight="700" font-size="14" fill="#1e40af">Đầu vào x</text>

          <rect x="180" y="25" width="120" height="54" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="240" y="57" text-anchor="middle" font-weight="700" font-size="14" fill="#1e40af">Lớp 1: f₁</text>

          <rect x="350" y="25" width="120" height="54" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="410" y="57" text-anchor="middle" font-weight="700" font-size="14" fill="#1e40af">Lớp 2: f₂</text>

          <rect x="520" y="25" width="120" height="54" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="580" y="57" text-anchor="middle" font-weight="700" font-size="14" fill="#1e40af">Lớp 3: f₃</text>

          <rect x="690" y="25" width="120" height="54" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
          <text x="750" y="57" text-anchor="middle" font-weight="700" font-size="14" fill="#9f1239">Loss L</text>

          <line x1="132" y1="40" x2="174" y2="40" stroke="#2563eb" stroke-width="2.2" marker-end="url(#aB2)"/>
          <line x1="302" y1="40" x2="344" y2="40" stroke="#2563eb" stroke-width="2.2" marker-end="url(#aB2)"/>
          <line x1="472" y1="40" x2="514" y2="40" stroke="#2563eb" stroke-width="2.2" marker-end="url(#aB2)"/>
          <line x1="642" y1="40" x2="684" y2="40" stroke="#2563eb" stroke-width="2.2" marker-end="url(#aB2)"/>

          <line x1="686" y1="66" x2="644" y2="66" stroke="#ea580c" stroke-width="2.2" marker-end="url(#aO2)"/>
          <line x1="516" y1="66" x2="474" y2="66" stroke="#ea580c" stroke-width="2.2" marker-end="url(#aO2)"/>
          <line x1="346" y1="66" x2="304" y2="66" stroke="#ea580c" stroke-width="2.2" marker-end="url(#aO2)"/>
          <line x1="176" y1="66" x2="134" y2="66" stroke="#ea580c" stroke-width="2.2" marker-end="url(#aO2)"/>
        </svg>
        <div style="font-size:12px; font-weight:700; color:#ea580c; margin-top:4px;">CHIỀU NGƯỢC: MỖI LỚP NHẬN LỖI TỪ LỚP SAU, NHÂN ĐẠO HÀM CỤC BỘ, RỒI CHUYỂN VỀ LỚP TRƯỚC</div>
      </div>

      <div class="grid-2">
        <div class="card-orange">
          <h4 style="color:#9a3412; margin-bottom:6px;">Ví dụ đời thường</h4>
          <p style="font-size:13.5px; color:#334155;">Món canh quá mặn (Loss cao). Ta hỏi ngược: nêm bao nhiêu muối, nước dùng, nấu bao lâu? Khâu nào góp nhiều lỗi nhất thì sửa nhiều nhất.</p>
        </div>
        <div class="card-blue">
          <h4 style="color:#1e40af; margin-bottom:6px;">Trong mạng nơ-ron</h4>
          <p style="font-size:13.5px; color:#334155;">Gradient $\\frac{\\partial L}{\\partial \\theta}$ cho biết mỗi tham số góp bao nhiêu vào hàm mất mát. Tham số nào góp nhiều thì chỉnh nhiều.</p>
        </div>
      </div>
    `
  },
  {
    section: "Phần II · Backpropagation",
    title: "Hai giai đoạn của một lần học",
    subtitle: "Mỗi lần học đi qua hai giai đoạn, rồi lặp lại cho đến khi mạng đạt độ chính xác mong muốn.",
    html: `
      <div class="grid-2" style="margin-bottom:16px;">
        <div class="card-blue">
          <h3 style="color:#1e40af; font-size:18px; margin-bottom:12px;">Giai đoạn 1 · Lan truyền</h3>
          <div class="step-row" style="background:#fff; margin-bottom:10px;">
            <span class="step-num">1</span>
            <div>
              <strong>Lan truyền thuận:</strong><br>
              <span style="font-size:13px; color:#475569;">Đưa một đầu vào qua mạng nơ-ron để tạo ra các kích hoạt đầu ra.</span>
            </div>
          </div>
          <div class="step-row" style="background:#fff;">
            <span class="step-num orange">2</span>
            <div>
              <strong>Lan truyền ngược:</strong><br>
              <span style="font-size:13px; color:#475569;">Từ đầu ra, dùng mục tiêu huấn luyện để tính các $\\delta$ (sai lệch giữa giá trị mục tiêu và đầu ra thực tế) cho mọi đầu ra và nơ-ron ẩn.</span>
            </div>
          </div>
        </div>

        <div class="card-green">
          <h3 style="color:#065f46; font-size:18px; margin-bottom:12px;">Giai đoạn 2 · Cập nhật trọng số</h3>
          <div class="step-row" style="background:#fff; margin-bottom:10px;">
            <span class="step-num green">1</span>
            <div>
              <strong>Tính gradient trọng số:</strong><br>
              <span style="font-size:13px; color:#475569;">Nhân $\\delta$ đầu ra với kích hoạt đầu vào của khớp thần kinh đó.</span>
            </div>
          </div>
          <div class="step-row" style="background:#fff;">
            <span class="step-num green">2</span>
            <div>
              <strong>Cập nhật:</strong><br>
              <span style="font-size:13px; color:#475569;">Trừ một tỷ lệ $\\eta$ (learning rate) của gradient khỏi trọng số: $w \\leftarrow w - \\eta \\frac{\\partial L}{\\partial w}$.</span>
            </div>
          </div>
        </div>
      </div>

      <div class="callout-orange">
        <strong>Tác động của learning rate ($\\eta$):</strong> $\\eta$ lớn giúp học nhanh nhưng dễ mất ổn định; $\\eta$ nhỏ giúp học chắc nhưng chậm. Dấu của gradient cho biết lối đang tăng ở đâu nên trọng số đi theo hướng ngược lại.
      </div>
    `
  },
  {
    section: "Phần II · Backpropagation",
    title: "Cơ sở toán 1: Quy tắc chuỗi (Chain Rule)",
    subtitle: "Mạng nơ-ron là hàm lồng nhiều hàm, nên đạo hàm là tích của các đạo hàm cục bộ.",
    html: `
      <div class="grid-2">
        <div class="card" style="display:flex; flex-direction:column; justify-content:space-between;">
          <div style="text-align:center; padding:8px; background:#fff; border-radius:8px; border:1px solid #e2e8f0;">
            $$\\frac{df}{dx} = \\frac{df}{dg} \\cdot \\frac{dg}{dx} \\quad \\text{với } f(g(x))$$
          </div>
          <div style="margin:14px 0; text-align:center;">
            <svg viewBox="0 0 380 110" width="100%">
              <rect x="10" y="20" width="80" height="44" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
              <text x="50" y="47" text-anchor="middle" font-weight="700" fill="#1e40af">x = 1</text>

              <rect x="140" y="20" width="105" height="44" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
              <text x="192" y="47" text-anchor="middle" font-weight="700" fill="#1e40af">g = 2x+1 = 3</text>

              <rect x="290" y="20" width="80" height="44" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
              <text x="330" y="47" text-anchor="middle" font-weight="700" fill="#9a3412">f = g² = 9</text>

              <line x1="92" y1="42" x2="136" y2="42" stroke="#2563eb" stroke-width="2"/>
              <line x1="247" y1="42" x2="286" y2="42" stroke="#2563eb" stroke-width="2"/>

              <text x="115" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#ea580c">dg/dx = 2</text>
              <text x="268" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#ea580c">df/dg = 2g = 6</text>
            </svg>
          </div>
          <div class="card-orange" style="text-align:center; padding:10px;">
            $$\\frac{df}{dx} = \\frac{df}{dg} \\cdot \\frac{dg}{dx} = 6 \\cdot 2 = 12$$
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:12px;">
          <h3 style="font-size:17px; color:#0f172a;">Vì sao cần quy tắc chuỗi?</h3>
          <div class="step-row">
            <span class="step-num">1</span>
            <div><strong>Không tính trực tiếp ở lớp sâu:</strong> Khi tính đạo hàm của loss theo trọng số ở lớp sâu bên trong, ta không thể tính trực tiếp một cách đơn giản.</div>
          </div>
          <div class="step-row">
            <span class="step-num">2</span>
            <div><strong>Nhân chuỗi đạo hàm từng phần:</strong> Quy tắc chuỗi cho phép nhân chuỗi các đạo hàm riêng của từng hàm thành phần theo chiều từ đầu ra ngược về đầu vào.</div>
          </div>
          <div class="step-row">
            <span class="step-num">3</span>
            <div><strong>Áp dụng liên tục qua mọi lớp:</strong> Chính là cơ chế vận hành cốt lõi của lan truyền ngược.</div>
          </div>
          <div class="callout">
            Kiểm tra số: $f(x) = (2x+1)^2 \\Rightarrow f'(x) = 4(2x+1) = 12$ tại $x=1$.
          </div>
        </div>
      </div>
    `
  },
  {
    section: "Phần II · Backpropagation",
    title: "Cơ sở toán 2: Hàm mất mát & Gradient Descent",
    subtitle: "Loss đo độ sai; gradient descent dịch trọng số ngược hướng gradient để loss giảm dần.",
    html: `
      <div class="grid-2">
        <div style="display:flex; flex-direction:column; gap:14px;">
          <div class="card-blue">
            <h4 style="color:#1e40af; margin-bottom:6px;">1. Hàm mất mát (Loss Function)</h4>
            <p style="font-size:13.5px; color:#334155;">Đo mức sai lệch giữa dự đoán $\\hat{y}$ của mô hình và nhãn thực tế $y$.</p>
            <p style="font-size:13px; color:#475569; margin-top:6px;"><strong>Mục tiêu:</strong> Tìm bộ trọng số $W$ và bias $b$ để $J(W,b)$ đạt cực tiểu (địa phương hoặc toàn cục).</p>
          </div>
          <div class="card-green">
            <h4 style="color:#065f46; margin-bottom:6px;">2. Gradient Descent</h4>
            <div style="background:#fff; border-radius:8px; padding:8px; margin:8px 0; text-align:center;">
              $$W_{\\text{new}} = W_{\\text{old}} - \\eta \\frac{\\partial J}{\\partial W}$$
            </div>
            <p style="font-size:13px; color:#334155;">$\\eta$ là learning rate. Mỗi vòng lặp dịch trọng số ngược hướng gradient nên sai số giảm dần.</p>
          </div>
        </div>

        <div class="card" style="text-align:center;">
          <div style="font-size:13px; font-weight:700; margin-bottom:6px;">Gradient descent trên $L(w) = (w - 3)^2$</div>
          <svg viewBox="0 0 400 265" width="100%" style="max-width:390px;">
            <line x1="45" y1="225" x2="375" y2="225" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="45" y1="20" x2="45" y2="225" stroke="#94a3b8" stroke-width="1.5"/>
            <text x="370" y="242" font-size="11" fill="#475569">w</text>
            <text x="20" y="28" font-size="11" fill="#475569">L(w)</text>
            <path d="M 50 33 Q 210 417 370 33" fill="none" stroke="#2563eb" stroke-width="2.5"/>
            <circle cx="90" cy="117" r="5" fill="#ea580c"/>
            <circle cx="150" cy="198" r="5" fill="#ea580c"/>
            <circle cx="180" cy="218" r="5" fill="#ea580c"/>
            <circle cx="195" cy="223" r="5" fill="#ea580c"/>
            <circle cx="210" cy="225" r="5.5" fill="#059669"/>
            <line x1="90" y1="117" x2="150" y2="198" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="4 3"/>
            <line x1="150" y1="198" x2="180" y2="218" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="4 3"/>
            <text x="95" y="108" font-size="11" font-weight="700" fill="#9a3412">w₀ = 0</text>
            <text x="155" y="190" font-size="11" font-weight="700" fill="#9a3412">w₁ = 1.5</text>
            <text x="210" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Cực tiểu w* = 3</text>
          </svg>
          <div style="font-size:12px; color:#64748b;">Các bước tiến ($\\eta = 0.25$) hội tụ nhanh về đáy hàm mất mát.</div>
        </div>
      </div>
    `
  },
  {
    section: "Phần II · Backpropagation",
    title: "Giải thuật thay thế & Vì sao Backprop vẫn là chuẩn?",
    subtitle: "So sánh các giải thuật thay thế và bốn lý do cốt lõi giúp Backpropagation giữ vững vị thế chuẩn mực.",
    html: `
      <div class="grid-2-wide">
        <div>
          <table class="clean-table" style="margin-bottom:10px;">
            <thead>
              <tr>
                <th>Giải thuật</th>
                <th>Tính đạo hàm?</th>
                <th>Cập nhật song song</th>
                <th>Độ chính xác (ImageNet)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Backpropagation</strong></td>
                <td><span class="tag-good">Có (chính xác)</span></td>
                <td><span class="tag-bad">Không (tuần tự)</span></td>
                <td><span class="tag-good">Rất cao (tiêu chuẩn)</span></td>
              </tr>
              <tr>
                <td><strong>Forward-Forward (FF)</strong></td>
                <td><span class="tag-mid">Cục bộ theo tầng</span></td>
                <td><span class="tag-good">Có</span></td>
                <td><span class="tag-bad">Thấp hơn rõ rệt</span></td>
              </tr>
              <tr>
                <td><strong>Direct Feedback (DFA)</strong></td>
                <td><span class="tag-mid">Xấp xỉ</span></td>
                <td><span class="tag-good">Có</span></td>
                <td><span class="tag-mid">Khá, kém ổn định mạng sâu</span></td>
              </tr>
              <tr>
                <td><strong>Hebbian / SoftHebb</strong></td>
                <td><span class="tag-good">Không</span></td>
                <td><span class="tag-good">Có</span></td>
                <td><span class="tag-mid">Tốt ở quy mô nhỏ</span></td>
              </tr>
              <tr>
                <td><strong>Tiến hóa (ES / GA)</strong></td>
                <td><span class="tag-good">Không</span></td>
                <td><span class="tag-good">Rất cao</span></td>
                <td><span class="tag-bad">Kém khi tham số lớn</span></td>
              </tr>
            </tbody>
          </table>
          <div style="font-size:12px; color:#475569;">
            <strong>Ngoài ra:</strong> <em>Target Propagation</em> truyền giá trị kích hoạt mục tiêu; <em>Extreme Learning Machine (ELM)</em> khởi tạo ngẫu nhiên cố định bộ lọc và chỉ giải bài toán tuyến tính ở tầng cuối.
          </div>
        </div>

        <div class="card">
          <h4 style="color:#1e40af; font-size:14px; margin-bottom:6px;">4 lý do Backpropagation vẫn là chuẩn:</h4>
          <ul style="font-size:12px; color:#334155; padding-left:18px; display:flex; flex-direction:column; gap:5px; margin-bottom:8px;">
            <li><strong>Hiệu quả tính toán vượt trội:</strong> Reverse-mode autodiff tính gradient hàng tỷ tham số chỉ trong 1 lượt ngược.</li>
            <li><strong>Hội tụ nhanh trên mạng rất sâu:</strong> Kết hợp BatchNorm, Residual, AdamW huấn luyện ResNet, ConvNeXt hàng trăm tầng.</li>
            <li><strong>Tối ưu triệt để phần cứng:</strong> GPU/TPU, CUDA, cuDNN, PyTorch, TensorFlow xoay quanh nhân ma trận & Autograd.</li>
            <li><strong>Độ chính xác dẫn đầu:</strong> Chưa giải thuật thay thế nào ngang bằng với cùng tài nguyên tính toán.</li>
          </ul>
          <svg viewBox="0 0 340 120" width="100%">
            <text x="170" y="13" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Số lượt xuôi để có gradient (thang log)</text>
            <rect x="45" y="88" width="22" height="15" fill="#ea580c"/>
            <rect x="70" y="71" width="22" height="32" fill="#1e3a8a"/>
            <text x="68" y="116" text-anchor="middle" font-size="10" fill="#475569">10² tham số</text>
            <rect x="145" y="88" width="22" height="15" fill="#ea580c"/>
            <rect x="170" y="45" width="22" height="58" fill="#1e3a8a"/>
            <text x="168" y="116" text-anchor="middle" font-size="10" fill="#475569">10⁴ tham số</text>
            <rect x="245" y="88" width="22" height="15" fill="#ea580c"/>
            <rect x="270" y="21" width="22" height="82" fill="#1e3a8a"/>
            <text x="268" y="116" text-anchor="middle" font-size="10" fill="#475569">10⁶ tham số</text>
            <line x1="25" y1="103" x2="320" y2="103" stroke="#94a3b8"/>
          </svg>
          <div style="display:flex; justify-content:center; gap:14px; font-size:11px;">
            <span><i class="dot dot-orange"></i>Backpropagation (~1 lượt)</span>
            <span><i class="dot" style="background:#1e3a8a;"></i>Đạo hàm bằng số (2N lượt)</span>
          </div>
        </div>
      </div>
    `
  },

  // ==================== PHẦN III: MẠNG CNN (8 - 13) ====================
  {
    section: "Phần III · Mạng CNN",
    title: "Vì sao dùng CNN cho ảnh? & Ba đặc tính cốt lõi",
    subtitle: "Mạng fully connected nối mọi pixel với mọi nơ-ron nên số tham số bùng nổ; CNN dùng kernel nhỏ chia sẻ trọng số.",
    html: `
      <div class="grid-2">
        <div class="card">
          <h4 style="color:#0f172a; margin-bottom:6px;">Ảnh $48\\times 48$ xám $\\rightarrow 64$ bản đồ đặc trưng $48\\times 48$ (thang log)</h4>
          <svg viewBox="0 0 360 170" width="100%">
            <line x1="40" y1="140" x2="340" y2="140" stroke="#94a3b8" stroke-width="1.5"/>
            <rect x="75" y="22" width="75" height="118" rx="6" fill="#ea580c"/>
            <text x="112" y="15" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">339.886.080</text>
            <text x="112" y="158" text-anchor="middle" font-size="11" fill="#334155">Fully Connected</text>

            <rect x="215" y="120" width="75" height="20" rx="4" fill="#2563eb"/>
            <text x="252" y="113" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">640 tham số</text>
            <text x="252" y="158" text-anchor="middle" font-size="11" fill="#334155">Conv 3×3 (64 kênh)</text>
          </svg>
          <div class="callout" style="margin-top:6px;">
            CNN giữ nguyên cấu trúc không gian 2D và giảm số tham số hơn <strong>500.000 lần</strong>.
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:11px;">
          <div class="card-blue">
            <h4 style="color:#1e40af; margin-bottom:4px;">1. Trường thụ cảm cục bộ (Local Receptive Field)</h4>
            <p style="font-size:13px; color:#334155;">Nơ-ron lớp sau chỉ kết nối với một vùng không gian nhỏ $k\\times k$ của lớp trước, không nối toàn bộ ảnh.</p>
          </div>
          <div class="card-orange">
            <h4 style="color:#9a3412; margin-bottom:4px;">2. Chia sẻ trọng số (Weight Sharing)</h4>
            <p style="font-size:13px; color:#334155;">Cùng một bộ lọc (kernel) quét qua toàn bộ ảnh $\\Rightarrow$ gradient của một trọng số là tổng gradient trên mọi vị trí kernel đi qua.</p>
          </div>
          <div class="card-green">
            <h4 style="color:#065f46; margin-bottom:4px;">3. Bất biến với dịch chuyển (Translation Invariance)</h4>
            <p style="font-size:13px; color:#334155;">Đặc trưng được phát hiện dù nằm ở góc nào của bức ảnh vẫn thu được giá trị kích hoạt tương ứng.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    section: "Phần III · Mạng CNN",
    title: "Lớp tích chập: Trượt, nhân, cộng",
    subtitle: "Kernel trượt ở mỗi vị trí, nhân từng cặp phần tử, cộng lại, rồi cộng bias.",
    html: `
      <div class="grid-2">
        <div style="text-align:center;">
          <img src="images/sliding-window.jpg" alt="Cửa sổ trượt 2D trên ảnh" class="slide-img" style="max-height:245px; margin-bottom:10px;" />
          <div class="card" style="text-align:center; padding:10px;">
            $$Y_{i,j} = \\sum_{u}\\sum_{v} X_{i+u,\\, j+v}\\, K_{u,v} + b$$
            <span style="font-size:12px; color:#64748b;">Thư viện học sâu gọi phép này là <em>cross-correlation</em>: kernel không bị lật khi truyền tiến.</span>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:10px;">
          <img src="images/conv-diagram.png" alt="Sơ đồ X * K + b = Y" class="slide-img" style="max-height:155px;" />
          <div class="grid-4">
            <div class="card-blue" style="padding:10px 12px;">
              <strong style="font-size:13px; color:#1e40af;">Kernel / Filter</strong>
              <p style="font-size:12px; color:#334155;">Ma trận trọng số nhỏ ($3\\times 3$, $5\\times 5$), trượt qua ảnh nhân từng phần tử rồi cộng lại.</p>
            </div>
            <div class="card" style="padding:10px 12px;">
              <strong style="font-size:13px;">Stride ($S$)</strong>
              <p style="font-size:12px; color:#334155;">Số pixel kernel dịch sau mỗi bước. Stride lớn thì feature map nhỏ.</p>
            </div>
            <div class="card" style="padding:10px 12px;">
              <strong style="font-size:13px;">Padding ($P$)</strong>
              <p style="font-size:12px; color:#334155;">Thêm viền $0$ quanh ảnh để giữ nguyên kích thước và tránh mất thông tin mép ảnh.</p>
            </div>
            <div class="card-green" style="padding:10px 12px;">
              <strong style="font-size:13px; color:#065f46;">Feature Map</strong>
              <p style="font-size:12px; color:#334155;">Ma trận kết quả thu được sau khi bộ lọc quét hết ảnh.</p>
            </div>
          </div>
        </div>
      </div>
    `
  },
  {
    section: "Phần III · Mạng CNN",
    title: "Kích thước đầu ra: Stride và Padding",
    subtitle: "Cho đầu vào W, kernel F, padding P, stride S, kích thước đầu ra theo công thức bên dưới:",
    html: `
      <div class="card-blue" style="text-align:center; padding:12px; margin-bottom:16px;">
        <span style="font-size:19px;">$$W_{\\text{out}} = \\left\\lfloor \\frac{W - F + 2P}{S} \\right\\rfloor + 1$$</span>
      </div>

      <div class="grid-4" style="margin-bottom:14px;">
        <div class="card">
          <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
            <strong>W = 3, F = 2, P = 0, S = 1</strong>
            <span class="tag-good">W_out = 2</span>
          </div>
          <p style="font-size:12.5px; color:#475569;">$\\lfloor (3 - 2 + 0)/1 \\rfloor + 1 = 2$. Không padding nên kích thước giảm 1 pixel.</p>
        </div>

        <div class="card-green">
          <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
            <strong>W = 4, F = 3, P = 1, S = 1</strong>
            <span class="tag-good">W_out = 4</span>
          </div>
          <p style="font-size:12.5px; color:#334155;">$\\lfloor (4 - 3 + 2)/1 \\rfloor + 1 = 4$. Zero Padding $P=1$ giữ nguyên kích thước ảnh.</p>
        </div>

        <div class="card">
          <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
            <strong>W = 6, F = 3, P = 0, S = 2</strong>
            <span class="tag-mid">W_out = 2</span>
          </div>
          <p style="font-size:12.5px; color:#475569;">$\\lfloor (6 - 3 + 0)/2 \\rfloor + 1 = \\lfloor 1.5 \\rfloor + 1 = 2$. Bước nhảy $S=2$ thu nhỏ feature map.</p>
        </div>

        <div class="card-blue">
          <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
            <strong>W = 48, F = 3, P = 1, S = 1</strong>
            <span class="tag-good">W_out = 48</span>
          </div>
          <p style="font-size:12.5px; color:#334155;">Dùng trong đồ án <strong>FER2013 ($48\\times 48$)</strong>: giữ nguyên kích thước trước lớp Pooling.</p>
        </div>
      </div>

      <div class="callout">
        <strong>Mẹo nhớ nhanh:</strong> Với kernel $F$ lẻ và $S = 1$, chọn $P = (F - 1)/2$ (<em>Same Padding</em>) sẽ luôn giữ nguyên kích thước không gian.
      </div>
    `
  },
  {
    section: "Phần III · Mạng CNN",
    title: "Hàm kích hoạt phi tuyến: ReLU",
    subtitle: "Đặt ngay sau tích chập để phá tính tuyến tính, giúp mô hình học được đường cong và quan hệ phức tạp.",
    html: `
      <div class="grid-2">
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div class="card-blue" style="text-align:center; padding:10px;">
            $$f(x) = \\max(0, x)$$
          </div>
          <div class="step-row">
            <span class="step-num">1</span>
            <div><strong>Nhanh:</strong> Chỉ so sánh với $0$, tính toán rất rẻ.</div>
          </div>
          <div class="step-row">
            <span class="step-num">2</span>
            <div><strong>Thưa (Sparse):</strong> Nhiều nơ-ron bằng $0$, mạng gọn hơn.</div>
          </div>
          <div class="step-row">
            <span class="step-num green">3</span>
            <div><strong>Hạn chế vanishing gradient:</strong> Đạo hàm bằng $1$ khi $x > 0$, không co nhỏ gradient như Sigmoid.</div>
          </div>
          <div class="step-row">
            <span class="step-num orange">4</span>
            <div><strong>Biến thể:</strong> <em>Leaky ReLU</em>, <em>ELU</em> khắc phục hiện tượng nơ-ron "chết" khi $x < 0$.</div>
          </div>
        </div>

        <div class="card" style="text-align:center;">
          <div style="font-size:13px; font-weight:700; margin-bottom:8px;">Các hàm kích hoạt trên $[-3, 3]$</div>
          <svg viewBox="0 0 380 260" width="100%" style="max-width:370px;">
            <line x1="30" y1="175" x2="350" y2="175" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="190" y1="20" x2="190" y2="240" stroke="#94a3b8" stroke-width="1.5"/>
            <path d="M 40 218 Q 115 215 190 175 L 340 35" fill="none" stroke="#059669" stroke-width="2.2"/>
            <polyline points="40,185 190,175 340,35" fill="none" stroke="#ea580c" stroke-width="2.2" stroke-dasharray="5 3"/>
            <polyline points="40,175 190,175 340,35" fill="none" stroke="#2563eb" stroke-width="3"/>
            <text x="345" y="170" font-size="11" fill="#475569">x</text>
            <text x="198" y="30" font-size="11" fill="#475569">f(x)</text>
            <text x="305" y="55" font-size="11" font-weight="700" fill="#2563eb">y = x</text>
          </svg>
          <div style="display:flex; justify-content:center; gap:16px; font-size:12px; margin-top:4px;">
            <span><i class="dot dot-blue"></i>ReLU</span>
            <span><i class="dot dot-orange"></i>Leaky ReLU</span>
            <span><i class="dot dot-green"></i>ELU</span>
          </div>
        </div>
      </div>
    `
  },
  {
    section: "Phần III · Mạng CNN",
    title: "Lớp gom nhóm (Pooling)",
    subtitle: "Nén chiều không gian của feature map nhưng giữ nguyên số kênh; không có trọng số cần học.",
    html: `
      <div class="grid-2-wide">
        <div class="card">
          <div style="display:flex; align-items:center; justify-content:space-around; flex-wrap:wrap; gap:12px;">
            <div style="text-align:center;">
              <div style="font-size:12px; font-weight:700; margin-bottom:6px;">Đầu vào $4\\times 4$</div>
              <div class="matrix-grid" style="grid-template-columns:repeat(4,1fr);">
                <div class="matrix-cell cell-blue">1</div><div class="matrix-cell cell-blue">3</div><div class="matrix-cell cell-orange">2</div><div class="matrix-cell cell-orange">1</div>
                <div class="matrix-cell cell-blue">2</div><div class="matrix-cell cell-blue">0</div><div class="matrix-cell cell-orange">1</div><div class="matrix-cell cell-orange">4</div>
                <div class="matrix-cell cell-green">5</div><div class="matrix-cell cell-green">2</div><div class="matrix-cell">0</div><div class="matrix-cell">1</div>
                <div class="matrix-cell cell-green">1</div><div class="matrix-cell cell-green">6</div><div class="matrix-cell">3</div><div class="matrix-cell">2</div>
              </div>
            </div>

            <div style="font-size:20px; font-weight:700; color:#64748b;">→</div>

            <div style="display:flex; flex-direction:column; gap:14px;">
              <div style="text-align:center;">
                <div style="font-size:12px; font-weight:700; color:#1e40af; margin-bottom:4px;">Max Pooling $2\\times 2$</div>
                <div class="matrix-grid" style="grid-template-columns:repeat(2,1fr);">
                  <div class="matrix-cell cell-blue">3</div><div class="matrix-cell cell-orange">4</div>
                  <div class="matrix-cell cell-green">6</div><div class="matrix-cell">3</div>
                </div>
                <div style="font-size:11px; color:#64748b; margin-top:2px;">Lấy giá trị lớn nhất</div>
              </div>

              <div style="text-align:center;">
                <div style="font-size:12px; font-weight:700; color:#065f46; margin-bottom:4px;">Average Pooling $2\\times 2$</div>
                <div class="matrix-grid" style="grid-template-columns:repeat(2,1fr);">
                  <div class="matrix-cell cell-blue">1.5</div><div class="matrix-cell cell-orange">2.0</div>
                  <div class="matrix-cell cell-green">3.5</div><div class="matrix-cell">1.5</div>
                </div>
                <div style="font-size:11px; color:#64748b; margin-top:2px;">Lấy trung bình làm mịn</div>
              </div>
            </div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:10px;">
          <div class="card-blue" style="padding:12px 14px;">
            <strong>1. Giảm tham số và chi phí tính toán:</strong> Feature map nhỏ đi một nửa mỗi chiều.
          </div>
          <div class="card" style="padding:12px 14px;">
            <strong>2. Tăng tính bất biến dịch chuyển nhẹ:</strong> Đặc trưng dịch $1$ pixel vẫn ra cùng kết quả.
          </div>
          <div class="card" style="padding:12px 14px;">
            <strong>3. Chống Overfitting:</strong> Ít chi tiết thừa để mạng ghi nhớ.
          </div>
          <div class="card-orange" style="padding:12px 14px;">
            <strong>4. Không có trọng số $W, b$:</strong> Chỉ chọn lọc hoặc tính toán cố định, nên không có gì để cập nhật.
          </div>
        </div>
      </div>
    `
  },
  {
    section: "Phần III · Mạng CNN",
    title: "Lớp kết nối đầy đủ & Luồng dữ liệu tổng quan CNN",
    subtitle: "Đặc trưng cấp cao được duỗi thẳng, kết hợp, rồi đổi thành xác suất cho từng lớp.",
    html: `
      <div class="grid-2">
        <div class="card">
          <h4 style="color:#1e40af; margin-bottom:8px;">Flatten → Dense → Softmax</h4>
          <p style="font-size:13px; color:#334155; margin-bottom:8px;"><strong>Flatten:</strong> Chuyển feature map 3D ($H\\times W\\times C$) thành vector 1D. <strong>Softmax:</strong> Đổi điểm số thô $z_k$ thành phân bố xác suất:</p>
          <div style="text-align:center; margin-bottom:8px;">
            $$p_k = \\frac{e^{z_k}}{\\sum_j e^{z_j}}$$
          </div>
          <svg viewBox="0 0 340 125" width="100%">
            <line x1="40" y1="100" x2="310" y2="100" stroke="#94a3b8"/>
            <rect x="65" y="20" width="50" height="80" rx="4" fill="#2563eb"/>
            <text x="90" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">80%</text>
            <text x="90" y="116" text-anchor="middle" font-size="11">Mèo</text>

            <rect x="150" y="85" width="50" height="15" rx="4" fill="#60a5fa"/>
            <text x="175" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">15%</text>
            <text x="175" y="116" text-anchor="middle" font-size="11">Chó</text>

            <rect x="235" y="95" width="50" height="5" rx="2" fill="#93c5fd"/>
            <text x="260" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">5%</text>
            <text x="260" y="116" text-anchor="middle" font-size="11">Xe</text>
          </svg>
        </div>

        <div class="card">
          <h4 style="color:#065f46; margin-bottom:8px;">Luồng dữ liệu mạng FER2013 ($48\\times 48\\times 1$)</h4>
          <div class="card-blue" style="padding:10px 12px; margin-bottom:8px;">
            <strong style="font-size:12.5px; color:#1e40af;">Giai đoạn 1 · Trích xuất đặc trưng $[\\text{Conv} + \\text{ReLU} + \\text{Pool}] \\times N$</strong>
            <p style="font-size:12px; color:#334155; margin-top:3px;">$48\\times 48\\times 1 \\rightarrow 48\\times 48\\times 64 \\rightarrow 24\\times 24\\times 64 \\rightarrow 12\\times 12\\times 128$</p>
          </div>
          <div class="card-green" style="padding:10px 12px; margin-bottom:10px;">
            <strong style="font-size:12.5px; color:#065f46;">Giai đoạn 2 · Phân loại</strong>
            <p style="font-size:12px; color:#334155; margin-top:3px;">$\\text{Flatten (9216)} \\rightarrow \\text{Dense + ReLU (256)} \\rightarrow \\text{Dense (7)} \\rightarrow \\text{Softmax (7 cảm xúc)}$</p>
          </div>
          <div style="font-size:12.5px; color:#475569;">
            <strong>Mỗi nơ-ron nhìn thấy bao nhiêu pixel (Receptive Field)?</strong><br>
            • Lớp đầu (vùng $3\\text{–}4$ px): cạnh, góc.<br>
            • Giữa mạng (vùng $8\\text{–}10$ px): mắt, mũi, miệng.<br>
            • Cuối khối tích chập (vùng $18\\text{–}22$ px): biểu cảm khuôn mặt.
          </div>
        </div>
      </div>
    `
  },

  // ==================== PHẦN IV: NGUYÊN LÝ CƠ BẢN (14 - 18) ====================
  {
    section: "Phần IV · Nguyên lý cơ bản",
    title: "Gradient đi ngược qua cả mạng & Bước đầu từ Loss",
    subtitle: "Thứ tự đi ngược đúng bằng thứ tự tiến đảo lại; với Softmax và Cross-Entropy, gradient rất gọn.",
    html: `
      <div class="card" style="padding:12px 16px; margin-bottom:14px;">
        <div style="font-size:12px; font-weight:700; color:#ea580c; margin-bottom:6px;">DÒNG GRADIENT TỪ ĐẦU RA VỀ ĐẦU VÀO:</div>
        <div style="display:grid; grid-template-columns:repeat(5,1fr); gap:10px; text-align:center;">
          <div class="card-orange" style="padding:8px;"><strong>Loss</strong><br><span style="font-size:12px;">$\\frac{\\partial L}{\\partial \\hat{y}}$</span></div>
          <div class="card-blue" style="padding:8px;"><strong>Dense</strong><br><span style="font-size:12px;">$dX = dY \\cdot W^T$</span></div>
          <div class="card" style="padding:8px;"><strong>Pooling</strong><br><span style="font-size:12px;">Định tuyến vùng</span></div>
          <div class="card-green" style="padding:8px;"><strong>ReLU</strong><br><span style="font-size:12px;">$dY \\odot \\mathbb{I}(x>0)$</span></div>
          <div class="card-blue" style="padding:8px;"><strong>Conv</strong><br><span style="font-size:12px;">Tính $dK, dX$</span></div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card-blue">
          <h4 style="color:#1e40af; margin-bottom:6px;">Bước đầu tiên: Từ Loss đến điểm số ($z_k$)</h4>
          <p style="font-size:13px; color:#334155;">Với Cross-Entropy $L = -\\sum_k y_k \\ln p_k$ và Softmax, gradient theo logits rút gọn thành:</p>
          <div style="background:#fff; padding:8px; border-radius:8px; text-align:center; margin:8px 0;">
            $$\\frac{\\partial L}{\\partial z_k} = p_k - y_k$$
          </div>
          <p style="font-size:12.5px; color:#334155;"><strong>Ví dụ 3 lớp:</strong> $z = [2, 1, 0.1] \\Rightarrow p = [0.66, 0.24, 0.10]$. Nhãn thật $y = [1, 0, 0] \\Rightarrow dz = p - y = [-0.34, 0.24, 0.10]$.</p>
        </div>

        <div class="card" style="text-align:center;">
          <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">Gradient âm ở lớp đúng (kéo lên), dương ở lớp sai (kéo xuống)</div>
          <svg viewBox="0 0 350 175" width="100%">
            <line x1="30" y1="115" x2="320" y2="115" stroke="#64748b" stroke-width="1.2"/>
            <rect x="55" y="65" width="18" height="50" fill="#2563eb"/>
            <rect x="76" y="40" width="18" height="75" fill="#94a3b8"/>
            <rect x="97" y="115" width="18" height="26" fill="#ea580c"/>
            <text x="85" y="158" text-anchor="middle" font-size="11">Lớp 1 (đúng)</text>
            <rect x="155" y="96" width="18" height="19" fill="#2563eb"/>
            <rect x="197" y="96" width="18" height="19" fill="#ea580c"/>
            <text x="185" y="158" text-anchor="middle" font-size="11">Lớp 2</text>
            <rect x="245" y="107" width="18" height="8" fill="#2563eb"/>
            <rect x="287" y="107" width="18" height="8" fill="#ea580c"/>
            <text x="275" y="158" text-anchor="middle" font-size="11">Lớp 3</text>
          </svg>
          <div style="display:flex; justify-content:center; gap:12px; font-size:11px;">
            <span><i class="dot dot-blue"></i>p (dự đoán)</span>
            <span><i class="dot" style="background:#94a3b8;"></i>y (nhãn thật)</span>
            <span><i class="dot dot-orange"></i>dz = p − y</span>
          </div>
        </div>
      </div>
    `
  },
  {
    section: "Phần IV · Nguyên lý cơ bản",
    title: "Một đầu vào, nhiều đường: Cộng gradient",
    subtitle: "Một pixel nằm trong nhiều cửa sổ của kernel, nên gradient của nó là tổng của mọi đường dẫn tới loss.",
    html: `
      <div class="grid-2">
        <div style="text-align:center;">
          <img src="images/multi-path.png" alt="Một đầu vào nhiều đường cộng gradient" class="slide-img" style="max-height:310px;" />
          <p style="font-size:12px; color:#64748b; margin-top:6px;">Đường xanh: tác động chiều tiến; tổng tất cả các nhánh cho ra $\\partial L / \\partial x$.</p>
        </div>

        <div style="display:flex; flex-direction:column; gap:12px;">
          <div class="card-orange" style="text-align:center; padding:12px;">
            $$\\frac{\\partial L}{\\partial x} = \\sum_{k} \\frac{\\partial L}{\\partial y_k} \\cdot \\frac{\\partial y_k}{\\partial x}$$
          </div>
          <div class="step-row">
            <span class="step-num orange">1</span>
            <div><strong>Mỗi đường cho một tích:</strong> Nhân upstream gradient $\\frac{\\partial L}{\\partial y_k}$ với đạo hàm cục bộ của nhánh đó $\\frac{\\partial y_k}{\\partial x}$.</div>
          </div>
          <div class="step-row">
            <span class="step-num orange">2</span>
            <div><strong>Tổng tất cả các đường:</strong> Trong giải tích nhiều biến, tổng hợp mọi nhánh đóng góp chính là gradient tổng tại $x$.</div>
          </div>
          <div class="step-row">
            <span class="step-num blue">3</span>
            <div><strong>Trong code:</strong> Ta dùng phép cộng dồn <code>dX[r:r+F, c:c+F] += ...</code> của các cửa sổ chồng nhau về từng pixel.</div>
          </div>
        </div>
      </div>
    `
  },
  {
    section: "Phần IV · Nguyên lý cơ bản",
    title: "Ngược qua Pooling và ReLU",
    subtitle: "Pooling không có trọng số nhưng vẫn định tuyến gradient; ReLU đóng vai trò cổng 0 hoặc 1.",
    html: `
      <div class="grid-2">
        <div class="card">
          <h4 style="color:#1e40af; margin-bottom:8px;">1. Ngược qua Pooling: Max vs. Average</h4>
          <div class="card-blue" style="padding:10px; margin-bottom:10px;">
            <strong>Max Pooling (Định tuyến argmax):</strong> $\\frac{\\partial y}{\\partial x_i} = \\mathbb{I}(x_i = \\max X)$<br>
            <span style="font-size:12.5px;">Ví dụ cửa sổ $\\begin{bmatrix}1 & 3\\\\ 2 & 0\\end{bmatrix}$, max là $3$. Nếu $dL/dy = 0.5 \\Rightarrow dL/dx = \\begin{bmatrix}0 & 0.5\\\\ 0 & 0\\end{bmatrix}$.</span>
          </div>
          <div class="card-green" style="padding:10px; margin-bottom:10px;">
            <strong>Average Pooling (Chia đều):</strong> $\\frac{\\partial y}{\\partial x_i} = \\frac{1}{N}$<br>
            <span style="font-size:12.5px;">Với cửa sổ $2\\times 2$ ($N=4$), $dL/dy = 0.5$ chia đều mỗi ô nhận $0.5 / 4 = 0.125$.</span>
          </div>
          <p style="font-size:12px; color:#475569;">*Trong code, Max Pooling phải nhớ chỉ số <code>argmax</code> lúc tiến để dùng lúc ngược.</p>
        </div>

        <div class="card">
          <h4 style="color:#065f46; margin-bottom:8px;">2. Ngược qua ReLU: Cổng 0 hoặc 1</h4>
          <div style="text-align:center; margin-bottom:8px;">
            $$\\frac{\\partial y}{\\partial x} = \\mathbb{I}(x > 0) = \\begin{cases} 1 & \\text{nếu } x > 0 \\\\ 0 & \\text{nếu } x \\le 0 \\end{cases}$$
          </div>
          <table class="clean-table" style="margin-bottom:10px; text-align:center;">
            <tr><th>$x$</th><td>$2$</td><td>$-1$</td><td>$0.5$</td><td>$0$</td><td>$-0.2$</td></tr>
            <tr><th>$dL/dy$</th><td>$0.3$</td><td>$0.8$</td><td>$-0.5$</td><td>$0.4$</td><td>$0.9$</td></tr>
            <tr><th>Cổng</th><td><span class="tag-good">1</span></td><td><span class="tag-bad">0</span></td><td><span class="tag-good">1</span></td><td><span class="tag-bad">0</span></td><td><span class="tag-bad">0</span></td></tr>
            <tr><th>$dL/dx$</th><td><strong>$0.3$</strong></td><td><strong>$0$</strong></td><td><strong>$-0.5$</strong></td><td><strong>$0$</strong></td><td><strong>$0$</strong></td></tr>
          </table>
          <div class="callout-orange">
            Nếu nơ-ron luôn có $x \\le 0$ ("nơ-ron chết"), gradient bằng $0$ nên trọng số phía trước không được cập nhật.
          </div>
        </div>
      </div>
    `
  },
  {
    section: "Phần IV · Nguyên lý cơ bản",
    title: "Ngược qua tích chập (1): Gradient của Kernel (dK)",
    subtitle: "Một trọng số của kernel được dùng ở mọi vị trí, nên gradient của nó cộng một số hạng cho mỗi vị trí.",
    html: `
      <div class="grid-2">
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div class="card-orange" style="text-align:center; padding:10px;">
            $$\\frac{\\partial L}{\\partial K_{u,v}} = \\sum_{i,j} \\frac{\\partial L}{\\partial Y_{i,j}} \\cdot X_{i+u,\\, j+v}$$
          </div>
          <img src="images/weight-sharing.jpg" alt="Cơ chế chia sẻ trọng số Weight Sharing" class="slide-img" style="max-height:220px;" />
          <p style="font-size:12.5px; color:#475569;"><strong>Cách nhớ:</strong> $dK$ là phép tương quan của ảnh vào $X$ với gradient đầu ra $dY$, trượt đi như một kernel.</p>
        </div>

        <div class="card">
          <h4 style="color:#1e40af; margin-bottom:8px;">Tính từng phần tử $dK$ ($2\\times 2$) từ $X_{3\\times 3}$ và $dY_{2\\times 2}$</h4>
          <p style="font-size:12.5px; color:#475569; margin-bottom:10px;">Cho $X = \\begin{bmatrix}1&2&0\\\\0&1&3\\\\2&1&0\\end{bmatrix}$ và $dY = \\begin{bmatrix}1&2\\\\0&-1\\end{bmatrix}$:</p>
          <div class="grid-4" style="gap:10px;">
            <div class="card-blue" style="padding:10px;">
              <strong>$dK[0,0]$</strong> (vùng góc trên-trái $X$)<br>
              <span style="font-size:12.5px;">$1\\cdot 1 + 2\\cdot 2 + 0\\cdot 0 + (-1)\\cdot 1 = \\mathbf{4}$</span>
            </div>
            <div class="card-blue" style="padding:10px;">
              <strong>$dK[0,1]$</strong> (vùng góc trên-phải $X$)<br>
              <span style="font-size:12.5px;">$1\\cdot 2 + 2\\cdot 0 + 0\\cdot 1 + (-1)\\cdot 3 = \\mathbf{-1}$</span>
            </div>
            <div class="card-blue" style="padding:10px;">
              <strong>$dK[1,0]$</strong> (vùng góc dưới-trái $X$)<br>
              <span style="font-size:12.5px;">$1\\cdot 0 + 2\\cdot 1 + 0\\cdot 2 + (-1)\\cdot 1 = \\mathbf{1}$</span>
            </div>
            <div class="card-blue" style="padding:10px;">
              <strong>$dK[1,1]$</strong> (vùng góc dưới-phải $X$)<br>
              <span style="font-size:12.5px;">$1\\cdot 1 + 2\\cdot 3 + 0\\cdot 1 + (-1)\\cdot 0 = \\mathbf{7}$</span>
            </div>
          </div>
          <div class="card-green" style="text-align:center; margin-top:12px; padding:10px;">
            $$dK = \\begin{bmatrix} 4 & -1 \\\\ 1 & 7 \\end{bmatrix} \\quad \\text{(cùng kích thước } 2\\times 2 \\text{ với } K\\text{)}$$
          </div>
        </div>
      </div>
    `
  },
  {
    section: "Phần IV · Nguyên lý cơ bản",
    title: "Ngược qua tích chập (2): Gradient đầu vào (dX) & Bias",
    subtitle: "Để đẩy lỗi về lớp trước: tích chập đầy đủ của dY với kernel xoay 180°.",
    html: `
      <div class="grid-2">
        <div class="card">
          <h4 style="color:#1e40af; margin-bottom:6px;">1. Gradient theo đầu vào ($dX$)</h4>
          <div style="text-align:center; margin-bottom:8px;">
            $$dX = \\text{full\\_conv}\\big(dY,\\; \\text{rot}_{180}(K)\\big)$$
          </div>
          <div class="step-row" style="margin-bottom:8px; padding:8px 12px;">
            <span class="step-num">1</span>
            <div style="font-size:13px;"><strong>Xoay kernel $180^\\circ$:</strong> Lật theo cả hai chiều hàng và cột.</div>
          </div>
          <div class="step-row" style="margin-bottom:8px; padding:8px 12px;">
            <span class="step-num">2</span>
            <div style="font-size:13px;"><strong>Đệm viền 0 ($F - 1$ ở mỗi phía):</strong> Để các nửa ô ở mép vẫn phủ đủ.</div>
          </div>
          <div class="step-row" style="padding:8px 12px;">
            <span class="step-num orange">3</span>
            <div style="font-size:13px;"><strong>Kết quả đi tiếp về lớp trước:</strong> Trở thành $dY$ cho lớp liền trước.</div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:12px;">
          <div class="card-blue">
            <h4 style="color:#1e40af; margin-bottom:4px;">2. Gradient của Bias ($db$)</h4>
            <div style="text-align:center; margin:6px 0;">
              $$db = \\sum_{i,j} \\frac{\\partial L}{\\partial Y_{i,j}}$$
            </div>
            <p style="font-size:13px; color:#334155;">Bias được cộng vào mọi vị trí đầu ra, nên gradient của nó là tổng tất cả phần tử trên $dY$.</p>
          </div>

          <div class="card-green">
            <h4 style="color:#065f46; margin-bottom:4px;">3. Cập nhật tham số & Bộ tối ưu</h4>
            <div style="text-align:center; margin:6px 0;">
              $$K \\leftarrow K - \\eta\\, dK, \\qquad b \\leftarrow b - \\eta\\, db$$
            </div>
            <p style="font-size:13px; color:#334155;">Thực tế dùng <strong>SGD + Momentum</strong>, <strong>RMSprop</strong> hoặc <strong>Adam / AdamW</strong> để tự điều chỉnh độ lớn bước.</p>
          </div>
        </div>
      </div>
    `
  },

  // ==================== PHẦN V: CNN HỌC NHƯ THẾ NÀO (19 - 20) ====================
  {
    section: "Phần V · CNN học như thế nào",
    title: "CNN học như thế nào: Ba bước",
    subtitle: "Quét hình ảnh bằng các bộ lọc nhỏ, đo sai sót, rồi điều chỉnh tham số bên trong để dự đoán chính xác hơn.",
    html: `
      <div class="grid-3">
        <div class="card-blue">
          <div class="step-num" style="margin-bottom:8px;">1</div>
          <h3 style="font-size:17px; color:#1e40af; margin-bottom:10px;">Quét tìm đặc điểm (Conv)</h3>
          <ul style="font-size:13px; color:#334155; padding-left:16px; display:flex; flex-direction:column; gap:8px;">
            <li><strong>Các khuôn mẫu nhỏ:</strong> Kernel trượt trên ảnh từng pixel một.</li>
            <li><strong>Phép toán:</strong> Nhân giá trị pixel với trọng số kernel rồi cộng lại tạo bản đồ đặc trưng.</li>
            <li><strong>Cấu trúc phân cấp:</strong> Lớp đầu tìm cạnh, đường thẳng; lớp sâu ghép thành mắt hoặc bánh xe.</li>
          </ul>
        </div>

        <div class="card" style="background:#f5f3ff; border-color:#ddd6fe;">
          <div class="step-num" style="background:#7c3aed; margin-bottom:8px;">2</div>
          <h3 style="font-size:17px; color:#5b21b6; margin-bottom:10px;">Đưa ra dự đoán</h3>
          <ul style="font-size:13px; color:#334155; padding-left:16px; display:flex; flex-direction:column; gap:8px;">
            <li><strong>Thu nhỏ dữ liệu:</strong> Lớp Pooling giảm kích thước feature map, giữ phần quan trọng nhất.</li>
            <li><strong>Làm phẳng (Flatten):</strong> Chuyển các bản đồ đặc trưng 2D thành một danh sách số 1D.</li>
            <li><strong>Phân loại:</strong> Lớp kết nối đầy đủ tính điểm số hoặc xác suất cuối cùng.</li>
          </ul>
        </div>

        <div class="card-orange">
          <div class="step-num orange" style="margin-bottom:8px;">3</div>
          <h3 style="font-size:17px; color:#9a3412; margin-bottom:10px;">Học từ sai lầm (Train)</h3>
          <ul style="font-size:13px; color:#334155; padding-left:16px; display:flex; flex-direction:column; gap:8px;">
            <li><strong>Đo sai lệch:</strong> So sánh dự đoán cuối cùng với đáp án đúng bằng hàm mất mát.</li>
            <li><strong>Lan truyền ngược:</strong> Tính xem mỗi trọng số bộ lọc đóng góp bao nhiêu vào lỗi.</li>
            <li><strong>Bộ tối ưu hóa:</strong> Điều chỉnh nhẹ trọng số kernel để lần sau dự đoán tốt hơn.</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    section: "Phần V · CNN học như thế nào",
    title: "Kernel học được gì? Ví dụ trực quan chữ số 8",
    subtitle: "Backprop chỉnh kernel ngẫu nhiên dần đến dạng hữu ích: kernel dọc phản ứng mạnh với thanh dọc.",
    html: `
      <div class="grid-2-wide">
        <div style="text-align:center;">
          <img src="images/digit-8-filters.jpg" alt="Chữ số 8 qua 4 bộ lọc cạnh" class="slide-img" style="max-height:360px;" />
          <p style="font-size:12px; color:#64748b; margin-top:6px;">Ảnh chữ số 8 đi qua 4 bộ lọc: cạnh dọc, cạnh ngang, chéo chính và chéo phụ.</p>
        </div>

        <div style="display:flex; flex-direction:column; gap:12px;">
          <div class="card-blue">
            <h4 style="color:#1e40af; margin-bottom:6px;">Bộ lọc cạnh dọc ($K_{\\text{dọc}}$)</h4>
            <p style="font-size:13px; color:#334155;">Phản ứng mạnh với hai nét dọc của chữ số <strong>8</strong> (giá trị kích hoạt cao màu xanh đậm), gần như không phản ứng với nét ngang.</p>
          </div>
          <div class="card-orange">
            <h4 style="color:#9a3412; margin-bottom:6px;">Bộ lọc cạnh ngang ($K_{\\text{ngang}}$)</h4>
            <p style="font-size:13px; color:#334155;">Bắt rõ ba thanh ngang ở đỉnh, giữa và đáy của chữ số <strong>8</strong>, tạo bản đồ đặc trưng chuyên biệt cho hướng ngang.</p>
          </div>
          <div class="card-green">
            <h4 style="color:#065f46; margin-bottom:6px;">Học tự động từ dữ liệu</h4>
            <p style="font-size:13px; color:#334155;">Không ai viết tay các bộ lọc này; Backpropagation tự điều chỉnh trọng số kernel từ hàm mất mát.</p>
          </div>
        </div>
      </div>
    `
  },

  // ==================== PHẦN VI: VÍ DỤ & CODE (21 - 22) ====================
  {
    section: "Phần VI · Ví dụ tính tay & Code",
    title: "Ví dụ tính tay: Chiều thuận & Chiều ngược trên ma trận 3×3",
    subtitle: "Theo dõi trọn vẹn một bước huấn luyện với đầu vào X (3×3), kernel K (2×2) và tốc độ học η = 0.1.",
    html: `
      <div class="grid-2">
        <div class="card-blue">
          <h4 style="color:#1e40af; margin-bottom:8px;">1. Chiều thuận (Forward Pass)</h4>
          <p style="font-size:12.5px; margin-bottom:8px;">$X = \\begin{bmatrix}1&2&0\\\\0&1&3\\\\2&1&0\\end{bmatrix}, \\; K = \\begin{bmatrix}1&0\\\\0&-1\\end{bmatrix}, \\; b = 0, \\; S = 1$</p>
          <ul style="font-size:12.5px; color:#334155; padding-left:18px; margin-bottom:8px;">
            <li>$Y_{0,0} = 1\\cdot 1 + 1\\cdot(-1) = 0$</li>
            <li>$Y_{0,1} = 2\\cdot 1 + 3\\cdot(-1) = -1$</li>
            <li>$Y_{1,0} = 0\\cdot 1 + 1\\cdot(-1) = -1$</li>
            <li>$Y_{1,1} = 1\\cdot 1 + 0\\cdot(-1) = 1$</li>
          </ul>
          <div style="background:#fff; padding:8px; border-radius:8px; font-size:13px; text-align:center;">
            $Y = \\begin{bmatrix}0 & -1\\\\ -1 & 1\\end{bmatrix} \\xrightarrow{\\text{ReLU}} Z = \\begin{bmatrix}0 & 0\\\\ 0 & 1\\end{bmatrix} \\Rightarrow L = \\sum Z = 1$
          </div>
        </div>

        <div class="card-orange">
          <h4 style="color:#9a3412; margin-bottom:8px;">2. Chiều ngược & Cập nhật ($\\eta = 0.1$)</h4>
          <ul style="font-size:12.5px; color:#334155; padding-left:18px; margin-bottom:8px;">
            <li><strong>Qua ReLU:</strong> $dL/dZ = \\mathbf{1}_{2\\times 2} \\Rightarrow dL/dY = \\begin{bmatrix}0 & 0\\\\ 0 & 1\\end{bmatrix}$ (chỉ $Y_{1,1}>0$).</li>
            <li><strong>Gradient Kernel:</strong> $dK = \\begin{bmatrix}1 & 3\\\\ 1 & 0\\end{bmatrix}$ (từ cửa sổ tại $Y_{1,1}$).</li>
            <li><strong>Gradient Input & Bias:</strong> $dX = \\begin{bmatrix}0&0&0\\\\0&1&0\\\\0&0&-1\\end{bmatrix}, \\; db = 1$.</li>
          </ul>
          <div class="card-green" style="padding:8px; font-size:12.5px; text-align:center;">
            $K_{\\text{new}} = \\begin{bmatrix}0.9 & -0.3\\\\ -0.1 & -1.0\\end{bmatrix}, \\; b_{\\text{new}} = -0.1 \\Rightarrow$ <strong>Loss giảm từ $1 \\rightarrow 0$!</strong>
          </div>
        </div>
      </div>
    `
  },
  {
    section: "Phần VI · Ví dụ tính tay & Code",
    title: "Code chạy được & Kiểm tra Gradient (Gradient Checking)",
    subtitle: "Gradient tính theo công thức trùng khớp với đạo hàm số và hàm mất mát giảm đều qua các vòng huấn luyện.",
    html: `
      <div class="grid-2-wide">
        <div>
          <pre class="code-block">import numpy as np

# Forward & Backward tích chập 2D (stride=1)
def conv_backward(X, K, dY):
    F = K.shape[0]
    dK = np.zeros_like(K, dtype=float)
    dX = np.zeros_like(X, dtype=float)
    for i in range(dY.shape[0]):
        for j in range(dY.shape[1]):
            dK += dY[i, j] * X[i:i+F, j:j+F]
            dX[i:i+F, j:j+F] += dY[i, j] * K
    return dK, dX, np.sum(dY)

# Trong PyTorch thực tế:
# out = model(images)
# loss = criterion(out, labels)
# optimizer.zero_grad()
# loss.backward()   # Tự động tính dK, dX, db
# optimizer.step()  # Cập nhật K <- K - lr * dK</pre>
        </div>

        <div style="display:flex; flex-direction:column; gap:10px;">
          <div class="card-blue" style="padding:11px 14px;">
            <strong style="font-size:13px; color:#1e40af;">Kiểm tra Gradient bằng sai phân hữu hạn:</strong>
            <div style="text-align:center; margin:4px 0; font-size:13px;">
              $$\\frac{\\partial L}{\\partial K_{u,v}} \\approx \\frac{L(K + \\epsilon E_{u,v}) - L(K - \\epsilon E_{u,v})}{2\\epsilon}$$
            </div>
            <span style="font-size:12px; color:#334155;">Sai số tương đối giữa <code>conv_backward</code> và đạo hàm số đạt $< 10^{-8}$.</span>
          </div>

          <div class="card" style="text-align:center; padding:10px;">
            <div style="font-size:12px; font-weight:700; margin-bottom:4px;">Hàm mất mát giảm đều qua các Epoch (FER2013)</div>
            <svg viewBox="0 0 320 135" width="100%">
              <line x1="35" y1="115" x2="300" y2="115" stroke="#94a3b8"/>
              <line x1="35" y1="15" x2="35" y2="115" stroke="#94a3b8"/>
              <path d="M 40 25 Q 110 85 295 102" fill="none" stroke="#2563eb" stroke-width="2.5"/>
              <path d="M 40 32 Q 120 92 295 108" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 3"/>
              <text x="295" y="128" text-anchor="end" font-size="10" fill="#475569">Epoch</text>
              <text x="15" y="22" font-size="10" fill="#475569">Loss</text>
            </svg>
            <div style="font-size:11px; color:#64748b;">Xanh: Train Loss · Cam: Validation Loss</div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== PHẦN VII: VẤN ĐỀ & THỬ THÁCH (23) ====================
  {
    section: "Phần VII · Vấn đề và thử thách",
    title: "Sáu thách thức khi huấn luyện CNN & Giải pháp",
    subtitle: "Những trở ngại phổ biến trong quá trình lan truyền ngược và các kỹ thuật khắc phục tiêu chuẩn.",
    html: `
      <div class="grid-3">
        <div class="card-orange">
          <h4 style="color:#9a3412; margin-bottom:4px;">1. Vanishing & Exploding Gradient</h4>
          <p style="font-size:12.5px; color:#334155; margin-bottom:6px;">Nhân chuỗi đạo hàm qua nhiều lớp khiến gradient tiến về $0$ hoặc bùng nổ ra $\\infty$.</p>
          <span class="tag-good">Giải pháp: ReLU, He init, BatchNorm, ResNet skip, Gradient Clipping</span>
        </div>

        <div class="card">
          <h4 style="color:#0f172a; margin-bottom:4px;">2. Chi phí tính toán lớn</h4>
          <p style="font-size:12.5px; color:#334155; margin-bottom:6px;">Hàng triệu tham số và phép tích chập ở cả chiều thuận lẫn chiều ngược.</p>
          <span class="tag-good">Giải pháp: GPU/TPU, cuDNN, Mixed Precision (FP16)</span>
        </div>

        <div class="card-blue">
          <h4 style="color:#1e40af; margin-bottom:4px;">3. Overfitting (Quá khớp)</h4>
          <p style="font-size:12.5px; color:#334155; margin-bottom:6px;">Mạng ghi nhớ dữ liệu train (Train Acc cao, Test Acc thấp) khi tập dữ liệu nhỏ.</p>
          <span class="tag-good">Giải pháp: Data Augmentation, Dropout, Weight Decay (L2), Early Stopping</span>
        </div>

        <div class="card">
          <h4 style="color:#0f172a; margin-bottom:4px;">4. Chọn Learning Rate ($\\eta$)</h4>
          <p style="font-size:12.5px; color:#334155; margin-bottom:6px;">$\\eta$ quá lớn làm loss dao động không hội tụ; $\\eta$ quá nhỏ khiến huấn luyện rất chậm.</p>
          <span class="tag-good">Giải pháp: Adam / AdamW, Cosine Annealing Scheduler</span>
        </div>

        <div class="card-orange">
          <h4 style="color:#9a3412; margin-bottom:4px;">5. Bộ nhớ VRAM & Feature Map</h4>
          <p style="font-size:12.5px; color:#334155; margin-bottom:6px;">Phải lưu toàn bộ activation trung gian của chiều thuận để tính gradient chiều ngược.</p>
          <span class="tag-good">Giải pháp: Giảm batch size, Gradient Accumulation</span>
        </div>

        <div class="card-green">
          <h4 style="color:#065f46; margin-bottom:4px;">6. Tích lũy Gradient Kernel</h4>
          <p style="font-size:12.5px; color:#334155; margin-bottom:6px;">Cộng dồn đóng góp từ hàng nghìn vị trí cửa sổ trượt dễ chậm nếu dùng vòng lặp lồng nhau.</p>
          <span class="tag-good">Giải pháp: Chuyển đổi ma trận im2col / GEMM</span>
        </div>
      </div>
    `
  },

  // ==================== PHẦN VIII: ỨNG DỤNG THỰC TẾ (24) ====================
  {
    section: "Phần VIII · Ứng dụng thực tế",
    title: "Tám ứng dụng thực tế tiêu biểu của CNN",
    subtitle: "Nhờ Backpropagation tối ưu bộ lọc, CNN trở thành nền tảng của thị giác máy tính hiện đại.",
    html: `
      <div class="grid-4" style="gap:12px;">
        <div class="card-blue" style="padding:11px 14px;">
          <strong>1. Nhận diện & phân loại ảnh:</strong> Phân loại chó/mèo, phương tiện, sản phẩm, ảnh vệ tinh.
        </div>
        <div class="card-blue" style="padding:11px 14px;">
          <strong>2. Nhận diện khuôn mặt:</strong> Trích xuất Face Embedding để mở khóa điện thoại, xác thực danh tính.
        </div>
        <div class="card" style="padding:11px 14px;">
          <strong>3. Xe tự hành & hỗ trợ lái:</strong> Nhận diện làn đường, đèn giao thông, biển báo, người đi bộ.
        </div>
        <div class="card" style="padding:11px 14px;">
          <strong>4. Y tế (công cụ hỗ trợ bác sĩ):</strong> Phát hiện dấu hiệu bất thường trên ảnh X-ray, CT, MRI.
        </div>
        <div class="card" style="padding:11px 14px;">
          <strong>5. Kiểm tra chất lượng nhà máy:</strong> Phát hiện vết nứt, trầy xước, lỗi bề mặt (OK / Defect).
        </div>
        <div class="card" style="padding:11px 14px;">
          <strong>6. Nhận diện chữ (OCR):</strong> Quét tài liệu, đọc biển số xe, hóa đơn, chữ viết tay.
        </div>
        <div class="card-green" style="padding:11px 14px;">
          <strong>7. Object Detection:</strong> Trả lời "có vật gì và nằm ở đâu?" thông qua khung bao (Bounding Box).
        </div>
        <div class="card-green" style="padding:11px 14px;">
          <strong>8. Image Segmentation:</strong> Phân loại ở mức từng pixel (đối tượng vs. nền) cho y tế, xe tự hành.
        </div>
      </div>
    `
  },

  // ==================== PHẦN IX: KẾT LUẬN (25) ====================
  {
    section: "Phần IX · Kết luận",
    title: "Tổng kết: Bốn quy tắc Gradient & Điểm cốt lõi",
    subtitle: "Tóm tắt toàn bộ cơ chế lan truyền ngược trong CNN và các quy tắc đạo hàm cần ghi nhớ.",
    html: `
      <div class="grid-2">
        <div class="card">
          <h4 style="color:#0f172a; margin-bottom:8px;">Bảng tổng kết 4 quy tắc Gradient</h4>
          <table class="clean-table">
            <thead>
              <tr>
                <th>Lớp (Layer)</th>
                <th>Gradient theo tham số</th>
                <th>Gradient theo đầu vào ($dX$)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Convolution</strong></td>
                <td>$dK = \\sum dY \\cdot X_{\\text{dịch}}$; $db = \\sum dY$</td>
                <td>$\\text{full\\_conv}(dY, \\text{rot}_{180}(K))$</td>
              </tr>
              <tr>
                <td><strong>ReLU</strong></td>
                <td>Không có</td>
                <td>$dY \\odot \\mathbb{I}(x > 0)$</td>
              </tr>
              <tr>
                <td><strong>Max Pooling</strong></td>
                <td>Không có</td>
                <td>Dồn toàn bộ về vị trí <code>argmax</code></td>
              </tr>
              <tr>
                <td><strong>Average Pooling</strong></td>
                <td>Không có</td>
                <td>Chia đều $dY / N$ cho từng pixel</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style="display:flex; flex-direction:column; gap:12px;">
          <div class="card-blue">
            <h4 style="color:#1e40af; margin-bottom:6px;">Cơ chế cốt lõi</h4>
            <p style="font-size:13.5px; color:#334155;">Dựa trên quy tắc chuỗi và chia sẻ trọng số, Backpropagation tính đạo hàm chính xác cho từng bộ lọc, biến ma trận khởi tạo ngẫu nhiên thành hệ thống trích xuất đặc trưng thị giác mạnh mẽ.</p>
          </div>
          <div class="card-green">
            <h4 style="color:#065f46; margin-bottom:6px;">Thực tiễn triển khai</h4>
            <p style="font-size:13.5px; color:#334155;">Kết hợp ReLU, Batch Normalization, Residual Connections, Dropout, Data Augmentation và bộ tối ưu Adam/AdamW giúp huấn luyện ổn định các mạng CNN sâu cho thị giác máy tính.</p>
          </div>
        </div>
      </div>
    `
  }
];

const tocGroups = [
  { roman: "I", title: "Tổng quan", indices: [0, 1, 2] },
  { roman: "II", title: "Backpropagation", indices: [3, 4, 5, 6, 7] },
  { roman: "III", title: "Mạng CNN", indices: [8, 9, 10, 11, 12, 13] },
  { roman: "IV", title: "Nguyên lý cơ bản", indices: [14, 15, 16, 17, 18] },
  { roman: "V", title: "CNN học như thế nào", indices: [19, 20] },
  { roman: "VI", title: "Ví dụ tính tay & Code", indices: [21, 22] },
  { roman: "VII", title: "Vấn đề & Thử thách", indices: [23] },
  { roman: "VIII", title: "Ứng dụng thực tế", indices: [24] },
  { roman: "IX", title: "Kết luận", indices: [25] }
];

let currentIdx = 0;
let tocCursor = 0;
let isSlideMode = false;

const tocView = document.getElementById("toc-view");
const slideView = document.getElementById("slide-view");
const tocSectionsEl = document.getElementById("toc-sections");

function renderTOC() {
  tocSectionsEl.innerHTML = tocGroups.map(group => `
    <div class="toc-group">
      <div class="toc-group-header">
        <span class="roman-badge">${group.roman}</span>
        <span class="toc-group-title">${group.title}</span>
      </div>
      <div class="toc-list">
        ${group.indices.map(idx => {
          const s = slides[idx];
          return `
            <div class="toc-item ${idx === tocCursor ? "active" : ""}" onclick="openSlide(${idx})">
              <div class="toc-item-top">
                <span class="toc-item-title">${s.title}</span>
                <span class="toc-item-num">#${idx + 1}</span>
              </div>
              <div class="toc-item-sub">${s.subtitle}</div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `).join("");
}

function openSlide(index) {
  currentIdx = Math.max(0, Math.min(index, slides.length - 1));
  isSlideMode = true;
  tocView.classList.add("hidden");
  slideView.classList.remove("hidden");

  const s = slides[currentIdx];
  document.getElementById("slide-section").textContent = s.section;
  document.getElementById("slide-counter").textContent = `${currentIdx + 1} / ${slides.length}`;
  document.getElementById("slide-body").innerHTML = s.isCover
    ? s.html
    : `<h2>${s.title}</h2><p class="slide-subtitle">${s.subtitle}</p>${s.html}`;

  if (window.renderMathInElement) {
    renderMathInElement(document.getElementById("slide-body"), {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }
  history.replaceState(null, "", `#slide-${currentIdx + 1}`);
}

function showTOC() {
  isSlideMode = false;
  tocCursor = currentIdx;
  slideView.classList.add("hidden");
  tocView.classList.remove("hidden");
  renderTOC();
  history.replaceState(null, "", window.location.pathname);
}

document.getElementById("btn-start").onclick = () => openSlide(0);
document.getElementById("btn-toc").onclick = showTOC;
document.getElementById("btn-prev").onclick = () => openSlide(currentIdx - 1);
document.getElementById("btn-next").onclick = () => openSlide(currentIdx + 1);

document.addEventListener("keydown", (e) => {
  if (!isSlideMode) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      tocCursor = (tocCursor + 1) % slides.length;
      renderTOC();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      tocCursor = (tocCursor - 1 + slides.length) % slides.length;
      renderTOC();
    } else if (e.key === "Enter") {
      e.preventDefault();
      openSlide(tocCursor);
    }
  } else {
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
      e.preventDefault();
      openSlide(currentIdx + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      openSlide(currentIdx - 1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      showTOC();
    }
  }
});

window.addEventListener("DOMContentLoaded", () => {
  renderTOC();
  const match = window.location.hash.match(/^#slide-(\d+)$/);
  if (match) {
    const idx = parseInt(match[1], 10) - 1;
    if (idx >= 0 && idx < slides.length) {
      openSlide(idx);
    }
  }
});
