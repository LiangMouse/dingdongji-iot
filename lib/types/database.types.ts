// 数据库类型定义
// 这个文件定义了 Supabase 数据库的 TypeScript 类型
// 可以使用 Supabase CLI 自动生成：npx supabase gen types typescript --project-id ebsolazquxujhivzoqjq

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

// 示例：疫情数据表类型定义
export interface EpidemicReport {
  id: string;
  created_at: string;
  user_id: string;
  report_type: 'confirmed' | 'suspected' | 'recovered' | 'death';
  location: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  description?: string;
  images?: string[];
  status: 'pending' | 'verified' | 'rejected';
}

// 数据库架构定义
export interface Database {
  public: {
    Tables: {
      epidemic_reports: {
        Row: EpidemicReport;
        Insert: Omit<EpidemicReport, 'id' | 'created_at'>;
        Update: Partial<Omit<EpidemicReport, 'id' | 'created_at'>>;
      };
      // 可以在这里添加更多表的类型定义
    };
    Views: {
      // 视图类型定义
    };
    Functions: {
      // 函数类型定义
    };
    Enums: {
      // 枚举类型定义
    };
  };
}
