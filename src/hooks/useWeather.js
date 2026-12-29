import { useState, useEffect } from 'react';

const SEOUL = { city: '서울', lat: 37.57, lon: 126.98 };

const API_URL =
  'https://api.open-meteo.com/v1/forecast' +
  `?latitude=${SEOUL.lat}&longitude=${SEOUL.lon}` +
  '&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day' +
  '&wind_speed_unit=ms&timezone=Asia%2FSeoul';

// WMO 날씨 코드는 종류가 많아서 비슷한 날씨끼리 묶는다
const WEATHER_GROUPS = [
  { codes: [0, 1], label: '하늘이 맑아요', icon: 'sun', text: '맑음' },
  { codes: [2], label: '구름이 조금 있어요', icon: 'partly-cloudy', text: '구름'},
  { codes: [3], label: '흐린 날이에요', icon: 'cloud' ,text: '흐림'},
  { codes: [45, 48], label: '안개가 짙어요', icon: 'fog',text: '안개'  },
  { codes: [51, 53, 55], label: '이슬비가 내려요', icon: 'drizzle',text: '비'  },
  { codes: [61, 63, 65], label: '우산을 챙기세요', icon: 'rain',text: '비'  },
  { codes: [56, 57, 66, 67], label: '길이 얼 수 있어요', icon: 'rain' ,text: '눈' },
  { codes: [80, 81, 82], label: '소나기가 내려요', icon: 'rain',text: '소나기'  },
  { codes: [71, 73, 75, 77, 85, 86], label: '길이 미끄러울 수 있어요', icon: 'snow',text: '눈'  },
  { codes: [95, 96, 99], label: '천둥번개를 주의하세요', icon: 'thunder',text: '천둥번개'  },
];

const getWeatherInfo = (code, isDay) => {
  if (code <= 1 && !isDay) return { label: '맑은 밤이에요', icon: 'moon',text: '맑음' };

  const group = WEATHER_GROUPS.find(({ codes }) => codes.includes(code));
  return { label: group?.label ?? '오늘의 날씨예요', icon: group?.icon ?? 'cloud' };
};

// enabled가 false면 요청하지 않는다
export const useWeather = (enabled = true) => {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!enabled) return undefined;

    const controller = new AbortController();

    const fetchWeather = async () => {
      try {
        const res = await fetch(API_URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`날씨 요청 실패: ${res.status}`);

        const { current } = await res.json();
        setWeather({
          temp: Math.round(current.temperature_2m) || 0, // -0 방지
          humidity: current.relative_humidity_2m,
          wind: current.wind_speed_10m.toFixed(1),
          ...getWeatherInfo(current.weather_code, current.is_day),
        });
      } catch (err) {
        if (err.name !== 'AbortError') setError(err);
      }
    };

    fetchWeather();

    return () => controller.abort();
  }, [enabled]);

  return { weather, city: SEOUL.city, error };
};
