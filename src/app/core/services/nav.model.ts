export type Nav = {
  // isTitle?: boolean;
  // badge?: {
  //   variant: string
  //   text: string
  // }

  // isDisabled?: boolean
  // collapsed?: boolean
  pageTitle?: string;
  name: string;
  icon?: string;
  code?: string;
  state?: string;

  cstate?: string;
  id?: number;
  children?: Nav[];
  parentNavigationId?: number;
  sortIndex?: number;

  isCreate?: boolean;
  isEdit?: boolean;
  isView?: boolean;
  isDelete?: boolean;
  isLayout?: boolean;
  isFull?: boolean;
  isActive : boolean;
}

// export type MenuItem = {
//   key?: string
//   label?: string
//   icon?: string
//   link?: string
//   collapsed?: boolean
//   subMenu?: any
//   isTitle?: boolean
//   badge?: any
//   parentKey?: string
//   disabled?: boolean
// }