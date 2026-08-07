import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { ReputationTable } from '../../components/reputation-table/reputation-table';
import { StatInputs } from '../../components/stat-inputs/stat-inputs';
import { ClubDisplay } from '../../components/club-display/club-display';
import { MainDisplay } from '../../components/main-display/main-display';
import { DisplayMenu } from '../../components/display-menu/display-menu';
import { LeagueSelect } from '../../components/league-select/league-select';
import { LoginMenu } from '../../components/login-menu/login-menu';

@Component({
  selector: 'app-home-page',
  imports: [Header, Footer, ReputationTable, StatInputs, ClubDisplay, MainDisplay, DisplayMenu, LeagueSelect, LoginMenu, NgFor, NgClass],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage implements OnInit, OnDestroy {
  images = [
    '/Gemini_Generated_Image_1.png',
    '/Gemini_Generated_Image_2.png',
    '/Gemini_Generated_Image_3.png',
  ];
  currentSlide = 0;
  private intervalId: any;

  ngOnInit(): void {
    this.intervalId = setInterval(() => this.nextSlide(), 2000);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.images.length;
  }

  prevSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + this.images.length) % this.images.length;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }
}
