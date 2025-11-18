import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { EducationResource } from '../model/education-resource';

@Injectable({
  providedIn: 'root',
})
export class EducationResourceService {
  getEducationResourcesForex() :Observable<EducationResource[]> {
    const educationResources: EducationResource[] = new Array<EducationResource>();
    educationResources.push({name: 'BabyPips', description: 'Beginner-friendly lessons, quizzes, and strategy guides.', link: 'https://www.babypips.com'});
    educationResources.push({name: 'Forex Factory', description: 'Live news, forums, and trading tools for active traders.', link: 'https://www.forexfactory.com'});
    educationResources.push({name: 'Investopedia Forex', description: 'Detailed articles and tutorials on forex concepts and strategies.', link: 'https://www.investopedia.com/forex-4689742'});
    educationResources.push({name: 'TradingView', description: 'Advanced charting, community ideas, and educational streams.', link: 'https://www.tradingview.com'});
    educationResources.push({name: 'DailyFX', description: 'Market analysis, webinars, and trading guides from professional analysts', link: 'https://www.dailyfx.co'});

    return of(educationResources);
  }

  getEducationResourcesFutures() :Observable<EducationResource[]> {
    const educationResources: EducationResource[] = new Array<EducationResource>();
    educationResources.push({name: 'CME Group Education Center', description: 'The official learning hub of the world’s largest futures exchange.', link: 'https://www.cmegroup.com/education.html'});
    educationResources.push({name: 'NinjaTrader Education', description: 'Provides a robust library of video tutorials, platform walkthroughs, and live webinars.', link: 'https://ninjatrader.com/learn/'});
    educationResources.push({name: 'Investopedia Academy - Futures Trading Course', description: 'A structured, paid course covering order types, risk management, and technical analysis for futures.', link: 'https://www.investopedia.com/search?q=learning+futures+trading'});
    educationResources.push({name: 'Benzinga Futures Education', description: 'Curated list of top futures trading platforms, books, and tools.', link: 'https://www.benzinga.com/money/websites-and-online-resources-for-futures-traders'});
    educationResources.push({name: 'Futures.io Community', description: 'A large, active forum for futures traders.', link: 'https://nexusfi.com/'});

    return of(educationResources);
  }

  getEducationResources(siteStyle: string) :Observable<EducationResource[]> {
    if(siteStyle === 'forex')
      return this.getEducationResourcesForex();
    else
      return this.getEducationResourcesFutures();
  }
}
