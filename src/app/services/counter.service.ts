import { Injectable, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CounterService {

  private _transactions: WritableSignal<number> = signal(0);
  readonly transactions = this._transactions.asReadonly();

  newTransaction(){
    this._transactions.update( (value) => value + 1 );
  }

  resetTransaccion(){
    this._transactions.set(0);
  }

}
