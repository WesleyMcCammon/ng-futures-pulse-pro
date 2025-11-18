import { Routes } from '@angular/router';
import { HomeComponent } from './component/home-component/home-component';
import { PageNotFoundComponent } from './component/page-not-found-component/page-not-found-component';
import { GettingStartedComponent } from './component/getting-started-component/getting-started-component';
import { CurrencyPairsComponent } from './component/currency-pairs-component/currency-pairs-component';
import { KeyConceptsComponent } from './component/key-concepts-component/key-concepts-component';
import { RiskManagementComponent } from './component/risk-management-component/risk-management-component';
import { TradingPsychologyComponent } from './component/trading-psychology-component/trading-psychology-component';
import { MistakesToAvoidComponent } from './component/mistakes-to-avoid-component/mistakes-to-avoid-component';
import { BuildingATradePlanComponent } from './component/building-a-trade-plan-component/building-a-trade-plan-component';
import { OvertradingComponent } from './component/overtrading-component/overtrading-component';
import { ChasingTheMarketComponent } from './component/chasing-the-market-component/chasing-the-market-component';
import { TradingSoftwareComponent } from './component/trading-software-component/trading-software-component';
import { ChartTypesComponent } from './component/chart-types-component/chart-types-component';
import { ChartIndicatorsComponent } from './component/chart-indicators-component/chart-indicators-component';
import { TradingJournalsComponent } from './component/trading-journals-component/trading-journals-component';
import { EducationResourcesComponent } from './component/education-resources-component/education-resources-component';
import { HowToChooseABrokerComponent } from './component/how-to-choose-a-broker-component/how-to-choose-a-broker-component';
import { TopUsBrokersComponent } from './component/top-us-brokers-component/top-us-brokers-component';
import { TradingWithAPropFirmComponent } from './component/trading-with-a-prop-firm-component/trading-with-a-prop-firm-component';
import { HowTheMarketWorksForexComponent } from './component/how-the-market-works-forex-component/how-the-market-works-forex-component';
import { HowTheMarketWorksFuturesComponent } from './component/how-the-market-works-futures-component/how-the-market-works-futures-component';
import { FuturesInstrumentComponent } from './component/futures-instrument-component/futures-instrument-component';

export const routes: Routes = [
    { path: '', component: HomeComponent},
    { path: 'getting-started', component: GettingStartedComponent},
    { path: 'currency-pairs', component:CurrencyPairsComponent},
    { path: 'futures-instruments', component: FuturesInstrumentComponent},
    { path: 'how-the-market-works-forex', component:HowTheMarketWorksForexComponent},
    { path: 'how-the-market-works-futures', component: HowTheMarketWorksFuturesComponent},
    { path: 'key-concepts', component: KeyConceptsComponent},
    { path: 'risk-management', component: RiskManagementComponent},
    { path: 'mistakes-to-avoid', component: MistakesToAvoidComponent},
    { path: 'trading-psychology', component: TradingPsychologyComponent},
    { path: 'building-a-trading-plan', component: BuildingATradePlanComponent},
    { path: 'overtrading', component: OvertradingComponent},
    { path: 'chasing-the-market', component: ChasingTheMarketComponent},
    { path: 'trading-software', component: TradingSoftwareComponent},
    { path: 'chart-types', component: ChartTypesComponent},
    { path: 'chart-indicators', component: ChartIndicatorsComponent},
    { path: 'trading-journals', component: TradingJournalsComponent},
    { path: 'education-resources', component: EducationResourcesComponent},
    { path: 'how-to-choose-a-broker', component: HowToChooseABrokerComponent},
    { path: 'top-us-brokers', component: TopUsBrokersComponent},
    { path: 'trading-with-a-prop-firm', component: TradingWithAPropFirmComponent},
    { path: '**', component: PageNotFoundComponent }
];
