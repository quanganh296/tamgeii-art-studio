/* ==========================================================================
   TÂM ART STUDIO — Structured Content Data
   KPIs: 5 bài sản phẩm | 4 bài tin tức | 1 bài tin tuyển dụng
   ========================================================================== */

window.TAM_ART_DATA = {
  company: {
    name: "Tâm Art Studio",
    legalName: "Công ty TNHH Mỹ Thuật & Sáng Tạo Tâm Art Studio",
    tagline: "Xưởng Tranh Vẽ Fanart & Art Print Độc Bản",
    address: "Tầng 3, 128 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, TP. Hồ Chí Minh",
    email: "contact@tamartstudio.vn",
    phone: "0918 456 789",
    hotlineHref: "tel:0918456789",
    hours: "Thứ 2 – Chủ Nhật | 09:00 – 20:30",
    founded: "2021",
    mapEmbedUrl:
      "https://www.google.com/maps?q=128+Nguyen+Dinh+Chieu,+Quan+1,+Ho+Chi+Minh&output=embed",
    mapDirectUrl:
      "https://www.google.com/maps/search/?api=1&query=128+Nguyen+Dinh+Chieu,+Quan+1,+Ho+Chi+Minh"
  },

  productCategories: [
    { id: "all", name: "Tất cả sản phẩm" },
    { id: "anime", name: "Tranh Fanart Anime" },
    { id: "game", name: "Tranh Fanart Game" },
    { id: "watercolor", name: "Tranh Màu Nước & Truyền Thống" },
    { id: "commission", name: "Tranh Chibi & Commission Theo Yêu Cầu" }
  ],

  /* ==================== 5 BÀI SẢN PHẨM (KPI) ==================== */
  products: [
    {
      id: "sp-01",
      code: "TAS-01",
      edition: "ED. 01/50",
      category: "anime",
      categoryLabel: "Tranh Fanart Anime",
      title: "Kiếm Sĩ Hoa Anh Đào — Sakura Ronin",
      subtitle: "Art Print Giới Hạn trên giấy Hahnemühle Fine Art 310gsm",
      price: 450000,
      priceFormatted: "450.000₫",
      image: "assets/images/sp-01-sakura-ronin.jpg",
      featured: true,
      shortDesc:
        "Bức digital painting giao thoa giữa bút pháp ukiyo-e cổ điển và ánh sáng điện ảnh anime hiện đại, in Giclée đánh số tay giới hạn 50 bản.",
      variants: [
        { label: "Bản in Art Print A3 (30×42cm)", price: 450000, priceText: "450.000₫" },
        { label: "Bản in A3 + Khung gỗ sồi tự nhiên", price: 690000, priceText: "690.000₫" },
        { label: "Bản Collector A2 + Khung bảo tàng", price: 980000, priceText: "980.000₫" }
      ],
      specs: {
        "Chất liệu giấy": "Hahnemühle Photo Rag 310gsm (100% Cotton, không axit)",
        "Công nghệ in": "Giclée 12 màu mực Pigment kháng tia UV trên 50 năm",
        "Kích thước tiêu chuẩn": "A3 (29.7 × 42 cm) / A2 (42 × 59.4 cm)",
        "Phiên bản": "Giới hạn 50 bản toàn quốc — Đánh số & ký tay bằng bút chì",
        "Đóng gói": "Ống cuộn nghệ thuật chống ẩm hoặc hộp gỗ xốp chống sốc"
      },
      articleHtml: `
        <p><strong>“Kiếm Sĩ Hoa Anh Đào — Sakura Ronin”</strong> là tác phẩm mở màn cho bộ sưu tập Xuân – Hạ của Tâm Art Studio. Họa sĩ Minh Tâm dành hơn 38 giờ lên màu bằng cọ dầu kỹ thuật số để tái hiện trọn vẹn khoảnh khắc tĩnh lặng trước hoàng hôn: tà áo haori chàm sẫm đung đưa trong cơn gió anh đào đỏ thắm, phía xa là ánh đèn lồng giấy hắt lên mặt nước mờ sương.</p>
        <h3>Điểm nhấn kỹ thuật & giá trị sưu tầm</h3>
        <p>Thay vì in laser thông thường dễ bệt vùng tối, mỗi bản <em>Sakura Ronin</em> đều được hiệu chỉnh hồ sơ màu ICC riêng biệt và in bằng hệ thống máy Epson SureColor 12 hộp mực Pigment chính hãng. Nhờ vậy, từng lớp chuyển sắc từ chàm đậm đến hồng phấn giữ nguyên độ sâu như khi chiêm ngưỡng trên màn hình hiệu chuẩn màu.</p>
        <ul>
          <li>Mỗi bức tranh đi kèm thẻ <strong>Certificate of Authenticity</strong> dập nổi triện đỏ Tâm Art Studio.</li>
          <li>Lớp giấy bo (mat-board) tiêu chuẩn bảo tàng dày 2mm giúp tách bề mặt tranh khỏi mặt kính, chống bám hơi ẩm.</li>
          <li>Phù hợp treo tại phòng khách hiện đại, góc làm việc sáng tạo hoặc làm quà tặng cho người yêu văn hóa Nhật Bản & anime.</li>
        </ul>
      `
    },
    {
      id: "sp-02",
      code: "TAS-02",
      edition: "ED. 01/40",
      category: "anime",
      categoryLabel: "Tranh Fanart Anime",
      title: "Hồ Ly Đêm Neon — Cyber Kitsune 2099",
      subtitle: "Tranh Canvas căng khung gỗ thông phong cách Cyberpunk",
      price: 680000,
      priceFormatted: "680.000₫",
      image: "assets/images/sp-02-cyber-kitsune.jpg",
      featured: true,
      shortDesc:
        "Sắc neon lam điện và đỏ son rực rỡ phản chiếu trên mái nhà thành phố mưa đêm — điểm nhấn thị giác cực chất cho góc gaming và phòng sáng tạo.",
      variants: [
        { label: "Art Print A3 giấy Lustre bóng mờ", price: 480000, priceText: "480.000₫" },
        { label: "Canvas căng khung gỗ 40×60cm", price: 680000, priceText: "680.000₫" },
        { label: "Canvas khung nổi đen 50×70cm", price: 920000, priceText: "920.000₫" }
      ],
      specs: {
        "Chất liệu": "Vải Canvas Cotton 380gsm phủ lớp chống trầy & chống nước",
        "Khung căng": "Gỗ thông New Zealand sấy khô chống cong vênh",
        "Độ tương phản": "Dải màu rộng AdobeRGB giữ trọn độ rực đèn Neon",
        "Phụ kiện kèm theo": "Bộ đinh 3 chân không khoan tường + thước thủy mini",
        "Bảo hành màu sắc": "Đổi mới trong 5 năm nếu phai màu"
      },
      articleHtml: `
        <p><strong>“Hồ Ly Đêm Neon — Cyber Kitsune 2099”</strong> kết hợp biểu tượng mặt nạ hồ ly truyền thống với mỹ học viễn tưởng Cyberpunk. Độ tương phản cao giữa lớp áo techwear tối màu, ánh sáng lam điện và những vệt mưa phản chiếu mang lại chiều sâu thị giác ấn tượng ngay cả trong không gian ánh sáng thấp.</p>
        <h3>Hoàn hảo cho không gian Gaming & Studio</h3>
        <p>Bề mặt vải canvas dệt mịn có lớp phủ mờ chống lóa dưới ánh đèn LED RGB, giúp tranh không bị chói bóng khi đặt cạnh màn hình máy tính hay đèn hắt tường. Từng đường nét ánh sáng được xử lý tăng cường sắc độ để bức tranh thực sự “bật sáng” trong phòng.</p>
        <ul>
          <li>Tặng kèm bộ móc treo thông minh — lắp đặt dễ dàng trong 3 phút mà không cần khoan tường.</li>
          <li>Vệ sinh đơn giản bằng khăn mềm khô hoặc chổi lông phủi bụi.</li>
          <li>Hỗ trợ đặt in kích thước lớn theo mảng tường thực tế của khách hàng.</li>
        </ul>
      `
    },
    {
      id: "sp-03",
      code: "TAS-03",
      edition: "COLLECTOR 01/30",
      category: "game",
      categoryLabel: "Tranh Fanart Game",
      title: "Pháp Sư Tinh Tú — Astral Celestial Mage",
      subtitle: "Tranh khổ lớn Collector ép nhũ vàng thủ công",
      price: 950000,
      priceFormatted: "950.000₫",
      image: "assets/images/sp-03-astral-mage.jpg",
      featured: true,
      shortDesc:
        "Lấy cảm hứng từ thế giới game nhập vai giả tưởng kỳ ảo, kết hợp kỹ thuật ép kim nhũ vàng thủ công trên các vòng tinh bàn thiên văn.",
      variants: [
        { label: "Bản Fine Art 40×55cm (Không ép kim)", price: 650000, priceText: "650.000₫" },
        { label: "Bản Collector 50×70cm (Ép nhũ vàng)", price: 950000, priceText: "950.000₫" },
        { label: "Bản Collector + Khung gỗ đen kính chống lóa", price: 1350000, priceText: "1.350.000₫" }
      ],
      specs: {
        "Chất liệu giấy": "Canson Infinity Platine Fibre Rag 310gsm",
        "Kỹ thuật đặc biệt": "Ép kim nhũ vàng 24K thủ công các chòm sao & tinh bàn",
        "Kích thước Collector": "50 × 70 cm (tặng bo khung trắng 4cm)",
        "Phiên bản": "Giới hạn chỉ 30 bản có chữ ký & triện nổi",
        "Thời gian chuẩn bị": "2 – 3 ngày làm việc do công đoạn hoàn thiện thủ công"
      },
      articleHtml: `
        <p>Được sáng tác dành riêng cho cộng đồng yêu thích dòng game Fantasy RPG, <strong>“Pháp Sư Tinh Tú — Astral Celestial Mage”</strong> mở ra khung cảnh vũ trụ huyền ảo với dải tinh vân xanh lam – hổ phách và những vòng thiên cầu cổ xoay quanh nhân vật.</p>
        <h3>Hiệu ứng ánh kim sống động theo góc nhìn</h3>
        <p>Điểm đắt giá nhất của phiên bản Collector nằm ở công đoạn ép nhũ vàng thủ công tại xưởng Tâm Art Studio. Khi ánh nắng hoặc đèn rọi tường chiếu nghiêng, các đường nối chòm sao và hoa văn trên tà áo sẽ ánh lên sắc vàng dịu mắt đầy mê hoặc — điều mà bản in thông thường không thể tạo ra.</p>
        <ul>
          <li>Sử dụng giấy ảnh nghệ thuật Canson Platine nhập khẩu từ Pháp, bề mặt satin ánh ngọc trai sang trọng.</li>
          <li>Kèm hộp cứng nam châm cao cấp, thích hợp làm quà tặng sưu tầm đẳng cấp.</li>
        </ul>
      `
    },
    {
      id: "sp-04",
      code: "TAS-04",
      edition: "ĐỘC BẢN / HANDMADE",
      category: "watercolor",
      categoryLabel: "Tranh Màu Nước & Truyền Thống",
      title: "Linh Hồn Rừng Xanh — Whisper of the Moss Forest",
      subtitle: "Tranh màu nước vẽ tay trên giấy Arches 100% Cotton 300gsm",
      price: 1450000,
      priceFormatted: "1.450.000₫",
      image: "assets/images/sp-04-forest-spirit.jpg",
      featured: false,
      shortDesc:
        "Vẽ tay hoàn toàn bằng màu nước họa sĩ Daniel Smith & Holbein, tái hiện nét dịu dàng trong trẻo của thế giới hoạt hình cổ tích.",
      variants: [
        { label: "Bản in Giclée từ tranh gốc (A3)", price: 420000, priceText: "420.000₫" },
        { label: "Tranh vẽ tay màu nước gốc (A3 + Khung sồi)", price: 1450000, priceText: "1.450.000₫" }
      ],
      specs: {
        "Họa cụ": "Màu nước hạng họa sĩ Daniel Smith & Holbein (bền sáng Lightfast I)",
        "Giấy vẽ": "Arches Cold Press 300gsm 100% Cotton (Pháp)",
        "Phong cách": "Màu nước loang tự nhiên kết hợp gouache tỉa sáng",
        "Đóng khung": "Khung gỗ sồi tự nhiên + kính Acrylic chống tia UV",
        "Chứng nhận": "Tranh gốc duy nhất hoặc bản in scan 1200 DPI trung thực 99%"
      },
      articleHtml: `
        <p><strong>“Linh Hồn Rừng Xanh — Whisper of the Moss Forest”</strong> mang hơi thở bình yên của những bộ phim hoạt hình Nhật Bản kinh điển. Dưới tán rừng rêu phong cổ kính, chú hươu thần trắng muốt nghỉ chân bên chiếc đèn đá phủ rêu trong ánh đom đóm ấm áp.</p>
        <h3>Vẻ đẹp hữu cơ của từng lớp màu nước</h3>
        <p>Khác với nét sắc gọn của tranh kỹ thuật số, tác phẩm giữ nguyên vân giấy cotton nổi tự nhiên và độ loang pigment khoáng chất mềm mại. Khi treo trong phòng ngủ, góc đọc sách hoặc quán cà phê mang phong cách Nhật – Bắc Âu, bức tranh lập tức tạo cảm giác thư thái, chữa lành.</p>
        <ul>
          <li>Phủ lớp xịt bảo vệ Dorland's Wax / UV Varnish chuyên dụng giúp chống ố vàng trong khí hậu nhiệt đới ẩm.</li>
          <li>Khách hàng mua bản gốc nhận kèm video timelapse quá trình họa sĩ vẽ tay tác phẩm.</li>
        </ul>
      `
    },
    {
      id: "sp-05",
      code: "TAS-05",
      edition: "CUSTOM COMMISSION",
      category: "commission",
      categoryLabel: "Tranh Chibi & Commission Theo Yêu Cầu",
      title: "Gói Vẽ Chibi & Fanart Commission Theo Yêu Cầu",
      subtitle: "Thiết kế nhân vật yêu thích hoặc chân dung Anime/Chibi độc quyền",
      price: 390000,
      priceFormatted: "390.000₫",
      image: "assets/images/sp-05-chibi-commission.jpg",
      featured: false,
      shortDesc:
        "Đặt vẽ riêng nhân vật fanart, couple kỷ niệm hay chân dung Chibi dễ thương — giao cả file gốc 300 DPI và tranh đóng khung hoàn chỉnh.",
      variants: [
        { label: "Gói Chibi 1 nhân vật (File + Bản in A4)", price: 390000, priceText: "390.000₫" },
        { label: "Gói Couple / 2 nhân vật + Khung gỗ A4", price: 690000, priceText: "690.000₫" },
        { label: "Gói Full-Illustration Fanart A3 + Khung", price: 1290000, priceText: "1.290.000₫" }
      ],
      specs: {
        "Thời gian hoàn thiện": "3 – 5 ngày làm việc (có gói vẽ nhanh 48h)",
        "Số lần chỉnh sửa": "Miễn phí 3 vòng duyệt phác thảo (Sketch) & chỉnh màu",
        "Định dạng bàn giao": "File PNG/TIFF 300 DPI + Tranh in Fine Art đóng khung",
        "Tùy chọn phong cách": "Chibi đáng yêu / Anime Cel-shading / Semi-realistic",
        "Quà tặng kèm": "Thiệp chúc mừng in đồng bộ + hộp gói quà ruy-băng"
      },
      articleHtml: `
        <p>Bạn muốn sở hữu một bức tranh nhân vật yêu thích trong bối cảnh độc nhất vô nhị, hay biến ảnh chụp người thương thành nhân vật Chibi / Anime làm quà sinh nhật? <strong>Dịch vụ Commission của Tâm Art Studio</strong> đồng hành cùng bạn từ khâu lên ý tưởng cho đến khi cầm trên tay bức tranh đóng khung hoàn chỉnh.</p>
        <h3>Quy trình đặt vẽ minh bạch 4 bước</h3>
        <ol>
          <li><strong>Tiếp nhận ý tưởng:</strong> Gửi mô tả nhân vật, trang phục, tông màu hoặc ảnh tham khảo qua form Liên hệ.</li>
          <li><strong>Duyệt phác thảo (Sketch):</strong> Họa sĩ gửi 2 phương án bố cục sau 24 – 48h để bạn góp ý chỉnh sửa thoải mái.</li>
          <li><strong>Lên màu chi tiết:</strong> Hoàn thiện ánh sáng, biểu cảm và gửi ảnh xem trước chất lượng cao.</li>
          <li><strong>In ấn & Giao hàng:</strong> In trên giấy Fine Art, đóng khung kiểm định và giao tận tay toàn quốc.</li>
        </ol>
      `
    }
  ],

  /* ==================== 4 BÀI TIN TỨC + 1 BÀI TIN TUYỂN DỤNG (KPI) ==================== */
  articles: [
    {
      id: "tt-01",
      type: "news",
      typeLabel: "Tin tức • Sự kiện",
      date: "18/11/2026",
      readTime: "4 phút đọc",
      author: "Ban Biên Tập Tâm Art",
      title: "Triển lãm Fanart 'Sắc Màu Khung Hình 2026' của Tâm Art Studio chính thức khai mạc tại TP.HCM",
      image: "assets/images/news-exhibition.jpg",
      excerpt:
        "Hơn 35 tác phẩm fanart in Giclée khổ lớn và tranh màu nước vẽ tay đã đón tiếp hơn 1.200 khách tham quan trong tuần đầu khai mạc tại Quận 1.",
      contentHtml: `
        <p>Sáng ngày 15/11/2026, không gian trưng bày <strong>“Sắc Màu Khung Hình 2026”</strong> do Tâm Art Studio tổ chức đã chính thức mở cửa đón khách tại Quận 1, TP. Hồ Chí Minh. Đây là sự kiện thường niên quy tụ 12 họa sĩ minh họa trẻ đang hoạt động mạnh mẽ trong cộng đồng sáng tác fanart và mỹ thuật ứng dụng Việt Nam.</p>
        <h3>Trải nghiệm tranh Fanart dưới ánh sáng phòng trưng bày chuẩn bảo tàng</h3>
        <p>Khác với trải nghiệm lướt xem tác phẩm trên màn hình điện thoại, triển lãm mang đến góc nhìn vật lý sống động: khách tham quan có thể chạm mắt vào từng thớ giấy cotton Hahnemühle 310gsm, quan sát hiệu ứng ép nhũ vàng thủ công trên tác phẩm <em>Pháp Sư Tinh Tú</em> và xem trực tiếp bản phác thảo chì nguyên bản của bộ sưu tập <em>Kiếm Sĩ Hoa Anh Đào</em>.</p>
        <blockquote>“Chúng tôi muốn chứng minh rằng tranh fanart không chỉ là những tấm ảnh kỹ thuật số thoáng qua trên mạng xã hội — khi được đầu tư nghiêm túc về hội họa và chất liệu in ấn, đó thực sự là những tác phẩm nghệ thuật xứng đáng được sưu tầm.” — Họa sĩ Nguyễn Minh Tâm, Đồng sáng lập Tâm Art Studio.</blockquote>
        <h3>Hoạt động workshop & ký tặng cuối tuần</h3>
        <ul>
          <li><strong>Thứ Bảy (14:00 – 17:00):</strong> Workshop trải nghiệm vẽ màu nước phong cách anime cùng họa sĩ Lan Phương.</li>
          <li><strong>Chủ Nhật (10:00 – 16:00):</strong> Ký tặng bản in giới hạn (Limited Edition) và tư vấn chọn khung tranh phù hợp nội thất.</li>
          <li><strong>Vé vào cửa:</strong> Hoàn toàn miễn phí cho tất cả độc giả và khách hàng đăng ký trước qua trang Liên hệ.</li>
        </ul>
      `
    },
    {
      id: "tt-02",
      type: "news",
      typeLabel: "Tin tức • Kiến thức",
      date: "10/11/2026",
      readTime: "5 phút đọc",
      author: "Kỹ thuật viên Print Lab",
      title: "Bí quyết bảo quản tranh in Fine Art và tranh màu nước bền màu hơn 30 năm trong khí hậu Việt Nam",
      image: "assets/images/sp-04-forest-spirit.jpg",
      excerpt:
        "Khí hậu nóng ẩm là kẻ thù lớn nhất của giấy cotton và mực nghệ thuật. Áp dụng 5 nguyên tắc đơn giản sau để giữ bức tranh yêu thích luôn rực rỡ như mới.",
      contentHtml: `
        <p>Việt Nam có độ ẩm không khí trung bình từ 75% đến 85%, đặc biệt vào mùa mưa miền Nam hoặc mùa nồm miền Bắc. Nếu không bảo quản đúng cách, tranh giấy thông thường rất dễ bị ố vàng, lượn sóng hoặc mọc nấm mốc ở mặt sau. Dưới đây là 5 kinh nghiệm thực tế từ phòng in Giclée của Tâm Art Studio.</p>
        <h3>1. Luôn chọn giấy không axit (Acid-free) và lớp bo ngăn kính</h3>
        <p>Lớp giấy bo (mat-board) không chỉ tạo chiều sâu thẩm mỹ cho bức tranh mà còn tạo một khoảng hở 2mm ngăn bề mặt mực tiếp xúc trực tiếp với mặt kính — tránh hiện tượng đọng hơi nước làm dính giấy vào kính khi nhiệt độ thay đổi đột ngột.</p>
        <h3>2. Tránh ánh nắng mặt trời chiếu trực tiếp</h3>
        <p>Dù mực Pigment cao cấp có khả năng kháng tia UV lên đến 50 năm trong điều kiện trong nhà, tia cực tím trực tiếp từ cửa sổ hướng Tây vẫn đẩy nhanh quá trình oxy hóa. Hãy ưu tiên treo tranh tại mảng tường có ánh sáng tán xạ dịu hoặc sử dụng kính Acrylic chống UV.</p>
        <h3>3. Kiểm soát khoảng cách với nguồn nhiệt & máy lạnh</h3>
        <ul>
          <li>Không treo tranh ngay phía dưới luồng gió trực tiếp của máy điều hòa để tránh ngưng tụ ẩm.</li>
          <li>Dán 4 nút đệm silicon nhỏ ở 4 góc mặt sau khung để tạo khe thoáng khí giữa ván hậu và tường nhà.</li>
          <li>Khi vệ sinh mặt kính, hãy xịt dung dịch lau kính lên khăn microfiber trước thay vì xịt thẳng lên khung tranh.</li>
        </ul>
      `
    },
    {
      id: "tt-03",
      type: "news",
      typeLabel: "Tin tức • Hậu trường",
      date: "02/11/2026",
      readTime: "4 phút đọc",
      author: "Minh Tâm — Art Director",
      title: "Hậu trường thực hiện bộ sưu tập 'Tinh Tú & Hoa Anh Đào': 120 giờ vẽ tay và căn chỉnh màu Giclée",
      image: "assets/images/sp-01-sakura-ronin.jpg",
      excerpt:
        "Từ những trang phác thảo đầu tiên bằng bút chì đến 7 lần in thử (test proof) trên các dòng giấy châu Âu để tìm ra sắc đỏ anh đào chuẩn nhất.",
      contentHtml: `
        <p>Để một bức tranh fanart rời khỏi bảng vẽ điện tử và hiện diện sắc nét trên tường nhà khách hàng là cả một hành trình tỉ mỉ kéo dài hàng tuần. Trong bài viết hậu trường này, Tâm Art Studio hé lộ quy trình đằng sau hai sản phẩm bán chạy nhất quý IV: <em>Sakura Ronin</em> và <em>Astral Celestial Mage</em>.</p>
        <h3>Giai đoạn 1: Phác thảo bố cục ánh sáng (Thumbnails)</h3>
        <p>Trước khi vẽ chi tiết nhân vật, đội ngũ họa sĩ luôn vẽ ít nhất 6 bản thu nhỏ đen trắng để kiểm tra tương quan sáng – tối. Một bức tranh treo tường tốt cần tạo được ấn tượng bố cục rõ ràng ngay cả khi đứng ngắm ở khoảng cách 3 mét.</p>
        <h3>Giai đoạn 2: 7 lần in thử (Color Proofing)</h3>
        <p>Màn hình máy tính phát sáng theo hệ màu RGB, trong khi giấy in hấp thụ ánh sáng theo hệ mực Pigment. Vì vậy, những vùng sáng rực như cánh hoa anh đào hay tinh vân vàng kim thường bị xỉn nếu in trực tiếp. Đội ngũ Print Lab đã thử nghiệm qua 4 loại giấy nghệ thuật và căn chỉnh từng kênh mực đỏ – vàng qua 7 bản in mẫu cho đến khi đạt được độ trong trẻo hoàn hảo.</p>
        <p>Mỗi bản in đạt chuẩn cuối cùng đều được kiểm tra dưới đèn tiêu chuẩn CRI 98, đánh số thứ tự phiên bản bằng bút chì mềm và đóng dấu triện xác thực của xưởng.</p>
      `
    },
    {
      id: "tt-04",
      type: "news",
      typeLabel: "Tin tức • Xu hướng Decor",
      date: "24/10/2026",
      readTime: "3 phút đọc",
      author: "Quỳnh Anh — Stylist Nội Thất",
      title: "Xu hướng trang trí góc làm việc và phòng gaming bằng tranh Fanart đóng khung gỗ tối giản năm 2026",
      image: "assets/images/sp-02-cyber-kitsune.jpg",
      excerpt:
        "Thay vì dán poster giấy mỏng dễ quăn mép, giới trẻ đang chuyển sang sưu tầm tranh Fanart đóng khung bảo tàng để nâng tầm không gian cá nhân.",
      contentHtml: `
        <p>Nếu như vài năm trước, góc làm việc hay phòng gaming thường gắn liền với những tấm poster giấy mỏng dán bằng băng keo hai mặt, thì năm 2026 đánh dấu sự lên ngôi của phong cách <strong>“Collector Desk Setup”</strong> — kết hợp đam mê anime/game với thẩm mỹ nội thất tinh tế.</p>
        <h3>Cách phối bộ 3 bức tranh (Gallery Wall) cân đối trên bàn làm việc</h3>
        <ul>
          <li><strong>Chọn 1 tác phẩm tâm điểm kích thước lớn (A2 hoặc 50×70cm):</strong> Đặt lệch nhẹ theo tỷ lệ 1/3 phía trên màn hình chính để tạo trục thị giác.</li>
          <li><strong>Đồng nhất chất liệu khung:</strong> Khung gỗ sồi tự nhiên hợp với bàn gỗ sáng màu, tranh màu nước và ánh sáng ấm; khung đen nhám cực hợp với góc gaming LED và tranh Cyberpunk.</li>
          <li><strong>Giữ khoảng cách đều 4 – 5cm giữa các khung:</strong> Giúp tổng thể gọn gàng như một phòng triển lãm thu nhỏ ngay tại nhà.</li>
        </ul>
        <p>Nếu bạn chưa chắc chọn kích thước nào vừa vặn với mảng tường của mình, hãy chụp ảnh góc phòng và gửi qua trang <a href="lien-he.html" style="color:var(--accent-vermilion);font-weight:600;">Liên hệ</a> — đội ngũ stylist của Tâm Art Studio sẽ dựng ảnh phối cảnh minh họa hoàn toàn miễn phí!</p>
      `
    },
    {
      id: "td-01",
      type: "recruitment",
      typeLabel: "Tuyển dụng • Full-time / Freelance",
      date: "22/11/2026",
      readTime: "3 phút đọc",
      author: "Phòng Nhân Sự Tâm Art Studio",
      title: "[Tuyển Dụng] Họa Sĩ Minh Họa Digital Painting / Fanart Artist (Full-time & Freelance)",
      image: "assets/images/sp-05-chibi-commission.jpg",
      salary: "14 – 24 triệu VNĐ/tháng + % doanh thu bản in",
      location: "Quận 1, TP.HCM hoặc Hybrid / Remote",
      deadline: "30/12/2026",
      excerpt:
        "Tâm Art Studio tìm kiếm đồng đội đam mê vẽ Fanart Anime, Game và Chibi cùng xây dựng những bộ sưu tập Art Print chất lượng hàng đầu Việt Nam.",
      contentHtml: `
        <p>Nhằm mở rộng danh mục bộ sưu tập Art Print 2027 và đáp ứng nhu cầu đặt vẽ Commission ngày càng lớn, <strong>Tâm Art Studio</strong> trân trọng mời các bạn họa sĩ trẻ tài năng gia nhập đội ngũ sáng tạo của chúng tôi.</p>
        <h3>1. Mô tả công việc</h3>
        <ul>
          <li>Sáng tác tranh minh họa phong cách Anime, Game Fantasy hoặc Chibi theo định hướng bộ sưu tập theo mùa của Studio.</li>
          <li>Thực hiện các đơn đặt hàng Commission theo yêu cầu khách hàng (từ phác thảo bố cục đến hoàn thiện màu sắc).</li>
          <li>Phối hợp với đội ngũ Print Lab để kiểm duyệt chất lượng màu sắc bản in mẫu trước khi phát hành giới hạn.</li>
          <li>Đóng góp ý tưởng cho các dự án triển lãm, artbook và sự kiện cộng đồng.</li>
        </ul>
        <h3>2. Yêu cầu ứng viên</h3>
        <ul>
          <li>Có <strong>Portfolio</strong> tối thiểu 5 tác phẩm hoàn chỉnh (chấp nhận cả tác phẩm cá nhân / fanart / bài tập mỹ thuật).</li>
          <li>Thành thạo ít nhất một phần mềm vẽ: <strong>Photoshop, Clip Studio Paint hoặc Procreate</strong>; vững kiến thức về giải phẫu nhân vật, ánh sáng và phối màu.</li>
          <li>Đúng tiến độ (deadline), cởi mở khi trao đổi góp ý nghệ thuật và yêu thích văn hóa anime/manga/game.</li>
          <li><em>Điểm cộng:</em> Có khả năng vẽ thêm màu nước truyền thống hoặc thích quay video timelapse quá trình vẽ.</li>
        </ul>
        <h3>3. Quyền lợi & Đãi ngộ</h3>
        <ul>
          <li><strong>Thu nhập hấp dẫn:</strong> 14.000.000 – 24.000.000 VNĐ/tháng (Full-time) + <strong>Thưởng % bản quyền doanh số</strong> trên mỗi bản in giới hạn bán ra.</li>
          <li>Hỗ trợ bảng vẽ màn hình Wacom Cintiq / iPad Pro khi làm việc tại studio và tài trợ chi phí họa cụ hàng quý.</li>
          <li>Môi trường trẻ trung, linh hoạt giờ giấc (Hybrid 2 ngày/tuần), được đứng tên nghệ sĩ chính thức trên mọi ấn phẩm triển lãm.</li>
          <li>Thưởng lễ tết, bảo hiểm đầy đủ và team-building nghệ thuật 2 lần/năm.</li>
        </ul>
      `
    }
  ],

  /* ==================== CỘT TRÁI: BÁO CHÍ NÓI VỀ CHÚNG TÔI ==================== */
  pressMentions: [
    {
      outlet: "RGB.vn",
      date: "11/2026",
      headline: "Tâm Art Studio và hành trình đưa tranh Fanart Việt bước vào không gian phòng trưng bày",
      quote: "“Sự chỉn chu từ khâu chọn giấy cotton Hahnemühle đến cách kể chuyện bằng ánh sáng giúp Tâm Art tạo lối đi riêng.”"
    },
    {
      outlet: "Vietcetera",
      date: "10/2026",
      headline: "Khi Gen Z chi tiền sưu tầm Art Print giới hạn thay cho poster đại trà",
      quote: "“Mô hình xưởng in nghệ thuật kết hợp dịch vụ vẽ Commission của Tâm Art Studio ghi nhận mức tăng trưởng ấn tượng.”"
    },
    {
      outlet: "Designs.vn",
      date: "09/2026",
      headline: "Chiêm ngưỡng bộ sưu tập 'Tinh Tú & Hoa Anh Đào' kết hợp ép kim thủ công",
      quote: "“Hiếm có studio fanart nào tại Việt Nam đầu tư nghiêm túc vào quy trình căn chỉnh màu Giclée 12 màu như Tâm Art.”"
    },
    {
      outlet: "Tạp chí Mỹ Thuật Trẻ",
      date: "08/2026",
      headline: "Điểm hẹn cuối tuần mới của cộng đồng họa sĩ minh họa trẻ tại Quận 1",
      quote: "“Không gian ấm cúng như một hiệu sách nghệ thuật Tokyo thu nhỏ giữa lòng Sài Gòn.”"
    }
  ],

  /* ==================== 1.4 KHÁCH HÀNG NÓI VỀ CHÚNG TÔI ==================== */
  testimonials: [
    {
      name: "Trần Hoàng Minh",
      initials: "HM",
      role: "Nhà sưu tầm Art Print • TP.HCM",
      artwork: "Đã mua: Kiếm Sĩ Hoa Anh Đào (A2 Khung sồi)",
      quote:
        "Mở hộp ra mình thực sự bất ngờ về độ sắc nét và chất giấy cotton dày dặn. Treo bức Sakura Ronin ngay trên bàn làm việc mà bạn bè tới chơi ai cũng tưởng mua từ triển lãm ở Nhật!"
    },
    {
      name: "Nguyễn Thảo Vy",
      initials: "TV",
      role: "Khách đặt vẽ Commission • Hà Nội",
      artwork: "Đã đặt: Gói Couple Chibi + Khung gỗ A4",
      quote:
        "Mình đặt vẽ chibi kỷ niệm 2 năm làm quà sinh nhật người yêu. Họa sĩ phác thảo cực có tâm, sửa chi tiết rất nhanh và đóng gói hộp quà chỉn chu từng chiếc thiệp nhỏ."
    },
    {
      name: "Lê Quốc Bảo",
      initials: "QB",
      role: "Streamer & Game Designer • Đà Nẵng",
      artwork: "Đã mua: Hồ Ly Đêm Neon & Pháp Sư Tinh Tú",
      quote:
        "Bản Collector ép nhũ vàng của bức Pháp Sư Tinh Tú ngoài đời đẹp hơn trên ảnh rất nhiều. Khi bật đèn LED góc gaming lên các chòm sao ánh kim cực kỳ cuốn hút."
    }
  ],

  /* ==================== 1.5 ĐỐI TÁC CỦA CHÚNG TÔI ==================== */
  partners: [
    { name: "Hahnemühle", role: "Giấy Fine Art Đức" },
    { name: "Wacom VN", role: "Thiết bị bảng vẽ" },
    { name: "Canson Paper", role: "Giấy mỹ thuật Pháp" },
    { name: "ColorMe Fes", role: "Đối tác triển lãm" },
    { name: "Mộc Khung Atelier", role: "Chế tác khung gỗ" },
    { name: "Saigon Comic", role: "Cộng đồng nghệ thuật" }
  ],

  /* ==================== CỘT PHẢI GIỚI THIỆU: DỰ ÁN NỔI BẬT ==================== */
  featuredProjects: [
    {
      tag: "Triển lãm 2026",
      title: "Sắc Màu Khung Hình — Exhibition Q.1",
      meta: "35 tác phẩm • 1.200+ khách tham quan",
      image: "assets/images/news-exhibition.jpg",
      href: "chi-tiet-tin-tuc.html?id=tt-01"
    },
    {
      tag: "Bộ sưu tập giới hạn",
      title: "Kiếm Sĩ Hoa Anh Đào — ED. 01/50",
      meta: "450.000₫ • Fine Art 310gsm",
      image: "assets/images/sp-01-sakura-ronin.jpg",
      href: "chi-tiet-san-pham.html?id=sp-01"
    },
    {
      tag: "Bản Collector Ép Kim",
      title: "Pháp Sư Tinh Tú — 50×70cm",
      meta: "950.000₫ • Nhũ vàng thủ công",
      image: "assets/images/sp-03-astral-mage.jpg",
      href: "chi-tiet-san-pham.html?id=sp-03"
    },
    {
      tag: "Tranh Gốc Màu Nước",
      title: "Linh Hồn Rừng Xanh — Arches 300gsm",
      meta: "1.450.000₫ • Vẽ tay 100%",
      image: "assets/images/sp-04-forest-spirit.jpg",
      href: "chi-tiet-san-pham.html?id=sp-04"
    }
  ]
};
