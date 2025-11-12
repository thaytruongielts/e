import { GrammarCategory } from './types';

export const grammarData: GrammarCategory[] = [
  {
    category: "Thì Hiện Tại",
    tenses: [
      {
        id: "present-simple",
        name: "Thì hiện tại đơn",
        englishName: "Present Simple",
        description: "Thì hiện tại đơn là một trong những chủ điểm ngữ pháp tiếng Anh cơ bản nhất, được dùng để diễn tả một sự thật hiển nhiên hoặc 1 hành động lặp đi lặp lại theo thói quen.",
        structure: [
          { type: "Khẳng định", regular: "S + V(s/es) + O", toBe: "S + am/ are/ is + N/ Adj" },
          { type: "Phủ định", regular: "S + don’t/ doesn’t + V + O", toBe: "S + am/ are/ is + not + N/ Adj" },
          { type: "Nghi vấn", regular: "Do/Does + S + V + O?", toBe: "Am/ Are/ is + S + N/ Adj?" },
        ],
        usage: [
          "Diễn tả một thói quen hay hành động được lặp đi lặp lại.",
          "Diễn tả một sự thật hiển nhiên.",
          "Diễn tả sự việc đã có kế hoạch từ trước và sẽ xảy ra trong tương lai (thời gian biểu, lịch trình định sẵn).",
          "Diễn tả khả năng, năng lực của một người.",
          "Dùng trong câu điều kiện loại 1 mệnh đề “if”.",
        ],
        examples: [
          { sentence: "Henry does not study hard.", translation: "Henry không học hành chăm chỉ." },
          { sentence: "Do you usually play badminton?", translation: "Bạn có thường chơi cầu lông không?" },
        ],
        quiz: {
          title: "Bài luyện tập: Chia đúng động từ trong ngoặc",
          type: "fill-in-the-blank",
          questions: [
            { id: 1, sentence: "She usually ___ for a walk in the evening.", verb: "go", answer: "goes" },
            { id: 2, sentence: "My mother ___ delicious meals every Sunday.", verb: "cook", answer: "cooks" },
            { id: 3, sentence: "They ___ their favorite TV show at 8 PM tonight.", verb: "watch", answer: "watch" },
            { id: 4, sentence: "He ___ soccer with his friends on Saturdays.", verb: "play", answer: "plays" },
            { id: 5, sentence: "The train to London ___ at 9:15 AM every morning.", verb: "departs", answer: "departs" },
          ],
        },
      },
      {
        id: "present-continuous",
        name: "Thì hiện tại tiếp diễn",
        englishName: "Present Continuous",
        description: "Thì hiện tại tiếp diễn là thì được dùng để diễn tả sự việc hay hành động xảy ra ngay vào thời điểm nói hoặc xoay quanh thời điểm nói, và hành động đó vẫn chưa chấm dứt.",
        structureSimple: {
          positive: "S + am/ are/ is + V-ing + O",
          negative: "S + am/ are/ is + not + V-ing + O",
          question: "Am/ are/ is + S + V-ing + O?",
        },
        usage: [
          "Diễn tả một hành động đang xảy ra ở thời điểm nói.",
          "Diễn tả hành động được lên kế hoạch và sắp xảy ra.",
          "Diễn tả hành động lặp đi lặp lại gây khó chịu.",
          "Diễn tả một sự thay đổi theo chiều hướng phát triển hơn.",
        ],
        examples: [
            { sentence: "Is Jane watching a movie?", translation: "Jane đang xem một bộ phim phải không?"},
            { sentence: "My mother is not wearing a coat.", translation: "Mẹ mình đang không mặc áo khoác."}
        ],
        quiz: {
          title: "Bài luyện tập: Chia đúng động từ trong ngoặc",
          type: "fill-in-the-blank",
          questions: [
            { id: 1, sentence: "Right now, she ___ a book in her room.", verb: "read", answer: "is reading" },
            { id: 2, sentence: "I can't talk on the phone because I ___ to work.", verb: "drive", answer: "am driving" },
            { id: 3, sentence: "They ___ a movie at the cinema this evening.", verb: "watch", answer: "are watching" },
            { id: 4, sentence: "He ___ for his final exams this week.", verb: "study", answer: "is studying" },
            { id: 5, sentence: "We can't play soccer now because it ___.", verb: "rain", answer: "is raining" },
          ],
        },
      },
       {
        id: "present-perfect",
        name: "Thì hiện tại hoàn thành",
        englishName: "Present Perfect",
        description: "Thì hiện tại hoàn thành được dùng để mô tả những hành động diễn ra trong quá khứ, kéo dài đến thời điểm hiện tại hoặc trong cả tương lai.",
        structureSimple: {
          positive: "S + have/ has + V-ed/PII + O",
          negative: "S + have/ has + not + V-ed/PII + O",
          question: "Have/ has + S + V-ed/PIII + O?",
        },
        usage: [
          "Diễn tả sự việc đã diễn ra nhưng không xác định rõ thời điểm.",
          "Diễn tả hành động, sự việc nào đó vừa mới xảy ra.",
          "Diễn tả hành động, sự việc đã xảy ra ở trong quá khứ và vẫn kéo dài đến hiện tại.",
          "Diễn tả một trải nghiệm, kinh nghiệm từ quá khứ.",
        ],
        examples: [
            { sentence: "My family has lived in Los Angeles for 3 years.", translation: "Gia đình mình đã sống ở Los Angeles được 3 năm." },
            { sentence: "Jane has not seen Tommy since 2010.", translation: "Jane đã không gặp Tommy kể từ năm 2010."}
        ],
        quiz: {
          title: "Bài luyện tập: Chia đúng động từ trong ngoặc",
          type: "fill-in-the-blank",
          questions: [
            { id: 1, sentence: "She ___ three different countries so far.", verb: "visit", answer: "has visited" },
            { id: 2, sentence: "They ___ dinner before the movie starts.", verb: "already eat", answer: "have already eaten" },
            { id: 3, sentence: "He ___ a member of the club since last year.", verb: "be", answer: "has been" },
            { id: 4, sentence: "I ___ my homework, so I can relax now.", verb: "just finish", answer: "have just finished" },
            { id: 5, sentence: "We ___ this type of cuisine before.", verb: "never try", answer: "have never tried" },
          ],
        },
      },
      {
        id: "present-perfect-continuous",
        name: "Thì hiện tại hoàn thành tiếp diễn",
        englishName: "Present Perfect Continuous",
        description: "Thì hiện tại hoàn thành tiếp diễn được dùng để mô tả hành động bắt đầu trong quá khứ, kéo dài cho đến hiện tại và có thể tiếp tục diễn ra trong tương lai, nhấn mạnh quá trình của hành động.",
        structureSimple: {
            positive: "S + have/ has + been + V-ing + O",
            negative: "S + have/ has + not + been + V-ing + O",
            question: "Have/ has + S + been + V-ing + O?"
        },
        usage: [
            "Diễn tả hành động bắt đầu từ quá khứ và tiếp tục diễn ra ở hiện tại (nhấn mạnh tính liên tục).",
            "Diễn tả hành động vừa mới kết thúc nhưng kết quả vẫn còn thấy được ở hiện tại.",
        ],
        examples: [
            { sentence: "Tom has been reading this novel since he bought it.", translation: "Tom đã đọc cuốn tiểu thuyết này kể từ lúc cậu ấy mua nó đến nay." },
            { sentence: "Jenny has not been playing badminton since 2021.", translation: "Jenny đã không chơi cầu lông kể từ năm 2021." }
        ],
        quiz: {
            title: "Bài luyện tập: Chia đúng động từ trong ngoặc",
            type: "fill-in-the-blank",
            questions: [
                { id: 1, sentence: "She ___ for the exam for the past few hours.", verb: "study", answer: "has been studying" },
                { id: 2, sentence: "They ___ on the project since yesterday morning.", verb: "work", answer: "have been working" },
                { id: 3, sentence: "He ___ the piano all afternoon.", verb: "practice", answer: "has been practicing" },
                { id: 4, sentence: "I ___ this book for a while, and it's really interesting.", verb: "read", answer: "have been reading" },
                { id: 5, sentence: "We ___ for the bus for over half an hour.", verb: "wait", answer: "have been waiting" }
            ]
        }
      }
    ],
  },
  {
    category: "Thì Quá Khứ",
    tenses: [
       {
        id: "past-simple",
        name: "Thì quá khứ đơn",
        englishName: "Past Simple",
        description: "Thì quá khứ đơn được dùng để diễn tả các sự việc đã xảy ra và đã kết thúc tại một thời điểm xác định trong quá khứ.",
        structure: [
          { type: "Khẳng định", regular: "S + V2/ Ved + O", toBe: "S + was/ were + N/ Adj" },
          { type: "Phủ định", regular: "S + did not/ didn’t + V + O", toBe: "S + was/ were + not + N/ Adj" },
          { type: "Nghi vấn", regular: "Did + S + V + O?", toBe: "Was/ Were + S + N/ Adj?" },
        ],
        usage: [
          "Diễn tả một sự việc, hành động đã diễn ra và kết thúc trong quá khứ.",
          "Diễn tả một hành động, sự việc lặp đi lặp lại ở quá khứ.",
          "Diễn tả các hành động xảy ra liên tiếp ở quá khứ.",
          "Dùng cho câu điều kiện loại II.",
        ],
        examples: [
          { sentence: "My sister visited the Ho Chi Minh museum last month.", translation: "Chị gái mình đã đến thăm viện bảo tàng Hồ Chí Minh vào tháng trước." },
          { sentence: "Henry didn’t go to school yesterday.", translation: "Henry đã không đi học vào hôm qua." },
        ],
        quiz: {
          title: "Bài luyện tập: Chia đúng động từ trong ngoặc",
          type: "fill-in-the-blank",
          questions: [
            { id: 1, sentence: "She ___ to Paris last summer for vacation.", verb: "go", answer: "went" },
            { id: 2, sentence: "They ___ the museum yesterday and learned a lot.", verb: "visit", answer: "visited" },
            { id: 3, sentence: "He ___ basketball with his friends after school yesterday.", verb: "play", answer: "played" },
            { id: 4, sentence: "I ___ a great movie at the cinema last night.", verb: "watch", answer: "watched" },
            { id: 5, sentence: "We ___ dinner at that new restaurant last weekend.", verb: "eat", answer: "ate" },
          ],
        },
      },
       {
        id: "past-continuous",
        name: "Thì quá khứ tiếp diễn",
        englishName: "Past Continuous",
        description: "Thì quá khứ tiếp diễn được dùng để nói về các hành động đồng thời diễn ra tại thời điểm xác định trong quá khứ, hoặc hành động đang diễn ra thì bị một hành động khác chen ngang.",
        structureSimple: {
          positive: "S + was/ were + V-ing + O",
          negative: "S + was/ were + not + V-ing + O",
          question: "Was/ were + S + V-ing + O?",
        },
        usage: [
          "Diễn tả hành động đang xảy ra tại 1 thời điểm cụ thể trong quá khứ.",
          "Diễn tả các hành động xảy ra đồng thời ở trong quá khứ.",
          "Diễn tả một hành động đang xảy ra thì có một hành động khác xen vào.",
          "Diễn tả hành động lặp đi lặp lại trong quá khứ và làm phiền người khác.",
        ],
        examples: [
            { sentence: "Henry was watching his favorite TV show at 8 p.m yesterday evening.", translation: "Henry đang xem chương trình TV yêu thích của cậu ấy vào lúc 8 giờ tối hôm qua." },
            { sentence: "They weren’t keeping silent when their teacher came in.", translation: "Họ đã không giữ im lặng khi giáo viên của họ bước vào."}
        ],
        quiz: {
          title: "Bài luyện tập: Chọn đáp án đúng",
          type: "multiple-choice",
          questions: [
            { id: 1, sentence: "What ___ when the power went out?", options: ["did you do", "were you do", "were you doing", "have you done"], answer: "were you doing" },
            { id: 2, sentence: "She ___ a book while her brother played outside.", options: ["reading", "was reading", "has reading", "had reading"], answer: "was reading" },
            { id: 3, sentence: "When I saw him, he ___ dinner in the kitchen.", options: ["cooked", "cooks", "had cooked", "was cooking"], answer: "was cooking" },
            { id: 4, sentence: "They ___ a movie when the storm started.", options: ["watched", "have watched", "were watch", "were watching"], answer: "were watching" },
            { id: 5, sentence: "Last night at 7 p.m, I ___ for my English test.", options: ["was studying", "study", "am studying", "had studied"], answer: "was studying" },
          ],
        },
      },
      {
        id: 'past-perfect',
        name: 'Thì quá khứ hoàn thành',
        englishName: 'Past Perfect',
        description: 'Thì quá khứ hoàn thành là thì được dùng để diễn tả một hành động xảy ra trước hành động khác trong quá khứ.',
        structureSimple: {
            positive: 'S + had + Ved/PII + O',
            negative: 'S + had + not + Ved/PII + O',
            question: 'Had + S + Ved/PII + O?',
        },
        usage: [
            'Diễn tả một hành động, sự việc đã xảy ra và hoàn thành trước một hành động, sự việc khác trong quá khứ.',
            'Diễn tả một hành động, sự việc đã xảy ra và kéo dài đến một thời điểm nhất định trong quá khứ.',
            'Diễn tả hành động xảy ra được xem như điều kiện đầu tiên cho một hành động khác trong quá khứ.',
            'Diễn tả điều kiện không tồn tại trong quá khứ của câu điều kiện loại 3.',
        ],
        examples: [
            {
                sentence: 'My family had used that washing machine for six years before it was out of order.',
                translation: 'Gia đình mình đã sử dụng chiếc máy giặt đó trong sáu năm trước khi nó không còn hoạt động được nữa.',
            },
            {
                sentence: 'Henry would have come to Jenny’s birthday party if he hadn’t missed the flight.',
                translation: 'Henry sẽ đến dự tiệc sinh nhật của Jenny nếu anh ấy không bị lỡ chuyến bay.',
            },
        ],
        quiz: {
            title: 'Bài luyện tập: Chia đúng động từ trong ngoặc',
            type: 'fill-in-the-blank',
            questions: [
                { id: 1, sentence: 'After she ___ her homework, she went to bed.', verb: 'finish', answer: 'had finished' },
                { id: 2, sentence: 'By the time we arrived, the movie ___.', verb: 'already start', answer: 'had already started' },
                { id: 3, sentence: 'He told me he ___ to Japan before he moved to London.', verb: 'never be', answer: 'had never been' },
                { id: 4, sentence: 'They ___ for an hour when the bus finally came.', verb: 'wait', answer: 'had waited' },
                { id: 5, sentence: 'I realized I ___ my keys at home.', verb: 'leave', answer: 'had left' }
            ]
        }
      },
      {
        id: 'past-perfect-continuous',
        name: 'Thì quá khứ hoàn thành tiếp diễn',
        englishName: 'Past Perfect Continuous',
        description: 'Thì quá khứ hoàn thành tiếp diễn được dùng khi bạn muốn nhấn mạnh tính tiếp diễn của một hành động, sự việc diễn ra trước một hành động khác ở trong quá khứ.',
        structureSimple: {
            positive: 'S + had + been + Ving + O',
            negative: 'S + had + not + been + Ving + O',
            question: 'Had + S + been + Ving + O?',
        },
        usage: [
            'Diễn tả quá trình 1 hành động đã xảy ra trong quá khứ và kéo dài liên tục đến 1 thời điểm khác trong quá khứ.',
            'Diễn tả một hành động hoặc sự việc nào đó là nguyên nhân của hành động hay sự việc khác trong quá khứ.',
        ],
        examples: [
            {
                sentence: 'My sister had been studying since 3:00 p.m before my parents came home.',
                translation: 'Em gái mình đã đang học bài từ lúc 3 giờ chiều trước khi bố mẹ mình về đến nhà.',
            },
            {
                sentence: 'Jane hadn’t been cleaning her room when her parents came home.',
                translation: 'Jane đã không có đang dọn dẹp phòng của cô ấy khi bố mẹ cô ấy về nhà.',
            },
        ],
        quiz: {
            title: 'Bài luyện tập: Chia đúng động từ trong ngoặc',
            type: 'fill-in-the-blank',
            questions: [
                { id: 1, sentence: 'By the time I arrived, they ___ for over an hour.', verb: 'wait', answer: 'had been waiting' },
                { id: 2, sentence: 'She ___ at that company for five years before she moved to a new job.', verb: 'work', answer: 'had been working' },
                { id: 3, sentence: 'We were tired because we ___ all day.', verb: 'hike', answer: 'had been hiking' },
                { id: 4, sentence: 'He ___ for the exam the whole week, so he felt well-prepared.', verb: 'study', answer: 'had been studying' },
                { id: 5, sentence: 'By the time the party started, they ___ the venue for hours.', verb: 'decorate', answer: 'had been decorating' },
            ]
        }
      },
    ],
  },
  {
    category: 'Thì Tương Lai',
    tenses: [
        {
            id: 'future-simple',
            name: 'Thì tương lai đơn',
            englishName: 'Future Simple',
            description: 'Khi không có kế hoạch làm gì trước khi nói, hoặc muốn diễn tả quyết định tự phát ngay tại thời điểm nói, bạn cần sử dụng thì tương lai đơn.',
            structureSimple: {
                positive: 'S + will/ shall + V + O',
                negative: 'S + will/ shall + not + V + O',
                question: 'Will/ shall + S + V + O?',
            },
            usage: [
                'Để nói về các kế hoạch được quyết định ngay vào thời điểm nói',
                'Đưa ra các lời đề nghị, yêu cầu, đề nghị, lời hứa.',
                'Diễn đạt một dự đoán không chắc chắn hoặc không có căn cứ.',
                'Đưa ra lời đe dọa hoặc cảnh báo.',
            ],
            examples: [
                {
                    sentence: 'Jane promises she will visit her grandmother next month.',
                    translation: 'Jane hứa rằng cô ấy sẽ đến thăm bà vào tháng sau.',
                },
                { sentence: 'Will you clean the room?', translation: 'Bạn sẽ dọn phòng chứ?' },
            ],
            quiz: {
                title: 'Bài tập: Câu nào sau đây đúng với thì tương lai đơn?',
                type: 'multiple-choice',
                questions: [
                    { id: 1, sentence: 'Which is correct?', options: ["She will visit her grandparents next weekend.", "She visited her grandparents next weekend.", "She is visiting her grandparents next weekend.", "She visits her grandparents next weekend."], answer: 'She will visit her grandparents next weekend.' },
                    { id: 2, sentence: 'Which is correct?', options: ["I think it was rain tomorrow, so bring an umbrella.", "I think it is raining tomorrow, so bring an umbrella.", "I think it will rain tomorrow, so bring an umbrella.", "I think it has been rain tomorrow, so bring an umbrella."], answer: 'I think it will rain tomorrow, so bring an umbrella.' },
                    { id: 3, sentence: 'Which is correct?', options: ["They will take a vacation in Europe next summer.", "They will take a vacation in Europe last summer.", "They take a vacation in Europe next summer.", "They take a vacation in Europe last summer."], answer: 'They will take a vacation in Europe next summer.' },
                    { id: 4, sentence: 'Which is correct?', options: ["John will start his new job on Monday.", "John starts his new job on Monday.", "John is starting his new job on Monday.", "John will start his new job last week."], answer: 'John will start his new job on Monday.' },
                    { id: 5, sentence: 'Which is correct?', options: ["We will attend a conference last month to learn about new technologies.", "We are attending a conference next month to learn about new technologies.", "We will attend a conference next month to learn about new technologies.", "We were attending a conference next month to learn about new technologies."], answer: 'We will attend a conference next month to learn about new technologies.' }
                ]
            }
        },
        {
            id: 'near-future',
            name: 'Thì tương lai gần',
            englishName: 'Near Future (be going to)',
            description: 'Thì tương lai gần được dùng để nói về các quyết định hoặc kế hoạch đã được chuẩn bị từ trước, hoặc thể hiện một dự đoán nào đó có căn cứ.',
            structureSimple: {
                positive: 'S + be + going to + V + O',
                negative: 'S + be + not + going to + V + O',
                question: 'Be + S + going to + V + O?',
            },
            usage: [
                'Diễn tả một hành động nào đó sắp xảy ra ở tương lai gần.',
                'Diễn tả dự đoán của người nói (có dự tính từ trước hoặc khả năng xảy ra cao).',
                'Diễn tả một dự định từ trong quá khứ vẫn chưa được thực hiện.',
            ],
            examples: [
                { sentence: 'Tomorrow we are going to visit my friends in Da Nang. We have just bought the ticket.', translation: 'Ngày mai chúng mình sẽ đi thăm các bạn ở Đà Nẵng. Chúng mình vừa mới mua vé rồi.' },
                { sentence: 'Henry is going to walk to school if his father cannot repair his bike.', translation: 'Henry sẽ đi bộ đến trường nếu bố cậu ấy không thể sửa xe đạp cho cậu ấy.' },
            ],
            quiz: {
                title: 'Bài luyện tập: Chia đúng động từ',
                type: 'fill-in-the-blank',
                questions: [
                    { id: 1, sentence: 'Look at those dark clouds! It ___.', verb: 'rain', answer: 'is going to rain' },
                    { id: 2, sentence: 'She has a ticket. She ___ the concert tonight.', verb: 'attend', answer: 'is going to attend' },
                    { id: 3, sentence: 'I ___ my room tomorrow.', verb: 'clean', answer: 'am going to clean' },
                    { id: 4, sentence: 'They ___ a new house next year.', verb: 'buy', answer: 'are going to buy' },
                    { id: 5, sentence: 'He ___ his grandparents this weekend.', verb: 'visit', answer: 'is going to visit' }
                ]
            }
        },
        {
            id: 'future-perfect-continuous',
            name: 'Tương lai hoàn thành tiếp diễn',
            englishName: 'Future Perfect Continuous',
            description: 'Thì tương lai hoàn thành tiếp diễn được dùng để nhấn mạnh 1 hành động, sự việc sẽ xảy ra và kéo dài liên tục đến trước một thời điểm/ hành động nào đó trong tương lai.',
            structureSimple: {
                positive: 'S + will + have + been + Ving + O',
                negative: 'S + will + not + have + been + Ving + O',
                question: 'Will + S + have + been + Ving + O?',
            },
            usage: [
                'Nhấn mạnh tính liên tục của một hành động hoặc sự việc so với hành động, sự việc khác xảy ra ở tương lai.',
                'Diễn tả một hành động, sự việc nào đó xảy ra và kéo dài liên tục đến một thời điểm cụ thể trong tương lai.',
            ],
            examples: [
                {
                    sentence: 'I will have been waiting for Jane for three hours by six o’clock.',
                    translation: 'Mình sẽ đợi Jane trong 3 tiếng cho đến 6 giờ.',
                },
                {
                    sentence: 'Will you have been playing guitar for 2 years by August 14th?',
                    translation: 'Có phải bạn sẽ chơi ghi-ta được 2 năm vào ngày 14 tháng 8 không?',
                },
            ],
            quiz: {
                title: 'Bài luyện tập: Hoàn thành các câu sau',
                type: 'fill-in-the-blank',
                questions: [
                    { id: 1, sentence: 'By this time tomorrow, she ___ for the exam for six hours.', verb: 'study', answer: 'will have been studying' },
                    { id: 2, sentence: 'I ___ on this project for a month by the end of next week.', verb: 'work', answer: 'will have been working' },
                    { id: 3, sentence: 'They ___ around the world for a year when they return home.', verb: 'travel', answer: 'will have been traveling' },
                    { id: 4, sentence: 'He ___ the piano for ten years by the time he performs on stage.', verb: 'play', answer: 'will have been playing' },
                    { id: 5, sentence: 'By the time you arrive, we ___ the party for hours.', verb: 'prepare', answer: 'will have been preparing' },
                ]
            }
        }
    ]
  }
];