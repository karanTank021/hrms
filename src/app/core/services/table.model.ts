export interface DataTableFilter {
  filter: any[];
  itemsPerPage: number;
  currentPage: number;
  showFilter: boolean;
  filterCount: number;
  orderBy?: { key: string; value: string };
}