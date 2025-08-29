import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { DataTableFilter } from '@services/table.model';

@Pipe({ name: 'datafilter' })
@Injectable({ providedIn: 'root' })
export class DatafilterPipe implements PipeTransform {
  transform(data: any[], args: DataTableFilter): any[] {
    if (!data || !data.length || !args) { return []; }
    const filtersToApply = args.filter.filter(d => Object.values(d)[0] !== '');
    let returnData = [];

    // Filtering data
    if (filtersToApply && filtersToApply.length) {
      returnData = data.filter(item => {
        return filtersToApply.some(filter => {
          const [key, value] = [Object.keys(filter)[0], Object.values(filter)[0]];
          return `${item[key]}`.toLowerCase().includes(`${value}`.toLowerCase())
        });
      });
    } else { returnData = data; }
    args.filterCount = returnData?.length;

    if (returnData && returnData.length) {
      // Order by
      if (args.orderBy && args.orderBy.key && args.orderBy.value) {
        const direction = args.orderBy.value === 'asc' ? 1 : -1; const sortBy = args.orderBy.key;
        returnData = returnData.sort((a: any, b: any) => {
          const aVal = a[sortBy]; const bVal = b[sortBy];
          return ((aVal ?? '') < (bVal ?? '') ? -1 : (aVal ?? '') > (bVal ?? '') ? 1 : 0) * direction;
        });
      }

      // Pagination of data
      if (data && args.itemsPerPage) {
        if (args.filterCount > args.itemsPerPage) {
          const pageOffset = (args.currentPage !== 0 ? args.currentPage - 1 : 0) * args.itemsPerPage;
          returnData = returnData.slice(pageOffset, pageOffset + args.itemsPerPage);
        }
      }
    }

    return returnData;
  }
}
