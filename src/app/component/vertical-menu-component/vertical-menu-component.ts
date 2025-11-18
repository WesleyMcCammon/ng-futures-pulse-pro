import { Component, OnInit } from '@angular/core';
import { SiteDataService } from '../../service/site-data-service';
import { SiteData } from '../../model/site-data';

@Component({
  selector: 'app-vertical-menu-component',
  imports: [],
  templateUrl: './vertical-menu-component.html',
  styleUrl: './vertical-menu-component.css',
})
export class VerticalMenuComponent implements OnInit {
  public siteData: SiteData | undefined;
  
  constructor(public siteDataService: SiteDataService) {}

  ngOnInit(): void {
    this.siteDataService.getSiteData().subscribe((siteData: SiteData) => {
      this.siteData = siteData;
    });
  }
}
