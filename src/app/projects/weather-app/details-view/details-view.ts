import { Component, computed, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { DailyForecast, ForecastPeriod } from '../models/weatherPeriod.model';
import { withLocalWeatherIcon } from '../services/icon.utilities';

@Component({
  selector: 'app-details-view',
  templateUrl: './details-view.html',
  styleUrl: './details-view.scss',
  imports: [DatePipe],
})
export class DetailsViewComponent {
  daily = input.required<DailyForecast>();
  allHourly = input<ForecastPeriod[]>([]);
  isLoadingHourly = input<boolean>(false);

  dayHourly = computed<ForecastPeriod[]>(() => {
    const targetDate = this.daily().dateKey;
    return this.allHourly()
      .filter((period) => period.startTime.startsWith(targetDate))
      .map(withLocalWeatherIcon);
  });
}
