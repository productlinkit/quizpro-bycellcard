<?php

return [
    'common' => [
        'points' => 'Points',
        'xp' => 'XP',
        'level' => 'Level',
        'level_short' => 'Lv.',
        'days' => 'days',
        'day' => 'day',
        // Reproduces the exact former concatenation `$rank . ' ' . 'Rank'`
        // (number then noun) as a single placeholder string, so English
        // output stays byte-identical while Burmese can put the noun first.
        'rank_position' => ':rank Rank',
        // Same rationale as rank_position: reproduces the former
        // `number_format($xp) . ' ' . 'XP'` concatenation exactly.
        'xp_amount' => ':amount XP',
        'see_all' => 'See All',
        'cancel' => 'Cancel',
        'back' => 'Back',
        'close' => 'Close',
        // Sweetalert2 toast titles. Used on any portal screen whose
        // controller flashes session('success')/('failed')/('info') —
        // currently profile/index.blade.php (success, failed) and
        // home/index.blade.php (failed, info). Kept generic under
        // `common` rather than duplicated per-screen since the wording
        // is identical everywhere it appears.
        'toast_success' => 'Success!',
        'toast_failed' => 'Failed!',
        'toast_info' => 'Info!',
    ],
    'nav' => [
        'home' => 'Home',
        'categories' => 'Categories',
        'search' => 'Search',
        'ranking' => 'Ranking',
        'profile' => 'Profile',
        'main_navigation' => 'Main navigation',
    ],
    'settings' => [
        'title' => 'Settings',
        'preferences' => 'PREFERENCES',
        'general' => 'GENERAL',
        'notifications' => 'Notifications',
        'dark_mode' => 'Dark Mode',
        'sound_effects' => 'Sound Effects',
        'vibration' => 'Vibration',
        'language' => 'Language',
        'privacy_policy' => 'Privacy Policy',
        'terms_of_service' => 'Terms of Service',
        'faq' => 'FAQ',
        'app_version' => 'App Version',
        // Section-label above the language list on portal.language.index --
        // ALL-CAPS to match its section-label siblings above (preferences,
        // general), since offcanvas removal left this as the only consumer.
        'choose_language' => 'CHOOSE LANGUAGE',
    ],
    'home' => [
        'greeting' => 'Hey there 👋',
        'guest' => 'Guest',
        'guest_hi' => 'Hi, Guest!',
        'guest_hint' => 'Login to play & win a motorbike',
        'login' => 'Login',
        'total_points' => 'Total Points',
        'categories' => 'Categories',
        'daily_challenge' => 'Daily Challenge',
        'daily_challenge_subtitle' => "Test your knowledge with today's quiz!",
        'start' => 'Start',
        'no_categories' => 'No categories available yet.',
        'lucky_draw_title' => 'Lucky Draw is live!',
        'lucky_draw_subtitle' => 'Play quizzes, collect tickets, win prizes',
        'play_now' => 'Play Now',
        'quick_none' => 'No quizzes are available in your language yet',
        'win_every_week' => 'Win 1 Motorbike every week',
        // The three lines of the Home headline (redesign): "Play Quiz & / Win 1 Motorbike / Every Week!".
        'hero_play_quiz' => 'Play Quiz &',
        'hero_win_motorbike' => 'Win 1 Motorbike',
        'hero_every_week' => 'Every Week!',
        'view_full_leaderboard' => 'View Full Leaderboard',
        'lb_prize_strip' => 'Weekly Leaderboard Prize',
        'my_tickets' => 'My tickets',
        'tickets_hint' => 'Collect tickets, win prizes',
        'tickets_login' => 'Login to earn Lucky Draw tickets',
        'tickets_count' => '{1} :count ticket|[2,*] :count tickets',
        'all_played' => 'Subscribe to continue playing',
        'banner_alt' => 'Win a Yamaha NMAX Motorbike!',
    ],
    'categories' => [
        'title' => 'Categories',
        'search_topics' => 'Search topics...',
        'quizzes_count' => ':count quizzes',
        'none_yet' => 'No quizzes available yet.',
    ],
    'search' => [
        'title' => 'Search',
        // The Search screen's own input placeholder/aria-label. Kept a
        // separate key from categories.search_topics (used by the
        // Categories screen's search field) even though the value is
        // identical today — the two fields belong to different screens and
        // m15 moves this screen off borrowing the other screen's key. See
        // resources/views/portal/search/index.blade.php.
        'placeholder' => 'Search topics...',
        'type_to_begin' => 'Type something to begin.',
        'no_results' => 'No results for ":term".',
        'no_results_in_category' => 'No results for ":term" in :category.',
        'none_in_category' => 'No quizzes in :category yet.',
        'category_not_found' => 'Category not found.',
        'category_selected' => 'Category selected',
        'find_quiz' => 'Find Quiz',
        'input_placeholder' => 'Search...',
        'recommended' => 'Recommended for You',
        'results_for' => 'Results for ":term"',
    ],
    'leaderboard' => [
        'title' => 'Leaderboard',
        'no_rankings' => 'No rankings yet.',
        // The highlighted "you" row (#14:1347 in the Figma frame) shows
        // this label instead of the acting user's own username — database
        // content (the username) is never translated, but this word is
        // interface chrome standing in for it on that one row.
        'you' => 'You',
        'prizes_this_month' => 'Prizes this month',
        'prizes_title' => 'Prizes',
        'ends_in_days' => '{0} Ends in :n days|{1} Ends in :n day|[2,*] Ends in :n days',
        'ends_in_hours' => '{0} Ends in :n hours|{1} Ends in :n hour|[2,*] Ends in :n hours',
        'ended' => 'Ended',
    ],
    'quiz' => [
        'question_of' => 'Question :number/:total',
        // The play screen renders a question-progress phrase in two
        // places with two different Figma-specified wordings: the banner
        // badge uses the slash format above ("Question 3/10"), while the
        // question-card caption below it uses the word format ("Question
        // 3 of 10"). They must stay two distinct keys — collapsing them
        // onto one produces literal duplicate on-screen copy.
        'question_caption' => 'Question :number of :total',
        'correct_answer_is' => 'Correct answer: :answer',
        // Fallback quiz title when a session's quiz record has none
        // ($quiz->title ?? ...  in play.blade.php). Interface chrome, not
        // database content, so it is translated like any other UI string.
        'untitled' => 'Quiz',
        'next' => 'Next',
        // Not in the task brief's key list — the last-question submit
        // button's own text ($isLastQuestion ? 'Finish' : 'Next' in
        // play.blade.php) had no translation key defined anywhere in the
        // brief or the master localisation plan. Added here rather than
        // left hardcoded, so the play screen has no leftover English text
        // in Burmese mode.
        'finish' => 'Finish',
        'exit_quiz' => 'Exit quiz',
        'exit_title' => 'Exit quiz?',
        'exit_body' => 'Your progress in this quiz will be lost. Questions already shown count as used.',
        'exit_confirm' => 'Yes, Exit',
        'exit_cancel' => 'Keep Playing',
        // Quiz-card meta line ("N Questions") shown on the Categories and
        // Search results grids (x-portal.quiz-card). $quiz->total_question
        // is database-derived but the "Questions" suffix is interface
        // chrome, so it is translated with a :count placeholder — same
        // pattern as categories.quizzes_count — rather than concatenating
        // a bare English word onto the DB number.
        'questions_count' => ':count Questions',
        // SweetAlert toast BODY text for QuizController's session('failed')/
        // ('info') flashes, rendered by home/index.blade.php as
        // `text: "{{ session('failed.error_message') }}"` /
        // `session('info.error_message')`. The toast TITLE ('common.toast_*')
        // was already translated in an earlier pass; these were left as raw
        // English literals in the controller until now. Several call sites
        // share the exact same sentence (session_invalid fires at every
        // "wrong owner" branch in play()/storeAnswer()/exitQuiz()/
        // finishQuiz(); session_finished fires from both play() and
        // finishQuiz() for a session already 'finished'/'expired') — one key
        // per distinct sentence, reused at every call site with that wording.
        'subscription_required' => 'You must subscribe to play the quiz.',
        'session_finished' => 'Your quiz session has finished. Please start again.',
        'session_invalid' => 'Invalid quiz session.',
        'session_not_found' => 'Your quiz session could not be found.',
        // SweetAlert toast BODY text for QuizController::daily()'s
        // session('failed') flash, fired when there is no active quiz to
        // pick from (Quiz::where('is_active', true)->inRandomOrder()->first()
        // returns null). Same call-site pattern as the other quiz.* toast
        // bodies above — rendered by home/index.blade.php's existing
        // session('failed') SweetAlert handler.
        'no_active_quiz' => 'No active quiz is available right now.',
        'detail_questions_label' => 'Questions',
        'detail_points_label' => 'Total Points',
        'detail_duration_label' => 'Duration',
        'detail_duration_range' => ':min–:max min',
        'detail_duration_single' => ':minutes min',
        'detail_description_label' => 'Description',
        'detail_play_now' => 'Play Now',
        'detail_favorite' => 'Toggle favorite',
        'how_to_play_title' => 'How to Play',
        'how_to_play_badge' => 'Before your first question',
        'how_to_play_read_carefully' => 'Read each question carefully before choosing your answer.',
        'how_to_play_timer' => 'Each question has its own timer. Answer before it runs out.',
        'how_to_play_rewards' => 'Earn points, Get Higher Rank on Leaderboard, and Win Rewards',
        'how_to_play_dont_show_again' => "Don't show this again",
        'choose_difficulty' => 'Choose Difficulty',
        'choose_difficulty_subtitle' => 'Select your challenge level',
        'difficulty_beginner' => 'Beginner',
        'difficulty_intermediate' => 'Intermediate',
        'difficulty_advanced' => 'Advanced',
        'difficulty_beginner_subtitle' => 'Perfect for getting started',
        'difficulty_intermediate_subtitle' => 'For those who know a thing or two',
        'difficulty_advanced_subtitle' => 'Only for true masters',
        'difficulty_points_badge' => '+:count POINT',
        'start_quiz' => 'Start Quiz',
        'more_title' => 'See More Quizzes',
        'points_count' => ':count Points',
        'difficulty_levels' => 'Difficulty Levels',
        'difficulty_point_plus' => '+:count Point',
        'seconds_per_question' => ':count sec per question',
        'difficulty_invalid' => 'Please choose a valid difficulty level.',
        'difficulty_empty' => 'This difficulty level has no questions yet.',
        'points_per_answer' => '+:points per answer',
        'counter_of' => ':number of :total',
        // Play screen: timer ring label and the answer toast (the prototype's wording).
        'time_left' => 'Time left',
        'toast_correct' => 'Correct!',
        'toast_wrong' => 'Wrong',
        'toast_points' => '+:points pts',
        'toast_keep_going' => 'Keep going!',
        'time_up' => "Time's up!",
        // Play screen HUD: label of the running score pill.
        'score' => 'Points',
        'toast_streak' => '🔥 :count in a row · +:points',
        'toast_bonus' => 'Bonus entry!',
        'toast_bonus_sub' => '+:points pts · 🎟 +:entries Lucky Draw entry|+:points pts · 🎟 +:entries Lucky Draw entries',
        'hud_left' => ':count left',
    ],
    'result' => [
        'you' => 'You',
        'well_done' => 'Well done!',
        'keep_practicing' => 'Keep practicing',
        'great_job' => 'Great job, keep it up',
        'nice_try' => 'Nice try, play again to win',
        'points' => 'Points',
        'questions_answered' => 'Questions answered',
        'accuracy' => 'Accuracy',
        'guest_login_title' => 'Login to earn Lucky Draw tickets',
        'guest_login_sub' => 'Your score is not saved as a guest',
        'play_another' => 'Play Again',
        'back_to_home' => 'Back to Home',
        'final_score' => 'Points earned',
        'correct_answers' => 'Correct answers',
        'lucky_draw_entries' => 'Lucky draw entries',
        'view_ranking' => 'View your ranking',
    ],
    'legal' => [
        'privacy' => [
            ['heading' => '1. Introduction', 'body' => 'Welcome to MotorQuiz. We value your privacy and are committed to protecting your personal data. This policy explains how we collect, store, and use your information when you play our trivia games.'],
            ['heading' => '2. Information We Collect', 'body' => 'We may collect personal details such as your username, email address, profile picture, and device information to optimize your gaming experience, manage leaderboard standings, and facilitate multiplayer matchups.'],
            ['heading' => '3. How We Use Information', 'body' => 'Your data is primarily used to secure accounts, save high scores, match you with appropriate opponents, and send notifications about updates, new daily quizzes, and upcoming tournaments.'],
            ['heading' => '4. Data Security', 'body' => 'We employ industry-standard administrative, physical, and technical safeguards to keep your personal information secure from unauthorized access, loss, or disclosure.'],
            ['heading' => '5. Your Rights', 'body' => 'Depending on your region, you have the right to request access to, correction of, or erasure of your personal database. You may manage these options inside your account settings.'],
            ['heading' => '6. Contact Us', 'body' => 'If you have questions about this privacy statement, please contact us at privacy@quizpro.com or reach out via our feedback forum.'],
        ],
        'terms' => [
            ['heading' => '1. Acceptance of Terms', 'body' => 'By downloading and accessing MotorQuiz, you agree to comply with and be bound by these legal terms. If you do not accept these provisions, please refrain from using the platform.'],
            ['heading' => '2. User Accounts', 'body' => 'You are responsible for safeguarding your credentials. Sharing account access with third parties or participating in cheating programs violates our platform standards and may result in permanent suspension.'],
            ['heading' => '3. Quiz Content', 'body' => 'All questions, categories, and media items hosted on MotorQuiz are owned by us or licensed from third parties. Commercial redistribution of this material is strictly prohibited.'],
            ['heading' => '4. Prohibited Conduct', 'body' => 'Harassment of other trivia players, using bot accounts to manipulate leaderboards, or posting toxic comments in public lobbies will lead to an immediate ban of your gaming profile.'],
            ['heading' => '5. Intellectual Property', 'body' => 'MotorQuiz and its logos are proprietary trademarks. You are granted a limited, personal, non-transferable license to enjoy our app purely for individual gaming purposes.'],
            ['heading' => '6. Changes to Terms', 'body' => 'We reserve the right to revise these terms of service as our game features grow. Continued gameplay after update postings constitutes your formal acceptance of the modified guidelines.'],
        ],
    ],
    'faq' => [
        'search_label' => 'SEARCH FAQ',
        'search_placeholder' => 'Search questions...',
        'search_button' => 'Search',
        'no_results' => 'No matching questions found.',
        'sections' => [
            [
                'title' => 'GENERAL',
                'items' => [
                    [
                        'question' => 'What is MotorQuiz?',
                        'answer' => 'MotorQuiz is a trivia quiz app that allows users to learn while playing through thousands of questions across various categories, daily challenges, and a leaderboard to see how you rank against other players.',
                    ],
                    [
                        'question' => 'Is MotorQuiz free to use?',
                        'answer' => 'Yes. MotorQuiz can be downloaded and used to play quizzes, earn points, and level up at no additional cost for its basic features.',
                    ],
                ],
            ],
            [
                'title' => 'ACCOUNT & LOGIN',
                'items' => [
                    [
                        'question' => 'How do I log in to MotorQuiz?',
                        'answer' => 'Enter your phone number on the login page and follow the verification instructions to access your account.',
                    ],
                    [
                        'question' => 'How do I update my profile?',
                        'answer' => 'Go to <strong>Profile</strong> and select <strong>Edit Profile</strong> to update your name, profile picture, and other account information.',
                    ],
                    [
                        'question' => 'How do I log out of my account?',
                        'answer' => 'Go to <strong>Profile</strong>, scroll down, and select <strong>Logout</strong>.',
                    ],
                ],
            ],
            [
                'title' => 'HOW TO PLAY',
                'items' => [
                    [
                        'question' => 'How do I start a quiz?',
                        'answer' => 'Select a category from the <strong>Categories</strong> menu or the Home page. Choose a quiz, then tap a difficulty level—<strong>Beginner, Intermediate,</strong> or <strong>Advanced</strong>—to start playing.',
                    ],
                    [
                        'question' => 'How many questions are included in each quiz?',
                        'answer' => 'The number of questions depends on the quiz and the difficulty level you choose, and each question has its own time limit.',
                    ],
                    [
                        'question' => 'What happens if I leave a quiz before it is completed?',
                        'answer' => 'Your unfinished quiz progress will be lost if you leave the session before completing it.',
                    ],
                    [
                        'question' => 'What is the Daily Challenge?',
                        'answer' => 'The Daily Challenge is a special quiz that is updated every day, giving you an additional opportunity to earn points. If no challenge is currently active, the app will notify you that the daily quiz is unavailable.',
                    ],
                ],
            ],
            [
                'title' => 'POINTS, LEVELS & ACHIEVEMENTS',
                'items' => [
                    [
                        'question' => 'How do I earn points?',
                        'answer' => 'You earn points by answering quiz questions correctly. Each difficulty level awards a different number of points.',
                    ],
                    [
                        'question' => 'What are XP and Levels?',
                        'answer' => 'XP, or experience points, is earned whenever you complete a quiz. Once you collect enough XP, your account level will increase.',
                    ],
                    [
                        'question' => 'What is a Streak?',
                        'answer' => 'A Streak shows the number of consecutive days you have been active on MotorQuiz.',
                    ],
                    [
                        'question' => 'What are Achievements?',
                        'answer' => 'Achievements are special rewards earned based on how you play, such as completing a quiz quickly or achieving a perfect score.',
                    ],
                    [
                        'question' => 'How do I check my ranking?',
                        'answer' => 'Open the <strong>Ranking</strong> or <strong>Leaderboard</strong> menu to see your position compared with other players.',
                    ],
                ],
            ],
            [
                'title' => 'APP SETTINGS',
                'items' => [
                    [
                        'question' => 'How do I change the app language?',
                        'answer' => 'Go to <strong>Profile &gt; App Settings &gt; Language</strong> and select your preferred language.',
                    ],
                    [
                        'question' => 'How do I enable or disable notifications, sound, or Dark Mode?',
                        'answer' => 'These options are available under <strong>Profile &gt; App Settings &gt; Preferences</strong>.',
                    ],
                ],
            ],
            [
                'title' => 'PRIVACY & SECURITY',
                'items' => [
                    [
                        'question' => 'What personal data does MotorQuiz collect?',
                        'answer' => 'MotorQuiz may collect information such as your username, email address, profile picture, and device information to improve your experience and support leaderboard features. Further details are available in the <strong>Privacy Policy</strong>.',
                    ],
                    [
                        'question' => 'How can I correct or delete my personal data?',
                        'answer' => 'You can manage your data through your account settings. You may also contact the MotorQuiz team using the email address provided on the <strong>Privacy Policy</strong> page to request access, correction, or deletion of your data.',
                    ],
                    [
                        'question' => 'Are there any rules that players must follow?',
                        'answer' => 'Yes. Cheating, using bots to manipulate the leaderboard, harassing other players, and similar misconduct are prohibited. These actions may result in permanent account suspension, as outlined in the <strong>Terms of Service</strong>.',
                    ],
                ],
            ],
            [
                'title' => 'OTHER SUPPORT',
                'items' => [
                    [
                        'question' => 'Who should I contact if I experience technical issues or have other questions?',
                        'answer' => "You can contact the support team using the contact details provided on the <strong>Privacy Policy</strong> or <strong>Terms of Service</strong> page in the app. You can also submit your concerns through MotorQuiz's official feedback forum.",
                    ],
                ],
            ],
        ],
    ],
    'app_version' => [
        'current_version_label' => 'Current Version',
        'build_number_label' => 'Build Number',
        'check_for_updates' => 'Check for Updates',
        'credits_made_with' => 'Made with ❤️ by MotorQuiz Team',
        'credits_copyright' => '© 2026 MotorQuiz. All rights reserved.',
    ],
    'profile' => [
        'title' => 'Profile',
        'theme' => 'Theme',
        'theme_hint' => 'Pick a color for the app',
        'theme_done' => 'Done',
        'sound' => 'Sound',
        'theme_orange' => 'Sunset Glow',
        'theme_blue' => 'Ocean Breeze',
        'theme_purple' => 'Twilight Sky',
        'theme_green' => 'Tropical Forest',
        'theme_pink' => 'Cherry Blossom',
        'theme_night' => 'Midnight Sky',
        'achievements' => 'Achievements',
        'app_settings' => 'App Settings',
        'logout' => 'Logout',
        'logout_title' => 'Are you sure?',
        'logout_body' => 'You are about to log out. You will need to enter your credentials to log back in.',
        'quizzes_done' => 'Quizzes Done',
        'total_points' => 'Total Points',
        'win_rate' => 'Win Rate',
        'favorite_categories' => 'Favorite Categories',
        'favorite_categories_empty' => 'No favorite categories yet.',
        'game_history' => 'Game History',
        'history_empty' => 'No quiz history yet.',
        'history_points' => ':points pts',
        'completed' => ':count completed',
        // The XP card's two badges: `LEVEL {n}` and `LV.{n+1}` in
        // profile/index.blade.php. Distinct from common.level ('Level')
        // and common.level_short ('Lv.') because the casing differs —
        // 'LEVEL' uppercase and 'LV.' are not the same rendered string,
        // so reusing the common keys would silently change the card's
        // English copy.
        'level_badge' => 'LEVEL',
        'next_level_badge' => 'LV.:level',
        // The XP card's "N / M XP" fraction (xp-card__xp span). Reproduces
        // the former `number_format($into) . ' / ' . number_format($total)
        // . ' ' . __('portal.common.xp')` concatenation exactly — `into`
        // and `total` are passed in already number_format()'d, and `xp` is
        // common.xp's own value, so English stays byte-identical. Kept in
        // `profile` (not `common`) since this is a fraction display specific
        // to this card, not the general xp-amount phrase used elsewhere.
        'xp_progress' => ':into / :total :xp',
        // SweetAlert toast BODY text for ProfileController::update()'s (the avatar photo upload)
        // session('success') flash, rendered by profile/index.blade.php as the toast `text`.
        // Same rationale as the `quiz`
        // group's new keys above — the title was already translated, the
        // body was left as a raw English literal in the controller.
        'updated' => 'Profile updated',
        'photo_invalid' => 'Choose a photo (JPG, PNG or WebP) up to 2 MB.',
    ],
    'achievements' => [
        'title' => 'Achievements',
        'gallery_progress' => 'Gallery Progress',
        'unlocked_of' => ':unlocked of :total Unlocked',
        'champion_title' => 'Champion',
        'champion_description' => '10 Perfect Quizzes',
        'streak_master_title' => 'Streak Master',
        'streak_master_description' => '7 Day Streak',
        'bookworm_title' => 'Bookworm',
        'bookworm_description' => 'Play 50 Quizzes',
        'speed_king_title' => 'Speed King',
        'speed_king_description' => 'Finish in Half the Time',
        'quiz_genius_title' => 'Quiz Genius',
        'quiz_genius_description' => '50 Perfect Quizzes',
        'night_owl_title' => 'Night Owl',
        'night_owl_description' => 'Play after 11 PM',
        'perfect_score_title' => 'Perfect Score',
        'perfect_score_description' => 'No wrong answers',
        'butterfly_title' => 'Butterfly',
        'butterfly_description' => 'Play 5 Categories',
    ],
    'login' => [
        'welcome_back' => 'Welcome Back',
        'ready' => 'Ready to test your knowledge?',
        'phone_number' => 'Phone Number',
        'log_in' => 'Log in',
        'incorrect_credential' => 'Incorrect Credential',
        'too_many_attempts' => 'Too many attempts. Please wait a minute and try again.',
        'invalid_number' => 'Enter a valid phone number.',
        'enter_number' => 'Enter your cellcard number',
        'number_placeholder' => '012 345 678',
        'esim' => 'Need a cellcard phone number? Get eSIM',
        'otp_title' => 'Verify your code',
        'otp_text' => 'We sent a 6-digit code by SMS to :number',
        'otp_placeholder' => 'Enter 6-digit code',
        'otp_confirm' => 'Confirm',
        'otp_seconds' => ':ns',
        'otp_required' => 'Enter the code we sent you.',
        'otp_invalid' => 'That code is not correct. Please try again.',
    ],
    'lucky_draw' => [
        'title' => 'Prize',
        'none_title' => 'No campaign right now',
        'none_text' => 'The next Lucky Draw will be announced soon.',
        'badge_soon' => 'Starting soon',
        'badge_closed' => 'Entries closed',
        'badge_drawing' => 'Drawing now',
        'hero_title' => 'Play more quizzes to get more entries for chances to win a motorbike',
        'my_tickets' => 'My entries',
        'login_to_collect' => 'Log in to start collecting',
        'starts_in' => 'Starts in',
        'draw_in' => 'Draw in',
        'campaign_period' => 'This week',
        'draw_date' => 'Draw date',
        'login_to_join' => 'Login to Join',
        'starts_on' => 'Starts :date',
        'play_now' => 'Play Now',
        'prizes_title' => 'Grand Prize',
        'prizes_sub' => ':count :name every week',
        'winners_count' => '{0} :count winners/week|{1} :count winner/week|[2,*] :count winners/week',
        'prize_grand' => 'Grand Prize',
        'prize_nth' => 'Prize #:n',
        'drawing_title' => 'The draw is happening!',
        'drawing_sub' => 'Winners are being picked at random from all eligible entries.',
        'my_tickets_in_draw' => 'My entries in this draw',
        'step_locked' => 'Entries locked',
        'step_checked' => 'Eligibility checked',
        'step_drawing' => 'Drawing winners',
        'step_announced' => 'Winners announced',
        'keep_playing' => 'Keep Playing',
        'drawing_foot' => 'Results appear on this page · New entries count for the next period',
        'reveal_badge' => 'Winners selected',
        'reveal_title' => 'We have our winners!',
        'reveal_sub' => 'Loading the results…',
        'ended' => 'Ended',
        'live' => 'Live',
        'congrats' => 'Congratulations, you won!',
        'win_text' => 'Our team will contact you by SMS within 7 days.',
        'not_this_time' => 'Not this time',
        'lose_text' => '{0} Keep playing for the next Lucky Draw!|{1} Your :count entry was entered in the draw. Keep playing for the next Lucky Draw!|[2,*] Your :count entries were entered in the draw. Keep playing for the next Lucky Draw!',
        'winner_title' => 'Winner Announcement',
        'drawn_on' => 'Drawn on :date',
        'you' => 'You',
        'no_winners' => 'No winners were drawn for this campaign.',
        'terms_title' => 'Terms & Conditions',
        'terms_default' => [
            'Open to active MotorQuiz subscribers during the campaign period.',
            'Entries are earned between :start and :end.',
            'Winners are selected at random from eligible entries on the draw date.',
            'One winner is drawn each week, and entries only count for the week they were earned.',
            'Entries are not transferable and cannot be exchanged for cash.',
        ],
        'result_tickets_earned' => '{0} No tickets this time|{1} +:count ticket earned|[2,*] +:count tickets earned',
        'view_tickets' => 'View my tickets',
        'home_title' => 'Lucky Draw is live!',
        'home_sub' => 'Play quizzes, collect tickets, win prizes',
    ],
    'rules' => [
        'title' => 'Terms and Conditions',
        'intro' => 'Tap a section to read the details.',
        'help' => 'Still have questions?',
        'sections' => [
            [
                'title' => 'General Rules',
                'items' => [
                    'Each user must register an account to participate in quizzes and appear on the leaderboard.',
                    'Users are responsible for the accuracy of their account information.',
                    'Only one account per user is allowed. Multiple accounts will result in disqualification.',
                ],
            ],
            [
                'title' => 'Quiz Participation',
                'items' => [
                    'Each question has its own timer; answer before it runs out, or the question counts as wrong.',
                    'Users must answer all questions without external help or resources unless stated otherwise.',
                    'Use of automated tools, bots, or third-party software is strictly prohibited.',
                ],
            ],
            [
                'title' => 'Leaderboard Criteria',
                'items' => [
                    'Scores are calculated based on the number of correct answers and the time taken to complete the quiz.',
                    'In case of ties, rankings are determined by the submission time.',
                    'Leaderboards are updated in real-time; any discrepancies must be reported within 24 hours.',
                ],
            ],
            [
                'title' => 'Rewards and Prizes',
                'items' => [
                    "One grand prize is drawn every week from that week's Lucky Draw tickets.",
                    'Users must verify their identity before claiming prizes.',
                    'Prizes are non-transferable and cannot be exchanged for cash.',
                ],
            ],
            [
                'title' => 'Fair Play and Conduct',
                'items' => [
                    'Cheating, including sharing answers or collusion, will result in immediate disqualification',
                    'Offensive or disruptive behavior in comments or forums associated with the portal is prohibited.',
                    'Users found violating policies will be banned from the platform.',
                ],
            ],
            [
                'title' => 'Privacy and Data Usage',
                'items' => [
                    'User data collected during registration and participation will be used solely for leaderboard management and prize distribution.',
                    'Personal information will not be shared with third parties without consent.',
                ],
            ],
            [
                'title' => 'Dispute Resolution',
                'items' => [
                    'Any disputes regarding scores, rankings, or prizes must be submitted within 7 days via the contact form.',
                    'The portal administrator’s decision will be final and binding.',
                ],
            ],
            [
                'title' => 'Changes to Rules',
                'items' => [
                    'The portal reserves the right to amend these rules at any time.',
                    'Users will be notified of changes via email or portal notifications.',
                ],
            ],
        ],
    ],
    'contact' => [
        'title' => 'Contact Us',
        'hero_title' => 'Got a question?',
        'hero_sub' => 'Our team is happy to help. Choose how you\'d like to reach us.',
        'hotline' => 'Hotline Number: 012 812 812/1204',
    ],
    'qf' => [
        'subscriber' => 'Subscriber',
        'subscription_active' => 'Daily subscription active · unlimited quizzes & Lucky Draw tickets',
        'unsubscribe' => 'Unsubscribe',
        'unsub_title' => 'Unsubscribe?',
        'unsub_text' => 'You will stop being charged, but you will lose unlimited quizzes and won\'t earn Lucky Draw tickets anymore.',
        'stay_subscribed' => 'Stay Subscribed',
        'unsub_confirm' => 'Yes, Unsubscribe',
        'menu_history' => 'History',
        'menu_achievements' => 'Achievements',
        'menu_languages' => 'Languages',
        'menu_rules' => 'Terms and Conditions',
        'menu_privacy' => 'Privacy Policy',
        'menu_faq' => 'FAQ',
        'menu_app_version' => 'App Version',
        'menu_settings' => 'App Settings',
        'menu_contact' => 'Contact Us',
        'avatar' => 'Avatar',
        'name' => 'Name',
        'hist_plays' => 'Plays',
        'hist_right' => 'Right',
        'hist_wrong' => 'Wrong',
        'hist_range_label' => 'Date range',
        'hist_all' => 'All',
        'hist_today' => 'Today',
        'hist_7' => '7 days',
        'hist_30' => '30 days',
        'hist_custom' => 'Custom',
        'hist_from' => 'From',
        'hist_to' => 'To',
        'hist_count' => ':shown of :total days',
        'hist_none' => 'No days found',
        'hist_reset' => 'Reset filters',
        'hist_plays_n' => '{1} :n play|[0,*] :n plays',
        'hist_mood_great' => 'Great day! 🔥',
        'hist_mood_good' => 'Nice work 👍',
        'hist_mood_low' => 'Keep practicing 💪',
        'score' => 'Score',
        'lang_selected' => 'Selected',
        'lang_choose' => 'Choose your language',
        'lang_save' => 'Save',
        'rules_intro' => 'Tap a section to read the details.',
        'rules_help' => 'Still have questions?',
        'faq_intro' => 'Tap a question to read the answer.',
        'locked' => 'Locked',
        'unlocked' => 'Unlocked',
        'settings_note' => 'Preferences are not available yet.',
        'check_updates' => 'Check for Updates',
    ],

    // MotorQuiz shared copy: nav, leaderboard screens.
    'mq' => [
        'nav_play' => 'Play',
        'nav_prize' => 'Prize',
        'nav_account' => 'Account',
        'nav_shop' => 'Shop',
        'allowance_empty' => 'No plays left in your plan.',
        'no_plays_caption' => 'No plays left. Come back after the plan refreshes.',
        'weekly_draw' => 'Weekly Lucky Draw',
        'not_ranked' => 'Not ranked yet',
        'entries_top10' => 'Top 10 Entries',
        'no_entries' => 'No entries yet this week',
        'lb_entries' => 'Entries',
        // The board is weekly: points reset every Monday 00:00 (see WeeklyStandings).
        'weekly_rewards' => 'Weekly Leaderboard Rewards',
        'top_players' => 'Top :n players',
        'lb_player' => 'Player',
        'lb_points' => 'Points',
        'back_to_prize' => 'Back to Prize',
        'weekly_leaderboard' => 'Weekly Leaderboard',
        'your_rank' => 'Your rank #:n',
        'pts_to_top' => '{1} :n pt to Top :top|[0,*] :n pts to Top :top',
        'more_to_top' => '{1} :n more point to reach the Top :top|[0,*] :n more points to reach the Top :top',
        'winning_keep' => 'You\'re winning :money. Keep it up!',
        'login_to_join' => 'Login to join the leaderboard',
        'play_to_join' => 'Play to join the leaderboard',
        'join_leaderboard' => 'Join the leaderboard',
        'login' => 'Login',
        'pool_label' => 'Prize pool this week',
        'resets_in' => 'Resets in',
        'cash_zone' => 'Cash prize zone',
        'no_players' => 'Nobody has points yet this week.',
        'you' => 'You',
        'pts' => '{1} :n pt|[0,*] :n pts',
        // Short ordinal of each prize place (the pool card strip), as the design's 1st, 2nd, 3rd ...
        'ordinals' => ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'],
        'subscribe_title' => 'Choose Your Plan',
        'subscribe_lead' => 'Choose a plan to start playing and earn Lucky Draw entries.',
        'plans_label' => 'Plans',
        'plan_plays' => ':n Plays',
        'plan_entries' => '{1} :n lucky draw entry|[0,*] :n lucky draw entries',
        'plan_days' => '{1} :n day|[0,*] :n days',
        'popular' => 'Popular',
        'terms_link' => 'Terms and Conditions',
        'per_day' => 'per day',
        'per_week' => 'per week',
        'my_subscription' => 'My Subscription',
        'status_active' => 'Active',
        'valid_until' => 'Valid until',
        'plays_left' => 'Plays left',
        'subscribe_now_btn' => 'Subscribe Now',
        'subscribe' => 'Subscribe',
        'change_plan' => 'Change Plan',
        'buy_more_plays' => 'Buy More Plays',
        'change_lead' => 'Switch to another plan.',
        'your_options' => 'Your options',
        'switch_to' => 'Switch to :plan',
        'no_active_plan' => 'No active plan',
        'no_plan_text' => 'Subscribe to play the quiz and join the weekly motorbike draw.',
        // Subscribe flow: the success sheet.
        'opt_current' => '· Current',
        'pay_error' => 'Something went wrong. Please try again.',
        'status_unsubscribed' => 'Unsubscribed',
        'subscribe_again' => 'Subscribe Again',
        'again_lead' => 'Pick a plan to keep playing after :date.',
        'done_title' => 'Successful Subscription!',
        'done_text' => 'You have successfully subscribed to :plan',
        'go_home' => 'Go to Home',
        'edit_photo' => 'Edit profile photo',
        'logout_confirm_title' => 'Log out?',
        'logout_confirm_text' => 'You will need to log in again to play MotorQuiz and collect Lucky Draw entries.',
        'logout_confirm_yes' => 'Yes, Log out',
        'sound_on' => 'Sound on',
        'sound_off' => 'Sound off',
    ],
    // The Shop tab (bottom nav): the plan catalogue.
    'shop' => [
        'title' => 'Shop',
        'lead' => 'Buy plays and lucky draw entries. You can buy a plan as many times as you like.',
        'buy' => 'Buy',
    ],
];
