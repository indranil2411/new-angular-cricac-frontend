import { Pipe, PipeTransform } from '@angular/core';
import { parsePhoneNumber, CountryCode } from 'libphonenumber-js';

@Pipe({
  name: 'phone',
  standalone: true
})
export class PhonePipe implements PipeTransform {
  transform(value: string | number, country: CountryCode = 'IN'): string {
    if (!value) return '';
    
    const stringValue = value.toString();
    try {
      const phoneNumber = parsePhoneNumber(stringValue, country);
      if (phoneNumber) {
        return phoneNumber.formatInternational();
      }
    } catch (error) {
      // If parsing fails, return the original value
    }
    return stringValue;
  }
}
