import { Component, OnInit } from '@angular/core';
import { UsBrokerService } from '../../service/us-broker-service';
import { USBroker } from '../../model/us-broker';
import { SiteData } from '../../model/site-data';
import { SiteDataService } from '../../service/site-data-service';

@Component({
  selector: 'app-top-us-brokers-component',
  imports: [],
  templateUrl: './top-us-brokers-component.html',
  styleUrl: './top-us-brokers-component.css',
})
export class TopUsBrokersComponent implements OnInit {
  usBrokers: USBroker[] = new Array<USBroker>();

  constructor(public usBrokerService: UsBrokerService, public siteDataService: SiteDataService) {}

  ngOnInit(): void {
      this.siteDataService.getSiteData().subscribe((siteData: SiteData) => {
        this.usBrokerService.getUSBrokers(siteData?.style).subscribe((usBrokers: USBroker[]) => {
          this.usBrokers = usBrokers;
        });
      });
  }

}
