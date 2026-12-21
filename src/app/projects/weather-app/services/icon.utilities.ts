import { ForecastPeriod } from '../models/weatherPeriod.model';
import { NIGHT_VARIANTS, NWS_ICON_MAP } from './icon-map';

export function extractNwsIconParts(url: string): { code: string; isNightUrl: boolean } {
  if (!url) return { code: '', isNightUrl: false };

  const cleanUrl = url.split('?')[0];
  const segments = cleanUrl.split('/').filter(Boolean);
  const isNightUrl = segments.includes('night');

  const lastSegment = segments[segments.length - 1] ?? '';
  const primaryToken = lastSegment.split(',')[0].split('/')[0];
  const code = primaryToken.replace(/_\d+$/, '');

  return { code, isNightUrl };
}

export function withLocalWeatherIcon(period: ForecastPeriod): ForecastPeriod {
  const { code, isNightUrl } = extractNwsIconParts(period.icon);

  const mappedFile = NWS_ICON_MAP[code] ?? NWS_ICON_MAP[code.split('_')[0]] ?? 'cloud.png';

  const useNightAsset = !period.isDaytime || isNightUrl;
  const fileName = useNightAsset ? (NIGHT_VARIANTS[mappedFile] ?? mappedFile) : mappedFile;

  return {
    ...period,
    icon: `assets/weather-icons/${fileName}`,
  };
}
