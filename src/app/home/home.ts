import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {
  constructor(
    private title: Title,
    private meta: Meta,
  ) {}

  ngOnInit() {
    this.title.setTitle('Stacy Crampton | Software Developer Portfolio');
    this.meta.updateTag({
      name: 'og:description',
      content: `Explore Stacy Crampton's software development portfolio featuring projects built with Angular, TypeScript, JavaScript, React, and modern web technologies. Learn more about my experience and development skills.`,
    });
  }
}
