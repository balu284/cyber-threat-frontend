import { Pipe, PipeTransform } from '@angular/core';
import { IndicatorType } from '../../core/models/threat.model';

@Pipe({
  name: 'indicatorType'
})
export class IndicatorTypePipe implements PipeTransform {
  transform(type: IndicatorType): string {
    switch (type) {
      case IndicatorType.IP_ADDRESS: return 'IP Address';
      case IndicatorType.DOMAIN: return 'Domain';
      case IndicatorType.URL: return 'URL';
      case IndicatorType.FILE_HASH: return 'File Hash';
      case IndicatorType.EMAIL: return 'Email';
      default: return 'Unknown';
    }
  }
}