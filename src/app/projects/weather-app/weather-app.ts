import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
import { ProjectArrowComponent } from '../project-arrow/project-arrow';
import { WeatherDataService } from './services/weather-data.service';
import { DetailsViewComponent } from './details-view/details-view';

@Component({
  selector: 'app-weather-app',
  templateUrl: 'weather-app.html',
  styleUrl: 'weather-app.scss',
  imports: [ReactiveFormsModule, ProjectArrowComponent, DetailsViewComponent],
})
export class WeatherAppComponent {
  private _formBuilder = inject(FormBuilder);
  private weatherData = inject(WeatherDataService);

  weatherSearchForm = this._formBuilder.group({
    location: new FormControl(''),
  });

  submittedLocation = signal('');
  expandedDateKey = signal<string | null>(null);

  weather = this.weatherData.createWeatherQueries(this.submittedLocation);

  sendToWeatherApi() {
    const location = (this.weatherSearchForm.value.location ?? '').trim();
    if (!location) return;
    this.expandedDateKey.set(null);
    this.submittedLocation.set(location);
  }

  toggle(dateKey: string) {
    this.expandedDateKey.update((curr) => (curr === dateKey ? null : dateKey));
  }
}
