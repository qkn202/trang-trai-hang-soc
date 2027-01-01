// Chữ của việc ở phố: mỗi tiệm một chuyện kể trong năm lần nhờ. Chỉ có chữ; hàng, việc và quà ở viecpho.js. Tệp này chỉ
// tải khi mở bảng.
// ten: tên lần nhờ. chao: lời nhờ. ly: vì sao cần [hàng mang, việc tay, món bếp]. ket: đoạn kết khi xong ba việc.
// chao2, ket2: lần quay lại, khi cả năm lần đã qua một vòng (hàng lúc đó ghép kiểu khác nên không kèm lý do).
// Câu viết dạng [tên, lời] khi trong tiệm có hai người nói. Người không được vẽ thì nói bằng giấy nhắn (giay).
// Vài sợi chỉ nối các lần, sửa một đầu thì nhớ đầu kia: mười hai cái tên trên bàn (bacaychoi 1, 4, 5); mẻ bánh cháy
// cạnh (2, 4); cái bếp hai ghế (keo 3, 5); mái cong và lá thư mười bốn năm (buucuc 2, 3, 5);
// khăn vàng (sach 3, 4, 5); pháo xin lỗi (gion 2, 3, 5); con cú già, bù nhìn, con dê (gievui 1 tới 5).
const F = (l) => ['Fred', l],
  G = (l) => ['George', l];
export const PHO_CHU = {
  bacaychoi: {
    ai: 'Bà Rosmerta',
    giay: 1,
    chuyen: 'Bàn số bảy',
    L: [
      {
        ten: 'Thư đặt bàn không ký tên',
        chao: [
          'Có người gửi cú đặt bàn số bảy, không ký tên, chỉ in một vết đáy cốc.',
          'Bàn đó bác cất trên gác đã lâu. Cháu phụ bác dọn nó xuống nhé?',
        ],
        ly: ['Để bác nhồi lại mẻ bánh cho quen tay', 'Xin ít rơm mới lót sàn gác', 'Cho mấy người khuân bàn'],
        ket: [
          'Bàn xuống tới nơi rồi, què một chân, phải kê tạm quyển thực đơn cũ.',
          'Lau hết bụi thì thấy mười hai cái tên khắc quanh mép gỗ.',
          'Bác không nhớ nổi đứa nào khắc. Mà bác thì nhớ mặt mọi kẻ khắc bậy.',
        ],
        chao2: [
          'Bàn số bảy lại có thư đặt. Lần này họ dặn thêm: nhớ kê cho bằng.',
          'Cái chân què để bác lo, phần còn lại nhờ cháu nhé.',
        ],
        ket2: [
          'Bàn đứng vững rồi, không phải kê gì nữa.',
          'Khách tới, nhìn xuống chân bàn, rồi kêu là nhớ cái tiếng lộc cộc.',
        ],
      },
      {
        ten: 'Thực đơn hai mươi năm trước',
        chao: [
          'Khách bàn số bảy gửi thực đơn tới, toàn món quán bỏ nấu hai mươi năm nay.',
          'Món nào cũng ghi “như cũ”. Bác thì quên mất cũ là thế nào rồi.',
        ],
        ly: [
          'Bánh mì chan sữa nóng, đầu bảng hồi đó',
          'Mấy con lùn đang nghe trộm công thức',
          'Họ dặn rõ: bánh phải cháy cạnh một chút',
        ],
        ket: [
          'Bác nấu hỏng bốn nồi thì tay tự nhớ ra, đầu vẫn chưa nhớ.',
          'Có món bánh cháy cạnh. Năm đó lò hỏng, mẻ nào cũng cháy cạnh.',
          'Vậy là họ từng ăn ở đây đúng mùa lò hỏng. Bác bắt đầu thấy ngờ ngợ.',
        ],
        chao2: [
          'Khách quen xin lại món bánh cháy cạnh. Lò giờ tốt quá, cháy không nổi.',
          'Cháu giúp bác làm hỏng cho khéo nhé.',
        ],
        ket2: [
          'Cháy đúng một bên, đẹp như ngày xưa.',
          'Có ông khách trẻ trả lại vì bánh cháy. Cả bàn số bảy quay ra nhìn ông ấy.',
        ],
      },
      {
        ten: 'Thứ gì kêu cho ra nhịp',
        chao: [
          'Thư thứ ba hỏi quán còn nhạc không. Cây đàn cũ thì mèo đẻ trong đó rồi.',
          'Bác không nỡ đuổi mèo. Mình tìm thứ khác mà gõ vậy.',
        ],
        ly: [
          'Bí rỗng gõ nghe trầm, táo để người gõ ăn',
          'Xem góc sân nào vang tiếng nhất',
          'Uống đi, bác chỉ cần cái thùng rỗng',
        ],
        ket: [
          'Thùng bia úp ngược, gõ giữa thì trầm, gõ mép thì lanh canh.',
          'Bác gõ thử một bài, chân tự dậm đúng chỗ tấm ván lỏng.',
          'Bài đó có mười hai đứa hát, cháu ạ. Bác nhớ ra tiếng rồi, còn thiếu mặt.',
          'Cái thùng thứ hai bác để phần cháu.',
        ],
        chao2: [
          'Đàn mèo lớn cả rồi mà vẫn đòi ngủ trong cây đàn. Bác lại cần thùng gõ.',
          'Bàn số bảy bảo thiếu nhịp thì uống không trôi.',
        ],
        ket2: [
          'Tối qua lũ mèo ngồi cả hàng trên quầy, vẫy đuôi đúng nhịp.',
          'Chỉ con út là lệch. Bác nghi nó học từ ông Flume.',
        ],
      },
      {
        ten: 'Mười hai cái ghế',
        chao: [
          'Khách báo đi mười hai người. Quán có bốn mươi ghế, chẳng cái nào giống cái nào.',
          'Bác muốn chọn cho mỗi cái tên khắc trên bàn một cái ghế hợp với nó.',
        ],
        ly: [
          'Trả công cho người vác ghế',
          'Chụp một tấm, bác học cách kê cho cân',
          'Cho người ngồi thử ghế, thử lâu lắm',
        ],
        ket: [
          'Kê tới cái ghế thứ mười một thì bác nhớ ra cả.',
          'Đêm bão năm ấy tàu đứt đường, mười hai đứa học trò kẹt lại quán.',
          'Chúng ngủ trên bàn, dưới bàn, và ăn sạch mẻ bánh cháy.',
          'Bác bảo bao giờ lớn thì về đây trả bác một bữa thật ồn.',
        ],
        chao2: [
          'Bàn số bảy năm nay thành mười lăm người, vì có ba đứa đã lên chức bố mẹ.',
          'Bác cần thêm ghế thấp, loại ngồi không với tới đồ dễ vỡ.',
        ],
        ket2: [
          'Lũ nhỏ chui cả xuống gầm bàn, bỏ trống ba cái ghế.',
          'Y như bố mẹ chúng hồi đó. Bác trải sẵn chăn dưới ấy rồi.',
        ],
      },
      {
        ten: 'Đêm trăng của bàn số bảy',
        chao: [
          'Đêm nay họ tới, cháu ạ. Bác lau cái cốc này ba lần rồi, nó sạch từ lần đầu.',
          'Nấu giúp bác một bữa ra trò nhé. Mười hai người, ăn khỏe.',
        ],
        ly: [
          'Đúng hai món họ xin đêm bão',
          'Một vạc lớn, ai tới muộn vẫn còn nóng',
          'Mở đầu thôi, hết thì bác rót tiếp',
        ],
        ket: [
          'Họ tới đủ mười hai, vài cái đầu đã bạc, ồn thì vẫn y nguyên.',
          'Họ hỏi còn nợ bác bao nhiêu. Bác bảo nợ một bữa ồn, đêm nay trả đủ rồi.',
          'Khuya về, trên mép bàn có cái tên thứ mười ba. Là tên cháu.',
          'Bác đóng thêm cái bàn y hệt. Cháu bày ngoài sân đi, kẻo bác lại đem cất.',
        ],
        chao2: [
          'Lại tới đêm trăng rồi. Chưa ai gửi thư đặt, nhưng bác cứ kê bàn sẵn.',
          'Có những khách không cần đặt trước, cháu nhỉ.',
        ],
        ket2: [
          'Mưa to, bác tưởng chẳng ai tới. Gần nửa đêm, mười hai cái áo ướt xô cửa vào.',
          'Tàu lại đứt đường. Chưa bao giờ bác mừng vì tàu hỏng tới thế.',
        ],
      },
    ],
  },
  keo: {
    ai: 'Ông Flume',
    giay: 1,
    chuyen: 'Vị thứ bảy',
    L: [
      {
        ten: 'Cái lọ trống',
        chao: [
          'Trên kệ cao nhất có cái lọ trống, bà nhà ông dán nhãn “Vị thứ bảy”.',
          'Sáu vị kia ông bán cả đời. Vị này bà ấy chưa kịp dạy ông.',
        ],
        ly: ['Nền của mọi viên kẹo đấy', 'Khuấy giúp ông, tay ông hay run', 'Để nhớ lại vị thứ sáu là gì đã'],
        ket: [
          'Ông nấu một mẻ thử, bỏ vào lọ. Sáng ra cái lọ lại trống trơn.',
          'Ron thề không phải nó. Mà nó thề lúc miệng đang nhai.',
          'Dưới đáy lọ có dòng chữ nhỏ của bà ấy: “Đừng nấu lúc buồn”.',
        ],
        chao2: [
          'Lọ thứ bảy lại cạn. Dạo này khách cứ hỏi đích danh nó.',
          'Ông nấu một mình thì sai vị. Phải có người đứng cạnh nói chuyện.',
        ],
        ket2: [
          'Mẻ này được, nhờ cháu với Ron cãi nhau suốt xem nên bỏ táo hay lê.',
          'Trong kẹo không có lê. Vậy mà ông nếm thấy.',
        ],
      },
      {
        ten: 'Vị mưa đầu mùa',
        chao: [
          'Hễ mưa là bà ấy cầm thìa ra hiên. Ông cứ tưởng bà ấy rửa thìa.',
          'Hay vị thứ bảy là vị mưa? Mình thử xem.',
        ],
        ly: ['Hai thứ thích ra mưa nhất vườn', 'Ông đứng hứng bằng thìa', 'Cho một ông già vừa dầm mưa'],
        ket: [
          'Kẹo ra màu xanh nhạt, bỏ vào miệng nghe lộp độp.',
          'Ron bảo giống vị tất ướt. Hermione bảo ừ, tất ướt, nhưng mà vui.',
          'Chưa phải vị của bà ấy. Nhưng ông bán hết sạch trong một buổi chiều.',
        ],
        chao2: [
          'Trời hanh cả tuần, kẹo mưa thôi lộp độp, chỉ còn lách tách.',
          'Cho ông xin trận mưa mới. Mưa để lâu nó cũng khô.',
        ],
        ket2: [
          'Mẻ mới lộp độp to tới mức khách xòe ô ngay trong tiệm.',
          'Ông treo biển “Mưa trong miệng, không cần ô”. Vẫn có người xòe.',
        ],
      },
      {
        ten: 'Cái bếp có hai ghế',
        chao: [
          'Trong sổ, cạnh số bảy, bà ấy vẽ một cái bếp. Bếp có hai cái ghế.',
          'Mùi bếp thì nhà cháu rành nhất. Cho ông mượn một ít nhé.',
        ],
        ly: ['Mùi buổi sáng của mọi nhà', 'Đồ vừa gặt thì bếp mới thơm', 'Nướng xong cứ để cửa lò mở'],
        ket: [
          'Ron ngậm một viên, nhai chậm dần rồi đứng im.',
          'Nó bảo: “Giống lúc cháu về muộn mà đèn bếp còn sáng”. Rồi xin về sớm.',
          'Gần lắm rồi, cháu ạ. Tháp kẹo mưa hôm nọ ông để dành cho sân nhà cháu.',
        ],
        chao2: [
          'Có bà khách mua kẹo vị bếp, hỏi sao viên của bà lại ra mùi bếp than.',
          'Ông đâu có bỏ than. Mình nấu lại một mẻ xem kẹo nó tính làm gì.',
        ],
        ket2: [
          'Kẹo tự đổi vị theo bếp của từng người. Ông chịu, không giải thích được.',
          'Percy nếm ra mùi mực với bánh nướng. Thằng bé toàn ăn sáng ở bàn giấy.',
        ],
      },
      {
        ten: 'Kẻ trộm lúc nửa đêm',
        chao: [
          'Ba đêm liền kẹo thử biến mất, vụn rải từ hầm lên tận giường ông.',
          'Ông rắc bột mì ra sàn lấy dấu chân. Ron cũng xin canh, ông hơi lo.',
        ],
        ly: ['Kẹo làm mồi, đậu cho kẻ trộm trượt chân', 'Dọn bớt lùn, kẻo bắt nhầm', 'Ếch gác cửa, có động là nhảy'],
        ket: [
          'Bắt được rồi. Dấu chân trên bột là dấu dép của ông.',
          'Ông mộng du, cháu ạ. Đêm nào cũng xuống nấu, nếm, rồi để phần bên gối kia.',
          'Ron thấy hết mà không dám gọi. Nó bảo ông vừa nấu vừa hát.',
        ],
        chao2: [
          'Vụn kẹo lại rải lên giường, dù ông ngủ có buộc chuông vào chân.',
          'Chuông không kêu mà kẹo vẫn vơi. Cháu điều tra giúp ông.',
        ],
        ket2: [
          'Thủ phạm là Ron. Nó xin canh trộm, canh tới khuya thì đói.',
          'Nó khai ngay, còn khai hộ luôn cả lần trước không phải của nó.',
        ],
      },
      {
        ten: 'Lọ thứ bảy',
        chao: [
          'Đêm qua ông tỉnh giấc giữa lúc đang nấu. Trong nồi là vị thứ bảy, đúng nó!',
          'Ông mới chép được nửa công thức thì quên. Nửa kia mình mò lại nhé.',
        ],
        ly: ['Phần ông còn nhớ', 'Khuấy lơ mơ thôi, như người đang ngủ', 'Công thức dặn phải no bụng trước đã'],
        ket: [
          'Được rồi, cháu ạ. Mỗi người nếm ra một vị, chẳng ai giống ai.',
          'Hermione thấy mùi giấy mới. Ron thấy bánh của mẹ, xin thêm viên nữa cho chắc.',
          'Ông thì thấy cái bếp có hai ghế. Ngồi có một mình mà không thấy trống.',
          'Tủ này bảy ngăn. Ngăn cuối để cháu tự bỏ vị của mình vào.',
        ],
        chao2: [
          'Năm nay ông nấu vị thứ bảy lúc thức hẳn hoi. Nó ra vị nước lã.',
          'Chắc phải đang vui thật mới được. Cháu sang đây phụ ông vui một lúc.',
        ],
        ket2: [
          'Mẻ này ngon, mà công thức ông vẫn không chép.',
          'Ông ghi vào sổ đúng một câu: “Gọi đám nhỏ Hang Sóc sang”.',
        ],
      },
    ],
  },
  buucuc: {
    ai: 'Percy',
    hinh: 'percy',
    chuyen: 'Con cú số Không',
    L: [
      {
        ten: 'Con cú số Không',
        chao: [
          'Sổ ghi ba mươi hai con cú. Tối nào tôi đếm cũng ra ba mươi ba.',
          'Con thừa đậu ngăn cuối, không thẻ, không tên. Tôi tạm ghi là số Không.',
        ],
        ly: [
          'Khẩu phần cho một con chưa có trong sổ',
          'Tôi đang thiếu một tấm ảnh để lập hồ sơ',
          'Để lấy lời khai cho thân thiện',
        ],
        ket: [
          'Số Không già lắm, một mắt mờ, hễ tôi viết sai là nó mổ vào bút.',
          'Nó mổ bảy lần. Tôi dò lại thì đúng là có bảy lỗi.',
          'Dưới cánh nó kẹp một lá thư sờn cũ. Nó không cho tôi lấy.',
        ],
        chao2: [
          'Tối qua đếm ra ba mươi bốn. Số Không dắt theo một con nữa.',
          'Tôi chưa có mẫu đơn cho việc này. Tôi đang soạn.',
        ],
        ket2: [
          'Con mới là cháu của số Không. Tôi ghi nó là số Không Rưỡi.',
          'Hermione bảo ghi thế không được. Con cú thì gật đầu.',
        ],
      },
      {
        ten: 'Gửi nhà có mái cong',
        chao: [
          'Lúc nó ngủ say, tôi đọc được phong bì: “Gửi nhà có mái cong”. Chỉ có thế.',
          'Lá thư nằm dưới cánh nó mười bốn năm. Từ hôm qua tôi không ngủ được.',
        ],
        ly: ['Kèn để gọi nó dậy, trứng để xin lỗi', 'Làm mốc cho cú hạ cánh', 'Tôi thức tra sổ địa chỉ'],
        ket: [
          'Trong vùng có chín căn nhà mái cong. Tôi gõ cửa từng nhà.',
          'Tám nhà mời trà, một nhà thả ngỗng. Không nhà nào nhận thư.',
          'Tôi chưa từng để lá nào trễ hạn. Lá này trễ mười bốn năm.',
        ],
        chao2: [
          'Lại có thư đề địa chỉ lạ: “Gửi cái nhà cãi nhau vui nhất”.',
          'Tôi biết ngay là nhà nào. Nhưng vẫn phải làm đúng quy trình.',
        ],
        ket2: [
          'Tôi phát thư tận cửa bếp. Cả nhà giành nhau bóc.',
          'Fred bóc, George đọc, Ron ăn mất con tem vị dâu. Đúng địa chỉ rồi.',
        ],
      },
      {
        ten: 'Bản đồ gió',
        chao: [
          'Hóa ra cú bay theo gió chứ không theo địa chỉ. Tôi đang vẽ bản đồ gió.',
          'Mũi tên nào cũng vòng về một phía. Phía nhà bạn.',
        ],
        ly: [
          'Số Không chỉ chịu bay khi no',
          'Quang ruộng thì đo gió mới chuẩn',
          'Loại bánh ấy, không phải loại để đốt',
        ],
        ket: [
          'Tôi thả số Không từ nóc bưu cục, cầm đồng hồ chạy theo dưới đất.',
          'Nó lượn ba vòng trên Hang Sóc rồi ngủ gật trên ống khói.',
          'Mái nhà tôi cong bốn chỗ. Lớn lên dưới nó nên tôi không để ý.',
          'Tôi đóng hộp này cho những lá thư đi chậm. Bạn giữ một cái.',
        ],
        chao2: [
          'Gió đổi hướng, bản đồ của tôi sai mất ba mũi tên.',
          'Số Không đã mổ đúng ba chỗ đó. Mình đi đo lại thôi.',
        ],
        ket2: [
          'Có một luồng gió mới, thổi ra từ cửa tiệm của Fred và George.',
          'Tôi ghi chú: gió này có mùi khét và tiếng cười.',
        ],
      },
      {
        ten: 'Đơn nghỉ phép của một con cú',
        chao: [
          'Số Không bị cảm, hắt hơi bay cả tem. Tôi đã làm đơn nghỉ phép hộ nó.',
          'Đơn cần ba chữ ký. Tôi ký cả ba, với ba tư cách khác nhau.',
        ],
        ly: ['Phần lớn cho cú, phần nhỏ cho tôi', 'Bệnh nhân cần yên tĩnh', 'Tôi nhỏ từng giọt bằng ống hút mực'],
        ket: [
          'Nó nằm trong hộp mũ của tôi, đắp khăn tay của tôi.',
          'Nửa đêm nó tự nhấc cánh lên, đẩy lá thư về phía tôi.',
          'Góc phong bì có dấu tay dính mứt. Dấu tay nhỏ lắm.',
        ],
        chao2: [
          'Số Không khỏe rồi mà vẫn đòi nghỉ phép, vì trong hộp mũ êm quá.',
          'Tôi cần đồ tẩm bổ cho nó, và một cái hộp mới cho mũ của tôi.',
        ],
        ket2: [
          'Nó nhận hộp mới, trả lại hộp cũ kèm hai cọng lông.',
          'Tôi đội mũ đi làm cả ngày mà không biết có cọng lông dựng đằng sau.',
        ],
      },
      {
        ten: 'Đúng địa chỉ',
        chao: [
          'Tôi nhận ra nét chữ rồi. Tôi cần một buổi tối, một ngọn đèn, và bạn.',
          'Không phải để kiểm tra gì đâu. Chỉ là đừng để tôi mở nó một mình.',
        ],
        ly: ['Ngày ấy tôi có hứa trả công con cú', 'Tôi muốn nhớ hôm nay nhà trông ra sao', 'Mái phải cong'],
        ket: [
          'Năm sáu tuổi tôi viết thư cho Percy người lớn, rồi nhờ một con cú giữ hộ.',
          '“Anh có huy hiệu chưa? Có ai chơi với anh không? Nhớ trả lời em.”',
          'Tôi trả lời rồi. Có huy hiệu, hay bị Fred dán ngược. Và có, đông lắm.',
          'Số Không ngậm thư bay lên nóc nhà, đậu đó tới sáng. Coi như đã phát.',
        ],
        chao2: [
          'Năm nay tôi viết cho Percy già, hẹn số Không ba mươi năm nữa hãy phát.',
          'Nó nhìn tôi như nhìn một câu hỏi ngớ ngẩn. Ta chuẩn bị lương khô cho nó nhé.',
        ],
        ket2: ['Nó ngậm thư, bay một vòng, rồi nhét xuống gối tôi.', 'Tôi hiểu ý nó rồi: muốn hỏi gì thì hỏi luôn đi.'],
      },
    ],
  },
  sach: {
    ai: 'Hermione',
    hinh: 'hermione',
    chuyen: 'Nét chữ bên lề',
    L: [
      {
        ten: 'Ba trăm trang cãi nhau',
        chao: [
          'Có cuốn trồng rau cũ bị ai viết kín cả lề. Tớ định bực, rồi đọc tới tận sáng.',
          'Người đó cãi nhau với tác giả suốt ba trăm trang. Mà toàn cãi đúng.',
        ],
        ly: ['Để thử lời cãi ở trang bốn mươi', 'Gặt kiểu ghi bên lề, từ trái sang', 'Tớ còn hai trăm trang nữa'],
        ket: [
          'Cách bên lề đúng, cách trong sách sai. Tớ phải ngồi xuống một lúc.',
          'Trang cuối có dòng: “Ai đọc tới đây thì thử cãi lại tôi xem”.',
          'Bên dưới, bằng nét chữ khác hẳn: “Được thôi”.',
        ],
        chao2: [
          'Tớ đặt ở cửa tiệm một cuốn sổ, ghi “Xin cứ viết vào lề”.',
          'Ba ngày đã kín, có người vẽ cả con gà. Mình thử từng mẹo một nhé.',
        ],
        ket2: ['Mẹo số chín chạy tốt. Mẹo số mười làm tóc tớ phồng gấp đôi.', 'Tớ ghi bên lề: “Đã thử. Đừng thử”.'],
      },
      {
        ten: 'Người thứ hai',
        chao: [
          'Nét chữ thứ hai tròn trịa, chấm câu bằng bông hoa. Họ trả lời nhau ở lề sách.',
          'Một người mượn tuần này, người kia mượn tuần sau. Cứ thế mấy năm liền.',
        ],
        ly: [
          'Hai món họ cãi nhau nên ăn món nào trước',
          'Bày theo trang chín mươi, xem ai nói đúng',
          'Nét tròn khen ngon, nét nhọn chê ngọt',
        ],
        ket: [
          'Tới chương củ cải thì họ thôi cãi. Nét nhọn bắt đầu chúc ngủ ngon.',
          'Nét tròn vẽ thêm một bông hoa, to hơn mọi bông trước.',
          'Tớ vừa đọc trộm thư người ta. Nhưng nó ở trong sách mà, đúng không?',
        ],
        chao2: [
          'Có cuốn nấu ăn bị ai ghi “thiếu muối” ở đủ hai trăm trang.',
          'Tớ ngờ là Ron. Mình nấu lại vài món cho công bằng với tác giả.',
        ],
        ket2: [
          'Đúng là Ron. Và đúng là thiếu muối.',
          'Tớ sửa vào bản in lại, cảm ơn cậu ấy ở trang đầu. Cậu ấy mượn liền ba cuốn.',
        ],
      },
      {
        ten: 'Trang bị xé',
        chao: [
          'Trang hai trăm lẻ một bị xé. Sau trang đó, cả hai nét chữ đều biến mất.',
          'Không ai được phép kết thúc kiểu ấy. Tớ phải tìm cho ra nó.',
        ],
        ly: ['Đổi lấy quyền lục gác xép nhà người ta', 'Lũ lùn hay tha giấy về lót ổ', 'Đi tìm đồ thì phải có cái ăn'],
        ket: [
          'Tìm thấy rồi, nó lót dưới đáy một ổ lùn, chỉ mất một góc.',
          'Nét nhọn viết: “Thứ Bảy tôi đợi cô ở hiệu sách, đeo khăn vàng”.',
          'Trang này rơi trước tuần nét tròn mượn. Cô ấy chưa bao giờ đọc được.',
          'Cái kính tớ dùng để soi đây, cậu giữ một cái.',
        ],
        chao2: [
          'Có khách trả sách thiếu một trang, khai là “con dê ăn mất”.',
          'Tớ không tin, cho tới khi gặp con dê. Mình đi xin lại nội dung trang đó.',
        ],
        ket2: [
          'Cụ Aberforth đọc thuộc lòng cả trang cho tớ chép lại.',
          'Cụ bảo con dê nhà cụ cũng thích đoạn ấy nhất.',
        ],
      },
      {
        ten: 'Hai cái thẻ mượn',
        chao: [
          'Tớ lục được hai thẻ mượn cũ. Ngày người này trả là ngày người kia mượn.',
          'Cả hai vẫn ở làng. Ngày nào họ cũng đi ngang nhau mà không biết.',
        ],
        ly: [
          'Cái cớ để tớ ghé nhà từng người',
          'Tớ kẹp ảnh vào thư mời cho đỡ trịnh trọng',
          'Tớ hồi hộp quá nên phải ăn',
        ],
        ket: [
          'Tớ không nói gì cả, chỉ nhờ từng người ký sổ để so nét chữ.',
          'Ông gác chuông viết nhọn. Bà đan len cuối phố chấm câu bằng hoa.',
          'Ông ấy vẫn đeo khăn vàng, cậu ạ. Vá bốn chỗ rồi.',
        ],
        chao2: [
          'Tớ xếp lại sổ mượn, thấy có hai người toàn mượn trùng sách mà lệch tuần.',
          'Lần này tớ có kinh nghiệm rồi. Tớ xếp cho họ gặp nhau luôn.',
        ],
        ket2: [
          'Hóa ra là Fred với George, người nọ giấu người kia chuyện đọc sách.',
          'Tớ cất thẻ về chỗ cũ, giả vờ không biết. Tớ giả vờ tệ lắm.',
        ],
      },
      {
        ten: 'Buổi đọc chung',
        chao: [
          'Thứ Bảy này tớ mời cả hai tới đọc sách. Cùng giờ, cùng bàn, hai cái ghế.',
          'Tớ lập ba kế hoạch dự phòng. Ron bảo chỉ cần có bánh thôi.',
        ],
        ly: ['Theo đúng kế hoạch của Ron', 'Để không ai kiếm cớ về sớm', 'Đặt giữa bàn, cho đỡ phải nhìn nhau ngay'],
        ket: [
          'Họ ngồi cả buổi chiều mà chẳng nói câu nào.',
          'Chỉ đẩy cuốn sách qua lại, người này viết xong tới người kia viết.',
          'Ron hỏi họ viết gì. Lần đầu tiên trong đời, tớ bảo là tớ không đọc.',
          'Ghế họ ngồi êm lắm. Tớ xin thêm một cái cho sân nhà cậu.',
        ],
        chao2: [
          'Buổi đọc chung giờ có mười bốn người. Hết ghế, có người ngồi lên từ điển.',
          'Tớ cần bánh, và cần cậu canh Ron kẻo hết bánh.',
        ],
        ket2: [
          'Ông khăn vàng với bà hoa đọc to cho lũ trẻ nghe, mỗi người một dòng.',
          'Tới chỗ cãi nhau thì họ cãi thật. Lũ trẻ vỗ tay.',
        ],
      },
    ],
  },
  gion: {
    ai: 'Fred và George',
    hinh: 'fred',
    chuyen: 'Kệ Món Hỏng',
    L: [
      {
        ten: 'Món hỏng số 41',
        chao: [
          F('Kẹo mọc tóc của bọn tớ thành công rồi. Tóc mọc thật.'),
          G('Có điều tóc biết hát. Hát to, hát sai, và hát lúc ba giờ sáng.'),
        ],
        ly: [
          'Trứng để gội, kèn để dạy tóc giữ nhịp',
          'Chúng đang hát theo, không chịu nổi',
          'Để bịt miệng. Miệng bọn tớ ấy',
        ],
        ket: [
          F('Gội hết cả trứng mà tóc vẫn hát. Bọn tớ đành cắt.'),
          G('Nắm tóc nằm trong hộp, hát bè với nhau, nghe lại hay.'),
          F('Vẫn là hỏng. Ghi vào sổ, số bốn mươi mốt.'),
        ],
        chao2: [
          G('Nắm tóc số 41 trốn khỏi hộp, lập ban nhạc với cái ấm của mẹ.'),
          F('Phải bắt nó về trước khi mẹ thuộc bài.'),
        ],
        ket2: [F('Muộn rồi. Sáng nay mẹ vừa rán trứng vừa hát.'), G('Mẹ giữ nắm tóc lại, cho ở trong hộp đựng trà.')],
      },
      {
        ten: 'Món hỏng số 42',
        chao: [
          F('Pháo mới. Châm ngòi xong thì nó không nổ.'),
          G('Nó nói “Xin lỗi nhé” rồi tắt. Rất lễ phép. Rất hỏng.'),
        ],
        ly: ['Bí để thử sức nổ, hết bí thì tới đậu', 'Khuấy đều tay, và đứng xa ra', 'Cho bọn tớ mượn tí lửa xanh'],
        ket: [
          G('Bọn tớ cho thuốc gấp ba. Giờ nó xin lỗi to gấp ba.'),
          F('Ginny đi ngang, tưởng bọn tớ xin lỗi vụ cái chổi năm ngoái.'),
          G('Bọn tớ có xin lỗi đâu. Nhưng trông con bé vui thật.'),
        ],
        chao2: [
          F('Pháo xin lỗi đang bán chạy thì mẻ mới lại nổ đùng đùng.'),
          G('Khách trả hàng ầm ầm. Ai lại đi bán pháo biết nổ.'),
        ],
        ket2: [F('Sửa xong rồi. Mẻ này xin lỗi kèm cả lý do.'), G('Hơi dài. Ngòi cháy hết mà nó chưa kể xong.')],
      },
      {
        ten: 'Món hỏng số 43',
        chao: [
          G('Gương Khen Ngợi, soi vào là được khen. Fred soi trước, nó im.'),
          F('Nó đang nghĩ. Nó nghĩ ba tiếng rồi.'),
        ],
        ly: ['Bồi dưỡng cho cái gương', 'Cho gương tập khen từ món dễ trước', 'Khen ếch dễ hơn khen Fred'],
        ket: [
          F('Nó khen được rồi. Nó bảo sau lưng tớ có cái khung cửa rất đẹp.'),
          G('Percy soi, nó khen suốt một tiếng. Percy đỏ mặt, quay lại soi thêm hai lần.'),
          F('Hỏng nặng. Tặng cậu hộp pháo số 42 này, để ở tiệm chẳng ai mua.'),
        ],
        chao2: [
          F('Gương số 43 giờ chỉ nói thật. Nguy hiểm hơn pháo nhiều.'),
          G('Tiệm vắng hẳn. Phải dạy nó nói giảm nói tránh.'),
        ],
        ket2: [
          G('Nó học nhanh lắm. Nó bảo Fred đẹp, nếu đứng đủ xa.'),
          F('Tớ lùi tới tận cầu đá rồi. Nó vẫn bảo xa nữa.'),
        ],
      },
      {
        ten: 'Món hỏng số 44',
        chao: [
          F('Mũ Tàng Hình. Đội vào là cái mũ biến mất.'),
          G('Cái đầu thì còn nguyên. Bọn tớ lạc sáu cái mũ, tìm không ra.'),
        ],
        ly: ['Thả mận bay lên xem vướng mũ ở đâu', 'Biết đâu cái mũ lọt vào ảnh', 'Rót thử vào chỗ nghi là mũ'],
        ket: [
          G('Tìm được năm cái. Cái thứ sáu chắc vẫn trên đầu ai đó.'),
          F('Bọn tớ ngồi tính sổ. Bốn món, hỏng cả bốn.'),
          G('Tiệm giỡn mà không có gì để bán thì chẳng vui. Cậu đừng mách mẹ.'),
        ],
        chao2: [
          G('Tìm ra cái mũ thứ sáu rồi. Bác Hagrid đội nó từ năm ngoái.'),
          F('Bác ấy cứ khen dạo này đầu ấm. Mình đổi cho bác cái khác nhé.'),
        ],
        ket2: [F('Bác ấy nhận mũ mới, khen nhẹ, rồi ngồi lên nó.'), G('Giờ nó là Mũ Dẹp. Món hỏng số 44 rưỡi.')],
      },
      {
        ten: 'Ngày của món hỏng',
        chao: [
          F('Bọn tớ dọn hết món hỏng lên một cái kệ, định mai đem chôn.'),
          G('Sáng ra có hàng người đứng ngoài cửa, chỉ trỏ cái kệ.'),
        ],
        ly: [
          'Bánh cho người xếp hàng, trứng cho người chen',
          'Lũ lùn cũng đòi xếp hàng',
          'Món duy nhất trong tủ kính không hỏng',
        ],
        ket: [
          G('Pháo xin lỗi hết sạch đầu tiên. Người ta mua về tặng nhau.'),
          F('Có hai ông hàng xóm giận nhau chín năm, đốt chung một quả là xong.'),
          G('Tớ với Fred cũng lén mua mỗi đứa một quả. Đừng hỏi vì chuyện gì.'),
          F('Đây, cái kệ thứ hai. Nhà nào cũng nên có chỗ cho đồ hỏng.'),
        ],
        chao2: [
          G('Kệ Món Hỏng trống trơn. Dạo này bọn tớ làm gì cũng thành công.'),
          F('Kinh khủng. Cậu sang giúp bọn tớ làm hỏng vài món đi.'),
        ],
        ket2: [
          F('Cậu khuấy đúng một vòng là hỏng ngay. Tài năng hiếm có.'),
          G('Số 51 là cái còi không kêu. Mẹ đặt liền ba tá, phát cho cả nhà.'),
        ],
      },
    ],
  },
  gievui: {
    ai: 'Fleur',
    hinh: 'fleur',
    chuyen: 'Đêm diễn áo',
    L: [
      {
        ten: 'Ai cũng bận',
        chao: [
          'Chị muốn mở một đêm diễn áo ở phố. Ai nghe xong cũng nhớ ra là mình bận.',
          'Bill trốn trong tủ áo. Mà đó là tủ áo của chị.',
        ],
        ly: ['Hai màu này nhuộm lên vải đẹp lắm', 'Để chị xem dáng đứng tự nhiên là thế nào', 'Chị may tới khuya'],
        ket: [
          'Chị may xong ba cái áo mà chưa có ai mặc.',
          'Chị đứng trước gương tập đi vài bước. Tiệm vắng nên tiếng giày nghe rõ lắm.',
          'Ngoài cửa sổ có con cú già nghiêng cổ nhìn chị. Nó có dáng lắm, em ạ.',
        ],
        chao2: ['Năm nay có tận năm người xin lên sàn. Bốn người hỏi có bánh không.', 'Chị bảo có. Thế là thành bảy.'],
        ket2: [
          'Bảy người, bảy cái áo, chị đo không nhầm ai.',
          'Chỉ có Ron đo trước bữa tối, nên tới đêm diễn thì chật.',
        ],
      },
      {
        ten: 'Áo choàng cho cú',
        chao: [
          'Percy cho chị mượn con cú già ở bưu cục, kèm hai trang điều kiện.',
          'Chưa ai may áo choàng cho cú bao giờ. Chị sẽ là người đầu tiên.',
        ],
        ly: ['Người mẫu đòi ăn trước khi đo', 'Làm chỗ cho nó tập đậu', 'Cho Percy, đứng canh từ sáng tới giờ'],
        ket: [
          'Áo màu khói, có hai khe cho cánh. Vừa như in.',
          'Con cú soi gương xong bay mất, mặc luôn cái áo đi phát thư.',
          'Hôm đó cả làng nhận thư đều hỏi may ở đâu. Chị có khách rồi, em ơi!',
        ],
        chao2: [
          'Cú bưu cục đòi áo cả đàn. Percy gửi chị bảng số đo, đóng ba cái dấu.',
          'Ba mươi ba con, em ạ. Mình chia nhau ra làm nhé.',
        ],
        ket2: [
          'Ba mươi ba cái áo choàng bay qua phố cùng một lúc.',
          'Chị đứng dưới nhìn lên, mỏi cổ mà không muốn cúi.',
        ],
      },
      {
        ten: 'Người mẫu đứng yên giỏi nhất',
        chao: [
          'Chị tìm được người mẫu thứ hai: đứng yên, không kêu chật, không đòi bánh.',
          'Là bù nhìn ngoài ruộng nhà em. Cho chị mượn một buổi được không?',
        ],
        ly: [
          'Lúa để độn vai, bí phòng khi cần cái đầu',
          'Người mẫu cần chỗ đứng quang quẻ',
          'Chị em mình nghỉ tay một lúc',
        ],
        ket: [
          'Bù nhìn mặc áo tím đứng giữa sàn, gió thổi tay áo bay lên.',
          'Lũ quạ kéo tới định phá, rồi đậu thành hàng ngồi xem.',
          'Chị may cho em một người mẫu riêng. Nó dễ tính lắm.',
        ],
        chao2: [
          'Bù nhìn giờ biết kén áo, cái nào không ưng là nó nhờ gió hất xuống.',
          'Chị phải may mẫu mới. Em sang dỗ nó giúp chị.',
        ],
        ket2: [
          'Nó chịu cái áo kẻ, loại bác Arthur hay mặc.',
          'Bác mừng lắm, ra đứng chụp chung. Nhìn từ xa không biết ai là ai.',
        ],
      },
      {
        ten: 'Một chữ của cụ Aberforth',
        chao: [
          'Cụ Aberforth bế con dê đặt lên bàn chị, nói đúng một chữ: “Áo.”',
          'Cụ ít nói, con dê thì không. Chắc đây là đơn khó nhất đời chị.',
        ],
        ly: [
          'Để con dê thôi nhai thước dây',
          'Chị thử xem vải có thấm nước không',
          'Một phần cho cụ, một phần chị cần',
        ],
        ket: [
          'Chị may ba lần. Hai lần đầu con dê ăn từ cổ áo ăn xuống.',
          'Lần thứ ba chị thêu một chùm lá đúng chỗ nó hay gặm.',
          'Nó gặm chùm lá, để yên cái áo. Cụ Aberforth gật đầu hai cái liền.',
        ],
        chao2: [
          'Con dê lớn thêm một cỡ. Cụ Aberforth lại bế nó đặt lên bàn chị.',
          'Lần này cụ nói hai chữ: “Áo. Rộng.”',
        ],
        ket2: [
          'Áo rộng tới mức dê con chui vào ở cùng.',
          'Cụ nhìn một lúc rồi nói hẳn một câu: “Trông cũng ấm.” Chị chép lại treo tường.',
        ],
      },
      {
        ten: 'Đêm diễn ở Giẻ Vui',
        chao: [
          'Mai diễn rồi. Chị có một con cú, một bù nhìn, một con dê và hai bàn tay run.',
          'Ngày trước chị làm gì cũng phải hoàn hảo. Em ở cạnh chị nhé?',
        ],
        ly: ['Bánh cho khách, hoa kèn thổi mở màn', 'Để ở cửa đón người tới cho ấm', 'Cho hàng ghế đầu, toàn trẻ con'],
        ket: [
          'Cú bay ra đẹp như mơ. Bù nhìn đổ ngang. Con dê ăn luôn tấm phông.',
          'Khách cười tới mức ông Flume phải vịn vào bà Rosmerta.',
          'Ngày trước chị sẽ khóc. Tối qua chị cười đau cả bụng, em ạ.',
          'Sàn diễn này chị để ở sân nhà em. Ai muốn đi kiểu gì thì đi.',
        ],
        chao2: [
          'Năm nay cả làng lên sàn, chị chỉ còn việc ngồi xem.',
          'Chị chưa từng ngồi xem áo của mình bao giờ. Em giữ cho chị một ghế nhé.',
        ],
        ket2: [
          'Bà Rosmerta đi hai vòng. Ông Flume đi lùi một vòng vì quên đường.',
          'Tới lượt con dê, cả phố đứng dậy vỗ tay. Chị vỗ to nhất.',
        ],
      },
    ],
  },
};
/** Lời giới thiệu, chỉ hiện ở tuần đầu tiên. */
export const PHO_MO =
  'Phố đông lại rồi, nên việc cũng đông. Mỗi tuần một tiệm nhờ cháu ba việc nhỏ, làm lúc nào cũng được. Tuần này bận thì lần sau tiệm nhờ tiếp, phần đã góp vẫn nằm đó.';
/** Chạm vào món riêng của phố đang bày ở sân. */
export const LOI_MON = {
  vp_thung: 'Gõ giữa thì trầm, gõ mép thì lanh canh. Chân tự dậm lúc nào không hay.',
  vp_ban: 'Mép bàn khắc mười ba cái tên. Tên cuối cùng là tên bạn.',
  vp_thap: 'Đứng gần nghe lộp độp như mưa. Đừng xòe ô.',
  vp_keo: 'Bảy ngăn, ngăn cuối để trống. Kéo ra thấy mùi bếp nhà mình.',
  vp_hop: 'Hộp cho những lá thư đi chậm. Trễ mười bốn năm vẫn nhận.',
  vp_kinh: 'Ngắm vào thì thấy đường cú bay. Đường nào cũng vòng về mái nhà cong.',
  vp_soi: 'Soi vào lề sách thì thấy người ta chúc nhau ngủ ngon.',
  vp_ghe: 'Trên tay ghế có hai vệt mực, một nét nhọn, một nét tròn.',
  vp_phao: 'Trong hộp có tiếng khẽ: “Xin lỗi nhé”. Đã ai châm đâu.',
  vp_hong: 'Toàn món hỏng, món nào cũng có người thích.',
  vp_bunhin: 'Người mẫu đứng yên giỏi nhất phố. Quạ ngồi xem thành hàng.',
  vp_san: 'Ở mép sàn có mấy vết răng dê.',
};
