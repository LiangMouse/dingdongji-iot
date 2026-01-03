import { supabase } from '../lib/supabase';
import type { PostgrestError } from '@supabase/supabase-js';

/**
 * 数据库服务
 * 提供通用的数据库 CRUD 操作
 */
export class DatabaseService {
  /**
   * 查询数据（带类型安全）
   */
  static async query<T>(
    table: string,
    options?: {
      select?: string;
      filter?: Record<string, any>;
      order?: { column: string; ascending?: boolean };
      limit?: number;
      offset?: number;
    }
  ): Promise<{ data: T[] | null; error: PostgrestError | null }> {
    let query = supabase.from(table).select(options?.select || '*');

    // 应用过滤条件
    if (options?.filter) {
      Object.entries(options.filter).forEach(([key, value]) => {
        query = query.eq(key, value);
      });
    }

    // 应用排序
    if (options?.order) {
      query = query.order(options.order.column, {
        ascending: options.order.ascending ?? true,
      });
    }

    // 应用分页
    if (options?.limit) {
      query = query.limit(options.limit);
    }

    if (options?.offset) {
      query = query.range(
        options.offset,
        options.offset + (options.limit || 10) - 1
      );
    }

    const { data, error } = await query;

    return { data: data as T[] | null, error };
  }

  /**
   * 插入单条数据
   */
  static async insert<T extends Record<string, any>>(
    table: string,
    data: Partial<T>
  ): Promise<{ data: T | null; error: PostgrestError | null }> {
    const { data: result, error } = await supabase
      .from(table)
      .insert(data as any)
      .select()
      .single();

    return { data: result as T | null, error };
  }

  /**
   * 批量插入数据
   */
  static async insertMany<T extends Record<string, any>>(
    table: string,
    data: Partial<T>[]
  ): Promise<{ data: T[] | null; error: PostgrestError | null }> {
    const { data: result, error } = await supabase
      .from(table)
      .insert(data as any)
      .select();

    return { data: result as T[] | null, error };
  }

  /**
   * 更新数据
   */
  static async update<T extends Record<string, any>>(
    table: string,
    id: string,
    data: Partial<T>
  ): Promise<{ data: T | null; error: PostgrestError | null }> {
    const { data: result, error } = await supabase
      .from(table)
      .update(data as any)
      .eq('id', id)
      .select()
      .single();

    return { data: result as T | null, error };
  }

  /**
   * 删除数据
   */
  static async delete(
    table: string,
    id: string
  ): Promise<{ error: PostgrestError | null }> {
    const { error } = await supabase.from(table).delete().eq('id', id);

    return { error };
  }

  /**
   * 根据 ID 获取单条数据
   */
  static async getById<T>(
    table: string,
    id: string
  ): Promise<{ data: T | null; error: PostgrestError | null }> {
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .eq('id', id)
      .single();

    return { data: data as T | null, error };
  }

  /**
   * 统计数据数量
   */
  static async count(
    table: string,
    filter?: Record<string, any>
  ): Promise<{ count: number | null; error: PostgrestError | null }> {
    let query = supabase.from(table).select('*', { count: 'exact', head: true });

    if (filter) {
      Object.entries(filter).forEach(([key, value]) => {
        query = query.eq(key, value);
      });
    }

    const { count, error } = await query;

    return { count, error };
  }
}
