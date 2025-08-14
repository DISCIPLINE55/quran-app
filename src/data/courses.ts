import { Course } from '../types';

export const courses: Course[] = [
  {
    id: '1',
    title: 'Tajweed Mastery',
    description: 'Learn the beautiful art of Quranic recitation with proper pronunciation and rules of Tajweed. This comprehensive course covers all essential Tajweed rules.',
    instructor: 'Sheikh Ahmad Al-Qurra',
    duration: '12 weeks',
    level: 'Beginner',
    thumbnail: 'https://example.com/tajweed-course.jpg',
    enrolledStudents: 1247,
    rating: 4.8,
    lessons: [
      {
        id: '1-1',
        title: 'Introduction to Tajweed',
        description: 'Understanding the importance and benefits of learning Tajweed',
        duration: '45 min',
        order: 1,
        content: 'Basic introduction to Tajweed rules and their significance in Quranic recitation.'
      },
      {
        id: '1-2',
        title: 'Arabic Letters and Pronunciation',
        description: 'Proper pronunciation of all Arabic letters',
        duration: '60 min',
        order: 2,
        content: 'Detailed study of Arabic alphabet with correct articulation points.'
      },
      {
        id: '1-3',
        title: 'Makharij (Articulation Points)',
        description: 'Learning the points of articulation for each letter',
        duration: '75 min',
        order: 3,
        content: 'Comprehensive study of the 17 articulation points in Arabic phonetics.'
      },
      {
        id: '1-4',
        title: 'Noon Sakinah Rules',
        description: 'Four rules of Noon Sakinah and Tanween',
        duration: '90 min',
        order: 4,
        content: 'Detailed explanation of Izhar, Idgham, Iqlab, and Ikhfa rules.'
      }
    ]
  },
  {
    id: '2',
    title: 'Quran Memorization',
    description: 'A step-by-step program to help you memorize the Quran effectively using proven memorization techniques and methods.',
    instructor: 'Ustadha Fatima Al-Hafiza',
    duration: '24 weeks',
    level: 'Beginner',
    thumbnail: 'https://example.com/memorization-course.jpg',
    enrolledStudents: 892,
    rating: 4.9,
    lessons: [
      {
        id: '2-1',
        title: 'Memorization Techniques',
        description: 'Proven methods for effective Quran memorization',
        duration: '50 min',
        order: 1,
        content: 'Scientific and traditional methods for memorizing the Quran efficiently.'
      },
      {
        id: '2-2',
        title: 'Starting with Short Surahs',
        description: 'Beginning memorization with Juz Amma',
        duration: '40 min',
        order: 2,
        content: 'Step-by-step guidance to memorize short surahs from the 30th Juz.'
      },
      {
        id: '2-3',
        title: 'Revision Strategies',
        description: 'How to maintain and strengthen your memorization',
        duration: '45 min',
        order: 3,
        content: 'Effective revision techniques to retain memorized portions long-term.'
      }
    ]
  },
  {
    id: '3',
    title: 'Tafseer (Quran Interpretation)',
    description: 'Deepen your understanding of the Quran through comprehensive Tafseer lessons covering major themes and verses.',
    instructor: 'Dr. Abdullah Al-Mufassir',
    duration: '20 weeks',
    level: 'Intermediate',
    thumbnail: 'https://example.com/tafseer-course.jpg',
    enrolledStudents: 654,
    rating: 4.7,
    lessons: [
      {
        id: '3-1',
        title: 'Introduction to Tafseer',
        description: 'Understanding the science of Quranic interpretation',
        duration: '65 min',
        order: 1,
        content: 'Basic principles and methodologies of Quranic interpretation.'
      },
      {
        id: '3-2',
        title: 'Surah Al-Fatiha Tafseer',
        description: 'Detailed interpretation of the opening chapter',
        duration: '80 min',
        order: 2,
        content: 'Complete analysis of Surah Al-Fatiha with linguistic and thematic study.'
      },
      {
        id: '3-3',
        title: 'Stories of the Prophets in Quran',
        description: 'Learning from Quranic narratives',
        duration: '70 min',
        order: 3,
        content: 'Detailed study of prophetic stories and their lessons in the Quran.'
      }
    ]
  },
  {
    id: '4',
    title: 'Islamic History',
    description: 'Explore the rich history of Islam from the time of Prophet Muhammad (PBUH) to the modern era.',
    instructor: 'Prof. Hassan Al-Muarrikh',
    duration: '16 weeks',
    level: 'Intermediate',
    thumbnail: 'https://example.com/history-course.jpg',
    enrolledStudents: 435,
    rating: 4.6,
    lessons: [
      {
        id: '4-1',
        title: 'The Prophet\'s Life (Seerah)',
        description: 'Comprehensive study of Prophet Muhammad\'s biography',
        duration: '90 min',
        order: 1,
        content: 'Detailed biography of Prophet Muhammad from birth to his passing.'
      },
      {
        id: '4-2',
        title: 'The Rightly-Guided Caliphs',
        description: 'Era of the first four Caliphs',
        duration: '85 min',
        order: 2,
        content: 'Study of the Rashidun Caliphate and their contributions to Islam.'
      },
      {
        id: '4-3',
        title: 'Islamic Golden Age',
        description: 'Science, philosophy, and culture in Islamic civilization',
        duration: '75 min',
        order: 3,
        content: 'Exploration of Islamic contributions to science, medicine, and philosophy.'
      }
    ]
  },
  {
    id: '5',
    title: 'Arabic Language Basics',
    description: 'Learn fundamental Arabic to better understand the Quran and Islamic texts.',
    instructor: 'Dr. Amina Al-Lughawiyya',
    duration: '18 weeks',
    level: 'Beginner',
    thumbnail: 'https://example.com/arabic-course.jpg',
    enrolledStudents: 1156,
    rating: 4.5,
    lessons: [
      {
        id: '5-1',
        title: 'Arabic Alphabet',
        description: 'Learning to read and write Arabic letters',
        duration: '55 min',
        order: 1,
        content: 'Complete introduction to Arabic alphabet with proper writing techniques.'
      },
      {
        id: '5-2',
        title: 'Basic Grammar Rules',
        description: 'Introduction to Arabic grammar (Nahw)',
        duration: '60 min',
        order: 2,
        content: 'Fundamental grammar rules essential for understanding Arabic texts.'
      },
      {
        id: '5-3',
        title: 'Quranic Vocabulary',
        description: 'Essential words and phrases from the Quran',
        duration: '50 min',
        order: 3,
        content: 'Building vocabulary through commonly used Quranic words and phrases.'
      }
    ]
  },
  {
    id: '6',
    title: 'Islamic Jurisprudence (Fiqh)',
    description: 'Understanding Islamic law and jurisprudence for daily life applications.',
    instructor: 'Sheikh Omar Al-Faqih',
    duration: '22 weeks',
    level: 'Advanced',
    thumbnail: 'https://example.com/fiqh-course.jpg',
    enrolledStudents: 327,
    rating: 4.8,
    lessons: [
      {
        id: '6-1',
        title: 'Principles of Fiqh',
        description: 'Introduction to Islamic jurisprudence methodology',
        duration: '95 min',
        order: 1,
        content: 'Understanding Usul al-Fiqh and sources of Islamic law.'
      },
      {
        id: '6-2',
        title: 'Purification and Prayer',
        description: 'Fiqh rulings on Tahara and Salah',
        duration: '105 min',
        order: 2,
        content: 'Detailed study of purification methods and prayer regulations.'
      },
      {
        id: '6-3',
        title: 'Fasting and Zakat',
        description: 'Rules and regulations of Sawm and Zakat',
        duration: '100 min',
        order: 3,
        content: 'Comprehensive guide to fasting rules and charity obligations.'
      }
    ]
  }
];
