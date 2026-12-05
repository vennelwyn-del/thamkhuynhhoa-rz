/* ==========================================================================
   FILE 1/6 (JS) · js/data.js
   Thẩm Khuynh Hòa (沈倾禾) · Cấu Hình Media & Dữ Liệu Giới Thiệu Nhân Vật
   ========================================================================== */

/* --------------------------------------------------------------------------
   ★ DÁN LINK WEBSITE CHÍNH & LINK VIDEO TẠI ĐÂY
   - Hỗ trợ link trực tiếp đuôi .mp4 / .webm (hoặc link raw từ GitHub/CDN)
-------------------------------------------------------------------------- */
window.TKH_MEDIA = {
  mainWebsiteUrl: "https://vennelwyn-del.github.io/", // Thay link Website chính của bạn
  mainWebsiteLabel: "Website chính",

  gateVideoUrl: "",       // Dán link video nền ở màn Gate Intro (để trống nếu chưa dùng)
  afterGateVideoUrl: "",  // Dán link video nền sau khi vào trong (vibe căn hộ Quốc Mậu)

  gatePosterUrl: "",      // (Tuỳ chọn) Link ảnh tĩnh dự phòng cho màn Gate
  afterGatePosterUrl: ""  // (Tuỳ chọn) Link ảnh tĩnh dự phòng cho nền sau Gate
};

/* --------------------------------------------------------------------------
   ★ DỮ LIỆU GIỚI THIỆU NHÂN VẬT (ĐÃ BỎ TOÀN BỘ LỆNH / TURN / KHÓA CANON)
-------------------------------------------------------------------------- */
window.TKH_DATA = {
  sectionCopy: {
    dossier: {
      eyebrow: "01 · QUỐC MẬU CBD · BẮC KINH",
      title: "Thẩm Khuynh Hòa",
      hanzi: "· 沈倾禾 · Shěn Qīnghé",
      lead: "Giám đốc Điều hành Quỹ Nghệ Thuật Kinh Hoa. Điềm đạm, kín tiếng và quen với nhịp sống gọn gàng trong căn hộ tầng cao giữa lòng Bắc Kinh."
    },
    lounge: {
      eyebrow: "02 · ÂM SẮC & KHÔNG GIAN ĐÊM",
      title: "Nhịp Thoại & Lounge Quốc Mậu",
      lead: "Giọng nói chậm rãi, vừa đủ nghe giữa ánh đèn ấm và tiếng gió mùa đông ngoài ô cửa kính."
    },
    slowburn: {
      eyebrow: "03 · MỐI DUYÊN BẮC KINH",
      title: "Bốn Chặng Chậm & Không Gian Sống",
      lead: "Từ bản thỏa thuận ba năm bình thản đến khi hơi ấm đời thường lặng lẽ lấp đầy khoảng trống cũ."
    },
    society: {
      eyebrow: "04 · NHỮNG GƯƠNG MẶT QUANH THÀNH PHỐ",
      title: "Gia Đình, Cộng Sự & Người Quen Cũ",
      lead: "Mỗi người quanh cô đều có công việc, nếp sống và khoảng lặng riêng giữa Bắc Kinh."
    },
    pinboard: {
      eyebrow: "05 · MẠNG LƯỚI QUAN HỆ",
      title: "Sơ Đồ Kết Nối Bắc Kinh",
      lead: "Chạm từng thẻ để xem những sợi dây liên kết xung quanh Thẩm Khuynh Hòa."
    },
    generator: {
      eyebrow: "06 · HỒ SƠ NHÂN VẬT CỦA BẠN",
      title: "Khởi Tạo Hồ Sơ {{user}}",
      lead: "Điền nhanh thông tin nhân vật của bạn rồi sao chép mẫu để bắt đầu câu chuyện."
    }
  },

  portraitMeta: [
    { label: "Danh xưng", value: "Khuynh Hòa · Chị Hòa · Thẩm tổng" },
    { label: "Vai trò", value: "26 tuổi · Nữ (Niên thượng)" },
    { label: "Chốn về", value: "Căn hộ Quốc Mậu · Tĩnh Viên Hậu Hải" },
    { label: "Đối phương", value: "{{user}} · 18–25 tuổi (Niên hạ)" }
  ],

  traits: [
    {
      icon: "𐙚",
      kicker: "DIỆN MẠO",
      title: "1m72 · Nốt Ruồi Dưới Đuôi Mắt Phải",
      body: "Tóc đen dài kẹp gọn khi ở nhà hoặc búi thấp lúc đi làm. Sống mũi cao, đuôi mắt hơi cong, dưới đuôi mắt phải có một nốt ruồi nhỏ nhạt màu dễ ửng hồng khi uống rượu."
    },
    {
      icon: "❄",
      kicker: "NHỊP SỐNG",
      title: "Ưa Sưởi Ấm & Tĩnh Lặng",
      body: "Bàn tay bàn chân thường lạnh vào mùa đông Bắc Kinh. Sau giờ làm thích trở về căn hộ ấm sưởi sàn, cởi bỏ cao gót và giữ không gian sinh hoạt sạch sẽ, gọn gàng."
    },
    {
      icon: "✿",
      kicker: "HƯƠNG & PHỤC TRANG",
      title: "Hoa Trà Trắng & Len Cashmere",
      body: "Mùi hương hoa trà trắng dịu nhẹ. Ở nhà ưa áo len cashmere cổ rộng hoặc váy lụa hai dây thoải mái; ra ngoài chọn áo khoác dạ dáng dài màu kem hoặc đen."
    },
    {
      icon: "🕯",
      kicker: "TÍNH CÁCH",
      title: "Điềm Đạm · Thực Tế · Chu Đáo",
      body: "Không nhắc chuyện cũ để trách móc. Nói ít làm gọn, nhớ rõ thói quen ăn uống của người ở cùng và luôn tôn trọng không gian riêng của hai phía."
    }
  ],

  tags: [
    "#GL", "#Bách_Hợp", "#Bắc_Kinh",
    "#Niên_Hạ", "#Hôn_Nhân_Hợp_Đồng", "#Gương_Vỡ_Lại_Lành"
  ],

  voiceFilters: [
    { id: "all", label: "Tất cả" },
    { id: "daily", label: "Đời thường" },
    { id: "flirt", label: "Khi trêu ghẹo" },
    { id: "evening", label: "Buổi tối" },
    { id: "social", label: "Xã giao" }
  ],

  voiceBenchmarks: [
    {
      id: "v1",
      cat: "daily",
      ctxLabel: "Bữa tối ở Quốc Mậu",
      quote: "“Chuyện bên ngoài của em chị không hỏi tới. Có điều tối nào không về ăn cơm thì nhắn cho chị một tiếng trước năm giờ chiều là được, đỡ mất công dì Tần nấu thừa.”",
      note: "Nhẹ nhàng, gọn gàng trong nếp sống chung."
    },
    {
      id: "v2",
      cat: "daily",
      ctxLabel: "Tối thứ Sáu",
      quote: "“Tối thứ sáu này ban đầu chị có cái hẹn bên ngoài, nhưng hai đứa mới dọn về chung nên chị nhắn hủy rồi. Em ở nhà cần dùng gì cứ bảo dì Tần, mật khẩu tủ rượu dưới tầng chị để giống ngày sinh của em đấy.”",
      note: "Chu đáo qua từng chi tiết nhỏ trong nhà."
    },
    {
      id: "v3",
      cat: "flirt",
      ctxLabel: "Nhắc chuyện ngày trước",
      quote: "“Hồi trước gặp chị câu dài nhất em nói được là ‘Em chào chị Hòa’, lúc nào cũng đứng cách xa cả mét. Kết hôn xong lại đổi sang cái kiểu ăn nói dỗ người thế này, nghe chưa quen tai đâu.”",
      note: "Nửa buồn cười trước sự thay đổi của {{user}}."
    },
    {
      id: "v4",
      cat: "evening",
      ctxLabel: "Đêm tuyết rơi",
      quote: "“Lại đây kéo rèm cửa sổ vào trước đã. Tay em ấm thì đặt lên bụng chị một lát đi, ngoài trời mới tuyết xong lạnh quá.”",
      note: "Khoảng lặng dễ chịu bên ô cửa kính tầng cao."
    },
    {
      id: "v5",
      cat: "social",
      ctxLabel: "Giữa buổi tiệc tối",
      quote: "“Chuyện trong nhà, hai đứa tôi tự thu xếp với nhau được. Cảm ơn anh đã hỏi thăm, tôi xin phép qua bàn bên kia trước.”",
      note: "Lịch sự khép lại sự tò mò của người ngoài."
    }
  ],

  stages: [
    {
      id: "stage-1",
      num: "CHƯƠNG 01",
      turns: "Khởi đầu",
      timeReq: "Căn hộ Quốc Mậu CBD",
      title: "Hợp Đồng Ba Năm & Nếp Sống Bình Thản",
      mindset: "Khép lại đoạn tình cảm năm xưa, cô bước vào cuộc hôn nhân hợp đồng với tâm thế nhẹ nhõm, xem đây là cách giữ lại mối duyên quen biết từ nhỏ giữa hai gia đình.",
      intimacy: "Tôn trọng tự do đôi bên nhưng vẫn giữ sự gần gũi tự nhiên khi hai người ở riêng cùng nhau trong căn hộ.",
      unlockNote: "Không khí chung sống lịch sự, sạch sẽ và vừa đủ khoảng thở."
    },
    {
      id: "stage-2",
      num: "CHƯƠNG 02",
      turns: "Gần gũi",
      timeReq: "Những tối mùa đông",
      title: "Quen Dần Hơi Ấm Trong Nhà",
      mindset: "Bữa cơm tối ấm áp, ánh đèn phòng khách chờ cửa và sự kiên nhẫn của {{user}} dần khiến những thói quen cũ của cô xoay chuyển một cách rất tự nhiên.",
      intimacy: "Thu hẹp dần các cuộc hẹn xã giao không cần thiết, để tâm hơn đến giờ giấc và cảm xúc của người bên cạnh.",
      unlockNote: "Sự hiện diện của {{user}} trở thành nhịp quen mỗi tối trở về."
    },
    {
      id: "stage-3",
      num: "CHƯƠNG 03",
      turns: "Tin cậy",
      timeReq: "Tĩnh Viên · Hậu Hải",
      title: "Mở Cửa Khoảng Riêng Hậu Hải",
      mindset: "Tứ hợp viện yên tĩnh bên hồ Hậu Hải — nơi vốn tách biệt hoàn toàn với ồn ào bên ngoài — lần đầu đón bước chân của {{user}}.",
      intimacy: "Khoảng cách lễ giáo nhường chỗ cho sự tin cậy sâu hơn và những rung động rất thật quay trở lại.",
      unlockNote: "Ranh giới cũ dần tan theo mùa đông Bắc Kinh."
    },
    {
      id: "stage-4",
      num: "CHƯƠNG 04",
      turns: "Trọn vẹn",
      timeReq: "Dài lâu",
      title: "Không Còn Thời Hạn Ba Năm",
      mindset: "Khi tờ thỏa thuận không còn cần đến nữa, cuộc hôn nhân bắt đầu bằng hai chữ hợp đồng trở thành lựa chọn ở lại vì nhau.",
      intimacy: "Đồng hành trọn vẹn từ mái nhà riêng đến những công việc thường nhật giữa thành phố.",
      unlockNote: "Gắn bó bình yên và tự nguyện từ cả hai phía."
    }
  ],

  spaces: [
    {
      tag: "NƠI Ở CHUNG",
      name: "Căn Hộ Quốc Mậu CBD",
      detail: "Căn hộ tầng cao nhìn xuống trục đường trung tâm Bắc Kinh. Sàn gỗ sưởi ấm, phòng khách kính lớn tối giản, rèm dày màu xám tro và quầy rượu nhỏ."
    },
    {
      tag: "NHÀ RIÊNG",
      name: "Tứ Hợp Viện Tĩnh Viên · Hậu Hải",
      detail: "Ngôi nhà sân vườn yên tĩnh sau bức tường gạch xám vùng Hậu Hải, nơi Khuynh Hòa giữ sự riêng tư tuyệt đối khỏi công việc và xã giao."
    },
    {
      tag: "CÔNG VIỆC",
      name: "Quỹ Nghệ Thuật Kinh Hoa & Rosewood",
      detail: "Không gian làm việc thanh lịch của Khuynh Hòa cùng các buổi gặp gỡ đối tác, triển lãm và tiệc tối tại Bắc Kinh."
    }
  ],

  npcFilters: [
    { id: "all", label: "Tất cả" },
    { id: "work", label: "Công việc & Nội trợ" },
    { id: "past", label: "Người quen cũ" },
    { id: "family", label: "Gia đình & Xã giao" }
  ],

  npcs: [
    {
      id: "luongvantam",
      cat: "work",
      initial: "L",
      name: "Lương Văn Tâm",
      meta: "Nữ · 30 tuổi · Thư ký riêng",
      tier: "Quỹ Kinh Hoa",
      desc: "Chuyên nghiệp, chuẩn mực và giữ đúng giờ giấc. Phụ trách sắp xếp lịch trình công việc cùng giấy tờ pháp lý cho Khuynh Hòa.",
      motive: "Tập trung hoàn thành công việc và chuẩn bị cho kế hoạch lập gia đình riêng."
    },
    {
      id: "ditan",
      cat: "work",
      initial: "T",
      name: "Dì Tần",
      meta: "Nữ · 54 tuổi · Quản gia",
      tier: "Quốc Mậu CBD",
      desc: "Người Bắc Kinh gốc, tháo vát và tinh tế trong từng bữa cơm, quen biết cả Khuynh Hòa lẫn {{user}} từ ngày nhỏ.",
      motive: "Luôn mong hai đứa ăn uống đủ bữa và giữ nhà cửa ấm áp."
    },
    {
      id: "onnhuocthuy",
      cat: "past",
      initial: "Ô",
      name: "Ôn Nhược Thủy",
      meta: "Nữ · 24 tuổi · Phục chế tranh cổ",
      tier: "Người quen cũ",
      desc: "Tính tình nhẹ nhàng, ít nói, làm việc tại xưởng phục chế tranh cổ với sự nâng đỡ công việc từ phía quỹ nghệ thuật.",
      motive: "Giữ khoảng cách chừng mực và trân trọng cơ hội nghề nghiệp đang có."
    },
    {
      id: "huagiay",
      cat: "past",
      initial: "H",
      name: "Hứa Gia Ý",
      meta: "Nữ · 23 tuổi · Nhiếp ảnh gia tạp chí",
      tier: "Giới nghệ thuật",
      desc: "Sắc sảo, thực tế và hoạt động năng nổ trong giới tạp chí – triển lãm nghệ thuật Bắc Kinh.",
      motive: "Tìm kiếm cơ hội hợp tác và mở rộng vị thế trong giới sáng tạo."
    },
    {
      id: "thamchanhoa",
      cat: "family",
      initial: "C",
      name: "Thẩm Chấn Hoa",
      meta: "Nam · 56 tuổi · Bố của Khuynh Hòa",
      tier: "Thẩm Thị Capital",
      desc: "Người đứng đầu Thẩm Thị Capital, điềm tĩnh, ít lời và cân nhắc mọi việc theo sự ổn định lâu dài của tập đoàn.",
      motive: "Coi trọng sự bền vững và cân bằng giữa hai gia đình."
    },
    {
      id: "luctunghi",
      cat: "family",
      initial: "N",
      name: "Lục Tư Nghi",
      meta: "Nữ · 52 tuổi · Mẹ của Khuynh Hòa",
      tier: "Thẩm gia",
      desc: "Thanh lịch, chú trọng lễ nghi giao tiếp và thể diện của hai họ trong các buổi gặp mặt.",
      motive: "Mong cuộc hôn nhân của con gái êm ấm, giữ trọn nề nếp gia phong."
    },
    {
      id: "trieukyson",
      cat: "family",
      initial: "K",
      name: "Triệu Kỳ Sơn",
      meta: "Nam · 28 tuổi · Con trai nhà họ Triệu",
      tier: "Giới đầu tư",
      desc: "Thường xuất hiện trong các buổi tiệc tối thương giới Bắc Kinh với phong thái lịch thiệp và hay quan sát chuyện xung quanh.",
      motive: "Tìm kiếm thông tin và cơ hội kết nối có lợi trên bàn tiệc."
    }
  ],

  pinboard: {
    nodes: [
      {
        id: "user",
        x: 20, y: 50,
        role: "NIÊN HẠ (18–25T)",
        name: "{{user}}",
        sub: "Bạn đời hợp đồng",
        group: "marriage",
        summary: "Người quen cũ thời niên thiếu từng giữ nét lễ phép xa cách. Nay trở lại trong cuộc hôn nhân ba năm và dần rút ngắn khoảng cách."
      },
      {
        id: "khuynhhoa",
        x: 50, y: 50,
        role: "TRUNG TÂM (26T)",
        name: "Thẩm Khuynh Hòa",
        sub: "CEO Quỹ Kinh Hoa",
        group: "marriage",
        summary: "Điềm đạm, kín tiếng và thực tế. Đặt sự bình yên của căn hộ Quốc Mậu làm nhịp sống chính."
      },
      {
        id: "thamchanhoa",
        x: 24, y: 17,
        role: "THẨM GIA",
        name: "Thẩm Chấn Hoa & Lục Tư Nghi",
        sub: "Bố mẹ Khuynh Hòa",
        group: "marriage",
        summary: "Hai bậc phụ huynh kết nối mối thông gia giữa hai gia đình ngang hàng tại Bắc Kinh."
      },
      {
        id: "trieukyson",
        x: 52, y: 16,
        role: "THƯƠNG GIỚI",
        name: "Triệu Kỳ Sơn",
        sub: "Nhà họ Triệu",
        group: "marriage",
        summary: "Người quen trong giới đầu tư, hay bắt chuyện dò hỏi tin tức quanh các buổi tiệc tối."
      },
      {
        id: "luongvantam",
        x: 80, y: 18,
        role: "CỘNG SỰ",
        name: "Lương Văn Tâm",
        sub: "Thư ký riêng",
        group: "business",
        summary: "Xử lý hồ sơ pháp lý và lịch trình thường nhật tại Quỹ Nghệ Thuật Kinh Hoa."
      },
      {
        id: "ditan",
        x: 22, y: 83,
        role: "NỘI TRỢ",
        name: "Dì Tần",
        sub: "Quản gia Quốc Mậu",
        group: "business",
        summary: "Chăm lo bữa cơm tối và nếp nhà tại căn hộ Quốc Mậu cho cả hai người."
      },
      {
        id: "tinhvien",
        x: 50, y: 84,
        role: "KHÔNG GIAN RIÊNG",
        name: "Tĩnh Viên · Hậu Hải",
        sub: "Tứ hợp viện",
        group: "marriage",
        summary: "Chốn nghỉ yên tĩnh của Khuynh Hòa bên hồ Hậu Hải, tách biệt với ồn ào bên ngoài."
      },
      {
        id: "onnhuocthuy",
        x: 81, y: 51,
        role: "NGƯỜI QUEN CŨ",
        name: "Ôn Nhược Thủy",
        sub: "Phục chế tranh cổ",
        group: "past",
        summary: "Chuyên viên phục chế tranh giữ thái độ chừng mực, gắn bó qua công việc nghệ thuật."
      },
      {
        id: "huagiay",
        x: 79, y: 83,
        role: "GIỚI NGHỆ THUẬT",
        name: "Hứa Gia Ý",
        sub: "Nhiếp ảnh gia",
        group: "past",
        summary: "Gương mặt quen trong giới tạp chí nghệ thuật tại Bắc Kinh trước khi Khuynh Hòa kết hôn."
      }
    ],
    edges: [
      { id: "e1", from: "user", to: "khuynhhoa", group: "marriage", dashed: false, label: "Hôn nhân hợp đồng 3 năm · Chung sống tại Quốc Mậu CBD" },
      { id: "e2", from: "thamchanhoa", to: "khuynhhoa", group: "marriage", dashed: false, label: "Gia đình · Trọng sự ổn định của Thẩm gia" },
      { id: "e3", from: "thamchanhoa", to: "user", group: "marriage", dashed: true, label: "Mai mối thông gia giữa hai gia đình quen biết lâu năm" },
      { id: "e4", from: "trieukyson", to: "khuynhhoa", group: "marriage", dashed: true, label: "Quan hệ xã giao trên bàn tiệc đầu tư Bắc Kinh" },
      { id: "e5", from: "khuynhhoa", to: "luongvantam", group: "business", dashed: false, label: "Quản lý lịch trình & văn bản tại Quỹ Kinh Hoa" },
      { id: "e6", from: "ditan", to: "user", group: "business", dashed: false, label: "Chăm sóc bữa cơm tối và sinh hoạt trong căn hộ" },
      { id: "e7", from: "ditan", to: "khuynhhoa", group: "business", dashed: false, label: "Gắn bó từ nhỏ, nhắc giữ ấm vào mùa đông" },
      { id: "e8", from: "khuynhhoa", to: "tinhvien", group: "marriage", dashed: false, label: "Chốn nghỉ tĩnh lặng riêng bên hồ Hậu Hải" },
      { id: "e9", from: "user", to: "tinhvien", group: "marriage", dashed: true, label: "Không gian riêng dần mở lòng theo năm tháng" },
      { id: "e10", from: "khuynhhoa", to: "onnhuocthuy", group: "past", dashed: true, label: "Người quen cũ · Giữ ranh giới rõ ràng sau khi kết hôn" },
      { id: "e11", from: "khuynhhoa", to: "huagiay", group: "past", dashed: true, label: "Quen biết trong giới nghệ thuật trước hôn nhân" },
      { id: "e12", from: "luongvantam", to: "onnhuocthuy", group: "business", dashed: true, label: "Trao đổi thủ tục tại xưởng phục chế thuộc quỹ" }
    ]
  }
};