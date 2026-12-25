// 15 câu hỏi trắc nghiệm. Mỗi phương án cộng điểm cho 1–2 nhóm tính cách.
// scores: { idNhóm: số điểm }  – chỉnh sửa tại đây để thay đổi cách tính điểm.
export const QUESTIONS = [
  {
    id: 1,
    text: 'Bạn thường giữ vai trò nào trong nhóm?',
    options: [
      { key: 'A', emoji: '🤗', text: 'Người kết nối, ai cũng chơi.', scores: { connector: 2 } },
      { key: 'B', emoji: '👑', text: 'Thủ lĩnh, trưởng nhóm.', scores: { leader: 2 } },
      { key: 'C', emoji: '📒', text: 'Thư ký, “vú em”, người lập kế hoạch.', scores: { organizer: 2 } },
    ],
  },
  {
    id: 2,
    text: 'Bạn ghét nhất kiểu làm việc nào?',
    options: [
      { key: 'A', emoji: '🙄', text: 'Thờ ơ, chỉ biết việc mình.', scores: { connector: 2 } },
      { key: 'B', emoji: '🌀', text: 'Thiếu quyết đoán, không mục tiêu.', scores: { leader: 2 } },
      { key: 'C', emoji: '🧦', text: 'Làm việc tùy tiện, cẩu thả.', scores: { organizer: 2 } },
    ],
  },
  {
    id: 3,
    text: 'Khi gặp một bạn mới, bạn thường…',
    options: [
      { key: 'A', emoji: '💬', text: 'Nhẹ nhàng làm quen, hỏi chuyện.', scores: { connector: 2 } },
      { key: 'B', emoji: '🎤', text: 'Chủ động dẫn dắt câu chuyện.', scores: { leader: 2 } },
      { key: 'C', emoji: '👀', text: 'Giữ khoảng cách, quan sát trước.', scores: { thinker: 1, explorer: 1 } },
    ],
  },

  {
    id: 4,
    text: 'Nhóm môn học nào khiến bạn hào hứng nhất?',
    options: [
      { key: 'A', emoji: '🔢', text: 'Toán, Tin học – thích con số và máy tính.', scores: { thinker: 2 } },
      { key: 'B', emoji: '🎵', text: 'Mỹ thuật, Âm nhạc, Ngữ văn – thích sáng tác.', scores: { creator: 2 } },
      { key: 'C', emoji: '🌍', text: 'Khoa học tự nhiên, Địa lí – thích tìm hiểu thế giới.', scores: { explorer: 2 } },
    ],
  },
  {
    id: 5,
    text: 'Nhóm bạn nhận được một bài tập rất khó. Bạn sẽ…',
    options: [
      { key: 'A', emoji: '🚩', text: 'Đứng ra chia việc, đặt mục tiêu và động viên cả nhóm.', scores: { leader: 2, organizer: 1 } },
      { key: 'B', emoji: '💡', text: 'Nghĩ ra một cách làm thật độc đáo, khác mọi người.', scores: { creator: 2 } },
      { key: 'C', emoji: '🧩', text: 'Chia nhỏ vấn đề, phân tích từng bước để giải.', scores: { thinker: 2 } },
    ],
  },

  {
    id: 6,
    text: 'Thầy cô thường khen bạn vì điều gì nhất?',
    options: [
      { key: 'A', emoji: '✨', text: 'Có nhiều ý tưởng hay và khác biệt.', scores: { creator: 2 } },
      { key: 'B', emoji: '💖', text: 'Biết lắng nghe và hay giúp đỡ bạn bè.', scores: { connector: 2 } },
      { key: 'C', emoji: '⏰', text: 'Gọn gàng, cẩn thận và luôn nộp bài đúng hạn.', scores: { organizer: 2 } },
    ],
  },
  {
    id: 7,
    text: 'Khi lớp tranh luận về một vấn đề, bạn thường…',
    options: [
      { key: 'A', emoji: '📣', text: 'Nêu quan điểm rõ ràng và thuyết phục mọi người.', scores: { leader: 2 } },
      { key: 'B', emoji: '📊', text: 'Đưa ra lý lẽ, dẫn chứng thật logic.', scores: { thinker: 2 } },
      { key: 'C', emoji: '🕊️', text: 'Lắng nghe cả hai bên và giúp mọi người hòa giải.', scores: { connector: 2 } },
    ],
  },
  
  {
    id: 8,
    text: 'Bạn thích xem hoặc đọc gì nhất?',
    options: [
      { key: 'A', emoji: '🪐', text: 'Phim khám phá thiên nhiên, vũ trụ, đại dương.', scores: { explorer: 2 } },
      { key: 'B', emoji: '🏆', text: 'Câu chuyện về những người thành công, dẫn dắt người khác.', scores: { leader: 2 } },
      { key: 'C', emoji: '🌻', text: 'Câu chuyện cảm động về tình bạn, gia đình.', scores: { connector: 2 } },
    ],
  },
  {
    id: 9,
    text: 'Khi làm sai một việc, bạn thường…',
    options: [
      { key: 'A', emoji: '🔍', text: 'Bình tĩnh tìm xem sai ở đâu để rút kinh nghiệm.', scores: { thinker: 2 } },
      { key: 'B', emoji: '🔄', text: 'Thử ngay một cách hoàn toàn mới.', scores: { creator: 1, explorer: 1 } },
      { key: 'C', emoji: '✅', text: 'Lập kế hoạch kỹ hơn cho lần sau.', scores: { organizer: 2 } },
    ],
  },
  {
    id: 10,
    text: 'Ước mơ nào gần với bạn nhất?',
    options: [
      { key: 'A', emoji: '🚀', text: 'Tạo ra một phát minh hoặc phát hiện mới.', scores: { explorer: 2 } },
      { key: 'B', emoji: '🌟', text: 'Giúp đỡ và truyền cảm hứng cho nhiều người.', scores: { connector: 2 } },
      { key: 'C', emoji: '🏢', text: 'Dẫn dắt một đội nhóm hoặc công ty thành công.', scores: { leader: 2 } },
    ],
  },
]