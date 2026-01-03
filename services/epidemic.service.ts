import { DatabaseService } from './database.service';
import type { EpidemicReport } from '../lib/types/database.types';

/**
 * 疫情数据服务
 * 提供疫情报告相关的 CRUD 操作示例
 */
export class EpidemicService {
  private static readonly TABLE_NAME = 'epidemic_reports';

  /**
   * 创建疫情报告
   */
  static async createReport(
    report: Omit<EpidemicReport, 'id' | 'created_at'>
  ) {
    return DatabaseService.insert<EpidemicReport>(this.TABLE_NAME, report);
  }

  /**
   * 获取所有疫情报告
   */
  static async getAllReports(options?: {
    limit?: number;
    offset?: number;
    status?: EpidemicReport['status'];
  }) {
    return DatabaseService.query<EpidemicReport>(this.TABLE_NAME, {
      filter: options?.status ? { status: options.status } : undefined,
      order: { column: 'created_at', ascending: false },
      limit: options?.limit,
      offset: options?.offset,
    });
  }

  /**
   * 根据 ID 获取疫情报告
   */
  static async getReportById(id: string) {
    return DatabaseService.getById<EpidemicReport>(this.TABLE_NAME, id);
  }

  /**
   * 更新疫情报告
   */
  static async updateReport(
    id: string,
    updates: Partial<Omit<EpidemicReport, 'id' | 'created_at'>>
  ) {
    return DatabaseService.update<EpidemicReport>(this.TABLE_NAME, id, updates);
  }

  /**
   * 删除疫情报告
   */
  static async deleteReport(id: string) {
    return DatabaseService.delete(this.TABLE_NAME, id);
  }

  /**
   * 获取用户的疫情报告
   */
  static async getUserReports(userId: string) {
    return DatabaseService.query<EpidemicReport>(this.TABLE_NAME, {
      filter: { user_id: userId },
      order: { column: 'created_at', ascending: false },
    });
  }

  /**
   * 获取指定区域的疫情报告
   */
  static async getReportsByLocation(
    latitude: number,
    longitude: number,
    radiusKm: number = 5
  ) {
    // 注意：这需要在数据库中创建地理位置查询函数
    // 这里仅作为示例，实际使用时需要在 Supabase 中创建相应的 RPC 函数
    const { data, error } = await DatabaseService.query<EpidemicReport>(
      this.TABLE_NAME,
      {
        order: { column: 'created_at', ascending: false },
      }
    );

    // 简单的距离过滤（实际应该在数据库层面处理）
    if (data) {
      const filtered = data.filter((report) => {
        const distance = this.calculateDistance(
          latitude,
          longitude,
          report.location.latitude,
          report.location.longitude
        );
        return distance <= radiusKm;
      });
      return { data: filtered, error: null };
    }

    return { data, error };
  }

  /**
   * 计算两点之间的距离（简化版，单位：公里）
   */
  private static calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number {
    const R = 6371; // 地球半径（公里）
    const dLat = this.toRad(lat2 - lat1);
    const dLon = this.toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) *
      Math.cos(this.toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private static toRad(degrees: number): number {
    return (degrees * Math.PI) / 180;
  }

  /**
   * 统计疫情报告数量
   */
  static async countReports(status?: EpidemicReport['status']) {
    return DatabaseService.count(
      this.TABLE_NAME,
      status ? { status } : undefined
    );
  }
}
