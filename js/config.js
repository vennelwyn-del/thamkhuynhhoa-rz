/* ==========================================================================
   THẨM KHUYNH HÒA — TỆP CẤU HÌNH ĐƯỜNG DẪN & DỮ LIỆU TRANG WEB
   Bạn chỉ cần dán link ảnh, video, nhạc, voice và đường dẫn web vào file này.
   ========================================================================== */

window.SITE_CONFIG = {
  // 1. ĐƯỜNG DẪN WEBSITE CHÍNH & CHATBOT
  links: {
    // Link dẫn về website chính Báo Ứng (góc trên bên trái & chân trang)
    baoUng: 'https://vennelwyn-del.github.io/Baoungdoinhau/',

    // Link dẫn đến chatbot trên Google AI Studio (nằm trên ảnh chân dung & mục Hướng dẫn)
    aiStudio: 'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221sapfkXjTTLH9BrRtHawhuVM3tppNK1hc%22%5D,%22action%22:%22open%22,%22userId%22:%22115575746392317824834%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing'
  },

  // 2. VIDEO NỀN (Dùng chung cho cả Gate và giao diện chính)
  media: {
    // Ví dụ: 'assets/Chars/ThamKhuynhHoa/bg.mp4' hoặc link .mp4 trực tiếp (nên dùng H.264/AAC để chạy mượt trên cả iOS lẫn Android)
    bgVideo: 'assets/Chars/ThamKhuynhHoa/bg.mp4',

    // Âm lượng tiếng video nền ở Gate (từ 0.0 đến 1.0 - áp dụng trên thiết bị cho phép chỉnh volume bằng JS)
    bgVideoVolume: 0.75,

    // true: Chỉ phát tiếng video ở Gate, vào trang chính sẽ dịu dần rồi tắt để nhường Radio & Voice
    // false: Giữ tiếng video cả khi vào trang chính (khi Radio không phát)
    bgVideoGateOnly: true
  },

  // 3. ẢNH NHÂN VẬT THẨM KHUYNH HÒA & TRANG PHỤC
  characterImages: {
    // Ảnh tròn tại cổng Gate mở màn
    gateAvatar: 'assets/Chars/ThamKhuynhHoa/chinh.png',

    // Ảnh chân dung chính tại phần Hero (có nút Google AI Studio phía dưới)
    heroPortrait: 'assets/Chars/ThamKhuynhHoa/chinh.png',

    // Ảnh tròn nhỏ trang trí góc phần Hero
    vignetteThumb: 'assets/Chars/ThamKhuynhHoa/chinh.png',

    // Ảnh cho mục Trang phục (Sườn xám, Công sở, Đời thường)
    lookSuonXamLam: 'assets/Chars/ThamKhuynhHoa/03.png',
    lookSuonXamDen: 'assets/Chars/ThamKhuynhHoa/04.png',
    lookCongSo: 'assets/Chars/ThamKhuynhHoa/01.jpg',
    lookDoiThuong: 'assets/Chars/ThamKhuynhHoa/02.png'
  },

  // 4. DANH SÁCH NHẠC RADIO (Điều khiển ở góc trên bên phải)
  radioTracks: [
    {
      title: 'Đêm tuyết Quốc Mậu',
      artist: 'Bắc Kinh FM',
      // Ví dụ: 'assets/Chars/ThamKhuynhHoa/music-01.mp3'
      src: ''
    },
    {
      title: 'Hồ Hậu Hải tĩnh lặng',
      artist: 'Bắc Kinh FM',
      src: ''
    },
    {
      title: 'Hương hoa trà trắng',
      artist: 'Bắc Kinh FM',
      src: ''
    }
  ],

  // 5. VOICE CỦA THẨM KHUYNH HÒA (Mục 柒 · 声韵)
  // Dán link file .mp3 / .wav / .ogg vào trường src của từng câu thoại
  voiceSamples: [
    {
      id: 'voice-01',
      hanzi: '声 · 01',
      context: 'Đời thường',
      title: 'Bữa tối ở Quốc Mậu',
      transcript: 'Chuyện bên ngoài của em chị không hỏi tới. Có điều tối nào không về ăn cơm thì nhắn cho chị một tiếng trước năm giờ chiều là được, đỡ mất công dì Tần nấu thừa.',
      src: 'assets/Chars/ThamKhuynhHoa/voice01.mp3'
    },
    {
      id: 'voice-02',
      hanzi: '声 · 02',
      context: 'Cuối tuần',
      title: 'Mật khẩu tủ rượu',
      transcript: 'Tối thứ sáu này ban đầu chị có cái hẹn bên ngoài, nhưng hai đứa mới dọn về chung nên chị nhắn hủy rồi. Em ở nhà cần dùng gì cứ bảo dì Tần, mật khẩu tủ rượu dưới tầng chị để giống ngày sinh của em đấy.',
      src: 'assets/Chars/ThamKhuynhHoa/voice02.mp3'
    },
    {
      id: 'voice-03',
      hanzi: '声 · 03',
      context: 'Trò chuyện',
      title: 'Khác với năm xưa',
      transcript: 'Hồi trước gặp chị câu dài nhất em nói được là "Em chào chị Hòa", lúc nào cũng đứng cách xa cả mét. Kết hôn xong lại đổi sang cái kiểu ăn nói dỗ người thế này, nghe chưa quen tai đâu.',
      src: 'assets/Chars/ThamKhuynhHoa/voice03.mp3'
    },
    {
      id: 'voice-04',
      hanzi: '声 · 04',
      context: 'Đêm đông',
      title: 'Trước giờ nghỉ',
      transcript: 'Thôi đi, đừng có nhìn chị bằng cái ánh mắt đấy, chị qua cái tuổi nghe hai câu nói ngọt là tưởng thật rồi. Chị vào tắm trước đây, bình nước nóng bật sẵn rồi đấy.',
      src: 'assets/Chars/ThamKhuynhHoa/voice04.mp3'
    },
    {
      id: 'voice-05',
      hanzi: '声 · 05',
      context: 'Xã giao',
      title: 'Trên bàn tiệc',
      transcript: 'Chuyện trong nhà, hai đứa tôi tự thu xếp với nhau được. Cảm ơn anh đã hỏi thăm, tôi xin phép qua bàn bên kia trước.',
      src: 'assets/Chars/ThamKhuynhHoa/voice05.mp3'
    }
  ],

  // 6. KHÔNG GIAN BẮC KINH
  locations: {
    guomao: {
      hanzi: '国贸',
      name: 'Căn hộ Quốc Mậu CBD',
      district: 'Triều Dương · Bắc Kinh',
      image: 'assets/Chars/ThamKhuynhHoa/06.jpg',
      description:
        'Căn hộ tầng cao ấm áp giữa trung tâm thương mại Quốc Mậu, nơi hai người dọn về ở chung sau khi đăng ký kết hôn. Không gian lắp hệ thống sưởi sàn giữ hơi ấm suốt mùa đông, có phòng khách nhìn xuống ánh đèn phố thị và tủ rượu đặt mật khẩu theo ngày sinh của người bạn đời.',
      highlights: ['Hệ thống sưởi sàn', 'Bữa cơm nhà dì Tần', 'Tầm nhìn trung tâm']
    },
    jingyuan: {
      hanzi: '静园',
      name: 'Tứ Hợp Viện Tĩnh Viên',
      district: 'Hậu Hải · Bắc Kinh',
      image: 'assets/Chars/ThamKhuynhHoa/05.jpg',
      description:
        'Ngôi nhà sân vườn cổ yên tĩnh thuộc sở hữu riêng của Thẩm Khuynh Hòa nằm cạnh khu vực Hậu Hải. Sau hàng ngói xám phủ tuyết là khoảng sân tách biệt khỏi sự ồn ào đô thị và căn phòng làm việc riêng lưu giữ những kỷ vật cũ từ thời niên thiếu.',
      highlights: ['Kiến trúc tứ hợp viện', 'Phòng làm việc riêng', 'Tĩnh lặng ven hồ']
    },
    jinghua: {
      hanzi: '京华',
      name: 'Quỹ Nghệ Thuật Kinh Hoa',
      district: 'Trung tâm Nghệ thuật · Bắc Kinh',
      image: 'assets/Chars/ThamKhuynhHoa/07.jpg',
      description:
        'Nơi Thẩm Khuynh Hòa đảm nhiệm vai trò Giám đốc Điều hành song song với vị trí tại Hội đồng Đầu tư Thẩm Thị Capital. Không gian thường xuyên diễn ra các cuộc họp đầu tư, buổi giám định tranh cổ và những cuộc gặp gỡ trong giới mỹ thuật.',
      highlights: ['Triển lãm tranh cổ', 'Thẩm định nghệ thuật', 'Nhịp làm việc chuẩn mực']
    },
    rosewood: {
      hanzi: '瑰丽',
      name: 'Khách sạn Rosewood Bắc Kinh',
      district: 'Khu Triều Dương · Bắc Kinh',
      image: 'assets/Chars/ThamKhuynhHoa/08.jpg',
      description:
        'Địa điểm quen thuộc cho những buổi tiệc tối đầu tư, các cuộc gặp gỡ xã giao và những khoảng dừng chân kín đáo trước khi cuộc hôn nhân hợp đồng ba năm chính thức bắt đầu.',
      highlights: ['Tiệc tối đầu tư', 'Phòng khách riêng tư', 'Giao thiệp thương mại']
    }
  },

  // 7. DANH SÁCH NHÂN VẬT LIÊN QUAN (NPC)
  npcs: [
    {
      id: 'luongVanTam',
      name: 'Lương Văn Tâm',
      hanzi: '梁文心 · 30 tuổi',
      monogram: '梁',
      role: 'Thư ký riêng · Quỹ Kinh Hoa',
      image: '',
      description:
        'Người phụ trách lịch trình, văn bản hành chính và cũng là người trực tiếp soạn thảo bản thỏa thuận hôn nhân ba năm. Tác phong chuyên nghiệp, thực tế và rạch ròi giữa công việc với đời tư.'
    },
    {
      id: 'diTan',
      name: 'Dì Tần',
      hanzi: '秦姨 · 54 tuổi',
      monogram: '秦',
      role: 'Quản gia tại Quốc Mậu',
      image: '',
      description:
        'Người Bắc Kinh gốc, tháo vát và tinh ý, chăm lo từng bữa cơm nóng cũng như nếp sinh hoạt hàng ngày trong căn hộ chung. Dì Tần biết rõ cả Khuynh Hòa lẫn đối phương từ thời còn nhỏ.'
    },
    {
      id: 'onNhuocThuy',
      name: 'Ôn Nhược Thủy',
      hanzi: '温若水 · 24 tuổi',
      monogram: '温',
      role: 'Chuyên viên phục chế tranh',
      image: '',
      description:
        'Gương mặt hiền lành, ít nói làm việc tại xưởng phục chế tranh cổ. Gia cảnh bình thường nên trân trọng các cơ hội công việc và nguồn hỗ trợ trong giới nghệ thuật Bắc Kinh.'
    },
    {
      id: 'huaGiaY',
      name: 'Hứa Gia Ý',
      hanzi: '许嘉意 · 23 tuổi',
      monogram: '许',
      role: 'Nhiếp ảnh gia tạp chí',
      image: '',
      description:
        'Sắc sảo, thực tế và quen thuộc với các buổi triển lãm lẫn sự kiện truyền thông nghệ thuật tại Bắc Kinh. Coi trọng những mối quan hệ mang lại tài nguyên trong nghề.'
    },
    {
      id: 'trieuKySon',
      name: 'Triệu Kỳ Sơn',
      hanzi: '赵岐山 · 28 tuổi',
      monogram: '赵',
      role: 'Thiếu gia nhà họ Triệu',
      image: '',
      description:
        'Gương mặt thường xuất hiện trong các buổi tiệc tối đầu tư tại Bắc Kinh. Bề ngoài luôn giữ nụ cười lịch sự xã giao trên bàn tiệc, quan tâm đến các mối liên kết lợi ích giữa hai gia tộc.'
    },
    {
      id: 'thamGia',
      name: 'Thẩm Chấn Hoa & Lục Tư Nghi',
      hanzi: '沈振华 · 陆思仪',
      monogram: '沈',
      role: 'Song thân Thẩm gia',
      image: '',
      description:
        'Cha mẹ của Thẩm Khuynh Hòa. Ông Thẩm đặt lợi ích của tập đoàn lên hàng đầu, còn bà Lục chú trọng thể diện gia tộc và sự ổn định lâu dài của mối thông gia.'
    }
  ],

  // 8. TRÍCH ĐOẠN LỜI THOẠI
  quotes: [
    {
      text: 'Chuyện bên ngoài của em chị không hỏi tới. Có điều tối nào không về ăn cơm thì nhắn cho chị một tiếng trước năm giờ chiều là được, đỡ mất công dì Tần nấu thừa.',
      context: 'Quốc Mậu · Nhịp sinh hoạt sau khi dọn về chung'
    },
    {
      text: 'Hồi trước gặp chị câu dài nhất em nói được là "Em chào chị Hòa", lúc nào cũng đứng cách xa cả mét. Kết hôn xong lại đổi sang cái kiểu ăn nói dỗ người thế này, nghe chưa quen tai đâu.',
      context: 'Phòng khách · Phản ứng trước sự thay đổi ở hiện tại'
    },
    {
      text: 'Thôi đi, đừng có nhìn chị bằng cái ánh mắt đấy, chị qua cái tuổi nghe hai câu nói ngọt là tưởng thật rồi. Chị vào tắm trước đây, bình nước nóng bật sẵn rồi đấy.',
      context: 'Buổi tối cuối đông · Căn hộ Quốc Mậu'
    },
    {
      text: 'Chuyện trong nhà, hai đứa tôi tự thu xếp với nhau được. Cảm ơn anh đã hỏi thăm, tôi xin phép qua bàn bên kia trước.',
      context: 'Tiệc tối Bắc Kinh · Trước những câu hỏi dò từ bên ngoài'
    }
  ],

  // 9. MẪU HỒ SƠ ĐỊNH DANH HÔN NHÂN SẴN ĐỂ SAO CHÉP (Mục 捌 · 笺注)
  userProfileTemplate: `‿̩͙⊱༒︎༻♱༺༒︎⊰‿̩͙
      
║ 𐙚 HỒ SƠ ĐỊNH DANH HÔN NHÂN 𐙚 ║
      ˚────୨ৎ────ִֶָ

💡 [HƯỚNG DẪN & LƯU Ý TRƯỚC KHI ĐIỀN]:
• Bạn chỉ cần sao chép khung hồ sơ này, điền thông tin vào phần trong ngoặc vuông [...] hoặc ghi [Tự động] rồi gửi lại để bắt đầu Turn 1.

• Mặc định cố định (GL 18+ — Niên Hạ & Hôn Nhân Hợp Đồng):

  ▸ Thẩm Khuynh Hòa ({{char}}): Nữ | 26 tuổi | Mặc định BOT (Thụ).

  ▸ Bạn ({{user}}): Nữ | Mặc định TOP (Công) | BẮT BUỘC từ 18 đến 25 tuổi (Nhỏ hơn Khuynh Hòa từ 1 đến 8 tuổi).

• Bối cảnh cốt lõi (#Gương_Vỡ_Lại_Lành #Tán_Lại_Từ_Đầu):

  ▸ Quá khứ: Hai gia đình từng có gia thế ngang hàng và có ý định mai mối hai bạn. Khuynh Hòa từng đơn phương bạn, nhưng hồi đó bạn chỉ giữ thái độ lịch sự xã giao và đã từ chối lời tỏ tình của cô ấy vào năm bạn 18 tuổi, khiến hai bên cắt đứt liên lạc.

  ▸ Hiện tại: Khuynh Hòa đã buông bỏ chuyện cũ và không còn tình cảm yêu đương năm xưa. Khi gia đình bạn mai mối lại, cô ấy bình thản đồng ý ký Hợp đồng Hôn nhân 3 năm để giữ lại mối liên kết quen biết từ nhỏ. Cô ấy tôn trọng tự do riêng của hai bên, nhưng bất cứ khi nào bạn chủ động gần gũi, cô ấy đều đồng ý và rất thích cảm giác được bạn chăm sóc trên giường.

˚────୨ৎ────ִֶָ

‿̩͙⊱༒︎༻♱༺༒︎⊰‿̩͙
,˚˙✧˖° I. THÔNG TIN CỦA {{USER}} 𓂃 ࣪ ִֶָ🪽་༘࿐

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Họ và tên: [Nhập họ tên nhân vật nữ của bạn]

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tuổi (Bắt buộc từ 18 – 25 tuổi, nhỏ hơn Khuynh Hòa 26 tuổi): [Nhập tuổi]

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Giới tính & Vị trí cố định: Nữ | Mặc định TOP (Công)

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Thân phận & Gia thế hiện tại của bạn (Sau thời gian xa cách):
   [Quá khứ gia đình bạn ngang hàng với Thẩm gia. Còn ở HIỆN TẠI, bạn tùy ý chọn:

   ▸ Gợi ý 1: Gia thế giàu có, quyền lực hơn cả trước kia.
   ▸ Gợi ý 2: Bình bình ngang hàng như cũ.
   ▸ Gợi ý 3: Gia đình sa cơ thất thế, phải nhờ cuộc hôn nhân này làm chỗ dựa.
   ▸ Gợi ý 4: Nghề nghiệp & hoàn cảnh tự chọn khác...]

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Ngoại hình & Mùi hương đặc trưng:

   • Chiều cao & Vóc dáng: [VD: 1m75 cao ráo, ngón tay thon dài...]

   • Đường nét gương mặt: [VD: Ngũ quan thanh tú, ánh mắt sắc sảo hoặc ôn hòa...]

   • Mùi hương cơ thể: [VD: Hương gỗ ấm, bạc hà, nước hoa nhẹ...]

˚────୨ৎ────ִֶָ

,｡‎ꫂ᭪݁｡ II. TÍNH CÁCH HIỆN TẠI & BỐI CẢNH MỞ MÀN ,,🪽་༘

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tính cách hiện tại & Cách bạn đối xử với Khuynh Hòa:
   [VD: Bắt đầu chủ động trêu ghẹo (flirt) khác hẳn vẻ lễ phép hồi nhỏ / Trên giường kiên nhẫn chiều chuộng và chăm sóc cô ấy tỉ mỉ...]

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Lý do thật sự năm xưa bạn từ chối cô ấy & Lý do hiện tại muốn tán lại từ đầu (Khuynh Hòa chưa biết):
   [Điều bạn giấu trong lòng]

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Bối cảnh Mở màn:
   [Nhập thời gian, địa điểm và tình huống mở màn bạn muốn (VD: Buổi tối tại căn hộ Quốc Mậu sau khi hai người dọn về ở chung / Tại bữa cơm hai bên gia đình sau khi vừa đăng ký kết hôn / Đêm tuyết rơi bạn chủ động sang phòng ngủ của cô ấy...) — Hoặc ghi "Tự động khớp theo hồ sơ"]

      ‿̩͙⊱༒︎༻♱༺༒︎⊰‿̩͙`
};