import { Component } from '@angular/core';
import { WeatherAppComponent } from './weather-app/weather-app';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-projects',
  imports: [WeatherAppComponent],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  constructor(
    private title: Title,
    private meta: Meta,
  ) {}

  ngOnInit() {
    this.title.setTitle('Stacy Crampton | Software Developer Portfolio');
    this.meta.updateTag({
      name: 'og:description',
      content: `Browse software development projects built with Angular, TypeScript, JavaScript, and other modern web technologies.`,
    });
  }
}
