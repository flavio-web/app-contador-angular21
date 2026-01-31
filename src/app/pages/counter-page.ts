import { Component, inject } from "@angular/core";
import { Counter } from "../components/counter/counter";
import { CounterService } from "../services/counter.service";

@Component({
  selector: 'counter-page',
  templateUrl: './counter-page.html',
  imports: [
    Counter
  ]
})
export class CounterPage {

  private counterService = inject(CounterService);
  transacciones = this.counterService.transactions;

}
