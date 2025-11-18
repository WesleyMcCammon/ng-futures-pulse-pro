import { Injectable } from '@angular/core';
import { TradingSoftware } from '../model/trading-software';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TradingSoftwareService {

  private getTradingSoftwareForex(): Observable<TradingSoftware[]> {
    var tradingSoftware: TradingSoftware[] = new Array<TradingSoftware>();
    tradingSoftware.push({ rank: 1, platform: 'MetaTrader 4 (MT4)', bestFor: 'Classic charting & automation', popularBrokers: 'Pepperstone, IC Markets', url: 'https://www.metatrader4.com/en/trading-platform/web-trading' });
    tradingSoftware.push({ rank: 2, platform: 'MetaTrader 5 (MT5)', bestFor: 'Multi-asset & faster execution', popularBrokers: 'FOREX.com, OANDA', url: 'https://www.metatrader5.com/' });
    tradingSoftware.push({ rank: 3, platform: 'cTrader', bestFor: 'Advanced UI & order types', popularBrokers: 'GO Markets, IC Markets', url: 'https://ctrader.com/download' });
    tradingSoftware.push({ rank: 4, platform: 'TradingView', bestFor: 'Social charting & analysis', popularBrokers: 'BlackBull Markets, Eightcap', url: 'https://www.tradingview.com/' });
    tradingSoftware.push({ rank: 5, platform: 'Thinkorswim', bestFor: 'Deep technical tools', popularBrokers: 'TD Ameritrade', url: 'https://trade.thinkorswim.com/' });
    tradingSoftware.push({ rank: 6, platform: 'FOREX.com Platform', bestFor: 'Proprietary multi-asset access', popularBrokers: 'FOREX.com', url: 'https://www.forex.com/en-us/' });
    tradingSoftware.push({ rank: 7, platform: 'OANDA fxTrade', bestFor: 'Precision execution', popularBrokers: 'OANDA', url: 'https://www.oanda.com/us-en/' });
    tradingSoftware.push({ rank: 8, platform: 'IG Markets Platform', bestFor: 'Low spreads & mobile access', popularBrokers: 'IG Markets', url: 'https://www.ig.com/en/trading-platforms?msockid=13e26e654425698f1143783445ab684c' });
    tradingSoftware.push({ rank: 9, platform: 'Plus500', bestFor: 'Simple interface & support', popularBrokers: 'Plus500', url: 'https://us.plus500.com/en/?ncc=true&id=1408&tags=bi_sr+638164411_cpi+USFuturesSearchBrand_cp+1253443901824922_agi+Brand.Core_agn+plus500_ks+kwd-78340610333256%3aloc-190_tid+be_mt+c_de+o_nt+_ext+80937_loc+UURL&=%d7%90&msclkid=979f39cc0cc8173812c150df8633b5dc&utm_source=bing&utm_medium=cpc&utm_campaign=USFuturesSearchBrand&utm_term=plus500&utm_content=Brand.Core' });
    tradingSoftware.push({ rank: 10, platform: 'Interactive Brokers', bestFor: 'Global access & pro tools', popularBrokers: 'IBKR', url: 'https://www.interactivebrokers.com/en/whyib/overview.php' });

    return of(tradingSoftware);
  }

  private getTradingSoftwareFutures(): Observable<TradingSoftware[]> {
    var tradingSoftware: TradingSoftware[] = new Array<TradingSoftware>();
    tradingSoftware.push({ rank: 1, platform: 'NinjaTrader', bestFor: 'Automation and strategy development', popularBrokers: 'NinjaTrader Brokerage and AMP Futures', url: 'https://www.ninjatrader.com' });
    tradingSoftware.push({ rank: 2, platform: 'Tradovate', bestFor: 'Cloud-based and mobile-friendly for day traders', popularBrokers: 'Tradovate and NinjaTrader Brokerage', url: 'https://www.tradovate.com' });
    tradingSoftware.push({ rank: 3, platform: 'Interactive Brokers', bestFor: 'Professional-grade platform with global market access and tiered pricing', popularBrokers: 'Interactive Broker', url: 'https://www.interactivebrokers.com' });
    tradingSoftware.push({ rank: 4, platform: 'Thinkorswim (TOS)', bestFor: 'Great for beginners and swing traders with strong research tools', popularBrokers: 'TD Ameritrade and Charles Schwab', url: 'https://www.thinkorswim.com' });
    tradingSoftware.push({ rank: 5, platform: 'TradeStation', bestFor: 'Advanced customization and API support for experienced traders', popularBrokers: 'TradeStation Securities', url: 'https://www.tradestation.com' });
    tradingSoftware.push({ rank: 6, platform: 'TradingView', bestFor: 'Popular for charting and social trading with Pine Script support', popularBrokers: 'Multiple brokers via integration (e.g., Optimus, AMP)', url: 'https://www.tradingview.com' });
    tradingSoftware.push({ rank: 7, platform: 'Sierra Chart', bestFor: 'Low-latency execution and detailed technical analysis tools', popularBrokers: 'AMP Futures and other direct-feed brokers', url: 'https://www.sierrachart.com' });
    tradingSoftware.push({ rank: 8, platform: 'Quantower', bestFor: 'Flexible workspace and strong volume analysis tools', popularBrokers: 'Optimus Futures and CQG-connected brokers', url: 'https://www.quantower.com' });
    tradingSoftware.push({ rank: 9, platform: 'AMP Futures', bestFor: 'Cost-effective access to multiple platforms with ultra-low latency', popularBrokers: 'AMP Futures', url: 'https://www.ampfutures.com' });
    tradingSoftware.push({ rank: 10, platform: 'Optimus Futures', bestFor: 'Balanced platform options for all levels with free proprietary software', popularBrokers: 'Optimus Futures', url: 'https://www.optimusfutures.com' });

    return of(tradingSoftware);
  }

  public getTradingSoftware(siteStyle: string): Observable<TradingSoftware[]> {
    if (siteStyle === 'forex')
      return this.getTradingSoftwareForex();
    else
      return this.getTradingSoftwareFutures();
  }

}
