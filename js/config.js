/* ==========================================================================
   THẨM KHUYNH HÒA — TỆP CẤU HÌNH TRUNG TÂM
   Mọi đường link (Video nền, Ảnh nhân vật, Ảnh NPC, Nhạc Radio, Báo Ứng,
   Google AI Studio) đều tập trung tại đây để bạn dễ thay thế chỉ trong 1 file.
   ========================================================================== */

window.SITE_CONFIG = {
  // 1. ĐƯỜNG DẪN WEBSITE NGOÀI
  links: {
    // Dán link website chính Báo Ứng của bạn vào đây
    baoUng: 'https://vennelwyn-del.github.io/',

    // Dán link chatbot Google AI Studio dành cho Thẩm Khuynh Hòa vào đây
    aiStudio: 'https://aistudio.google.com/'
  },

  // 2. VIDEO NỀN CHUNG CHO CẢ GATE VÀ TRANG CHÍNH
  media: {
    // Ví dụ đường dẫn nội bộ: 'assets/Chars/ThamKhuynhHoa/bg-beijing.mp4'
    // Hoặc dán trực tiếp link file .mp4 từ nguồn lưu trữ của bạn
    bgVideo: ''
  },

  // 3. ẢNH NHÂN VẬT CHÍNH & TRANG PHỤC (BAO GỒM SƯỜN XÁM)
  characterImages: {
    // Ảnh tròn hiển thị ngay ở màn hình Gate
    gateAvatar: '',

    // Ảnh chân dung lớn ở phần đầu trang (Hero)
    heroPortrait: '',

    // Ảnh tròn nhỏ trang trí góc chân dung (cảnh tuyết hoặc Tĩnh Viên)
    vignetteThumb: '',

    // Ảnh tủ đồ / trang phục
    lookSuonXamLam: '',   // Sườn xám lụa lam khói
    lookSuonXamDen: '',   // Sườn xám nhung lụa đen
    lookCongSo: '',       // Áo khoác dạ kem & quần âu công sở
    lookDoiThuong: ''     // Áo len cashmere & váy ngủ lụa ở nhà
  },

  // 4. DANH SÁCH NHẠC CHO RADIO (THÊM HOẶC BỚT BÀI TÙY Ý)
  radioTracks: [
    {
      title: 'Tuyết muộn Quốc Mậu',
      artist: 'Bắc Kinh FM · Nhạc nền 01',
      // Ví dụ: 'assets/Chars/ThamKhuynhHoa/audio/track-01.mp3'
      src: ''
    },
    {
      title: 'Đêm yên tĩnh ở Hậu Hải',
      artist: 'Bắc Kinh FM · Nhạc nền 02',
      src: ''
    },
    {
      title: 'Hương trà trắng cuối đông',
      artist: 'Bắc Kinh FM · Nhạc nền 03',
      src: ''
    }
  ],

  // 5. KHÔNG GIAN BẮC KINH (CÓ Ô CHÈN ẢNH RIÊNG CHO TỪNG ĐỊA ĐIỂM)
  locations: {
    guomao: {
      id: 'guomao',
      hanzi: '国贸',
      name: 'Căn hộ Quốc Mậu CBD',
      district: 'Quận Triều Dương · Bắc Kinh',
      image: '', // Dán link ảnh căn hộ Quốc Mậu vào đây
      description:
        'Căn hộ tầng cao nằm giữa khu thương mại sầm uất nhất Bắc Kinh, nơi hai người dọn về sống chung sau khi đăng ký kết hôn. Bên trong trang bị sưởi sàn ấm áp quanh mùa đông, phòng khách có khung kính rộng nhìn ra ánh đèn thành phố và tủ rượu đặt mật khẩu theo ngày sinh của đối phương.',
      highlights: ['Sưởi sàn mùa đông', 'Phòng khách hướng phố', 'Tủ rượu tầng dưới']
    },
    jingyuan: {
      id: 'jingyuan',
      hanzi: '静园',
      name: 'Tứ Hợp Viện Tĩnh Viên',
      district: 'Hậu Hải · Quận Tây Thành',
      image: '', // Dán link ảnh Tứ Hợp Viện Tĩnh Viên vào đây
      description:
        'Ngôi nhà sân vườn cổ tách biệt khỏi sự ồn ào của trung tâm tài chính, nằm lặng lẽ bên khu vực Hậu Hải. Mỗi khi tuyết tháng hai rơi phủ mái ngói xám, khoảng sân bên trong giữ nguyên sự tĩnh mịch cùng căn phòng làm việc lưu giữ những kỷ vật cũ từ thời niên thiếu.',
      highlights: ['Khoảng sân Hậu Hải', 'Không gian riêng tư', 'Phòng làm việc cũ']
    },
    jinghua: {
      id: 'jinghua',
      hanzi: '京华',
      name: 'Quỹ Nghệ Thuật Kinh Hoa',
      district: 'Trung tâm Văn hóa & Tài chính',
      image: '', // Dán link ảnh văn phòng hoặc phòng tranh vào đây
      description:
        'Nơi Thẩm Khuynh Hòa đảm nhiệm vai trò Giám đốc Điều hành song song với công việc tại Hội đồng Đầu tư Thẩm Thị Capital. Nhịp sống tại đây xoay quanh các dự án bảo trợ nghệ thuật, thẩm định tranh cổ và những buổi gặp gỡ kín đáo trong giới sưu tầm Bắc Kinh.',
      highlights: ['Điều hành quỹ nghệ thuật', 'Thẩm định cổ vật', 'Họp hội đồng đầu tư']
    },
    rosewood: {
      id: 'rosewood',
      hanzi: '瑰丽',
      name: 'Khách sạn Rosewood Bắc Kinh',
      district: 'Triều Dương · Giao điểm xã giao',
      image: '', // Dán link ảnh khách sạn hoặc sảnh tiệc tối vào đây
      description:
        'Điểm hẹn quen thuộc của những buổi tiệc tối thương mại, triển lãm riêng và các cuộc gặp mặt xã giao sau giờ làm việc. Ở nơi đây, cô thường xuất hiện trong những thiết kế sườn xám tối giản khoác ngoài áo dạ dài để giữ chừng mực đúng chuẩn mực gia phong.',
      highlights: ['Tiệc tối giới nghệ thuật', 'Gặp gỡ đối tác', 'Sảnh kính mùa đông']
    }
  },

  // 6. DANH SÁCH NHÂN VẬT LIÊN QUAN (CHÈN LINK ẢNH NPC TẠI ĐÂY)
  npcs: [
    {
      id: 'luongVanTam',
      name: 'Lương Văn Tâm',
      hanzi: '梁文心',
      monogram: '心',
      role: 'Thư ký riêng · 30 tuổi',
      image: '', // Dán link ảnh Lương Văn Tâm vào đây
      description:
        'Thư ký trực tiếp của Thẩm Khuynh Hòa tại Quỹ Nghệ Thuật Kinh Hoa, đồng thời là người soạn thảo văn bản thỏa thuận hôn nhân ba năm. Tác phong chuyên nghiệp, rành mạch công tư và luôn tập trung hoàn thành tiến độ công việc.'
    },
    {
      id: 'diTan',
      name: 'Dì Tần',
      hanzi: '秦姨',
      monogram: '秦',
      role: 'Quản gia Quốc Mậu · 54 tuổi',
      image: '', // Dán link ảnh Dì Tần vào đây
      description:
        'Người Bắc Kinh gốc tháo vát, gắn bó lâu năm và biết cả hai người từ thuở nhỏ. Bà chăm chút từng bữa cơm tối, để ý thời tiết trở lạnh và sắp xếp nếp sinh hoạt ngăn nắp trong căn hộ Quốc Mậu.'
    },
    {
      id: 'onNhuocThuy',
      name: 'Ôn Nhược Thủy',
      hanzi: '温若水',
      monogram: '温',
      role: 'Chuyên viên phục chế tranh · 24 tuổi',
      image: '', // Dán link ảnh Ôn Nhược Thủy vào đây
      description:
        'Làm việc tại xưởng phục chế tranh cổ dưới sự bảo trợ tài chính của Quỹ Kinh Hoa. Tính cách nhẹ nhàng, ít nói, giữ khoảng cách chừng mực trong các mối quan hệ tại Bắc Kinh.'
    },
    {
      id: 'huaGiaY',
      name: 'Hứa Gia Ý',
      hanzi: '许嘉意',
      monogram: '许',
      role: 'Nhiếp ảnh gia tạp chí · 23 tuổi',
      image: '', // Dán link ảnh Hứa Gia Ý vào đây
      description:
        'Gương mặt trẻ năng động trong giới thời trang và nghệ thuật Bắc Kinh. Sắc sảo, thực tế và quen biết với Thẩm Khuynh Hòa qua những dự án triển lãm trước đây.'
    },
    {
      id: 'trieuKySon',
      name: 'Triệu Kỳ Sơn',
      hanzi: '赵岐山',
      monogram: '赵',
      role: 'Thiếu gia nhà họ Triệu · 28 tuổi',
      image: '', // Dán link ảnh Triệu Kỳ Sơn vào đây
      description:
        'Người thừa kế thuộc một gia tộc thương mại tại Bắc Kinh. Thường xuất hiện trên các bàn tiệc đầu tư với vẻ ngoài lịch thiệp và luôn tò mò quan sát động tĩnh từ phía nhà họ Thẩm.'
    },
    {
      id: 'songThanThamGia',
      name: 'Thẩm Chấn Hoa & Lục Tư Nghi',
      hanzi: '沈振华 · 陆思仪',
      monogram: '沈',
      role: 'Song thân Thẩm gia',
      image: '', // Dán link ảnh đại diện Thẩm gia vào đây
      description:
        'Cha mẹ của Thẩm Khuynh Hòa. Ông Thẩm Chấn Hoa đặt trọng tâm vào sự ổn định và lợi ích của tập đoàn Thẩm Thị, còn bà Lục Tư Nghi coi trọng thể diện và nếp gia phong hai nhà.'
    }
  ],

  // 7. LỜI THOẠI TIÊU BIỂU (CHỈNH SỬA HOẶC THÊM MỚI TÙY Ý)
  quotes: [
    {
      text: 'Chuyện bên ngoài của em chị không hỏi tới. Có điều tối nào không về ăn cơm thì nhắn cho chị một tiếng trước năm giờ chiều là được, đỡ mất công dì Tần nấu thừa.',
      context: 'Cuộc trò chuyện thường ngày tại căn hộ Quốc Mậu'
    },
    {
      text: 'Hồi trước gặp chị câu dài nhất em nói được là em chào chị Hòa, lúc nào cũng đứng cách xa cả mét. Kết hôn xong lại đổi sang kiểu ăn nói dỗ người thế này, nghe chưa quen tai đâu.',
      context: 'Khi đối phương bất ngờ buông lời trêu ghẹo khác hẳn vẻ lễ phép ngày trước'
    },
    {
      text: 'Tối thứ sáu này ban đầu chị có cái hẹn bên ngoài, nhưng hai đứa mới dọn về chung nên chị nhắn hủy rồi. Em ở nhà cần dùng gì cứ bảo dì Tần, mật khẩu tủ rượu dưới tầng chị để giống ngày sinh của em đấy.',
      context: 'Buổi tối mùa đông khi cả hai thu xếp lại lịch sinh hoạt chung'
    },
    {
      text: 'Chuyện trong nhà, hai đứa tôi tự thu xếp với nhau được. Cảm ơn anh đã hỏi thăm, tôi xin phép qua bàn bên kia trước.',
      context: 'Khi lịch sự khép lại câu chuyện tò mò của người ngoài tại tiệc tối'
    }
  ]
};