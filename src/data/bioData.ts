import { BioChapter, MemberProfile } from '../types';

export const MEMBERS_DATA: MemberProfile[] = [
  {
    id: 'zillakami',
    name: 'Junius Rogers',
    alias: 'ZillaKami',
    role: 'Вокал, гитары, автор текстов',
    origin: 'Bay Shore, Long Island, New York',
    signatureStyle: 'Гранжевый скриминг, меланхоличные панк-припевы, джинсы с кастомными нашивками MST, цепи с собачьими замками',
    photo: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop', // stylistic dark rock portrait
    bio: {
      ru: 'Родился в Лонг-Айленде. С ранних лет вдохновлялся хардкор-панком (Gorilla Biscuits), гранжем (Nirvana, Alice in Chains) и нью-металлом (Slipknot). Стал голосом и душой City Morgue, объединив агрессивный трэп-бит с надрывным гранжевым вокалом и темами глубокой депрессии, зависимости и одиночества.',
      en: 'Born in Long Island, NY. Influenced by hardcore punk (Gorilla Biscuits), 90s grunge (Alice in Chains, Nirvana), and nu-metal (Slipknot). Became the voice and raw emotional soul of City Morgue, merging aggressive trap beats with blistering guttural vocals and dark themes of trauma, depression, and isolation.'
    },
    quotes: [
      'Я не рэпер, я просто кричу о том, что происходит в моей голове.',
      'City Morgue — это не образ для соцсетей. Это наша настоящая ярость и боль.'
    ],
    soloEra: {
      ru: 'В сольной карьере выпустил признанный критиками гранж-рок альбом "DOG BOY" (2021) с хитами "Bleach", "Frosty" и "Space Cowboy", а также готовил проект "Audio Creep".',
      en: 'In his solo career released the acclaimed grunge/alternative album "DOG BOY" (2021) featuring "Bleach", "Frosty", and "Space Cowboy", showing his deep love for 90s alternative rock.'
    }
  },
  {
    id: 'sosmula',
    name: 'Vinicius dos Santos',
    alias: 'SosMula (Big Sleez)',
    role: 'Вокал, агрессивный флоу, фирменные эдлибы',
    origin: 'São Paulo, Brazil -> Spanish Harlem, New York',
    signatureStyle: 'Неистовые эдлибы (SLEEZY! BOOM! MULA! FUCK OUTTA HERE!), маски-балаклавы, пуленепробиваемые жилеты, шипы',
    photo: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop',
    bio: {
      ru: 'Родился в Бразилии, вырос в Испанском Гарлеме (Нью-Йорк). Отсидел тюремный срок за торговлю запрещенными веществами, после чего объединился с ZillaKami. Привнес в группу сырую уличную аутентичность, пулеметную читку и взрывную энергетику.',
      en: 'Born in Brazil and raised in Spanish Harlem, NYC. After serving prison time, he linked with ZillaKami to forge City Morgue. Provided the raw criminal street grit, machine-gun delivery, and hyper-explosive vocal ad-libs.'
    },
    quotes: [
      'SLEEZY! BOOM! WORK! MULA!',
      'Если бы не музыка, я бы до сих пор сидел за решеткой или лежал в земле.'
    ],
    soloEra: {
      ru: 'Основал собственный лейбл "2200 / Klean Up Krew", выпустил сольные проекты "13 Songs 2 Die 2", "2 High 2 Die" и монументальный альбом "Sleez Religion" (2024).',
      en: 'Founded his brand "2200 / Klean Up Krew", dropped ferocious solo trap projects "13 Songs 2 Die 2", "2 High 2 Die", and the 2024 horrorcore opus "Sleez Religion".'
    }
  },
  {
    id: 'thraxx',
    name: 'Bouabdallah Thraxx',
    alias: 'THRAXX',
    role: 'Главный саунд-продюсер, гитарные риффы, 808-дисторшн',
    origin: 'New York City',
    signatureStyle: 'Перегруженные 808-басы, грязные гитарные дисторшн-риффы, сэмплы хорроров и индустриальные скрежеты',
    photo: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800&auto=format&fit=crop',
    bio: {
      ru: 'Архитектор звукового безумия City Morgue. Именно Thraxx разработал тот самый тяжелый перегруженный звук с металлическими риффами на треках "Shinners13", "33rd Blakk Glass" и "Sk8 Head", породивший жанр Trap Metal.',
      en: 'The sonic architect of City Morgue. THRAXX engineered the signature blown-out, guitar-driven distortion and thunderous 808s on foundational classics like "Shinners13" and "33rd Blakk Glass", defining the modern trap metal sound.'
    },
    quotes: [
      'Мы не делаем биты для радио. Мы делаем музыку, под которую ломают ребра в мошпитах.'
    ],
    soloEra: {
      ru: 'Продолжает продюсировать топовых артистов тяжелой андеграундной сцены и выпускать инструментальные релизы под маркой Hikari-Ultra.',
      en: 'Continues producing for heavy underground artists and releasing brutal instrumental projects through Hikari-Ultra.'
    }
  }
];

export const BIO_CHAPTERS: BioChapter[] = [
  {
    id: 'origins',
    period: '2016 - 2017',
    title: {
      ru: 'Зарождение в Нью-Йоркском подполье & Раскол с 6ix9ine',
      en: 'Origins in NYC Underground & The 6ix9ine Fallout'
    },
    subtitle: {
      ru: 'Как Junius Rogers и Vinicius dos Santos встретились после предательства',
      en: 'How Junius Rogers and Vinicius dos Santos crossed paths after betrayal'
    },
    paragraphs: {
      ru: [
        'История City Morgue начинается в темных переулках Нью-Йорка в 2016 году. Junius Rogers (ZillaKami), 17-летний скейтбордист и фанат хардкора из Лонг-Айленда, начал писать музыку. В это же время он познакомился с молодым Даниэлем Эрнандесом (будущим Tekashi 6ix9ine). ZillaKami фактически выступил гострайтером ранних треков Текаши, создав его скандальный орущий стиль и записав с ним совместные треки "Yokai" и "Hellsing Station".',
        'Однако дружба быстро обернулась предательством: 6ix9ine присвоил треки себе, отказался платить обещанные гонорары и начал угрожать. ZillaKami публично разоблачил Эрнандеса в интернете задолго до его ареста. Сразу после этого Zilla познакомился с Vinicius dos Santos (SosMula) — харизматичным драгдилером из Гарлема, только что вышедшим из тюрьмы, а также с продюсером Thraxx. Трио объединилось под лейблом Hikari-Ultra, дав рождение проекту "City Morgue" (Городской Морг).'
      ],
      en: [
        'The City Morgue saga started in the gritty shadows of New York in 2016. Junius Rogers (ZillaKami), a 17-year-old skater and hardcore punk lover from Long Island, began engineering a hybrid sound. He briefly worked with Daniel Hernandez (early 6ix9ine), ghostwriting and shaping Tekashi\'s aggressive shouted delivery on tracks like "Yokai" and "Hellsing Station".',
        'When 6ix9ine refused to credit or pay ZillaKami and stole intellectual property, Zilla severed ties and publicly exposed him. Shortly after, Zilla met Vinicius dos Santos (SosMula) — freshly released from prison in Spanish Harlem — alongside producer THRAXX. The trio established Hikari-Ultra and christened their relentless project "City Morgue".'
      ]
    },
    quote: {
      text: 'Мы встретились в самый мрачный момент нашей жизни. Нам было нечего терять, кроме ярости.',
      author: 'ZillaKami'
    },
    highlightedTracks: ['shinners13', '33rd-blakk-glass']
  },
  {
    id: 'breakthrough',
    period: '2017 - 2018',
    title: {
      ru: 'Взрыв "Shinners13" & Рождение Trap Metal',
      en: 'The "Shinners13" Shockwave & Birth of Trap Metal'
    },
    subtitle: {
      ru: 'Клип, запрещенный на YouTube, и подписание контракта с Republic Records',
      en: 'The banned music video and signing to Republic Records'
    },
    paragraphs: {
      ru: [
        'В конце 2017 года City Morgue выпустили музыкальное видео "Shinners13". Ролик, снятый в полузаброшенном здании Бруклина, шокировал Интернет: в кадре были настоящие штурмовые винтовки, пистолеты, наркотики, агрессивные питбули и сами артисты, слэмящиеся под оглушительный перегруженный 808 и крики ZillaKami.',
        'Видео моментально заблокировали на YouTube за нарушение всех возможных правил, но оно завирусилось на сторонних сайтах и Reddit. Следующий сингл "33rd Blakk Glass" закрепил статус: City Morgue не просто делали рэп, они создали новый поджанр — Trap Metal. Ведущие лейблы начали войну за подписание группы, и в 2018 году они заключили сделку с Republic Records.'
      ],
      en: [
        'In late 2017, City Morgue released the music video for "Shinners13". Filmed in a derelict Brooklyn warehouse, the visual sent shockwaves through the culture: real firearms, lean, raging pitbulls, and absolute punk anarchy set to THRAXX\'s wall of distorted bass and Zilla\'s guttural shrieks.',
        'YouTube quickly flagged and suppressed the video for extreme content, which only amplified its mythos across underground Reddit and WorldStar. The follow-up "33rd Blakk Glass" cemented their reign: they weren\'t merely making hip-hop; they pioneered Trap Metal. Major labels took notice, leading to a joint venture with Republic Records in 2018.'
      ]
    },
    quote: {
      text: 'В наших клипах нет фальши. Мы снимали ровно то, в чем жили каждый день.',
      author: 'SosMula'
    },
    highlightedTracks: ['shinners13', '33rd-blakk-glass', 'gravehop187']
  },
  {
    id: 'albums-glory',
    period: '2018 - 2021',
    title: {
      ru: 'Золотая эра альбомов: От "Hell or High Water" до "Bottom of the Barrel"',
      en: 'The Golden Album Run: Hell or High Water to Bottom of the Barrel'
    },
    subtitle: {
      ru: 'Культовые пластинки, коллаборация с Denzel Curry и сокрушительные туры',
      en: 'Iconic records, Denzel Curry collaboration, and devastating moshpits'
    },
    paragraphs: {
      ru: [
        'В октябре 2018 года выходит дебютный полноформатник "City Morgue Vol 1: Hell or High Water". Альбом стал библией тяжелого трэпа, включив боевики "Gravehop187", "Caligula", "Downer" и "PTSD". Группа отправилась в совместный легендарный тур "Grey Day" с $uicideboy$ и Denzel Curry, превращая каждый концерт в дикий мошпит с выбитыми зубами и летающими кроссовками.',
        'В декабре 2019 года они выпустили "City Morgue Vol 2: As Good As Dead", спродюсированный легендарным Майком Дином (Kanye West, Travis Scott). Треки вроде "DRAINO" (с Denzel Curry) и "THE BALLOONS" показали глубокую меланхолию и гранжевую натуру ZillaKami. Следом вышел мини-альбом "Toxic Boogaloo" (2020) и "Vol 3: Bottom of the Barrel" (2021), доказавшие, что дуэт может балансировать между звериной яростью и красивыми балладами.'
      ],
      en: [
        'In October 2018, their debut studio album "City Morgue Vol 1: Hell or High Water" was unleashed, instantly becoming the benchmark of heavy rap featuring "Gravehop187", "Caligula", and "PTSD". They joined $uicideboy$ and Denzel Curry on the legendary Grey Day Tour, transforming venues into warzones with bone-crushing walls of death.',
        'December 2019 brought "City Morgue Vol 2: As Good As Dead", executive produced by legendary Mike Dean. Tracks like "DRAINO" (ft. Denzel Curry) and "THE BALLOONS" revealed Zilla\'s vulnerable grunge sensibilities alongside SosMula\'s jagged street poetry. They followed with the blistering "Toxic Boogaloo" (2020) and "Vol 3: Bottom of the Barrel" (2021).'
      ]
    },
    quote: {
      text: 'В толпе на наших концертах люди находили спасение от собственной депрессии.',
      author: 'ZillaKami'
    },
    highlightedTracks: ['draino', 'the-balloons', 'hurtworld99', 'whats-my-name']
  },
  {
    id: 'lyrics-philosophy',
    period: '2016 - Настоящее время',
    title: {
      ru: 'О чем читает City Morgue? Анатомия текстов & Смысл',
      en: 'What City Morgue Raos About: Lyrical Anatomy & Meaning'
    },
    subtitle: {
      ru: 'ПТСР, наркотическая зависимость, одиночество и ярость улиц',
      en: 'PTSD, chemical dependence, isolation, and street survival'
    },
    paragraphs: {
      ru: [
        'Тексты City Morgue делятся на два взаимодополняющих полюса. С одной стороны — ZillaKami, чьи строки наполнены экзистенциальным ужасом, суицидальными мыслями, войной с внутренними демонами, воспоминаниями о травмирующем детстве и криком о помощи ("Screaming at the rain", "The Balloons", "Peeling Scabs").',
        'С другой стороны — SosMula, воплощающий холодный уличный реализм: паранойя сбытчика, тюремный опыт, оружие, адреналиновые ограбления и диссоциация от реальности ("YAKUZA", "Boogaloo", "V12"). Этот контраст между гранжевой болью и криминальной жестокостью создал уникальную химию, аналогов которой нет в мировой музыке.'
      ],
      en: [
        'City Morgue\'s lyrics operate on two polarized yet harmonized frequencies. On one axis is ZillaKami: existential horror, suicidal ideation, battles with mental anguish, traumatic memories, and cries into the void ("Screaming at the rain", "The Balloons", "Peeling Scabs").',
        'On the opposite axis is SosMula: raw street nihilism, paranoia of the drug trade, prison trauma, heavy ordnance, and psychological dissociation ("YAKUZA", "Boogaloo"). The collision of grunge vulnerability with unforgiving street warfare made City Morgue an untouchable cultural phenomenon.'
      ]
    },
    quote: {
      text: 'Люди думают, что мы поем о насилии, но мы поем о том, как насилие разрушает человека изнутри.',
      author: 'ZillaKami'
    },
    highlightedTracks: ['screaming-at-the-rain', 'yakuza', 'peeling-scabs']
  },
  {
    id: 'the-split',
    period: '2022 - 2024',
    title: {
      ru: 'Финал истории: Распад City Morgue & Сольные пути',
      en: 'The Final Chapter: Disbandment & Diverging Paths'
    },
    subtitle: {
      ru: 'Альбом "My Bloody America", прощальный тур и окончательное расхождение реперов',
      en: 'The "My Bloody America" farewell, final tours, and separate trajectories'
    },
    paragraphs: {
      ru: [
        'К 2022 году между участниками назрели творческие разногласия. ZillaKami все больше тяготел к акустическому гранжу, альтернативному року 90-х и инди-музыке (что ярко показал его сольный альбом "DOG BOY"). SosMula же хотел погружаться в еще более мрачный, гиперзвуковой уличный трэп и развивать свой проект "2200 / Sleez Religion". Реперы честно объявили фанатам: следующий альбом станет последним.',
        'В сентябре 2023 года вышел финальный альбом "My Bloody America" — агрессивное, бескомпромиссное прощальное послание с треками "Skull Bash", "Pros" и "Funny". В 2024 году группа провела тур "Bombs for the Apocalypse", после чего City Morgue официально прекратили существование как дуэт. SosMula триумфально выпустил сольный шедевр "Sleez Religion" (2024), а ZillaKami ушел в творческий перерыв после волны интернет-разбирательств. City Morgue навсегда остались в истории как короли и первопроходцы Trap Metal сцены.'
      ],
      en: [
        'By 2022, creative trajectories naturally diverged. ZillaKami yearned for stripped-down 90s grunge, acoustic melancholy, and alternative rock (showcased in his solo record "DOG BOY"). SosMula wanted to delve deeper into menacing, distorted hyper-trap and expand his "2200 / Sleez Religion" empire. They made the candid decision to announce their final chapter together.',
        'In September 2023, City Morgue dropped their concluding record "My Bloody America" — an unrelenting farewell including "Skull Bash", "Pros", and "Funny". In 2024, they completed the "Bombs for the Apocalypse" tour, officially closing the book on City Morgue. SosMula continued to dominate the underground with his 2024 solo triumph "Sleez Religion", while City Morgue remains etched in musical history as the undisputed godfathers of Trap Metal.'
      ]
    },
    quote: {
      text: 'City Morgue сделала то, что должна была сделать. Мы открыли двери, в которые никто не смел войти.',
      author: 'City Morgue'
    },
    highlightedTracks: ['skull-bash', 'pros', 'funny']
  }
];
