import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-history',
  templateUrl: './history.html'
})
export class History {
  items = input<string[]>([]);
  cleared = output<void>();
}
