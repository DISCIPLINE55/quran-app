import axios from 'axios';
import { Surah, Ayah, ApiResponse } from '../types';

const QURAN_API_BASE_URL = 'https://api.alquran.cloud/v1';

class QuranService {
  private static instance: QuranService;

  private constructor() {}

  public static getInstance(): QuranService {
    if (!QuranService.instance) {
      QuranService.instance = new QuranService();
    }
    return QuranService.instance;
  }

  async getSurahs(): Promise<Surah[]> {
    try {
      const response = await axios.get(`${QURAN_API_BASE_URL}/surah`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching surahs:', error);
      throw new Error('Failed to fetch surahs');
    }
  }

  async getSurah(surahNumber: number, edition: string = 'quran-uthmani'): Promise<Surah> {
    try {
      const response = await axios.get(`${QURAN_API_BASE_URL}/surah/${surahNumber}/${edition}`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching surah:', error);
      throw new Error('Failed to fetch surah');
    }
  }

  async getAyah(ayahNumber: number, edition: string = 'quran-uthmani'): Promise<Ayah> {
    try {
      const response = await axios.get(`${QURAN_API_BASE_URL}/ayah/${ayahNumber}/${edition}`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching ayah:', error);
      throw new Error('Failed to fetch ayah');
    }
  }

  async getSurahWithTranslation(
    surahNumber: number,
    arabicEdition: string = 'quran-uthmani',
    translationEdition: string = 'en.sahih'
  ): Promise<{ arabic: Surah; translation: Surah }> {
    try {
      const [arabicResponse, translationResponse] = await Promise.all([
        axios.get(`${QURAN_API_BASE_URL}/surah/${surahNumber}/${arabicEdition}`),
        axios.get(`${QURAN_API_BASE_URL}/surah/${surahNumber}/${translationEdition}`)
      ]);

      return {
        arabic: arabicResponse.data.data,
        translation: translationResponse.data.data
      };
    } catch (error) {
      console.error('Error fetching surah with translation:', error);
      throw new Error('Failed to fetch surah with translation');
    }
  }

  async getRandomAyah(): Promise<Ayah> {
    try {
      const randomAyahNumber = Math.floor(Math.random() * 6236) + 1; // Total ayahs in Quran
      return await this.getAyah(randomAyahNumber);
    } catch (error) {
      console.error('Error fetching random ayah:', error);
      throw new Error('Failed to fetch random ayah');
    }
  }

  async searchInQuran(query: string, edition: string = 'en.sahih'): Promise<Ayah[]> {
    try {
      const response = await axios.get(`${QURAN_API_BASE_URL}/search/${query}/all/${edition}`);
      return response.data.data.matches;
    } catch (error) {
      console.error('Error searching in Quran:', error);
      throw new Error('Failed to search in Quran');
    }
  }

  getAudioUrl(surahNumber: number, reciter: string = 'ar.alafasy'): string {
    const formattedSurahNumber = surahNumber.toString().padStart(3, '0');
    return `https://cdn.islamic.network/quran/audio/${reciter}/${formattedSurahNumber}.mp3`;
  }

  getAvailableReciters(): { id: string; name: string; style: string }[] {
    return [
      { id: 'ar.alafasy', name: 'Mishari Rashid al-Afasy', style: 'Murattal' },
      { id: 'ar.abdurrahmaansudais', name: 'Abdur-Rahman as-Sudais', style: 'Murattal' },
      { id: 'ar.shaatree', name: 'Abu Bakr al-Shatri', style: 'Murattal' },
      { id: 'ar.hani', name: 'Hani ar-Rifai', style: 'Murattal' },
      { id: 'ar.mahermuaiqly', name: 'Maher Al Muaiqly', style: 'Murattal' },
      { id: 'ar.husary', name: 'Mahmoud Khalil Al-Husary', style: 'Murattal' },
      { id: 'ar.minshawi', name: 'Mohamed Siddiq al-Minshawi', style: 'Murattal' },
      { id: 'ar.muhammadjibreel', name: 'Muhammad Jibreel', style: 'Murattal' }
    ];
  }

  async getEditions(): Promise<any[]> {
    try {
      const response = await axios.get(`${QURAN_API_BASE_URL}/edition`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching editions:', error);
      throw new Error('Failed to fetch editions');
    }
  }
}

export default QuranService.getInstance();
