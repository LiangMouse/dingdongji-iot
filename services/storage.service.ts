import { supabase } from '../lib/supabase';

// FileObject 类型定义
interface FileObject {
  name: string;
  id: string;
  updated_at: string;
  created_at: string;
  last_accessed_at: string;
  metadata: Record<string, any>;
}

/**
 * 存储服务
 * 提供文件上传、下载、删除等存储功能
 */
export class StorageService {
  /**
   * 上传文件
   */
  static async uploadFile(
    bucket: string,
    path: string,
    file: File | Blob,
    options?: {
      cacheControl?: string;
      contentType?: string;
      upsert?: boolean;
    }
  ) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file, {
        cacheControl: options?.cacheControl || '3600',
        contentType: options?.contentType,
        upsert: options?.upsert || false,
      });

    if (error) {
      throw error;
    }

    return data;
  }

  /**
   * 下载文件
   */
  static async downloadFile(bucket: string, path: string) {
    const { data, error } = await supabase.storage.from(bucket).download(path);

    if (error) {
      throw error;
    }

    return data;
  }

  /**
   * 删除文件
   */
  static async deleteFile(bucket: string, paths: string[]) {
    const { data, error } = await supabase.storage.from(bucket).remove(paths);

    if (error) {
      throw error;
    }

    return data;
  }

  /**
   * 获取文件公共 URL
   */
  static getPublicUrl(bucket: string, path: string): string {
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  }

  /**
   * 创建签名 URL（用于私有文件访问）
   */
  static async createSignedUrl(
    bucket: string,
    path: string,
    expiresIn: number = 3600
  ) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .createSignedUrl(path, expiresIn);

    if (error) {
      throw error;
    }

    return data;
  }

  /**
   * 列出存储桶中的文件
   */
  static async listFiles(
    bucket: string,
    path?: string,
    options?: {
      limit?: number;
      offset?: number;
      sortBy?: { column: string; order: 'asc' | 'desc' };
    }
  ): Promise<FileObject[]> {
    const { data, error } = await supabase.storage.from(bucket).list(path, {
      limit: options?.limit,
      offset: options?.offset,
      sortBy: options?.sortBy,
    });

    if (error) {
      throw error;
    }

    return data;
  }

  /**
   * 移动文件
   */
  static async moveFile(
    bucket: string,
    fromPath: string,
    toPath: string
  ) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .move(fromPath, toPath);

    if (error) {
      throw error;
    }

    return data;
  }

  /**
   * 复制文件
   */
  static async copyFile(
    bucket: string,
    fromPath: string,
    toPath: string
  ) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .copy(fromPath, toPath);

    if (error) {
      throw error;
    }

    return data;
  }
}
