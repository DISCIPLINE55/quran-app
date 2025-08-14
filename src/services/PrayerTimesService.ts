import axios from 'axios';
import { PrayerTime, LocationInfo } from '../types';

const PRAYER_TIMES_API_BASE_URL = 'https://api.aladhan.com/v1';

class PrayerTimesService {
  private static instance: PrayerTimesService;

  private constructor() {}

  public static getInstance(): PrayerTimesService {
    if (!PrayerTimesService.instance) {
      PrayerTimesService.instance = new PrayerTimesService();
    }
    return PrayerTimesService.instance;
  }

  async getPrayerTimes(latitude: number, longitude: number, method: number = 2): Promise<PrayerTime> {
    try {
      const response = await axios.get(`${PRAYER_TIMES_API_BASE_URL}/timings`, {
        params: {
          latitude,
          longitude,
          method,
        }
      });

      const timings = response.data.data.timings;
      
      return {
        fajr: timings.Fajr,
        dhuhr: timings.Dhuhr,
        asr: timings.Asr,
        maghrib: timings.Maghrib,
        isha: timings.Isha,
        sunrise: timings.Sunrise,
        sunset: timings.Sunset,
      };
    } catch (error) {
      console.error('Error fetching prayer times:', error);
      throw new Error('Failed to fetch prayer times');
    }
  }

  async getPrayerTimesByCity(city: string, country: string, method: number = 2): Promise<PrayerTime> {
    try {
      const response = await axios.get(`${PRAYER_TIMES_API_BASE_URL}/timingsByCity`, {
        params: {
          city,
          country,
          method,
        }
      });

      const timings = response.data.data.timings;
      
      return {
        fajr: timings.Fajr,
        dhuhr: timings.Dhuhr,
        asr: timings.Asr,
        maghrib: timings.Maghrib,
        isha: timings.Isha,
        sunrise: timings.Sunrise,
        sunset: timings.Sunset,
      };
    } catch (error) {
      console.error('Error fetching prayer times by city:', error);
      throw new Error('Failed to fetch prayer times');
    }
  }

  async getPrayerTimesForMonth(
    latitude: number,
    longitude: number,
    month: number,
    year: number,
    method: number = 2
  ): Promise<PrayerTime[]> {
    try {
      const response = await axios.get(`${PRAYER_TIMES_API_BASE_URL}/calendar`, {
        params: {
          latitude,
          longitude,
          method,
          month,
          year,
        }
      });

      return response.data.data.map((day: any) => ({
        fajr: day.timings.Fajr,
        dhuhr: day.timings.Dhuhr,
        asr: day.timings.Asr,
        maghrib: day.timings.Maghrib,
        isha: day.timings.Isha,
        sunrise: day.timings.Sunrise,
        sunset: day.timings.Sunset,
      }));
    } catch (error) {
      console.error('Error fetching monthly prayer times:', error);
      throw new Error('Failed to fetch monthly prayer times');
    }
  }

  calculateQiblaDirection(latitude: number, longitude: number): number {
    // Kaaba coordinates
    const kaabaLat = 21.4225;
    const kaabaLng = 39.8262;

    const lat1 = (latitude * Math.PI) / 180;
    const lat2 = (kaabaLat * Math.PI) / 180;
    const deltaLng = ((kaabaLng - longitude) * Math.PI) / 180;

    const x = Math.sin(deltaLng) * Math.cos(lat2);
    const y = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(deltaLng);

    let bearing = (Math.atan2(x, y) * 180) / Math.PI;
    
    // Normalize to 0-360 degrees
    bearing = (bearing + 360) % 360;

    return bearing;
  }

  calculateDistanceToKaaba(latitude: number, longitude: number): number {
    const kaabaLat = 21.4225;
    const kaabaLng = 39.8262;

    const R = 6371; // Earth's radius in kilometers
    const dLat = ((kaabaLat - latitude) * Math.PI) / 180;
    const dLng = ((kaabaLng - longitude) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((latitude * Math.PI) / 180) *
        Math.cos((kaabaLat * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    return Math.round(distance);
  }

  getNextPrayerTime(prayerTimes: PrayerTime): { name: string; time: string; remaining: string } {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    const prayers = [
      { name: 'Fajr', time: prayerTimes.fajr },
      { name: 'Dhuhr', time: prayerTimes.dhuhr },
      { name: 'Asr', time: prayerTimes.asr },
      { name: 'Maghrib', time: prayerTimes.maghrib },
      { name: 'Isha', time: prayerTimes.isha },
    ];

    for (const prayer of prayers) {
      const [hours, minutes] = prayer.time.split(':').map(Number);
      const prayerTimeInMinutes = hours * 60 + minutes;

      if (prayerTimeInMinutes > currentTime) {
        const remainingMinutes = prayerTimeInMinutes - currentTime;
        const remainingHours = Math.floor(remainingMinutes / 60);
        const remainingMins = remainingMinutes % 60;
        
        return {
          name: prayer.name,
          time: prayer.time,
          remaining: `${remainingHours}h ${remainingMins}m`,
        };
      }
    }

    // If no prayer found for today, return Fajr of tomorrow
    const tomorrowFajr = prayers[0];
    const [hours, minutes] = tomorrowFajr.time.split(':').map(Number);
    const fajrTimeInMinutes = hours * 60 + minutes;
    const remainingMinutes = (24 * 60) - currentTime + fajrTimeInMinutes;
    const remainingHours = Math.floor(remainingMinutes / 60);
    const remainingMins = remainingMinutes % 60;

    return {
      name: 'Fajr (Tomorrow)',
      time: tomorrowFajr.time,
      remaining: `${remainingHours}h ${remainingMins}m`,
    };
  }

  getPrayerCalculationMethods(): { id: number; name: string; description: string }[] {
    return [
      { id: 1, name: 'University of Islamic Sciences, Karachi', description: 'Fajr: 18°, Isha: 18°' },
      { id: 2, name: 'Islamic Society of North America (ISNA)', description: 'Fajr: 15°, Isha: 15°' },
      { id: 3, name: 'Muslim World League', description: 'Fajr: 18°, Isha: 17°' },
      { id: 4, name: 'Umm Al-Qura University, Makkah', description: 'Fajr: 18.5°, Isha: 90 min after Maghrib' },
      { id: 5, name: 'Egyptian General Authority of Survey', description: 'Fajr: 19.5°, Isha: 17.5°' },
      { id: 7, name: 'Institute of Geophysics, University of Tehran', description: 'Fajr: 17.7°, Isha: 14°' },
      { id: 8, name: 'Gulf Region', description: 'Fajr: 18.2°, Isha: 18.2°' },
      { id: 9, name: 'Kuwait', description: 'Fajr: 18°, Isha: 17.5°' },
      { id: 10, name: 'Qatar', description: 'Fajr: 18°, Isha: 90 min after Maghrib' },
      { id: 11, name: 'Majlis Ugama Islam Singapura, Singapore', description: 'Fajr: 20°, Isha: 18°' },
      { id: 12, name: 'Union Organization islamic de France', description: 'Fajr: 12°, Isha: 12°' },
      { id: 13, name: 'Diyanet İşleri Başkanlığı, Turkey', description: 'Fajr: 18°, Isha: 17°' },
      { id: 14, name: 'Spiritual Administration of Muslims of Russia', description: 'Fajr: 16°, Isha: 15°' },
    ];
  }
}

export default PrayerTimesService.getInstance();
