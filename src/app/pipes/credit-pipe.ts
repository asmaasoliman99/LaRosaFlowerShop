import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'credit'
})
export class CreditPipe implements PipeTransform {

  transform (value:string): string {
    const last4 = value.slice(-4);

    return `****-****-****-${last4}`;
  }

}
