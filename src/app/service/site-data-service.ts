import { Injectable } from '@angular/core';
import { SiteData } from '../model/site-data';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class SiteDataService {
  siteType: string = 'futures';
  constructor(private httpClient: HttpClient){}

  public getSiteData(): Observable<SiteData> {
    return this.httpClient.get<SiteData>(`/assets/site-data/site-data-${this.siteType}.json`);
  }
}
