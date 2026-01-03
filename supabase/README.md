# Supabase 数据库迁移

本目录包含 Supabase 数据库迁移脚本。

## 如何应用迁移

### 方法 1: 使用 Supabase Dashboard（推荐）

1. 访问 [Supabase Dashboard](https://supabase.com/dashboard/project/ebsolazquxujhivzoqjq)
2. 进入 **SQL Editor**
3. 复制 `001_initial_schema.sql` 的内容
4. 粘贴到 SQL 编辑器中
5. 点击 **Run** 执行

### 方法 2: 使用 Supabase CLI

```bash
# 安装 Supabase CLI（如果尚未安装）
npm install -g supabase

# 登录
supabase login

# 链接到项目
supabase link --project-ref ebsolazquxujhivzoqjq

# 应用迁移
supabase db push
```

## 迁移文件说明

### 001_initial_schema.sql

创建初始数据库架构：

- **epidemic_reports 表**: 存储疫情报告数据
  - 包含报告类型、位置、描述、图片等字段
  - 启用 Row Level Security (RLS) 保护数据安全
  - 创建索引优化查询性能

- **RLS 策略**:
  - 所有用户可以查看已验证的报告
  - 认证用户可以创建、更新、删除自己的报告

- **get_nearby_reports 函数**: 查询指定范围内的疫情报告

## 注意事项

- 应用迁移前请确保已备份数据库
- RLS 策略确保数据安全，请勿随意修改
- 如需修改表结构，请创建新的迁移文件
