import { Component, OnInit } from '@angular/core';
import { SiteData } from '../../model/site-data';
import { SiteDataService } from '../../service/site-data-service';

@Component({
  selector: 'app-header-component',
  imports: [],
  templateUrl: './header-component.html',
  styleUrl: './header-component.css',
})
export class HeaderComponent implements OnInit {
  public siteData: SiteData | undefined;
  
  constructor(public siteDataService: SiteDataService) {}

  ngOnInit(): void {
    this.siteDataService.getSiteData().subscribe((siteData: SiteData) => {
      this.siteData = siteData;
    });
  }
}
