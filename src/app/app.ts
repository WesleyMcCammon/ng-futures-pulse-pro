import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { FooterComponent } from './component/footer-component/footer-component';
import { HeaderComponent } from './component/header-component/header-component';
import { VerticalMenuComponent } from './component/vertical-menu-component/vertical-menu-component';
import { HttpClient } from '@angular/common/http';
import { SiteDataService } from './service/site-data-service';
import { SiteData } from './model/site-data';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FooterComponent, HeaderComponent, VerticalMenuComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App  {
  protected readonly title = signal('ng-futures-pulse-pro');

  constructor(private siteDataService: SiteDataService) { }
}
