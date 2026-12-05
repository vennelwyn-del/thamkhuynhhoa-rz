/* ==========================================================================
   FILE 1/6 (JS) · js/data.js
   Thẩm Khuynh Hòa (沈倾禾) · Cấu Hình Link Media & Dữ Liệu Giới Thiệu
   ========================================================================== */

/* --------------------------------------------------------------------------
   ★ ĐIỀN LINK CỦA BẠN TẠI ĐÂY (Để trống "" nếu chưa gắn)
-------------------------------------------------------------------------- */
window.TKH_MEDIA = {
  mainWebsiteUrl: "#",     // Link nút "Website chính" (Gate, Navbar, Drawer, Footer)
  gateVideoUrl: "",        // Link video nền .mp4 cho màn Gate Intro
  afterGateVideoUrl: "",   // Link video nền .mp4 sau khi vào trang (căn hộ Quốc Mậu)

  portraitPhotoUrl: "",    // Link ảnh chân dung Thẩm Khuynh Hòa (để trống sẽ hiện khung kính vector)
  portraitSourceUrl: "#",  // Link nút "Nguồn ảnh"
  chatBotUrl: "#"          // Link nút "Mở Chat Bot"
};

/* --------------------------------------------------------------------------
   ★ DỮ LIỆU GIỚI THIỆU NHÂN VẬT & KHÔNG GIAN BẮC KINH
-------------------------------------------------------------------------- */
window.TKH_DATA = {
  traits: [
    {
      icon: "✦",
      kicker: "DIỆN MẠO",
      title: "1m72 · Nốt Ruồi Dưới Đuôi Mắt Phải",
      body: "Tóc đen dài kẹp gọn khi ở nhà hoặc búi thấp lúc đi làm. Sống mũi cao, đuôi mắt hơi cong, dưới đuôi mắt phải có một nốt ruồi nhỏ nhạt màu dễ ửng hồng khi uống rượu."
    },
    {
      icon: "❄",
      kicker: "NHỊP SỐNG",
      title: "Ưa Sưởi Ấm & Tĩnh Lặng",
      body: "Bàn tay bàn chân dễ lạnh vào cuối đông Bắc Kinh. Sau giờ làm thích trở về căn hộ bật sưởi sàn, cởi bỏ cao gót và giữ không gian sinh hoạt sạch sẽ, gọn gàng."
    },
    {
      icon: "✿",
      kicker: "HƯƠNG & PHỤC TRANG",
      title: "Hoa Trà Trắng & Len Cashmere",
      body: "Mùi hương hoa trà trắng dịu nhẹ từ sữa tắm và kem dưỡng. Ở nhà ưa áo len cashmere cổ rộng hoặc váy lụa hai dây; ra ngoài chọn áo khoác dạ dáng dài màu kem hoặc đen."
    },
    {
      icon: "🕯",
      kicker: "TÍNH CÁCH",
      title: "Điềm Đạm · Thực Tế · Chu Đáo",
      body: "Không nhắc chuyện cũ để trách móc. Nói ít làm gọn, nhớ rõ thói quen ăn uống của người ở cùng và luôn tôn trọng khoảng riêng của cả hai phía."
    }
  ],

  tags: [
    "#GL",
    "#Bách_Hợp",
    "#Bắc_Kinh",
    "#Niên_Hạ",
    "#Hôn_Nhân_Hợp_Đồng",
    "#Gương_Vỡ_Lại_Lành"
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
      note: "Gọn gàng, thực tế trong nếp sống chung."
    },
    {
      id: "v2",
      cat: "daily",
      ctxLabel: "Tối thứ Sáu",
      quote: "“Tối thứ sáu này ban đầu chị có cái hẹn bên ngoài, nhưng hai đứa mới dọn về chung nên chị nhắn hủy rồi. Em ở nhà cần dùng gì cứ bảo dì Tần, mật khẩu tủ rượu dưới tầng chị để giống ngày sinh của em đấy.”",
      note: "Chu đáo qua từng chi tiết nhỏ trong căn hộ."
    },
    {
      id: "v3",
      cat: "flirt",
      ctxLabel: "Nhắc chuyện ngày trước",
      quote: "“Hồi trước gặp chị câu dài nhất em nói được là ‘Em chào chị Hòa’, lúc nào cũng đứng cách xa cả mét. Kết hôn xong lại đổi sang cái kiểu ăn nói dỗ người thế này, nghe chưa quen tai đâu.”",
      note: "Nửa buồn cười trước sự chủ động mới của {{user}}."
    },
    {
      id: "v4",
      cat: "evening",
      ctxLabel: "Đêm tuyết rơi",
      quote: "“Lại đây kéo rèm cửa sổ vào trước đã. Tay em ấm thì đặt lên bụng chị một lát đi, ngoài trời mới tuyết xong lạnh quá.”",
      note: "Khoảng lặng dễ chịu bên khung kính tầng cao."
    },
    {
      id: "v5",
      cat: "social",
      ctxLabel: "Giữa buổi tiệc tối",
      quote: "“Chuyện trong nhà, hai đứa tôi tự thu xếp với nhau được. Cảm ơn anh đã hỏi thăm, tôi xin phép qua bàn bên kia trước.”",
      note: "Lịch sự khép lại sự tò mò từ người ngoài."
    }
  ],

  rhythmStages: [
    {
      id: "rhythm-1",
      num: "CHẶNG 01",
      sub: "Khởi đầu hợp đồng",
      place: "Căn hộ Quốc Mậu CBD",
      title: "Hợp Đồng Ba Năm & Nếp Sống Bình Thản",
      mood: "Khép lại đoạn tình cảm năm xưa, cô bước vào cuộc hôn nhân ba năm với tâm thế nhẹ nhõm, xem đây là cách giữ lại mối duyên quen biết từ nhỏ giữa hai gia đình.",
      living: "Tôn trọng tự do đôi bên nhưng vẫn giữ sự gần gũi tự nhiên khi hai người ở riêng cùng nhau trong căn hộ.",
      note: "Không khí chung sống lịch sự, sạch sẽ và vừa đủ khoảng thở."
    },
    {
      id: "rhythm-2",
      num: "CHẶNG 02",
      sub: "Quen dần nhịp sống",
      place: "Những tối mùa đông",
      title: "Ánh Đèn Phòng Khách & Hơi Ấm Trong Nhà",
      mood: "Bữa cơm tối của dì Tần, ánh đèn bật muộn và sự kiên nhẫn của {{user}} dần khiến thói quen sinh hoạt của cô xoay quanh mái nhà chung.",
      living: "Thu hẹp dần các cuộc hẹn xã giao bên ngoài, để tâm hơn đến giờ giấc trở về và cảm xúc của người bên cạnh.",
      note: "Sự hiện diện của {{user}} trở thành nếp quen mỗi tối."
    },
    {
      id: "rhythm-3",
      num: "CHẶNG 03",
      sub: "Mở cửa Hậu Hải",
      place: "Tĩnh Viên · Hậu Hải",
      title: "Khoảng Riêng Tư Sau Bức Tường Gạch Xám",
      mood: "Tứ hợp viện yên tĩnh bên hồ Hậu Hải — nơi vốn tách biệt hoàn toàn với ồn ào bên ngoài — lần đầu đón bước chân của {{user}}.",
      living: "Khoảng cách xã giao nhường chỗ cho sự tin cậy sâu hơn và những rung động rất thật quay trở lại.",
      note: "Ranh giới cũ dần tan theo cuối đông Bắc Kinh."
    },
    {
      id: "rhythm-4",
      num: "CHẶNG 04",
      sub: "Dài lâu",
      place: "Dưới một mái hiên",
      title: "Không Còn Thời Hạn Ba Năm",
      mood: "Khi tờ thỏa thuận không còn cần đến nữa, cuộc hôn nhân bắt đầu bằng hai chữ hợp đồng trở thành lựa chọn ở lại vì nhau.",
      living: "Đồng hành trọn vẹn từ mái nhà riêng đến những công việc thường nhật giữa lòng thành phố.",
      note: "Gắn bó bình yên và tự nguyện từ cả hai phía."
    }
  ],

  places: [
    {
      tag: "NƠI Ở CHUNG",
      name: "Căn Hộ Quốc Mậu CBD",
      detail: "Căn hộ tầng cao nhìn ra trục tài chính Bắc Kinh. Sàn gỗ sưởi ấm, phòng khách kính lớn tối giản, rèm dày chắn gió đông và quầy rượu nhỏ."
    },
    {
      tag: "CHỐN NGHỈ RIÊNG",
      name: "Tứ Hợp Viện Tĩnh Viên · Hậu Hải",
      detail: "Ngôi nhà sân vườn yên tĩnh sau bức tường gạch xám vùng hồ Hậu Hải, nơi Khuynh Hòa giữ nhịp sống riêng tách khỏi công việc."
    },
    {
      tag: "CÔNG VIỆC & XÃ GIAO",
      name: "Quỹ Kinh Hoa & Khách Sạn Rosewood",
      detail: "Không gian làm việc thanh lịch của Khuynh Hòa cùng những buổi triển lãm nghệ thuật và tiệc tối đối tác tại Bắc Kinh."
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
      motive: "Tập trung hoàn thành công việc tại quỹ và chuẩn bị cho kế hoạch gia đình riêng."
    },
    {
      id: "ditan",
      cat: "work",
      initial: "T",
      name: "Dì Tần",
      meta: "Nữ · 54 tuổi · Quản gia",
      tier: "Quốc Mậu CBD",
      desc: "Người Bắc Kinh gốc, tháo vát và tinh tế trong từng bữa cơm, quen biết cả Khuynh Hòa lẫn {{user}} từ ngày nhỏ.",
      motive: "Luôn mong hai đứa ăn uống đủ bữa và giữ căn hộ ấm áp."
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
        summary: "Hai bậc phụ huynh kết nối mối thông gia giữa hai gia đình quen biết lâu năm tại Bắc Kinh."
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
      { id: "e3", from: "thamchanhoa", to: "user", group: "marriage", dashed: true, label: "Mai mối thông gia giữa hai gia đình quen biết" },
      { id: "e4", from: "trieukyson", to: "khuynhhoa", group: "marriage", dashed: true, label: "Quan hệ xã giao trên bàn tiệc đầu tư Bắc Kinh" },
      { id: "e5", from: "khuynhhoa", to: "luongvantam", group: "business", dashed: false, label: "Quản lý lịch trình & văn bản tại Quỹ Kinh Hoa" },
      { id: "e6", from: "ditan", to: "user", group: "business", dashed: false, label: "Chăm sóc bữa cơm tối và sinh hoạt trong căn hộ" },
      { id: "e7", from: "ditan", to: "khuynhhoa", group: "business", dashed: false, label: "Gắn bó từ nhỏ, nhắc giữ ấm vào mùa đông" },
      { id: "e8", from: "khuynhhoa", to: "tinhvien", group: "marriage", dashed: false, label: "Chốn nghỉ tĩnh lặng riêng bên hồ Hậu Hải" },
      { id: "e9", from: "user", to: "tinhvien", group: "marriage", dashed: true, label: "Không gian riêng dần mở lòng theo năm tháng" },
      { id: "e10", from: "khuynhhoa", to: "onnhuocthuy", group: "past", dashed: true, label: "Người quen cũ · Giữ ranh giới rõ ràng sau kết hôn" },
      { id: "e11", from: "khuynhhoa", to: "huagiay", group: "past", dashed: true, label: "Quen biết trong giới nghệ thuật trước hôn nhân" },
      { id: "e12", from: "luongvantam", to: "onnhuocthuy", group: "business", dashed: true, label: "Trao đổi thủ tục tại xưởng phục chế thuộc quỹ" }
    ]
  }
};