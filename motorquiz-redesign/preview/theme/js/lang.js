/* Language switcher (km / en / zh), stored in the browser only.
   The pages are written in Khmer; for English and Chinese every visible text is looked up in D
   (exact text -> [English, Chinese]) or matched by a pattern (numbers, dates). Switching reloads the page. */
(function () {
    var KEY = 'qp_lang';
    var LANGS = [
        { code: 'km', name: 'ខ្មែរ', flag: '/img/flags/flag-km.png' },
        { code: 'en', name: 'English', flag: '/img/flags/flag-en.png' },
        { code: 'zh', name: '中文', flag: '/img/flags/flag-zh.svg' }
    ];
    function raw() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
    function current() { var c = raw(); return LANGS.filter(function (l) { return l.code === c; })[0] || LANGS[0]; }
    function setLang(code) { try { localStorage.setItem(KEY, code); } catch (e) {} location.reload(); }
    var lang = current().code, idx = lang === 'en' ? 0 : 1;
    document.documentElement.setAttribute('lang', lang);

    var D = {
        // home + nav
        'សួស្តី ភ្ញៀវ!': ['Hi, Guest!', '你好，访客！'],
        'ចូលដើម្បីលេង និងឈ្នះម៉ូតូ': ['Log in to play and win a motorbike', '登录即可答题赢摩托车'],
        'លេងកម្រងសំណួរ': ['Play quizzes', '玩测验'],
        'ឈ្នះម៉ូតូ 1 គ្រឿង': ['Win 1 motorbike', '赢1辆摩托车'],
        'រៀងរាល់សប្តាហ៍!': ['every week!', '每周一辆！'],
        'តារាងពិន្ទុប្រចាំសប្តាហ៍': ['Weekly leaderboard', '每周排行榜'],
        'មើលតារាងពិន្ទុទាំងមូល': ['View full leaderboard', '查看完整排行榜'],
        'លេងឥឡូវ': ['Play now', '立即游玩'],
        'លេង': ['Play', '游戏'],
        'រង្វាន់': ['Prizes', '奖品'],
        'ហាង': ['Shop', '商店'],
        'គណនី': ['Account', '账户'],
        // prize
        'រង្វាន់ធំ': ['Grand prize', '大奖'],
        'Motorbike 1 រៀងរាល់សប្តាហ៍': ['1 motorbike every week', '每周1辆摩托车'],
        'អ្នកឈ្នះ 1 នាក់/សប្តាហ៍': ['1 winner / week', '每周1名获奖者'],
        'រង្វាន់តារាងពិន្ទុប្រចាំសប្តាហ៍': ['Weekly leaderboard prizes', '每周排行榜奖励'],
        'អ្នកលេងកំពូល 3 នាក់': ['Top 3 players', '前3名玩家'],
        'អ្នកលេង': ['Player', '玩家'],
        'ពិន្ទុ': ['Points', '积分'],
        'ចូលដើម្បីចូលរួមតារាងពិន្ទុ': ['Log in to join the leaderboard', '登录参与排行榜'],
        'ការចាប់រង្វាន់ប្រចាំសប្តាហ៍': ['Weekly lucky draw', '每周幸运抽奖'],
        'លេងសំណួរកាន់តែច្រើន ដើម្បីទទួលបានសិទ្ធិចាប់រង្វាន់កាន់តែច្រើន សម្រាប់ឱកាសឈ្នះម៉ូតូ': ['Play more quizzes to earn more draw entries and a better chance to win the motorbike', '多玩测验可获得更多抽奖资格，提高赢取摩托车的机会'],
        'សិទ្ធិចាប់រង្វាន់របស់ខ្ញុំ': ['My draw entries', '我的抽奖资格'],
        'ចូលដើម្បីចាប់ផ្តើមប្រមូល': ['Log in to start collecting', '登录开始收集'],
        'ចាប់រង្វាន់ក្នុង': ['Draw in', '距离开奖'],
        'សប្តាហ៍នេះ': ['This week', '本周'],
        'ថ្ងៃចាប់រង្វាន់': ['Draw day', '开奖日'],
        'ចូលដើម្បីចូលរួម': ['Log in to join', '登录参与'],
        'សិទ្ធិច្រើនបំផុតទាំង 10': ['Top 10 by entries', '资格数前10名'],
        'សិទ្ធិ': ['Entries', '资格'],
        'កំពុងចាប់រង្វាន់': ['Draw in progress', '正在抽奖'],
        'ការចាប់រង្វាន់កំពុងប្រព្រឹត្តទៅ!': ['The draw is happening!', '抽奖进行中！'],
        'អ្នកឈ្នះកំពុងត្រូវបានជ្រើសរើសដោយចៃដន្យពីសិទ្ធិចាប់រង្វាន់ដែលមានសុពលភាពទាំងអស់។': ['The winner is picked at random from all valid entries.', '获奖者将从所有有效资格中随机抽取。'],
        'សិទ្ធិរបស់ខ្ញុំក្នុងការចាប់រង្វាន់នេះ': ['My entries in this draw', '我在本次抽奖的资格'],
        'កំពុងដំណើរការ': ['In progress', '进行中'],
        'បានបិទការចូលរួម': ['Entries closed', '已截止参与'],
        'បានពិនិត្យសិទ្ធិ': ['Entries checked', '资格已核对'],
        'កំពុងចាប់អ្នកឈ្នះ': ['Picking the winner', '正在抽取获奖者'],
        'បានប្រកាសអ្នកឈ្នះ': ['Winner announced', '已公布获奖者'],
        'បន្តលេង': ['Keep playing', '继续游玩'],
        'លទ្ធផលនឹងបង្ហាញនៅទំព័រនេះ · សិទ្ធិថ្មីនឹងរាប់សម្រាប់វគ្គបន្ទាប់': ['Results will show on this page · new entries count for the next draw', '结果将显示在此页面 · 新资格计入下一轮'],
        'យើងមានអ្នកឈ្នះហើយ!': ['We have a winner!', '我们有获奖者了！'],
        'បានជ្រើសរើសអ្នកឈ្នះ': ['Winner selected', '已选出获奖者'],
        'កំពុងផ្ទុកលទ្ធផល…': ['Loading results…', '正在加载结果…'],
        // shop
        'ទិញការលេង និងសិទ្ធិចាប់រង្វាន់។ អ្នកអាចទិញគម្រោងបានច្រើនដងតាមចិត្ត។': ['Buy plays and draw entries. You can buy plans as many times as you like.', '购买游戏次数和抽奖资格，可无限次购买套餐。'],
        'ទិញ': ['Buy', '购买'],
        'ពេញនិយម': ['Popular', '热门'],
        // leaderboard
        'ប្រាក់រង្វាន់សរុបសប្តាហ៍នេះ': ['Total cash prizes this week', '本周现金奖励总额'],
        'កំណត់ឡើងវិញក្នុង': ['Resets in', '重置倒计时'],
        'តំបន់រង្វាន់ជាសាច់ប្រាក់': ['Cash prize zone', '现金奖励区'],
        'ចូលរួមតារាងពិន្ទុ': ['Join the leaderboard', '加入排行榜'],
        'ចូល': ['Log in', '登录'],
        'ត្រឡប់ទៅរង្វាន់': ['Back to prizes', '返回奖品'],
        // login
        'ត្រៀមសាកល្បងចំណេះដឹងរបស់អ្នកហើយឬនៅ?': ['Ready to test your knowledge?', '准备好测试你的知识了吗？'],
        'បញ្ចូលលេខ cellcard របស់លោកអ្នក': ['Enter your cellcard number', '请输入您的 cellcard 号码'],
        'ចូលគណនី': ['Log in', '登录账户'],
        'ត្រូវការលេខទូរស័ព្ទ cellcard? ទទួលបាន eSIM': ['Need a cellcard number? Get an eSIM', '需要 cellcard 号码？获取 eSIM'],
        'លេខទូរស័ព្ទ': ['Phone number', '手机号码'],
        'ផ្ទៀងផ្ទាត់លេខកូដរបស់អ្នក': ['Verify your code', '验证您的验证码'],
        'យើងបានផ្ញើលេខកូដ 6 ខ្ទង់តាម SMS ទៅកាន់': ['We sent a 6-digit code by SMS to', '我们已通过短信发送6位验证码至'],
        'បញ្ជាក់': ['Confirm', '确认'],
        'បញ្ចូលលេខកូដ 6 ខ្ទង់': ['Enter the 6-digit code', '请输入6位验证码'],
        // profile
        'ការជាវរបស់ខ្ញុំ': ['My subscription', '我的订阅'],
        'សកម្ម': ['Active', '有效'],
        'ក្នុងមួយថ្ងៃ': ['per day', '每天'],
        'មានសុពលភាពរហូតដល់': ['Valid until', '有效期至'],
        'លេងនៅសល់': ['Plays left', '剩余次数'],
        'ទិញការលេងបន្ថែម': ['Buy more plays', '购买更多次数'],
        'ប្រវត្តិ': ['History', '历史记录'],
        'ភាសា': ['Language', '语言'],
        'រចនាប័ទ្ម': ['Theme', '主题'],
        'ពន្លឺថ្ងៃលិច': ['Sunset Glow', '日落光辉'],
        'មេឃស្រឡះ': ['Sky', '天空'],
        'បៃតងស្រាល': ['Mint', '薄荷'],
        'ស្វាយស្រាល': ['Lavender', '薰衣草'],
        'ផ្កាកុលាប': ['Rose', '玫瑰'],
        'ខ្សាច់': ['Sand', '沙色'],
        'ខ្សែកោងពណ៌ខៀវ': ['Blue Squiggle', '蓝色波浪线'],
        'ខ្សែកោងបុរាណ': ['Retro Squiggle', '复古波浪线'],
        'រលកពណ៌បៃតង': ['Green Wave', '绿色波浪'],
        'សត្វស្លាប': ['Birds', '飞鸟'],
        'ត្រី': ['Fish', '小鱼'],
        'សំឡេង': ['Sound', '声音'],
        'លក្ខខណ្ឌ និងតម្រូវការ': ['Terms & Conditions', '条款与细则'],
        'ទាក់ទងមកយើង': ['Contact us', '联系我们'],
        'ចាកចេញ': ['Log out', '退出登录'],
        'ចាកចេញ?': ['Log out?', '退出登录？'],
        'អ្នកនឹងត្រូវចូលម្តងទៀត ដើម្បីលេង MotorQuiz និងប្រមូលសិទ្ធិចាប់រង្វាន់។': ['You will need to log in again to play MotorQuiz and collect draw entries.', '您需要重新登录才能玩 MotorQuiz 并收集抽奖资格。'],
        'បោះបង់': ['Cancel', '取消'],
        'បាទ/ចាស ចាកចេញ': ['Yes, log out', '是的，退出'],
        'ជ្រើសរើសផ្ទាំងរូបភាពសម្រាប់កម្មវិធី': ['Pick a wallpaper for the app', '为应用选择壁纸'],
        'ជ្រើសរើសភាសា': ['Choose your language', '选择语言'],
        'រួចរាល់': ['Done', '完成'],
        'កែរូបភាពប្រវត្តិរូប': ['Edit profile photo', '编辑头像'],
        'ត្រឡប់ក្រោយ': ['Back', '返回'],
        // history
        'វគ្គដែលបានលេង': ['Rounds played', '已玩轮数'],
        'ចម្លើយត្រឹមត្រូវ': ['Correct answers', '答对题数'],
        'ពិន្ទុសរុប': ['Total points', '总积分'],
        'ទាំងអស់': ['All', '全部'],
        'ថ្ងៃនេះ': ['Today', '今天'],
        'វគ្គ MotorQuiz': ['MotorQuiz round', 'MotorQuiz 回合'],
        'មិនមានប្រវត្តិក្នុងរយៈពេលនេះទេ': ['No rounds in this period', '此时间段内没有记录'],
        // terms
        'ចុចលើផ្នែកណាមួយ ដើម្បីអានលម្អិត។': ['Tap a section to read the details.', '点击任一部分查看详情。'],
        'ក្បួនទូទៅ': ['General rules', '常规规则'],
        'អ្នកត្រូវមានលេខ Cellcard និងគម្រោង MotorQuiz ដែលកំពុងដំណើរការ ដើម្បីលេង។': ['You need a Cellcard number and an active MotorQuiz plan to play.', '您需要 Cellcard 号码和有效的 MotorQuiz 套餐才能游玩。'],
        'អ្នកប្រើប្រាស់ទទួលខុសត្រូវចំពោះភាពត្រឹមត្រូវនៃព័ត៌មានគណនីរបស់ខ្លួន។': ['Users are responsible for the accuracy of their account information.', '用户须对其账户信息的准确性负责。'],
        'អនុញ្ញាតឱ្យមានតែមួយគណនីក្នុងមួយអ្នកប្រើប្រាស់ប៉ុណ្ណោះ។ ការមានច្រើនគណនីនឹងត្រូវបានដកសិទ្ធិ។': ['Only one account per user is allowed. Multiple accounts will result in disqualification.', '每位用户仅限一个账户，拥有多个账户将被取消资格。'],
        'ការចូលរួមកម្រងសំណួរ': ['Quiz participation', '参与测验'],
        'មួយវគ្គមានសំណួរពិត ឬមិនពិតរហូតដល់ 10 ហើយមួយសំណួរមាន 20 វិនាទី។ សំណួរដែលមិនបានឆ្លើយទាន់ពេលរាប់ជាខុស។': ['Each round has up to 10 True or False questions, with 20 seconds per question. A question not answered in time counts as missed.', '每轮最多10道判断题，每题20秒。超时未答视为答错。'],
        'អ្នកប្រើប្រាស់ត្រូវឆ្លើយសំណួរទាំងអស់ដោយគ្មានជំនួយពីខាងក្រៅ លើកលែងតែមានចែងផ្សេង។': ['Users must answer all questions without external help unless stated otherwise.', '除非另有说明，用户须在无外部帮助的情况下作答。'],
        'ហាមប្រើឧបករណ៍ស្វ័យប្រវត្តិ បូត ឬកម្មវិធីភាគីទីបីដាច់ខាត។': ['Use of automated tools, bots or third-party software is strictly prohibited.', '严禁使用自动化工具、机器人或第三方软件。'],
        'ពិន្ទុ និងសិទ្ធិចាប់រង្វាន់': ['Points and entries', '积分与抽奖资格'],
        'ចម្លើយត្រឹមត្រូវនីមួយៗទទួលបាន 1 ពិន្ទុ។': ['Each correct answer earns 1 point.', '每答对一题得1分。'],
        'រាល់ចម្លើយត្រឹមត្រូវ 5 ទទួលបានសិទ្ធិចាប់រង្វាន់បន្ថែម 1 បន្ថែមលើសិទ្ធិពីគម្រោងរបស់អ្នក។': ['Every 5 correct answers earn 1 extra draw entry, on top of the entries from your plan.', '每答对5题可额外获得1个抽奖资格，另加套餐自带的资格。'],
        'ពិន្ទុរបស់អ្នកត្រូវបានរក្សាទុកក្នុងប្រវត្តិ។ ភាពខុសគ្នាណាមួយត្រូវរាយការណ៍ក្នុងរយៈពេល 24 ម៉ោង។': ['Your points are saved in History; any discrepancies must be reported within 24 hours.', '您的积分保存在历史记录中；如有差异须在24小时内反馈。'],
        'រង្វាន់ និងការទទួលរង្វាន់': ['Rewards and prizes', '奖励与奖品'],
        'ការចាប់រង្វាន់ប្រចាំសប្តាហ៍៖ ម៉ូតូ 1 គ្រឿងត្រូវបានចាប់រង្វាន់រៀងរាល់សប្តាហ៍។': ['Weekly lucky draw: 1 motorbike is given away every week.', '每周幸运抽奖：每周送出1辆摩托车。'],
        'តារាងពិន្ទុប្រចាំសប្តាហ៍៖ អ្នកលេងដែលមានពិន្ទុខ្ពស់ជាងគេទទួលបានប្រាក់រង្វាន់ជាសាច់ប្រាក់។': ['Weekly leaderboard: the top players by points win cash prizes.', '每周排行榜：积分最高的玩家可获得现金奖励。'],
        'អ្នកប្រើប្រាស់ត្រូវផ្ទៀងផ្ទាត់អត្តសញ្ញាណមុនទាមទាររង្វាន់។': ['Users must verify their identity before claiming prizes.', '领取奖品前，用户须验证身份。'],
        'រង្វាន់មិនអាចផ្ទេរបានទេ ហើយម៉ូតូមិនអាចប្តូរជាសាច់ប្រាក់បានទេ។': ['Prizes are non-transferable. The motorbike cannot be exchanged for cash.', '奖品不可转让，摩托车不可兑换现金。'],
        'ការលេងដោយយុត្តិធម៌': ['Fair play and conduct', '公平游戏与行为'],
        'ការបន្លំ រួមទាំងការចែករំលែកចម្លើយ ឬការសមគំនិត នឹងត្រូវដកសិទ្ធិភ្លាមៗ។': ['Cheating, including sharing answers or collusion, will result in immediate disqualification.', '作弊（包括分享答案或串通）将被立即取消资格。'],
        'អ្នកប្រើប្រាស់ដែលបំពានលើក្បួននឹងត្រូវហាមឃាត់ពីវេទិកា។': ['Users found violating the rules will be banned from the platform.', '违反规则的用户将被禁止使用本平台。'],
        'ឯកជនភាព និងទិន្នន័យ': ['Privacy and data', '隐私与数据'],
        'ទិន្នន័យដែលប្រមូលបានត្រូវប្រើសម្រាប់តែប្រវត្តិលេង តារាងពិន្ទុ និងការចែកចាយរង្វាន់ប៉ុណ្ណោះ។': ['Data collected is used only for game history, the leaderboard and prize distribution.', '所收集的数据仅用于游戏历史、排行榜和奖品发放。'],
        'ព័ត៌មានផ្ទាល់ខ្លួននឹងមិនត្រូវបានចែករំលែកជាមួយភាគីទីបីដោយគ្មានការយល់ព្រមទេ។': ['Personal information will not be shared with third parties without consent.', '未经同意，不会与第三方共享个人信息。'],
        'ការដោះស្រាយវិវាទ': ['Dispute resolution', '争议解决'],
        'វិវាទទាក់ទងនឹងពិន្ទុ ចំណាត់ថ្នាក់ ឬរង្វាន់ ត្រូវដាក់ជូនក្នុងរយៈពេល 7 ថ្ងៃ តាមទំព័រទាក់ទងមកយើង។': ['Disputes about scores, rankings or prizes must be submitted within 7 days via Contact us.', '有关积分、排名或奖品的争议须在7天内通过“联系我们”提交。'],
        'ការសម្រេចចិត្តរបស់អ្នកគ្រប់គ្រងគឺជាការចុងក្រោយ និងមានអានុភាពចងភ្ជាប់។': ["The administrator's decision is final and binding.", '管理员的决定为最终决定，具有约束力。'],
        'ការផ្លាស់ប្តូរក្បួន': ['Changes to the rules', '规则变更'],
        'យើងរក្សាសិទ្ធិកែប្រែក្បួនទាំងនេះគ្រប់ពេលវេលា។': ['We reserve the right to change these rules at any time.', '我们保留随时修改这些规则的权利。'],
        'អ្នកប្រើប្រាស់នឹងត្រូវបានជូនដំណឹងអំពីការផ្លាស់ប្តូរតាមអ៊ីមែល ឬការជូនដំណឹង។': ['Users will be notified of changes by email or notifications.', '规则变更将通过邮件或通知告知用户。'],
        // contact
        'មានសំណួរមែនទេ?': ['Got a question?', '有问题吗？'],
        'ក្រុមការងាររបស់យើងរីករាយជួយអ្នក។ សូមជ្រើសរើសវិធីទំនាក់ទំនង។': ["Our team is happy to help. Choose how you'd like to reach us.", '我们的团队乐意为您提供帮助，请选择联系方式。'],
        'ជជែកជាមួយយើង · ឆ្លើយតបក្នុងរយៈពេលប៉ុន្មាននាទី': ['Chat with us · usually replies in minutes', '与我们聊天 · 通常几分钟内回复'],
        'អ៊ីមែល': ['Email', '邮件'],
        'ម៉ោងគាំទ្រ៖ ច័ន្ទ – សៅរ៍ ម៉ោង 08:00 – 20:00': ['Support hours: Mon – Sat, 08:00 – 20:00', '客服时间：周一至周六 08:00 – 20:00'],
        'អានលក្ខខណ្ឌ និងតម្រូវការ': ['Read Terms & Conditions', '阅读条款与细则'],
        // alerts from the preview login
        'ការមើលជាមុន៖ កម្រងសំណួរដំណើរការតែនៅក្នុងកម្មវិធីពិតប៉ុណ្ណោះ។': ['Preview: quizzes only run in the real app.', '预览：测验仅在正式应用中运行。']
    };

    var MONTHS = ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'];
    var EN_M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    function ord(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }

    // Text with numbers or dates, e.g. "2,540 ពិន្ទុ", "31 ធ្នូ 2026", "លេង 10 ដង · សិទ្ធិចាប់រង្វាន់ 5"
    function pattern(s) {
        var m, out = s, changed = false;
        function sub(re, en, zh) { out = out.replace(re, function () { changed = true; var a = arguments; return idx === 0 ? en.apply(null, a) : zh.apply(null, a); }); }
        MONTHS.forEach(function (mn, i) {
            sub(new RegExp('(\\d+) ' + mn + '(?: (\\d{4}))?', 'g'),
                function (_, d, y) { return d + ' ' + EN_M[i] + (y ? ' ' + y : ''); },
                function (_, d, y) { return (y ? y + '年' : '') + (i + 1) + '月' + d + '日'; });
        });
        sub(/លេង (\d+) ដង · សិទ្ធិចាប់រង្វាន់ (\d+)/g, function (_, a, b) { return a + ' plays · ' + b + ' draw entries'; }, function (_, a, b) { return a + ' 次游戏 · ' + b + ' 个抽奖资格'; });
        sub(/(\d+)\/(\d+) ត្រឹមត្រូវ · ([\d,]+) ពិន្ទុ/g, function (_, a, b, p) { return a + '/' + b + ' correct · ' + p + ' points'; }, function (_, a, b, p) { return '答对 ' + a + '/' + b + ' · ' + p + ' 分'; });
        sub(/^ទី (\d+)$/, function (_, n) { return ord(+n); }, function (_, n) { return '第' + n + '名'; });
        sub(/([\d,]+) ពិន្ទុ/g, function (_, n) { return n + ' pts'; }, function (_, n) { return n + ' 分'; });
        sub(/(\d+) ថ្ងៃ/g, function (_, n) { return n + (+n === 1 ? ' day' : ' days'); }, function (_, n) { return n + ' 天'; });
        return changed ? out : null;
    }

    function tr(text) {
        if (idx === 0 && lang === 'km') return text;
        var core = text.trim();
        if (!core) return text;
        var hit = D[core], lead = text.match(/^\s*/)[0], tail = text.match(/\s*$/)[0];
        if (hit) return lead + hit[idx] + tail;
        // the same text with a trailing arrow or similar ("មើលតារាងពិន្ទុទាំងមូល →")
        var m = core.match(/^(.*?)\s*([→›»…:]+)$/);
        if (m && D[m[1]]) return lead + D[m[1]][idx] + ' ' + m[2] + tail;
        var p = pattern(core);
        return p ? lead + p + tail : text;
    }

    var ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
    function walk(root) {
        if (lang === 'km') return;
        if (root.nodeType === 3) { var v = tr(root.nodeValue); if (v !== root.nodeValue) root.nodeValue = v; return; }
        if (root.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(root.tagName)) return;
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
        while ((n = w.nextNode())) { if (n.parentNode && !/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName)) list.push(n); }
        list.forEach(function (t) { var v = tr(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v; });
        [root].concat([].slice.call(root.querySelectorAll('*'))).forEach(function (el) {
            ATTRS.forEach(function (a) { var x = el.getAttribute && el.getAttribute(a); if (x) { var y = tr(x); if (y !== x) el.setAttribute(a, y); } });
        });
    }

    function start() {
        walk(document.body);
        if (lang === 'km') return;
        if (document.title) document.title = tr(document.title);
        new MutationObserver(function (muts) {
            muts.forEach(function (m) {
                if (m.type === 'characterData') walk(m.target);
                m.addedNodes.forEach(walk);
            });
        }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

    window.MQLang = { LANGS: LANGS, current: current, set: setLang, t: function (s) { return tr(s); } };
})();
