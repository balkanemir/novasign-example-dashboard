export interface Price {
  price_id: number;
  product_name: string;
  product_id: number;
  min_price_diff_percentage: number;
  max_price_diff_percentage: number;
  average_diff_percentage: number;
  min_price_diff_actual: number;
  max_price_diff_actual: number;
  average_diff_actual: number;
  min_price: number;
  max_price: number;
  average: number;
  min_old_price: number;
  max_old_price: number;
  average_old_price: number;
  date: Date;
  old_date: Date;
  unit: string;
  notif_enabled: boolean;
  stable_day_count: number;
}
