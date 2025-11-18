import { Component, OnInit } from '@angular/core';
import { SiteData } from '../../model/site-data';
import { SiteDataService } from '../../service/site-data-service';

@Component({
  selector: 'app-how-to-choose-a-broker-component',
  imports: [],
  templateUrl: './how-to-choose-a-broker-component.html',
  styleUrl: './how-to-choose-a-broker-component.css',
})
export class HowToChooseABrokerComponent implements OnInit {
  public siteData: SiteData | undefined;
  
  constructor(public siteDataService: SiteDataService) {}

  ngOnInit(): void {
    this.siteDataService.getSiteData().subscribe((siteData: SiteData) => {
      this.siteData = siteData;
    });
  }

}
