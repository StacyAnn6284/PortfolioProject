import { computed, inject, Injectable, Signal } from '@angular/core';
import { injectQuery } from '@tanstack/angular-query-experimental';
import { WeatherApiService } from './weather-api.service';
import { DailyForecast, ForecastPeriod } from '../models/weatherPeriod.model';
import { withLocalWeatherIcon } from './icon.utilities';

@Injectable({
  providedIn: 'root',
})
export class WeatherDataService {
  private weatherApi = inject(WeatherApiService);

  createWeatherQueries(location: Signal<string>) {
    const coordsQuery = injectQuery(() => ({
      queryKey: ['coords', location()],
      queryFn: () => this.weatherApi.convertToLatAndLong(location()),
      enabled: !!location(),
    }));

    const currentWeatherQuery = injectQuery(() => {
      const coords = coordsQuery.data();
      return {
        queryKey: ['currentWeather', coords?.lat, coords?.lng],
        queryFn: () => this.weatherApi.getCurrentWeather(coords!.lat, coords!.lng),
        enabled: !!coords,
      };
    });

    const pointQuery = injectQuery(() => {
      const coords = coordsQuery.data();
      return {
        queryKey: ['weatherPoint', coords?.lat, coords?.lng],
        queryFn: () => this.weatherApi.getWeatherPoint(coords!.lat, coords!.lng),
        enabled: !!coords,
      };
    });

    const forecastQuery = injectQuery(() => {
      const forecastUrl = pointQuery.data()?.properties?.forecast;
      return {
        queryKey: ['forecast', forecastUrl],
        queryFn: () => this.weatherApi.getForecastByUrl(forecastUrl),
        enabled: !!forecastUrl,
      };
    });

    const hourlyQuery = injectQuery(() => {
      const hourlyUrl = pointQuery.data()?.properties?.forecastHourly;
      return {
        queryKey: ['hourlyForecast', hourlyUrl],
        queryFn: () => this.weatherApi.getForecastByUrl(hourlyUrl),
        enabled: !!hourlyUrl,
      };
    });

    const isLoading = computed(
      () =>
        location().length > 0 &&
        (coordsQuery.isPending() ||
          currentWeatherQuery.isPending() ||
          pointQuery.isPending() ||
          forecastQuery.isPending()),
    );

    const hasError = computed(() => coordsQuery.isError() || forecastQuery.isError());

    const tempToF = computed(() => {
      const tempK = currentWeatherQuery.data()?.main?.temp;
      return tempK != null ? Math.round((tempK - 273.15) * (9 / 5) + 32) : null;
    });

    const dailyForecasts = computed<DailyForecast[]>(() => {
      const periods: ForecastPeriod[] = forecastQuery.data()?.properties?.periods ?? [];
      const mapped = periods.map(withLocalWeatherIcon);
      const grouped: DailyForecast[] = [];

      for (let i = 0; i < mapped.length; i++) {
        const current = mapped[i];
        if (!current.isDaytime) continue;

        const next = mapped[i + 1];
        const night = next && !next.isDaytime ? next : undefined;

        grouped.push({
          dateKey: current.startTime.slice(0, 10),
          day: current,
          night,
        });
      }
      return grouped;
    });

    const hourlyPeriods = computed<ForecastPeriod[]>(
      () => hourlyQuery.data()?.properties?.periods ?? [],
    );

    const isHourlyLoading = computed(() => hourlyQuery.isPending());

    return {
      currentWeather: computed(() => currentWeatherQuery.data()),
      tempToF,
      dailyForecasts,
      hourlyPeriods,
      isLoading,
      isHourlyLoading,
      hasError,
    };
  }
}
