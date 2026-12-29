import { useState, useEffect, useRef } from 'react';
import './WeatherBanner.scss';
import { useWeather } from '../../hooks/useWeather';
import WeatherIcon from '../common/WeatherIcon';
import CountUp from '../common/CountUp';

const SHOW_DELAY = 1000; // 뜨기까지 기다리는 시간
const FOLD_DELAY = 6000; // 펼쳐져 있는 시간
const STORAGE_KEY = 'weather-banner-closed';

const getToday = () => new Date().toDateString();

const isClosedToday = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === getToday();
  } catch {
    return false; // 저장소를 쓸 수 없는 브라우저
  }
};

export default function WeatherBanner() {
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(() => !isClosedToday());
  const [folded, setFolded] = useState(false);
  const [paused, setPaused] = useState(false);

  const foldBtnRef = useRef(null);
  const chipRef = useRef(null);
  const moveFocusRef = useRef(false);

  const { weather, city, error } = useWeather(ready && visible);

  // 첫 화면을 방해하지 않도록 잠시 뒤에 띄운다
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), SHOW_DELAY);
    return () => clearTimeout(timer);
  }, []);

  // 시간이 지나면 접는다. 마우스를 올리거나 포커스가 있으면 멈춘다
  useEffect(() => {
    if (!weather || folded || paused) return undefined;
    const timer = setTimeout(() => setFolded(true), FOLD_DELAY);
    return () => clearTimeout(timer);
  }, [weather, folded, paused]);

  // 직접 접거나 펼치면 키보드 포커스를 이어 준다
  useEffect(() => {
    if (!moveFocusRef.current) return;
    moveFocusRef.current = false;
    (folded ? chipRef : foldBtnRef).current?.focus();
  }, [folded]);

  const toggleFold = (next) => {
    moveFocusRef.current = true;
    setPaused(false);
    setFolded(next);
  };

  const handleClose = () => {
    try {
      localStorage.setItem(STORAGE_KEY, getToday());
    } catch {
      // 저장하지 못해도 이번 화면에서는 닫힌다
    }
    setVisible(false);
  };

  // 날씨는 부가 정보라서 실패하면 아무것도 띄우지 않는다
  if (!visible || error) return null;

  return (
    <aside className="weather-banner" aria-label="오늘의 날씨">
      <p className="weather-banner__sr" role="status">
        {weather && `오늘 ${city} ${weather.temp}도, ${weather.label}`}
      </p>

      {weather && !folded && (
        <div
          className="weather-banner__card"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="weather-banner__top">
            <span className="weather-banner__city">오늘 {city} 날씨, {weather.text}</span>
            <button
              ref={foldBtnRef}
              type="button"
              className="weather-banner__btn"
              aria-label="날씨 알림 접기"
              onClick={() => toggleFold(true)}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 8l5 5 5-5" />
              </svg>
            </button>
            <button
              type="button"
              className="weather-banner__btn"
              aria-label="오늘은 날씨 알림 닫기"
              onClick={handleClose}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 5l10 10M15 5L5 15" />
              </svg>
            </button>
          </div>

          <div className="weather-banner__main">
            <div>
              <strong className="weather-banner__temp">{weather.temp}°</strong>
              <p className="weather-banner__text">{weather.label}</p>
            </div>
            <span className="weather-banner__icon-box">
              <WeatherIcon type={weather.icon} size={46} />
            </span>
          </div>

          <dl className="weather-banner__info">
            <div>
              <dt>습도</dt>
              <dd>
                <CountUp value={`${weather.humidity}%`} active />
              </dd>
            </div>
            <div>
              <dt>바람</dt>
              <dd>
                <CountUp value={`${weather.wind}m/s`} active />
              </dd>
            </div>
          </dl>
        </div>
      )}

      {weather && folded && (
        <button
          ref={chipRef}
          type="button"
          className="weather-banner__chip"
          aria-label={`오늘의 날씨 펼치기, ${weather.temp}도`}
          onClick={() => toggleFold(false)}
        >
          <WeatherIcon type={weather.icon} size={30} />
          {weather.temp}°
        </button>
      )}
    </aside>
  );
}
