import { Pipe, PipeTransform } from '@angular/core';
import { KeyValuePair } from '@core/models/dyna.model';

@Pipe({ name: 'options' })
export class OptionsPipe implements PipeTransform {
  transform(value: any, options: KeyValuePair[]): any {
    if (value && options && options.length) {
      return options.find(option => option.key === value)?.value ?? null;
    }
    return null;
  }
}