import { Component, OnInit } from '@angular/core';
import { SiteData } from '../../model/site-data';
import { SiteDataService } from '../../service/site-data-service';

@Component({
  selector: 'app-key-concepts-component',
  imports: [],
  templateUrl: './key-concepts-component.html',
  styleUrl: './key-concepts-component.css',
})
export class KeyConceptsComponent implements OnInit {
  public siteData: SiteData | undefined;
  
  constructor(public siteDataService: SiteDataService) {}

  ngOnInit(): void {
    this.siteDataService.getSiteData().subscribe((siteData: SiteData) => {
      this.siteData = siteData;
    });
  }
}

