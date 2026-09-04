import { Album, Track } from '../types';

export const ALBUMS_DATA: Album[] = [
  {
    id: 'vol-1',
    title: 'City Morgue Vol 1: Hell or High Water',
    year: 2018,
    releaseDate: '12 октября 2018',
    label: 'Hikari-Ultra / Republic Records',
    cover: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop',
    description: {
      ru: 'Дебютный шедевр, разрушивший шаблоны рэпа и рок-музыки. Сырая ярость, перегруженные басы Thraxx и революционный звук Trap Metal.',
      en: 'The groundbreaking debut studio album that bridged hardcore punk and hip-hop. Blown-out 808s, Thraxx guitar distortion, and pure adrenaline.'
    },
    tracks: ['shinners13', '33rd-blakk-glass', 'gravehop187', 'caligula']
  },
  {
    id: 'vol-2',
    title: 'City Morgue Vol 2: As Good As Dead',
    year: 2019,
    releaseDate: '13 декабря 2019',
    label: 'Hikari-Ultra / Republic Records',
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop',
    description: {
      ru: 'Зрелый, кинематографичный и тяжелый опус при участии продюсера Майка Дина и Denzel Curry. Симбиоз гранжевой меланхолии и мошпит-боевиков.',
      en: 'Executive produced with input from Mike Dean. A moody, expansive trap-metal monument blending introspective grunge ballads and skull-cracking anthems.'
    },
    tracks: ['draino', 'the-balloons', 'screaming-at-the-rain', 'neck-brace']
  },
  {
    id: 'toxic-boogaloo',
    title: 'Toxic Boogaloo',
    year: 2020,
    releaseDate: '31 июля 2020',
    label: 'Hikari-Ultra / Republic Records',
    cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
    description: {
      ru: '10-трековый концентрированный взрыв без компромиссов. Продюсирование Thraxx в чистом виде, культовые "Hurtworld \'99" и "Yakuza".',
      en: 'Ten tracks of unrelenting, no-frills sonic demolition. 100% produced by Thraxx, featuring the legendary fan anthems "Hurtworld \'99" and "Yakuza".'
    },
    tracks: ['hurtworld99', 'yakuza', 'buakaw']
  },
  {
    id: 'vol-3',
    title: 'City Morgue Vol 3: Bottom of the Barrel',
    year: 2021,
    releaseDate: '15 октября 2021',
    label: 'Hikari-Ultra / Republic Records',
    cover: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop',
    description: {
      ru: 'Третий том трилогии: виртуозные гитарные сэмплы, тяжелые рок-партуры и пронзительные припевы ZillaKami.',
      en: 'The concluding chapter of the numbered trilogy: razor-sharp guitar mastery, pounding industrial snares, and ZillaKami’s cathartic vocal range.'
    },
    tracks: ['whats-my-name', 'hot-shells', 'cabin-in-the-woods']
  },
  {
    id: 'my-bloody-america',
    title: 'My Bloody America',
    year: 2023,
    releaseDate: '15 сентября 2023',
    label: 'Hikari-Ultra / Republic Records',
    cover: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop',
    description: {
      ru: 'Финальный альбом в совместной дискографии City Morgue. Ожесточенное анти-истеблишмент высказывание и прощание с эпохой дуэта.',
      en: 'The final studio album from the duo. A bleak, hyper-aggressive critique of institutional rot and their official curtain call as City Morgue.'
    },
    tracks: ['skull-bash', 'pros', 'funny', 'sauna']
  }
];

export const TRACKS_DATA: Track[] = [
  {
    id: 'shinners13',
    title: 'Shinners13',
    album: 'City Morgue Vol 1: Hell or High Water',
    year: 2018,
    duration: 171,
    cover: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop',
    bpm: 140,
    key: 'F# Minor',
    energy: 98,
    tags: ['Breakthrough', 'Trap Metal Classic', 'Thraxx Beat', 'Aggressive'],
    writeLore: {
      ru: 'Трек был записан на коленке в подпольной студии в Бруклине в 2017 году. Thraxx наиграл диссонирующий рифф на электрогитаре, перегрузил 808-й бас до звона в ушах, а ZillaKami записал свой куплет с первого дубля, сорвав связки в микрофон. Съемки клипа проходили в заброшенном складе без разрешений с настоящим оружием.',
      en: 'Recorded in a cramped Brooklyn basement in 2017. THRAXX played a dissonant electric guitar riff through heavy distortion, maxed the 808 gain, and Zilla recorded his verse in a single take, blowing out his vocal cords. The infamous video was shot guerilla-style in an abandoned warehouse with actual weaponry.'
    },
    meaning: {
      ru: 'Смысл трека — манифест нигилизма, уличной паранойи и неприятия фальшивых ценностей. Zilla и SosMula заявляют о готовности умереть или убить ради выживания, высмеивая гламурных рэперов и показывая изнанку Нью-Йорка, где единственным законом является насилие.',
      en: 'The track stands as a manifesto of street nihilism and survival in the neglected underbelly of NYC. The lyrics reject glamorous rapper tropes in favor of visceral survival, self-medication, and an omnipresent death wish.'
    },
    lyricsSnippet: 'Blood on my hands, do a high five! / Nigga in the hood never survive! / City Morgue, no one left alive!',
    fullLyrics: `[Intro: ZillaKami]
(Thraxx)
Yeah, yeah, wardog!
Gimmie that, gimmie that!

[Chorus: ZillaKami]
Blood on my hands, do a high five!
Nigga in the hood never survive!
Got the hollow tips, let the lead fly!
Got a death wish, bet you gonna die!
Wardog, bite down, eat a piece of flesh!
Lay you on the concrete, put you in a trench!

[Verse 1: ZillaKami]
Roll up in the hearse, put you in the dirt
Pistol in the pocket of my bloody shirt
Niggas talk heavy till they body hurt
Send him to the morgue in a wooden box
Kicking in the door with the rusty Glocks
Skating on the curb, blood on my socks!

[Verse 2: SosMula]
(SLEEZY!)
Mula! Big body, pull up in the Hellcat!
Fifty in the clip, nigga tell where the bells at!
Shooters in the lobby, niggas get hit!
Brick in the trunk, sell it for a brick!
(BOOM BOOM!)
Body in the basement, niggas don't talk!
Chalk on the sidewalk, blood where you walk!

[Chorus: ZillaKami]
Blood on my hands, do a high five!
Nigga in the hood never survive!
Got the hollow tips, let the lead fly!
Got a death wish, bet you gonna die!`,
  },
  {
    id: '33rd-blakk-glass',
    title: '33rd Blakk Glass',
    album: 'City Morgue Vol 1: Hell or High Water',
    year: 2018,
    duration: 145,
    cover: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop',
    bpm: 145,
    key: 'E Minor',
    energy: 95,
    tags: ['Trap Metal', 'Moshpit Anthem', 'Cult Classic'],
    writeLore: {
      ru: 'Создавался как манифест хардкор-панк сцены Нью-Йорка. Клип режиссировал TrifeDrew. В клипе ZillaKami предстал в своих фирменных кастомных штанах с нашивками MST (Missing Since Thursday), положив начало культовому стилю "Wardogs".',
      en: 'Conceived as a tribute to NY hardcore culture. Directed by TrifeDrew, the video introduced the world to Zilla\'s signature hand-stitched Missing Since Thursday (MST) crust-punk pants, establishing the iconic Wardog aesthetic.'
    },
    meaning: {
      ru: '«33-е черное стекло» — отсылка к тонированным стеклам катафалков и полицейских внедорожников. Метафора надвигающейся неотвратимой гибели и жизни на грани между передозировкой и тюрьмой.',
      en: 'The title references heavily tinted windows of hearses and SWAT cruisers. It explores the constant premonition of death, inner toxicity, and living on borrowed time between prison sentences and lethal overdoses.'
    },
    lyricsSnippet: 'Paved in hell, made in hell, live in hell! / Crack your shell, ring the bell, wish you well!',
    fullLyrics: `[Intro: ZillaKami & SosMula]
(Thraxx)
Yeah, yeah!
W-w-wardog!

[Chorus: ZillaKami]
Paved in hell, made in hell, live in hell!
Crack your shell, ring the bell, wish you well!
33rd blakk glass on the ride
Looking through the tint at the genocide!
Paved in hell, made in hell, live in hell!
Nigga look around, who you gonna tell?

[Verse 1: ZillaKami]
Dog tags hanging on the neck of a ghost
Who you gonna fear when you hate yourself the most?
Broken glass biting in the skin of my wrist
Throwing up the horns, bloody knuckles on the fist!

[Verse 2: SosMula]
(WORK!)
Sleezy! Big Mack ten in the trench coat!
Slice through the neck, watch the blood float!
Two hundred thousand in the shoebox, nigga!
Trigger finger itching on the big Glock, nigga!
(BOOM!)

[Chorus: ZillaKami]
Paved in hell, made in hell, live in hell!
Crack your shell, ring the bell, wish you well!`,
  },
  {
    id: 'draino',
    title: 'DRAINO (feat. Denzel Curry)',
    album: 'City Morgue Vol 2: As Good As Dead',
    year: 2019,
    duration: 184,
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop',
    bpm: 128,
    key: 'C Minor',
    energy: 85,
    tags: ['Grunge Melodic', 'Denzel Curry', 'Depression & Healing'],
    writeLore: {
      ru: 'Один из самых эмоциональных треков дуэта. Идея трека родилась в совместном туре с Denzel Curry. Записан под акустический гитарный сэмпл, сведенный с тяжелым саб-басом легендарным инженером Майком Дином.',
      en: 'Born during their joint run on the Grey Day Tour with Denzel Curry. Built around a somber, melancholic grunge guitar line merged with rumbling 808s and mixed with assistance from Kanye West collaborator Mike Dean.'
    },
    meaning: {
      ru: '«Draino» (химическое средство для прочистки канализационных труб) выступает метафорой токсичных веществ и алкоголя, которыми авторы пытаются «прочистить» свою душу от разъедающей депрессии и душевной боли. Припев ZillaKami звучит как мольба о спасении.',
      en: 'Draino (a toxic chemical drain cleaner) symbolizes self-poisoning through chemicals and alcohol to burn away internal grief, PTSD, and despair. Zilla\'s refrain captures the desperate cycle of self-destruction.'
    },
    lyricsSnippet: 'I pour draino in my cup, try to wash my pain away / I don\'t wanna see tomorrow, bury me inside today...',
    fullLyrics: `[Chorus: ZillaKami]
I pour draino in my cup, try to wash my pain away
I don\'t wanna see tomorrow, bury me inside today
Watch the poison burn inside, turn my organs into clay
When the morning comes around, got nothing left to say...

[Verse 1: ZillaKami]
Tied to a leash like a stray dog barking
Sleeping on the floor while the ceiling is sparking
Every time I close my eyes, I see the devil laughing
Asking if I really wanna see what happens after...

[Verse 2: Denzel Curry]
Curry killer, cold-hearted villain
Living in a world where the good get killed and
Nobody cares about the words you were spilling
Until you in a casket underneath the ceiling!

[Verse 3: SosMula]
(MULA!)
Sleeping with a four-five tucked in the sheets
Can\'t even remember when I last got sleep
Paranoid feelings got me looking out the peep
Devil on my shoulder whispering I gotta reap!`,
  },
  {
    id: 'the-balloons',
    title: 'THE BALLOONS',
    album: 'City Morgue Vol 2: As Good As Dead',
    year: 2019,
    duration: 166,
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop',
    bpm: 120,
    key: 'A Minor',
    energy: 78,
    tags: ['Grunge', 'Melancholy', 'Acoustic Guitar', 'ZillaKami Vocals'],
    writeLore: {
      ru: 'Трек демонстрирует чистую любовь ZillaKami к группе Alice in Chains и Курту Кобейну. Песня была написана в отеле в период тяжелейшего эмоционального выгорания артиста.',
      en: 'Showcases ZillaKami\'s raw passion for 90s Pacific Northwest grunge (Alice in Chains, Soundgarden). Written late at night in a desolate motel during peak tour exhaustion and depressive relapse.'
    },
    meaning: {
      ru: 'Воздушные шары («The Balloons») — это иллюзии счастья и детских надежд, которые лопаются одна за другой во взрослой жизни, оставляя человека наедине с холодным цинизмом и смертью.',
      en: 'Balloons symbolize fragile childhood innocence, fleeting euphoria, and drug highs that inevitably pop, abandoning the narrator to confront the frigid void of grief and adult reality.'
    },
    lyricsSnippet: 'Watch the balloons float away in the grey sky / Nobody even cares when the young guys die...',
    fullLyrics: `[Intro: ZillaKami]
Yeah... float away, float away...

[Chorus: ZillaKami]
Watch the balloons float away in the grey sky
Nobody even cares when the young guys die
Tears fall down like the rain on a cold day
I don\'t even know what I\'m supposed to say
Let it float, let it fall, let it break inside
Nowhere left for a broken heart to hide...

[Verse 1: ZillaKami]
I had a dream of a sunny day
Woke up to the sound of the siren play
Pills on the nightstand, dust on the shelf
Nobody can save me from myself!`,
  },
  {
    id: 'screaming-at-the-rain',
    title: 'SCREAMING AT THE RAIN',
    album: 'City Morgue Vol 2: As Good As Dead',
    year: 2019,
    duration: 177,
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop',
    bpm: 130,
    key: 'D Minor',
    energy: 82,
    tags: ['Acoustic Trap', 'Pain', 'Vulnerability'],
    writeLore: {
      ru: 'Песня была вдохновлена воспоминаниями ZillaKami о бездомных временах в Нью-Йорке, когда он спал на скамейках в парке под проливным дождем.',
      en: 'Inspired by memories of couch surfing and sleeping exposed in NYC parks during freezing autumn storms when Zilla was virtually homeless.'
    },
    meaning: {
      ru: 'Крик в дождь — символ беспомощности перед стихией жизни. Когда боль настолько велика, что кричать людям бессмысленно — остается кричать лишь стихии.',
      en: 'Screaming at the rain represents howling into the uncaring cosmos when human empathy is nowhere to be found.'
    },
    lyricsSnippet: 'I was screaming at the rain, nobody heard my voice! / Living in the pain like I never had a choice!',
    fullLyrics: `[Chorus: ZillaKami]
I was screaming at the rain, nobody heard my voice!
Living in the pain like I never had a choice!
Wash the blood off the pavement, wash the sins away!
Ain\'t no shelter from the storm that is here to stay!`,
  },
  {
    id: 'hurtworld99',
    title: 'HURTWORLD \'99',
    album: 'Toxic Boogaloo',
    year: 2020,
    duration: 139,
    cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
    bpm: 152,
    key: 'G Minor',
    energy: 99,
    tags: ['Toxic Boogaloo', 'High Speed Mosh', 'Hardcore'],
    writeLore: {
      ru: 'Лид-сингл с EP "Toxic Boogaloo". Thraxx создал самый быстрый и яростный гитарный луп в истории дуэта. Клип был снят на квадроциклах посреди заброшенных пустырей.',
      en: 'The blistering lead single from "Toxic Boogaloo". Features Thraxx\'s fastest thrash-tempo guitar loop. The video featured the duo ripping dirt bikes and ATVs through industrial wastelands.'
    },
    meaning: {
      ru: '«Мир боли» — метафора реальности конца 90-х и 2000-х, где выживание требует от человека превратиться в хищника. Безудержная ярость без намека на жалость.',
      en: 'A battle cry about becoming a predatory beast to survive an environment engineered to exploit and eliminate you.'
    },
    lyricsSnippet: 'Welcome to the Hurtworld! Everybody bleed! / Ain\'t no motherfucker here that I ever need!',
    fullLyrics: `[Chorus: ZillaKami]
Welcome to the Hurtworld! Everybody bleed!
Ain\'t no motherfucker here that I ever need!
Bullet to the skull, put your body in the dirt!
Tell me, little bitch, does it really gotta hurt?!

[Verse 1: SosMula]
(SLEEZY! BOOM!)
Hundred round drum make a nigga back up!
Mula in the kitchen cook the whole pack up!
Ski mask on when we pull up in the truck!
Never gave a shit, never gave a single fuck!`,
  },
  {
    id: 'yakuza',
    title: 'YAKUZA',
    album: 'Toxic Boogaloo',
    year: 2020,
    duration: 133,
    cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
    bpm: 148,
    key: 'C# Minor',
    energy: 97,
    tags: ['SosMula Anthem', 'Cult Hit', 'Boom Boom Sleezy'],
    writeLore: {
      ru: 'Главный коронный трек SosMula. Сольный бенефис репера, где его фирменные эдлибы (SLEEZY! BOOM! WORK!) достигли абсолютного апогея и превратились в интернет-мем.',
      en: 'SosMula’s career-defining solo banger. His frantic delivery and explosive trademark ad-libs (SLEEZY! BOOM! WORK!) peaked into viral underground mythology.'
    },
    meaning: {
      ru: 'Трек отсылает к японскому криминальному синдикату Якудза как символу бескомпромиссной верности своему кодексу чести и готовности отрезать палец за нарушение слова.',
      en: 'Draws parallels between the merciless code of the Japanese Yakuza and the survivalist street discipline of Spanish Harlem.'
    },
    lyricsSnippet: 'SLEEZY! Chop a finger off if you breaking on the code! / Hundred thousand cash on the table by the stove!',
    fullLyrics: `[Intro: SosMula]
(Thraxx)
SLEEZY!
MULA!
BOOM BOOM!

[Chorus: SosMula]
Chop a finger off if you breaking on the code!
Hundred thousand cash on the table by the stove!
Yakuza! Yakuza! Riding with the sword!
Never had a master, never had a lord!
(SLEEZY!)`,
  },
  {
    id: 'whats-my-name',
    title: 'WHAT\'S MY NAME',
    album: 'City Morgue Vol 3: Bottom of the Barrel',
    year: 2021,
    duration: 158,
    cover: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop',
    bpm: 142,
    key: 'B Minor',
    energy: 92,
    tags: ['Vol 3', 'Guitar Heavy', 'Identity'],
    writeLore: {
      ru: 'Заглавный трек третьего тома. Записан в легендарной студии в Лос-Анджелесе с живым барабанщиком и ламповыми гитарными усилителями.',
      en: 'The sonic cornerstone of Vol 3. Recorded in an LA studio with live kit tracking blended into 808 subsonics.'
    },
    meaning: {
      ru: 'Исследование потери личности в погоне за славой и деньгами. Вопрос «Как меня зовут?» звучит как потеря самоидентификации после многих лет жизни в образе монстра.',
      en: 'Examines the erosion of personal identity under the pressure of fame, addiction, and public expectation.'
    },
    lyricsSnippet: 'Look in the mirror, tell me what\'s my name?! / Covered in the scars and the bullet hole stain!',
    fullLyrics: `[Chorus: ZillaKami]
Look in the mirror, tell me what\'s my name?!
Covered in the scars and the bullet hole stain!
Fought through the fire just to end up in the grave!
None of you motherfuckers that I gotta save!`,
  },
  {
    id: 'skull-bash',
    title: 'Skull Bash',
    album: 'My Bloody America',
    year: 2023,
    duration: 162,
    cover: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop',
    bpm: 155,
    key: 'F Minor',
    energy: 99,
    tags: ['Final Album', 'My Bloody America', 'Heavy Metal'],
    writeLore: {
      ru: 'Один из самых тяжелых треков с прощального альбома "My Bloody America". Содержит жесткие дэз-метал гитарные риффы и апокалиптическое настроение.',
      en: 'One of the most abrasive offerings from their farewell record "My Bloody America". Infused with death-metal chugging guitars and grim apocalyptic finality.'
    },
    meaning: {
      ru: 'Прощальный плевок в лицо лицемерному обществу и музыкальной индустрии. Завершение главы City Morgue на пике агрессии.',
      en: 'A final scorched-earth broadside against the music industry and social hypocrisy, concluding the duo\'s run at maximum velocity.'
    },
    lyricsSnippet: 'Bash your skull against the floor! / Ain\'t no peace in City Morgue no more!',
    fullLyrics: `[Chorus: ZillaKami]
Bash your skull against the floor!
Ain\'t no peace in City Morgue no more!
Burn the whole country down to the ashes!
Watching how the bloody empire crashes!`,
  }
];
