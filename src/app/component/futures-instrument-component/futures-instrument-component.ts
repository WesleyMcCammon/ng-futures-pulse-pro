import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FuturesContractsService } from '../../service/futures-contracts-service';
import { FuturesContract } from '../../model/futures-contract';
import { DecimalPipe } from '@angular/common';

interface MonthlyContractCode {
  code: string;
  monthName: string;
}

@Component({
  selector: 'app-futures-instrument-component',
  imports: [DecimalPipe],
  templateUrl: './futures-instrument-component.html',
  styleUrl: './futures-instrument-component.css',
})
export class FuturesInstrumentComponent implements OnInit, OnChanges {
  futuresContracts: FuturesContract[] = new Array<FuturesContract>();
  monthlyContractCodes: MonthlyContractCode[] = new Array<MonthlyContractCode>();
  baseChartUrl: string = 'https://finance.yahoo.com/quote/XXX=F/futures/';

  constructor(public futuresContractService: FuturesContractsService) {}

  ngOnInit(): void {
    this.monthlyContractCodes.push({code: 'F', monthName: 'Jan'});
    this.monthlyContractCodes.push({code: 'G', monthName: 'Feb'});
    this.monthlyContractCodes.push({code: 'H', monthName: 'Mar'});
    this.monthlyContractCodes.push({code: 'J', monthName: 'Apr'});
    this.monthlyContractCodes.push({code: 'K', monthName: 'May'});
    this.monthlyContractCodes.push({code: 'M', monthName: 'Jun'});
    this.monthlyContractCodes.push({code: 'N', monthName: 'Jul'});
    this.monthlyContractCodes.push({code: 'Q', monthName: 'Aug'});
    this.monthlyContractCodes.push({code: 'U', monthName: 'Sep'});
    this.monthlyContractCodes.push({code: 'V', monthName: 'Oct'});
    this.monthlyContractCodes.push({code: 'X', monthName: 'Nov'});
    this.monthlyContractCodes.push({code: 'Z', monthName: 'Dec'});

    this.futuresContractService.getFuturesContracts().subscribe((futuresContracts: FuturesContract[]) => {
      this.futuresContracts = futuresContracts;
    });
  }
  ngOnChanges(changes: SimpleChanges): void {
    
  }
  getDeliveryMonths(codes: string[]): string {
    var deliveryMonth: string = '';

    if(codes.length === 12)  {
      deliveryMonth = 'monthly';
    }
    else {
      for(var index = 0; index < codes.length; index++) {
        const monthlyContractCode = this.monthlyContractCodes.find(m => m.code === codes[index])!;
        deliveryMonth += (monthlyContractCode.monthName + ' (' + monthlyContractCode.code + ')');
        if(index < codes.length - 1) deliveryMonth += ', ';
      }
    }
    
    return deliveryMonth;
  }

}
