// Every on-screen label the flows use, in one place.
// Values are Maestro regexes: they must match the WHOLE accessibility label.
// [يى] covers both spellings the app uses (e.g. "التالي" on one screen, "التالى" on another).
// "(?s)" lets ".*" cross line breaks inside a label.
output.t = {
  // Sign in
  google: '(?s).*المتابعة باستخدام Google.*',
  apple: '(?s).*المتابعة باستخدام Apple.*',

  // Home
  themeLight: 'نهار[يى]',
  themeDark: 'ليل[يى]',
  balance: '(?s).*رصيد الألعاب.*',
  newGame: '(?s).*لعبة جديدة.*',
  createTournament: '(?s).*إنشاء بطولة.*',
  buyGames: '(?s).*شراء ألعاب.*',
  appVersion: '(?s).*v\\d+\\.\\d+\\.\\d+.*',

  // My account
  myAccount: 'حساب[يى]',
  edit: 'تعديل',
  myGamesAndPurchases: '(?s).*ألعاب[يى] ومشتريات[يى].*',
  privacy: '(?s).*سياسة الخصوصية.*',
  terms: '(?s).*الشروط والأحكام.*',
  contact: '(?s).*تواصل معنا.*',
  logout: '(?s).*تسجيل الخروج.*',
  deleteAccount: '(?s).*حذف الحساب.*',
  deleteAccountTitle: 'حذف الحساب؟',
  deleteForever: 'حذف الحساب نهائ[يى]ًا',
  cancel: 'إلغاء',

  // Edit name
  welcome: 'أهلًا فيك!',
  nameLabel: '(?s)الاسم.*',
  save: 'حفظ',
  nameSaved: '(?s).*تم حفظ الاسم.*',
  nameRequired: '(?s).*الاسم مطلوب.*',

  // Store / My games
  store: 'المتجر',
  myGames: 'ألعاب[يى]',
  currentBalance: '(?s).*رصيدك الحال[يى].*',
  buyNow: '(?s).*شراء الآن.*',
  buyMore: '(?s).*شراء المزيد.*',
  myPurchases: 'مشتريات[يى]',
  noPurchases: '(?s).*ما عندك مشتريات.*',
  noGames: '(?s).*ما عندك ألعاب.*',
  paySuccessBtn: '(?s).*دفع ناجح.*',
  payFailBtn: '(?s).*فشل الدفع.*',
  resultSent: '(?s).*تم إرسال النتيجة.*',
  purchaseDone: 'تم بنجاح',
  packageAdded: '(?s).*تمت إضافة الباقة إلى ألعابك.*',
  paymentNotDone: '(?s).*لم تتم عملية الدفع.*',
  confirmingPayment: '(?s).*جارٍ تأكيد الدفع.*',
  ok: 'حسنًا',

  // New game
  step1Title: 'لعبة جديدة',
  packageRow: '(?s).*باقة.*ألعاب.*|(?s).*باقة.*لعبة.*',
  unfinishedGame: '(?s).*عندك لعبة ما خلصت.*',
  continueGame: 'كمّل اللعبة',
  startNewGame: 'ابدأ لعبة جديدة',
  categoriesTitle: 'اختيار الفئات',
  noneSelected: '(?s).*(\\b0\\s*/\\s*\\d+|\\b\\d+\\s*/\\s*0\\b).*',
  categoriesLocked: '(?s).*كل الفئات مقفلة.*',
  setupTitle: 'إعداد اللعبة',
  gameNameLabel: 'اسم اللعبة',
  team1Label: 'الفريق الأول',
  team2Label: 'الفريق الثان[يى]',
  gameNameRequired: '(?s).*اسم اللعبة مطلوب.*',
  teamNameRequired: '(?s).*اسم الفريق مطلوب.*',
  hintsGuide: '(?s).*شرح وسائل المساعدة.*',
  next: '\\s*التال[يى]\\s*',   // exact: '.*' also matched 'التالية' in subtitles

  // Hints (labels may wrap onto two lines, hence \\s)
  hintRetry: '(?s).*إعادة\\sالمحاولة.*',
  hintChange: '(?s).*تغيير\\sالسؤال.*',
  hintAmbush: '(?s).*الكمين.*',
  hintExtraTime: '(?s).*وقت\\sإضاف[يى].*',
  hintDouble: '(?s).*دبل\\sنقاطك.*',
  ambushTag: '(?s).*كمين.*',

  // Board + question
  turnBadge: 'الدور',
  tileValue: '200|400|600|1000',
  scanToReveal: '(?s).*امسح الرمز لعرض السؤال.*',
  start: '(?s)ابدأ.*ثانية.*',
  answering: '(?s).*يجاوب.*',
  showAnswer: 'أظهر الإجابة',
  answerLabel: 'الإجابة',
  timeUp: '(?s).*انتهى الوقت.*',
  steal: 'سرقة السؤال',
  stealChance: '(?s).*فرصة سرقة.*',
  whoAnswered: 'من جاوب صح؟',
  nobody: 'محد جاوب',
  leaveTitle: 'هل تريد الخروج من اللعبة؟',
  leave: 'خروج',
  keepPlaying: 'متابعة اللعب',
  finalScore: 'FINAL SCORE',
  draw: 'تعادل',
  playAgain: 'العب مرة أخرى',
  homeBtn: 'الصفحة الرئيسية',

  // Tournament
  comingSoon: 'قريبًا',
  unfinishedTournament: 'لديك بطولة لم تكتمل',
  continueTournament: 'متابعة البطولة السابقة',
  newTournament: 'إنشاء بطولة جديدة',
  tournamentNameLabel: 'اسم البطولة',
  fourTeams: '(?s).*4.*فرق.*|(?s).*فرق.*4.*',
  eightTeams: '(?s).*8.*فرق.*|(?s).*فرق.*8.*',
  teamNamesTitle: 'أسماء الفرق',
  shuffle: '(?s).*توزيع عشوائ[يى].*',
  createBracket: '(?s).*إنشاء الجدول.*',
  duplicateTeam: '(?s).*اسم الفريق مستخدم.*',
  startMatch: '(?s)ابدأ:.*',
  semiFinal: 'نصف النهائ[يى]',
  final: 'النهائ[يى]',
  champion: 'البطل',
  qualified: '(?s).*يتأهلون.*',
  nextMatch: '(?s).*المباراة التالية.*',
  viewBracket: 'عرض الجدول',
  tieBreak: '(?s).*سؤال فاصل.*',
  championsLabel: 'أبطال البطولة',
  newTournamentBtn: '(?s).*بطولة جديدة.*',
  mainMenu: 'القائمة الرئيسية'
};
