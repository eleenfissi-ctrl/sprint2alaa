import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchFilter',
  standalone: true
})
export class SearchFilterPipe implements PipeTransform {

  transform(list: any[], filterText: string): any {
    if (!filterText) return list;
    return list ? list.filter(item =>
      item.nomParfum.toLowerCase().includes(filterText.toLowerCase())) : [];
  }

}
