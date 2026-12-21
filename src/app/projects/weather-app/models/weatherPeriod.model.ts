export interface ForecastPeriod {
  name: string;
  number: number;
  startTime: string;
  endTime: string;
  isDaytime: boolean;
  icon: string;
  temperature: number;
  shortForecast: string;
  detailedForecast: string;
}

export interface DailyForecast {
  dateKey: string; // "2026-12-21"
  day: ForecastPeriod;
  night?: ForecastPeriod;
}
