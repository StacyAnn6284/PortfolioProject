import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { firstValueFrom } from 'rxjs';
import { environment } from 'environments/environment';

@Injectable({
  providedIn: 'root',
})
export class WeatherApiService {
  private openWeatherKey = environment.openWeatherKey;
  constructor(private http: HttpClient) {}

  convertToLatAndLong(location: string): Promise<{ lat: number; lng: number }> {
    const params = new HttpParams().set('q', location.trim());

    return firstValueFrom(
      this.http.get<any>(`${environment.geoCodeAPI}`, { params }).pipe(
        map((res) => {
          if (!res.data || res.data.lat === null || res.data.lng === null) {
            throw new Error('No geocoding results found');
          }
          return { lat: res.data.lat, lng: res.data.lng };
        }),
      ),
    );
  }

  getCurrentWeather(lat: number, lng: number): Promise<any> {
    return firstValueFrom(
      this.http.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${this.openWeatherKey}`,
      ),
    );
  }

  getWeatherPoint(lat: number, lng: number): Promise<any> {
    return firstValueFrom(this.http.get(`https://api.weather.gov/points/${lat},${lng}`));
  }

  getForecastByUrl(url: string): Promise<any> {
    return firstValueFrom(this.http.get<any>(url));
  }
}
