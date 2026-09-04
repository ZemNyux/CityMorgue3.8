import { GallerySlide, TourConcert } from '../types';

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'slide-1',
    title: 'THE GREY DAY MOSHPIT CARNAGE',
    subtitle: 'Joint Arena Tour with $uicideboy$ & Denzel Curry',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop',
    category: 'concert',
    year: '2019',
    description: {
      ru: 'Легендарный тур Grey Day, собравший 15 000 зрителей на аренах по всей Америке. City Morgue взрывали зал за 30 секунд после выхода на сцену.',
      en: 'The legendary Grey Day arena run across the United States. City Morgue whipped 15,000 fans into a frenzy within seconds of touching the stage.'
    }
  },
  {
    id: 'slide-2',
    title: 'ZILLAKAMI GUITAR STAGE DIVE',
    subtitle: 'Bottom of the Barrel Tour — Brooklyn Steel',
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop',
    category: 'concert',
    year: '2021',
    description: {
      ru: 'Сокрушительный домашний концерт в Бруклине: ZillaKami ныряет в слэм с 3-метрового усилителя Marshall под рев толпы.',
      en: 'Crushing hometown headline show at Brooklyn Steel: ZillaKami executing an iconic stage dive into a sea of thousands of roaring Wardogs.'
    }
  },
  {
    id: 'slide-3',
    title: 'SOSMULA "SLEEZ" RAGE IN SÃO PAULO',
    subtitle: 'Solo Latin America Mayhem',
    imageUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1200&auto=format&fit=crop',
    category: 'concert',
    year: '2022',
    description: {
      ru: 'Возвращение SosMula на историческую родину в Бразилию с сольным сетом 2200. Огненные фаеры, цепи и тысячи скандирующих фанатов.',
      en: 'SosMula\'s triumphant homecoming headline performance in Brazil. Red road flares, heavy chains, and thunderous 2200 anthems.'
    }
  },
  {
    id: 'slide-4',
    title: 'BOMBS FOR THE APOCALYPSE: THE FAREWELL',
    subtitle: 'Final Official City Morgue World Tour',
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop',
    category: 'concert',
    year: '2024',
    description: {
      ru: 'Финальный аккорд великой группы. Последнее совместное выступление дуэта, ознаменовавшее окончательный распад City Morgue.',
      en: 'The emotional grand finale. The last time Junius and Vinicius shared the stage as City Morgue before closing the chapter forever.'
    }
  },
  {
    id: 'slide-5',
    title: 'THRAXX STUDIO LABORATORY',
    subtitle: 'Creating the 808 Distortion Sound',
    imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1200&auto=format&fit=crop',
    category: 'studio',
    year: '2020',
    description: {
      ru: 'Студийный процесс записи "Toxic Boogaloo". Грязные винтажные педали перегруза, гитары Ibanez и аналоговые синтезаторы.',
      en: 'Behind the glass during the recording of "Toxic Boogaloo". Blown tube amplifiers, vintage Ibanez seven-string guitars, and distorted 808s.'
    }
  }
];

export const CONCERTS_DATA: TourConcert[] = [
  {
    id: 'tour-1',
    tour: 'Bombs for the Apocalypse: Final Tour',
    date: '24 Апреля 2024',
    venue: 'Terminal 5',
    city: 'New York',
    country: 'USA',
    status: 'legendary',
    attendance: '3,000 / Sold Out',
    recap: {
      ru: 'Финальный совместный концерт в родном Нью-Йорке. Фанаты пели хором каждую строчку "Shinners13" и "Draino", слезы на глазах фанатов.',
      en: 'The definitive farewell NYC concert. The entire venue screamed every lyric of "Shinners13" and "Draino" in unison.'
    }
  },
  {
    id: 'tour-2',
    tour: 'My Bloody America World Tour',
    date: '14 Октября 2023',
    venue: 'Electric Brixton',
    city: 'London',
    country: 'UK',
    status: 'sold-out',
    attendance: '1,800 / Sold Out',
    recap: {
      ru: 'Дичайший мошпит в Лондоне: охрана не справилась с напором стены смерти на треке "Skull Bash".',
      en: 'Frenzied London moshpit: venue barriers breached during the explosive drop of "Skull Bash".'
    }
  },
  {
    id: 'tour-3',
    tour: 'Bottom of the Barrel Headline',
    date: '02 Ноября 2021',
    venue: 'The Wiltern',
    city: 'Los Angeles',
    country: 'USA',
    status: 'sold-out',
    attendance: '2,200 / Sold Out',
    recap: {
      ru: 'ZillaKami вышел на сцену с гитарой, исполнив акустические версии треков вперемешку с яростным гроулом SosMula.',
      en: 'ZillaKami took the stage with a guitar, seamlessly merging acoustic melancholy with SosMula’s machine-gun shouting.'
    }
  },
  {
    id: 'tour-4',
    tour: 'Grey Day Tour with $uicideboy$',
    date: '18 Августа 2019',
    venue: 'Red Rocks Amphitheatre',
    city: 'Morrison, CO',
    country: 'USA',
    status: 'legendary',
    attendance: '9,500 / Sold Out',
    recap: {
      ru: 'Исторический вечер в горах Ред-Рокс: City Morgue устроили крупнейший слэм в истории площадки.',
      en: 'Historic night at the majestic Red Rocks: City Morgue ignited the largest amphitheatre circle pit ever documented.'
    }
  },
  {
    id: 'tour-5',
    tour: 'SosMula Solo: Sleez Religion Experience',
    date: '12 Декабря 2024',
    venue: 'Webster Hall',
    city: 'New York',
    country: 'USA',
    status: 'past',
    attendance: '1,400 / Full',
    recap: {
      ru: 'Сольный перформанс Big Sleez в поддержку "Sleez Religion". Море красного дыма и уличная энергетика Гарлема.',
      en: 'Big Sleez\'s solo showcase in support of "Sleez Religion". Drenched in crimson smoke and pure Spanish Harlem energy.'
    }
  }
];
