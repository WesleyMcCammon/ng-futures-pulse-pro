import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { USBroker } from '../model/us-broker';

@Injectable({
  providedIn: 'root',
})
export class UsBrokerService {
  private getUSBrokersForex(): Observable<USBroker[]> {
    const usBrokers: USBroker[] = new Array<USBroker>();
    usBrokers.push({ name: 'FOREX.com', features: 'Low spreads, strong platform', minimumCapital: '$100', fees: 'Spreads from 0.8 pips', link: 'https://www.forex.com' });
    usBrokers.push({ name: 'OANDA', features: 'Best overall for US traders', minimumCapital: '$0', fees: 'No commission, variable spreads', link: 'https://www.oanda.com' });
    usBrokers.push({ name: 'Interactive Brokers', features: 'Ultra-low fees, wide range', minimumCapital: '$0', fees: '$2.00 per trade', link: 'https://www.interactivebrokers.com' });
    usBrokers.push({ name: 'IG US', features: 'Top-tier platform and education', minimumCapital: '$250', fees: 'Spreads from 0.6 pips', link: 'https://www.ig.com/us' });
    usBrokers.push({ name: 'Charles Schwab', features: 'Excellent research and support', minimumCapital: '$0', fees: 'Commission-free forex', link: 'https://www.schwab.com' });
    usBrokers.push({ name: 'Tastyfx', features: 'Beginner-friendly, intuitive platform', minimumCapital: '$0', fees: 'Commission-free, tight spreads', link: 'https://www.tastytrade.com/fx' });
    usBrokers.push({ name: 'Nadex', features: 'Best for binary and options trading', minimumCapital: '$250', fees: '$1 per contract, no spread markup', link: 'https://www.nadex.com' });
    usBrokers.push({ name: 'Trading.com', features: 'MT5-focused, fast execution', minimumCapital: '$50', fees: 'Spreads from 0.7 pips', link: 'https://www.trading.com' });

    usBrokers.push({ name: 'eToro', features: 'Top copy trading platform', minimumCapital: '$10', fees: 'Spreads from 1.0 pips', link: 'https://www.etoro.com' });

    usBrokers.push({ name: 'TD Ameritrade', features: 'Strong research tools and thinkorswim platform', minimumCapital: '$0', fees: 'Commission-free forex, variable spreads', link: 'https://www.tdameritrade.com' });

    usBrokers.push({ name: '>Ally Invest', features: 'Great for multi-asset trading and low-cost investing', minimumCapital: '$0', fees: 'Low spreads, no commission', link: 'https://www.ally.com/invest' });

    usBrokers.push({ name: 'ThinkMarkets', features: 'Competitive spreads and fast execution', minimumCapital: '$250', fees: 'Spreads from 0.4 pips', link: 'https://www.thinkmarkets.com' });

    usBrokers.push({ name: 'TradeStation', features: 'Advanced charting and algorithmic tools', minimumCapital: '$500', fees: '$5 per trade or commission-free plans', link: 'https://www.tradestation.com' });

    usBrokers.push({ name: 'Saxo Bank', features: 'Premium platform and global access', minimumCapital: '$2,000', fees: 'Spreads from 0.6 pips', link: 'https://www.home.saxo' });

    usBrokers.push({ name: 'CMC Markets', features: 'Wide range of forex pairs and tools', minimumCapital: '$0', fees: 'Spreads from 0.7 pips', link: 'https://www.cmcmarkets.com' });

    usBrokers.push({ name: 'AvaTrade', features: 'Strong mobile trading and fixed spreads', minimumCapital: '100', fees: 'Fixed spreads from 0.9 pips', link: 'https://www.avatrade.com' });

    usBrokers.push({ name: 'FXCM', features: 'Good for algorithmic and API trading', minimumCapital: '$50', fees: 'Spreads from 1.3 pips', link: 'https://www.fxcm.com' });

    usBrokers.push({ name: 'Pepperstone', features: 'Fast execution, low latency', minimumCapital: '$0', fees: 'Spreads from 0.0 pips + commission', link: 'https://www.pepperstone.com' });

    usBrokers.push({ name: 'IC Markets', features: 'Tight spreads, MT4/MT5 support', minimumCapital: '$200', fees: 'Spreads from 0.1 pips', link: 'https://www.icmarkets.com' });

    usBrokers.push({ name: 'Capital.com', features: 'AI-powered insights and education', minimumCapital: '$20', fees: 'Commission-free, tight spreads', link: 'https://www.capital.com' });

    return of(usBrokers);
  }
  private getUSBrokersFutues(): Observable<USBroker[]> {
    const usBrokers: USBroker[] = new Array<USBroker>();
    usBrokers.push({ name: 'NinjaTrader', features: 'Advanced platform, low margins, algo support', minimumCapital: '$400', fees: '$0.35–$1.29/contract', link: 'https://ninjatrader.com' });
    usBrokers.push({ name: 'AMP Futures', features: 'Low-cost, multiple platforms, fast execution', minimumCapital: '$100', fees: '$0.37–$0.85/contract', link: 'https://ampfutures.com' });
    usBrokers.push({ name: 'Optimus Futures', features: 'Wide platform support, low commissions', minimumCapital: '$500', fees: '$0.10–$1.20/contract', link: 'https://optimusfutures.com' });
    usBrokers.push({ name: 'Interactive Brokers', features: 'Global access, pro tools, low commissions', minimumCapital: '$0–$10,000', fees: '$0.25–$0.85/contract', link: 'https://interactivebrokers.com' });
    usBrokers.push({ name: 'TradeStation', features: 'Powerful platform, customizable tools', minimumCapital: '$500', fees: ',$1.50/contract', link: 'https://tradestation.com' });
    usBrokers.push({ name: 'tastytrade', features: 'Options/futures focus, intuitive UI', minimumCapital: '$0', fees: '$1.25/contract', link: 'https://tastytrade.com' });
    usBrokers.push({ name: 'Tradovate', features: 'Commission-free plans, cloud-based platform', minimumCapital: '$0', fees: '$0.00–$0.79/contract', link: 'https://tradovate.com' });
    usBrokers.push({ name: 'Edge Clear', features: 'Custom setups, low-cost routing', minimumCapital: '$500', fees: '$0.25–$0.75/contract', link: 'https://edgeclear.com' });
    usBrokers.push({ name: 'Ironbeam', features: 'Fast execution, mobile/web platform', minimumCapital: '$500', fees: '$0.25–$0.85/contract', link: 'https://ironbeam.com' });
    usBrokers.push({ name: 'Generic Trade', features: 'Flat-rate pricing, simple platform', minimumCapital: '$400', fees: '$0.59/contract', link: 'https://generictrade.com' });
    usBrokers.push({ name: 'Charles Schwab', features: 'Trusted brand, futures via StreetSmart', minimumCapital: '$0', fees: '$2.25/contract', link: 'https://schwab.com' });
    usBrokers.push({ name: 'TD Ameritrade', features: 'Thinkorswim platform, educational tools', minimumCapital: '$0', fees: '$2.25/contract', link: 'https://tdameritrade.com' });
    usBrokers.push({ name: 'E*TRADE', features: 'Power E*TRADE platform, research tools', minimumCapital: '$0', fees: '$1.50/contract', link: 'https://etrade.com' });
    usBrokers.push({ name: 'Marex (formerly RJO Futures)', features: 'Institutional-grade access, deep liquidity', minimumCapital: '$1,000', fees: '$0.50–$1.00/contract', link: 'https://rjofutures.com' });
    usBrokers.push({ name: 'Phillip Capital', features: 'Global reach, clearing services', minimumCapital: '$500', fees: '$0.75–$1.25/contract', link: 'https://phillipcapital.com' });
    usBrokers.push({ name: 'ADM Investor Services', features: 'Institutional focus, clearing and execution', minimumCapital: '$2,000', fees: 'Varies', link: 'https://admis.com' });
    usBrokers.push({ name: 'Zaner Group', features: 'Personalized service, education', minimumCapital: '$500', fees: '$0.50–$1.00/contract', link: 'https://zaner.com' });
    usBrokers.push({ name: 'Gain Capital (FuturesOnline)', features: 'Web-based platform, low fees', minimumCapital: '$500', fees: '$0.25–$0.75/contract', link: 'futuresonline.com' });
    usBrokers.push({ name: 'Cannon Trading', features: 'Multiple platforms, tailored support', minimumCapital: '$500', fees: '$0.25–$1.00/contract', link: 'https://cannontrading.com' });
    usBrokers.push({ name: 'Leverage Trading Group', features: 'Low-cost, fast execution', minimumCapital: '$500', fees: '$0.49/contract', link: 'https://leveragefx.com' });

    return of(usBrokers);
  }
  public getUSBrokers(siteStyle: string): Observable<USBroker[]> {
    if (siteStyle === 'forex')
      return this.getUSBrokersForex();
    else
      return this.getUSBrokersFutues();
  }
}

/*

        usBrokers.push({name: 'FOREX.com', features: 'Low spreads, strong platform' , minimumCapital: '$100', fees: 'Spreads from 0.8 pips', link: 'https://www.forex.com'});


        usBrokers.push({name: 'NinjaTrader', features: 'Advanced platform, low margins, algo support' , minimumCapital: '$400', fees: '$0.35–$1.29/contract', link: https://ninjatrader.com'});
usBrokers.push({name: 'AMP Futures', features: 'Low-cost, multiple platforms, fast execution' , minimumCapital: '$100', fees: '$0.37–$0.85/contract', link: https://ampfutures.com'});
usBrokers.push({name: 'Optimus Futures', features: 'Wide platform support, low commissions' , minimumCapital: '$500', fees: '$0.10–$1.20/contract', link: https://optimusfutures.com'});
usBrokers.push({name: 'Interactive Brokers', features: 'Global access, pro tools, low commissions' , minimumCapital: '$0–$10,000', fees: '$0.25–$0.85/contract', link: https://interactivebrokers.com'});
usBrokers.push({name: 'TradeStation', features: 'Powerful platform, customizable tools' , minimumCapital: '$500', fees: ',$1.50/contract', link: https://tradestation.com'});
usBrokers.push({name: 'tastytrade', features: 'Options/futures focus, intuitive UI' , minimumCapital: '$0', fees: '$1.25/contract', link: https://tastytrade.com'});
usBrokers.push({name: 'Tradovate', features: 'Commission-free plans, cloud-based platform' , minimumCapital: '$0', fees: '$0.00–$0.79/contract', link: https://tradovate.com'});
usBrokers.push({name: 'Edge Clear', features: 'Custom setups, low-cost routing' , minimumCapital: '$500', fees: '$0.25–$0.75/contract', link: https://edgeclear.com'});
usBrokers.push({name: 'Ironbeam', features: 'Fast execution, mobile/web platform' , minimumCapital: '$500', fees: '$0.25–$0.85/contract', link: https://ironbeam.com'});
usBrokers.push({name: 'Generic Trade', features: 'Flat-rate pricing, simple platform' , minimumCapital: '$400', fees: '$0.59/contract', link: https://generictrade.com'});
usBrokers.push({name: 'Charles Schwab', features: 'Trusted brand, futures via StreetSmart' , minimumCapital: '$0', fees: '$2.25/contract', link: ,https://schwab.com'});
usBrokers.push({name: 'TD Ameritrade', features: 'Thinkorswim platform, educational tools' , minimumCapital: '$0', fees: '$2.25/contract', link: https://tdameritrade.com'});
usBrokers.push({name: 'E*TRADE', features: 'Power E*TRADE platform, research tools' , minimumCapital: '$0', fees: '$1.50/contract', link: https://etrade.com'});
usBrokers.push({name: 'Marex (formerly RJO Futures)', features: 'Institutional-grade access, deep liquidity' , minimumCapital: '$1,000', fees: '$0.50–$1.00/contract', link: https://rjofutures.com'});
usBrokers.push({name: 'Phillip Capital', features: 'Global reach, clearing services' , minimumCapital: '$500', fees: '$0.75–$1.25/contract', link: https://phillipcapital.com'});
usBrokers.push({name: 'ADM Investor Services', features: 'Institutional focus, clearing and execution' , minimumCapital: '$2,000', fees: 'Varies', link: https://admis.com'});
usBrokers.push({name: 'Zaner Group', features: 'Personalized service, education' , minimumCapital: '$500', fees: '$0.50–$1.00/contract', link: https://zaner.com'});
usBrokers.push({name: 'Gain Capital (FuturesOnline)', features: 'Web-based platform, low fees' , minimumCapital: '$500', fees: '$0.25–$0.75/contract', link: 'futuresonline.com'});
usBrokers.push({name: 'Cannon Trading', features: 'Multiple platforms, tailored support' , minimumCapital: '$500', fees: '$0.25–$1.00/contract', link: https://cannontrading.com'});
usBrokers.push({name: 'Leverage Trading Group', features: 'Low-cost, fast execution' , minimumCapital: '$500', fees: '$0.49/contract', link: https://leveragefx.com'});
*/