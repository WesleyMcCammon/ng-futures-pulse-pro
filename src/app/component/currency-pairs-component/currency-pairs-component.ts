import { Component } from '@angular/core';
import { CurrencyPairsService } from '../../service/currency-pairs-service';
import { CurrencyPair } from '../../model/currency-pair';

@Component({
  selector: 'app-currency-pairs-component',
  imports: [],
  templateUrl: './currency-pairs-component.html',
  styleUrl: './currency-pairs-component.css',
})
export class CurrencyPairsComponent {
  currencyPairs: CurrencyPair[] = new Array<CurrencyPair>();

  constructor(private currencyPairsService: CurrencyPairsService) {}

  ngOnInit(): void {
    this.currencyPairsService.getCurrencyPairs().subscribe((currencyPairs: CurrencyPair[]) => {
      this.currencyPairs = currencyPairs;
    });
  }

  getPairsByCurrencyType(currencyType: string): CurrencyPair[] {
    return this.currencyPairs.filter(c => c.currencyType == currencyType)
      .sort((a,b) => a.baseCurrency.localeCompare(b.baseCurrency));
  }

  getChartUrl(baseCurrency: string, quoteCurrency: string): string {
    return `https://finance.yahoo.com/quote/${baseCurrency}${quoteCurrency}=X`
  }
}
