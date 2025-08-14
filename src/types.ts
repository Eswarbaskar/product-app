// src/types/index.ts or src/types/Product.ts
export interface Product {
  Id: number;
  ItemCategoryId: number;
  SKU: number;
  ItemName: string;
  CostOfGoods: number;
  SellingPrice: number;
  OpeningStock: number;
  OpeningStockDate: string;
  IsInventory: boolean;
  GSTApplicable: boolean;
  ImagePath: string;
  Category: string;
}
