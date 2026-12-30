'use strict';

// Item order sets the numbers on the six answer cards, independently of the grid.
const themes = [
  {
    name:'Bữa sáng', title:['Bữa sáng','của Gấu'], scene:'kitchen', sky:'#87dad0', accent:'#f65027',
    prompt:'Bé chọn món số mấy?', cover:1,
    items:[['juice','Nước cam'],['donut','Bánh vòng'],['toast','Bánh mì nướng'],['sausage','Xúc xích'],['croissant','Bánh sừng bò'],['bacon','Thịt xông khói']]
  },
  {
    name:'Trái cây', title:['Vườn','trái cây'], scene:'garden', sky:'#70dbff', accent:'#e9384a',
    prompt:'Quả nào đây bé nhỉ?', cover:4,
    items:[['apple','Táo'],['banana','Chuối'],['grapes','Nho'],['melon','Dưa hấu'],['berry','Dâu tây'],['orange','Cam']]
  },
  {
    name:'Đồ chơi', title:['Hộp','đồ chơi'], scene:'room', sky:'#ffad92', accent:'#8243c9',
    prompt:'Bé chọn đồ chơi số mấy?', cover:0,
    items:[['robot','Rô-bốt'],['ball','Bóng'],['duck','Vịt đồ chơi'],['kite','Diều'],['pinwheel','Chong chóng'],['top','Con quay']]
  },
  {
    name:'Con vật', title:['Những','bạn thú'], scene:'garden', sky:'#9de7b3', accent:'#d95215',
    prompt:'Bạn nào đang đợi Gấu?', cover:2,
    items:[['cat','Mèo'],['dog','Chó'],['rabbit','Thỏ'],['panda','Gấu trúc'],['pig','Heo'],['frog','Ếch']]
  },
  {
    name:'Biển xanh', title:['Dưới','biển xanh'], scene:'sea', sky:'#43dfef', accent:'#006cc8',
    prompt:'Gấu gặp bạn nào dưới biển?', cover:5,
    items:[['fish','Cá hề'],['starfish','Sao biển'],['crab','Cua'],['octopus','Bạch tuộc'],['jelly','Sứa'],['whale','Cá voi']]
  },
  {
    name:'Phương tiện', title:['Gấu','đi muôn nơi'], scene:'garden', sky:'#ffa27f', accent:'#007db5',
    prompt:'Gấu sẽ đi bằng gì?', cover:2,
    items:[['car','Ô tô'],['bus','Xe buýt'],['plane','Máy bay'],['boat','Thuyền buồm'],['train','Tàu hỏa'],['balloon','Khinh khí cầu']]
  },
  {
    name:'Trường học', title:['Gấu','đến trường'], scene:'room', sky:'#75cfea', accent:'#046db6',
    prompt:'Gấu tìm thấy đồ dùng nào?', cover:3,
    items:[['pencil','Bút chì'],['book','Sách'],['ruler','Thước kẻ'],['bag','Cặp sách'],['scissors','Kéo'],['palette','Bảng màu']]
  },
  {
    name:'Rau củ', title:['Vườn','rau củ'], scene:'garden', sky:'#fff08d', accent:'#118653',
    prompt:'Gấu vừa hái được gì?', cover:0,
    items:[['carrot','Cà rốt'],['corn','Bắp ngô'],['eggplant','Cà tím'],['tomato','Cà chua'],['broccoli','Bông cải xanh'],['pumpkin','Bí đỏ']]
  },
  {
    name:'Âm nhạc', title:['Ban nhạc','của Gấu'], scene:'room', sky:'#b09bf8', accent:'#c93289',
    prompt:'Gấu chọn nhạc cụ nào?', cover:0,
    items:[['drum','Trống'],['guitar','Đàn ghi-ta'],['maracas','Maracas'],['horn','Kèn'],['piano','Đàn phím'],['bell','Chuông']]
  },
  {
    name:'Trang phục', title:['Gấu','mặc gì?'], scene:'room', sky:'#ffa6ca', accent:'#b52579',
    prompt:'Gấu sẽ chọn hình nào?', cover:3,
    items:[['shirt','Áo'],['pants','Quần'],['shoe','Giày'],['cap','Mũ lưỡi trai'],['dress','Váy'],['sock','Tất']]
  },
  {
    name:'Đồ ngọt', title:['Tiệm','đồ ngọt'], scene:'room', sky:'#ffb9a2', accent:'#e13b77',
    prompt:'Món ngọt nào đây bé nhỉ?', cover:3,
    items:[['cake','Bánh kem'],['ice','Kem que'],['candy','Kẹo'],['cupcake','Bánh cốc'],['cookie','Bánh quy'],['lollipop','Kẹo mút']]
  },
  {
    name:'Vũ trụ', title:['Khám phá','vũ trụ'], scene:'space', sky:'#423196', accent:'#7850cf',
    prompt:'Gấu thấy gì ngoài vũ trụ?', cover:0,
    items:[['rocket','Tên lửa'],['saturn','Sao Thổ'],['moon','Mặt Trăng'],['sun','Mặt Trời'],['star','Ngôi sao'],['ufo','Đĩa bay']]
  }
];
