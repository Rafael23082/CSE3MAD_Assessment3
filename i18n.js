import { getLocales } from 'expo-localization';
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      tabs: {
        home: "Home",
        activities: "Activities",
        leaderboard: "Leaderboard",
        settings: "Settings",
        details: "Details",
        attempt: "Attempt",
        instructions: "Instructions",
      },
      buttons: {
        register: "Register",
        login: "Login",
        createTeam: "Create Team",
        begin: "Begin",
        start: "Start",
        submit: "Submit",
        done: "Done",
        english: "English",
        japanese: "Japanese",
        bahasa: "Indonesian"
      },
      landing: {
        tagline: "Experiment. Measure. Improve.",
      },
      register: {
        greeting: "HELLO!",
        title: "User Register",
        firstName: "First Name:",
        firstNamePlaceholder: "Enter your first name",
        email: "Email:",
        emailPlaceholder: "Enter your email",
        password: "Password:",
        passwordPlaceholder: "Enter your password",
      },
      login: {
        greeting: "WELCOME BACK!",
        title: "User Login",
      },
      teamInitialization: {
        title: "Create Your Team",
        teamName: "Team Name:",
        teamNamePlaceholder: "Enter the team name",
        gradeLevel: "Grade Level:",
        gradeLevelPlaceholder: "Enter grade level",
        memberName: "Member Name:",
        memberNamePlaceholder: "Enter member name",
        addMember: "+ Add Member",
      },
      home: {
        title: "Welcome, Team Alpha!",
        subtitle: "Ready for your next experiment?",
        metric1: "Activities Completed",
        metric2: "Attempts Made",
        sectionTitle: "How STEMMLAB Works",
        bulletpoints: [
          "Choose a challenge.",
          "Use real-world materials and record your experiment.",
          "Capture data using your phone's sensors and upload results.",
          "Refine your design and climb the leaderboard.",
        ],
      },
      activities: {
        title: "Select an Activity",
      },
      reactionActivity: {
        title: "Reaction Board Challenge",
        description: "Students test their neuromuscular coordination by measuring reaction times under different conditions. The activity uses the phone as a digital 'stimulus and response' board to capture the speed of the brain-to-body signaling pathway.",
        actionName: "Start Reaction Challenge",
        equipments: [
          {
            toolName: "Variable Distractions",
            toolDescription: "Music, conversation, or physical tasks used to test how cognitive load affects response time."
          }
        ]
      },
      breathingActivity: {
        title: "Breathing Pace Trainer",
        description: "Students explore the relationship between respiration and physical relaxation. By following a digital pacer, they learn to control their breathing rate to observe how conscious regulation affects heart rate or perceived stress levels.",
        actionName: "Start Breathing Challenge",
        equipments: [
          {
            toolName: "Flat surface",
            toolDescription: "A level, even area (such as a table or floor) that provides a stable place for performing activities or placing equipment without tilting or movement."
          }
        ]
      },
      activityDetails: {
        overview: "Overview",
        equipmentsNeeded: "Equipments Needed",
      },
      attempt: {
        activity: "Activity",
        uploadVideo: "Upload Video",
        teamReflection: "Team Reflection",
      },
      results: {
        attempt: "Attempt #2",
        completed: "Completed",
        highestScore: "Highest Score: 200",
        achievedScore: "Achieved Score: 200",
        commentPlaceholder: "Leave a comment",
      },
      settings: {
        title: "Settings",
        selectLanguage: "Select a Language",
      },
    },
  },

  ja: {
    translation: {
      tabs: {
        home: "ホーム",
        activities: "活動",
        leaderboard: "ランキング",
        settings: "設定",
        details: "詳細",
        attempt: "試み",
        instructions: "手順",
      },
      buttons: {
        register: "登録",
        login: "ログイン",
        createTeam: "チームを作成する",
        begin: "開始",
        start: "開始",
        submit: "送信",
        done: "完了",
        english: "英語",
        japanese: "日本語",
        bahasa: "インドネシア語"
      },
      landing: {
        tagline: "試行。測定。改善。",
      },
      register: {
        greeting: "こんにちは!",
        title: "ユーザー登録",
        firstName: "名前:",
        firstNamePlaceholder: "名前を入力してください",
        email: "メール:",
        emailPlaceholder: "メールアドレスを入力してください",
        password: "パスワード:",
        passwordPlaceholder: "パスワードを入力してください",
      },
      login: {
        greeting: "おかえりなさい!",
        title: "ユーザーログイン",
      },
      teamInitialization: {
        title: "チームを作成する",
        teamName: "チーム名：",
        teamNamePlaceholder: "チーム名を入力してください",
        gradeLevel: "学年：",
        gradeLevelPlaceholder: "学年を入力してください",
        memberName: "会員名：",
        memberNamePlaceholder: "会員名を入力してください",
        addMember: "+ メンバーを追加",
      },
      home: {
        title: "チーム・アルファの皆さん、ようこそ！",
        subtitle: "次の実験の準備はできましたか？",
        metric1: "完了した活動",
        metric2: "試み",
        sectionTitle: "STEMMLABの仕組み",
        bulletpoints: [
          "チャレンジを選んでください。",
          "実際の材料を使い、実験を記録します。",
          "センサーでデータ取得しアップロード。",
          "改善してランキングを上げよう。",
        ],
      },
      activities: {
        title: "アクティビティを選択してください",
      },
      reactionActivity: {
        title: "リアクションボード",
        description: "生徒たちは、さまざまな条件下での反応時間を測定することで、神経筋協調機能を検証します。この活動では、スマートフォンをデジタル版の「刺激と反応」ボードとして活用し、脳から身体への信号伝達経路の速度を計測します。",
        actionName: "リアクションチャレンジを始めよう",
        equipments: [
          {
            toolName: "様々な気晴らし",
            toolDescription: "認知的負荷が反応時間にどのような影響を与えるかを調べるために用いられた、音楽、会話、または身体的な課題。"
          }
        ]
      },
      breathingActivity: {
        title: "呼吸ペース",
        description: "生徒たちは、呼吸と身体のリラックスとの関連性について探求します。デジタルペースメーカーに従うことで、呼吸のペースをコントロールする方法を学び、意識的な呼吸の調整が心拍数やストレスの感じ方にどのような影響を与えるかを観察します。",
        actionName: "「呼吸チャレンジ」を始めよう",
        equipments: [
          {
            toolName: "平らな面",
            toolDescription: "活動を行う際や機器を設置する際に、傾いたり動いたりすることなく安定した場所を提供する、平らで水平な面（テーブルや床など）。"
          }
        ]
      },
      activityDetails: {
        overview: "概要",
        equipmentsNeeded: "必要な機材",
      },
      attempt: {
        activity: "アクティビティ",
        uploadVideo: "動画をアップロード",
        teamReflection: "チームの振り返り",
      },
      results: {
        attempt: "2回目の試み",
        completed: "完了",
        highestScore: "最高得点：200",
        achievedScore: "得点：200",
        commentPlaceholder: "コメントを残す",
      },
      settings: {
        title: "設定",
        selectLanguage: "言語を選択してください",
      },
    },
  },
  id: {
    translation: {
      tabs: {
        home: "Beranda",
        activities: "Kegiatan",
        leaderboard: "Papan Peringkat",
        settings: "Pengaturan",
        details: "Rincian",
        attempt: "Upaya",
        instructions: "Petunjuk",
      },
      buttons: {
        register: "Daftar",
        login: "Masuk",
        createTeam: "Buat Tim",
        begin: "Mulai",
        start: "Mulai",
        submit: "Kirim",
        done: "Selesai",
        english: "Bahasa Inggris",
        japanese: "Bahasa Jepang",
        bahasa: "Bahasa Indonesia"
      },
      landing: {
        tagline: "Bereksperimen. Ukur. Perbaiki.",
      },
      register: {
        greeting: "HALO!",
        title: "Pendaftaran Pengguna",
        firstName: "Nama Depan:",
        firstNamePlaceholder: "Masukkan nama depan Anda",
        email: "Email:",
        emailPlaceholder: "Masukkan alamat email Anda",
        password: "Kata sandi:",
        passwordPlaceholder: "Masukkan kata sandi Anda",
      },
      login: {
        greeting: "SELAMAT DATANG KEMBALI!",
        title: "Masuk",
      },
      teamInitialization: {
        title: "Bentuk Tim Anda",
        teamName: "Nama Tim:",
        teamNamePlaceholder: "Masukkan nama tim",
        gradeLevel: "Tingkat Kelas:",
        gradeLevelPlaceholder: "Masukkan tingkat kelas",
        memberName: "Nama Anggota:",
        memberNamePlaceholder: "Masukkan nama anggota",
        addMember: "+ Tambahkan Anggota",
      },
      home: {
        title: "Selamat datang, Tim Alpha!",
        subtitle: "Siap untuk percobaan berikutnya?",
        metric1: "Kegiatan yang Telah Diselesaikan",
        metric2: "Upaya yang Telah Dilakukan",
        sectionTitle: "Cara Kerja STEMMLAB",
        bulletpoints: [
          "Pilih sebuah tantangan.",
          "Gunakan bahan-bahan yang ada di sekitar kita dan catat hasil percobaanmu.",
          "Rekam data menggunakan sensor ponsel Anda, lalu unggah hasilnya.",
          "Sempurnakan desainmu dan raih peringkat teratas.",
        ],
      },
      activities: {
        title: "Pilih Aktivitas",
      },
      reactionActivity: {
        title: "Tantangan Papan Reaksi",
        description: "Para siswa menguji koordinasi neuromuskular mereka dengan mengukur waktu reaksi dalam berbagai kondisi. Kegiatan ini memanfaatkan ponsel sebagai papan ‘stimulus dan respons’ digital untuk mengukur kecepatan jalur sinyal dari otak ke tubuh.",
        actionName: "Ikuti Tantangan Reaksi",
        equipments: [
          {
            toolName: "Gangguan yang Beragam",
            toolDescription: "Musik, percakapan, atau tugas fisik yang digunakan untuk menguji bagaimana beban kognitif memengaruhi waktu respons."
          }
        ]
      },
      breathingActivity: {
        title: "Pelatih Ritme Pernapasan",
        description: "Para siswa mempelajari hubungan antara pernapasan dan relaksasi fisik. Dengan mengikuti panduan digital, mereka belajar mengendalikan laju pernapasan mereka untuk mengamati bagaimana pengaturan yang disadari memengaruhi detak jantung atau tingkat stres yang dirasakan.",
        actionName: "Ikuti Tantangan Bernapas",
        equipments: [
          {
            toolName: "Permukaan datar",
            toolDescription: "Permukaan yang rata dan datar (seperti meja atau lantai) yang menyediakan tempat yang stabil untuk melakukan aktivitas atau meletakkan peralatan tanpa miring atau bergeser."
          }
        ]
      },
      activityDetails: {
        overview: "Gambaran Umum",
        equipmentsNeeded: "Peralatan yang Dibutuhkan",
      },
      attempt: {
        activity: "Kegiatan",
        uploadVideo: "Unggah Video",
        teamReflection: "Refleksi Tim",
      },
      results: {
        attempt: "Upaya ke-2",
        completed: "Selesai",
        highestScore: "Skor Tertinggi: 200",
        achievedScore: "Skor yang Diperoleh: 200",
        commentPlaceholder: "Tinggalkan komentar",
      },
      settings: {
        title: "Pengaturan",
        selectLanguage: "Pilih Bahasa",
      },
    },
  },
};

const deviceLanguage = getLocales()[0].languageCode;

i18n.use(initReactI18next).init({
  resources,
  lng: deviceLanguage ?? "id",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;