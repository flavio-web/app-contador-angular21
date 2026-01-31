import { Component, Input, input, InputSignal, signal, WritableSignal } from '@angular/core';
import { CounterService } from '../../services/counter.service';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {

  counter: WritableSignal<number> = signal(0);
  title:InputSignal<string> = input('Contador');

  //@Input() title2: string = 'TITULO DEFAULT';

  constructor(
    private counterService: CounterService
  ){}

  incrementar(){
    this.counter.update((prev) => prev + 1);
    this.counterService.newTransaction();
  }

  decrementar(){
    if( this.counter() === 0 ) return;
    this.counter.update((prev) => prev - 1);
    this.counterService.newTransaction();
  }

  reset(){
    this.counter.set(0);
  }

}
