import { AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { interval, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-pipes-demo',
  imports: [DatePipe, AsyncPipe, SlicePipe, CurrencyPipe, DecimalPipe, UpperCasePipe, TitleCasePipe, PercentPipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  // date pipe
  presentDate = new Date();

  // async pipe
  time$: Observable<Date> = interval(1000).pipe(map(() => new Date()));

  // currency pipe
  price: number = 1233;

  // slice pipe
  fruits = ["Apple", "Orange", "Grapes", 'Mango', "Kiwi", "Pomegranate"];

  // decimal pipe
  dcnum1: number = 8.78766
  dcnum2: number = 5.43

  // uppercase pipe
  name = 'pencil'

  // title case pipe
  myname = 'trishia mae antonio'

  // percept pipe
  num: number = 0.67

}
