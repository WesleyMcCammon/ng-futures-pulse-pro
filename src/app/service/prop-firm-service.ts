import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PropFirm } from '../model/prop-firm';

@Injectable({
  providedIn: 'root',
})
export class PropFirmService {
  private getPropFirmsForex(): Observable<PropFirm[]> {
    var propFirms: PropFirm[] = new Array<PropFirm>();
    propFirms.push({ companyName: 'DNA Funded', plansAvailable: 'Single Helix, Double Helix, Rapid', costRange: '$49 – $299', url: 'https://www.dnafunded.com/' });
    propFirms.push({ companyName: 'BrightFunded', plansAvailable: 'One-Step Challenge', costRange: '$89 – $249', url: 'https://www.brightfunded.com/' });
    propFirms.push({ companyName: 'FXIFY', plansAvailable: 'Standard, Rapid, Instant Funding', costRange: '$99 – $499', url: 'https://www.fxify.com/' });
    propFirms.push({ companyName: 'Blueberry Funded', plansAvailable: 'Scaling Plans', costRange: '$79 – $399', url: 'https://www.blueberrymarkets.com/funded' });
    propFirms.push({ companyName: 'Funded Prime', plansAvailable: 'Meme Coin Challenge', costRange: '$59 – $199', url: 'https://www.fundedprime.com/' });
    propFirms.push({ companyName: 'FundedNext Futures', plansAvailable: '24-Hour Payout Challenge', costRange: '$99 – $299', url: 'https://www.fundednext.com/' });
    propFirms.push({ companyName: 'Funded Trading Plus', plansAvailable: 'Instant Funding', costRange: '$89 – $349', url: 'https://www.fundedtradingplus.com/' });
    propFirms.push({ companyName: 'Topstep', plansAvailable: 'Futures Trading Challenge', costRange: '$165 – $375', url: 'https://www.topstep.com/' });
    propFirms.push({ companyName: 'City Traders Imperium', plansAvailable: 'High Profit Share Plans', costRange: '$109 – $499', url: 'https://www.citytradersimperium.com/' });
    propFirms.push({ companyName: 'The Funded Trader', plansAvailable: 'Social Trading Challenge', costRange: '$89 – $299', url: 'https://www.thefundedtraderprogram.com/' });

    return of(propFirms);
  }

  private getPropFirmsFutures(): Observable<PropFirm[]> {
   const propFirms: PropFirm[] = [
        {
          companyName: "FTMO",
          plansAvailable: "Evaluation, Scaling",
          costRange: "$155–$540",
          url: "https://ftmo.com"
        },
        {
          companyName: "Earn2Trade",
          plansAvailable: "Gauntlet Mini, Gauntlet, Career Path",
          costRange: "$150–$429",
          url: "https://www.earn2trade.com"
        },
        {
          companyName: "Elite Trader Funding",
          plansAvailable: "1-Step Evaluation, Express Funding",
          costRange: "$99–$299",
          url: "https://elitetraderfunding.com"
        },
        {
          companyName: "Maverick Trading",
          plansAvailable: "Training, Capital Program",
          costRange: "$0–$199 (training required)",
          url: "https://www.mavericktrading.com"
        },
        {
          companyName: "Hyrotrader",
          plansAvailable: "Standard, Advanced",
          costRange: "$125–$349",
          url: "https://hyrotrader.com"
        },
        {
          companyName: "Alpha Futures",
          plansAvailable: "Elite Funding, Performance-Based",
          costRange: "$199–$580",
          url: "https://alphafutures.io"
        },
        {
          companyName: "Tradeify",
          plansAvailable: "Instant Funding, Evaluation",
          costRange: "$99–$509",
          url: "https://tradeify.io"
        },
        {
          companyName: "FundingTicks",
          plansAvailable: "Single-Phase Challenge",
          costRange: "$125–$299",
          url: "https://fundingticks.com"
        },
        {
          companyName: "FundedNext Futures",
          plansAvailable: "Flexible Evaluation",
          costRange: "$159.99–$499",
          url: "https://fundednext.com/futures"
        },
        {
          companyName: "My Funded Futures",
          plansAvailable: "Two-Phase Challenge",
          costRange: "$77–$299",
          url: "https://myfundedfutures.com"
        },
        {
          companyName: "Take Profit Trader",
          plansAvailable: "Two-Phase Challenge",
          costRange: "$170–$399",
          url: "https://takeprofittrader.com"
        },
        {
          companyName: "Topstep",
          plansAvailable: "Trading Combine",
          costRange: "$49–$199",
          url: "https://www.topstep.com"
        },
        {
          companyName: "Lucid Trading",
          plansAvailable: "Standard Evaluation",
          costRange: "$99–$299",
          url: "https://lucidtrading.io"
        },
        {
          companyName: "TradeDay",
          plansAvailable: "Structured Growth",
          costRange: "$99–$249",
          url: "https://tradeday.com"
        },
        {
          companyName: "Apex Trader Funding",
          plansAvailable: "Evaluation, Scaling",
          costRange: "$167–$349",
          url: "https://apextraderfunding.com"
        },
        {
          companyName: "The Futures Desk",
          plansAvailable: "Tailored Evaluation",
          costRange: "$139–$299",
          url: "https://thefuturesdesk.com"
        },
        {
          companyName: "TickTick Trader",
          plansAvailable: "Standard, Advanced",
          costRange: "$145–$299",
          url: "https://tickticktrader.com"
        },
        {
          companyName: "Bulenox",
          plansAvailable: "Flexible Evaluation",
          costRange: "$175–$299",
          url: "https://bulenox.com"
        },
        {
          companyName: "Day Traders",
          plansAvailable: "Advanced Analytics",
          costRange: "$49–$199",
          url: "https://daytraders.io"
        },
        {
          companyName: "BluSky Trading",
          plansAvailable: "Intraday Evaluation",
          costRange: "$160–$299",
          url: "https://bluskytrading.com"
        }
      ];
    return of(propFirms);
  }

  public getPropFirms(siteStyle: string): Observable<PropFirm[]> {
    if (siteStyle === 'forex')
      return this.getPropFirmsForex();
    else
      return this.getPropFirmsFutures();
  }
}
