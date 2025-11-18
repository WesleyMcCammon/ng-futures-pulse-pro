import { Component, OnInit } from '@angular/core';
import { PropFirm } from '../../model/prop-firm';
import { PropFirmService } from '../../service/prop-firm-service';
import { SiteData } from '../../model/site-data';
import { SiteDataService } from '../../service/site-data-service';

@Component({
  selector: 'app-trading-with-a-prop-firm-component',
  imports: [],
  templateUrl: './trading-with-a-prop-firm-component.html',
  styleUrl: './trading-with-a-prop-firm-component.css',
})
export class TradingWithAPropFirmComponent implements OnInit {
  propFirms: PropFirm[] = new Array<PropFirm>();

  public siteData: SiteData | undefined;

  constructor(private propFirmService: PropFirmService, public siteDataService: SiteDataService) { }

  ngOnInit(): void {
    this.siteDataService.getSiteData().subscribe((siteData: SiteData) => {
      this.propFirmService.getPropFirms(siteData?.style).subscribe((propFirms: PropFirm[]) => {
        this.propFirms = propFirms;
      });
    });
  }
}
