import { Component, OnInit } from '@angular/core';
import { TradingSoftwareService } from '../../service/trading-software-service';
import { TradingSoftware } from '../../model/trading-software';
import { PropFirm } from '../../model/prop-firm';
import { SiteData } from '../../model/site-data';
import { SiteDataService } from '../../service/site-data-service';

@Component({
  selector: 'app-trading-software-component',
  imports: [],
  templateUrl: './trading-software-component.html',
  styleUrl: './trading-software-component.css',
})
export class TradingSoftwareComponent implements OnInit {
    public siteData: SiteData | undefined;
  propFirms: PropFirm[] = new Array<PropFirm>();
  
  tradingSoftwares: TradingSoftware[] = new Array<TradingSoftware>();

  constructor(private tradingSoftwareService: TradingSoftwareService, public siteDataService: SiteDataService) {}

  ngOnInit(): void {
      this.siteDataService.getSiteData().subscribe((siteData: SiteData) => {
        this.tradingSoftwareService.getTradingSoftware(siteData?.style).subscribe((tradingSoftware: TradingSoftware[]) => {
      this.tradingSoftwares = tradingSoftware;
    });
      });
    
    
  }
}
