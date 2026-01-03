-- 创建疫情报告表
CREATE TABLE IF NOT EXISTS public.epidemic_reports (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    report_type TEXT NOT NULL CHECK (report_type IN ('confirmed', 'suspected', 'recovered', 'death')),
    location JSONB NOT NULL,
    description TEXT,
    images TEXT[],
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'rejected'))
);

-- 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS idx_epidemic_reports_user_id ON public.epidemic_reports(user_id);
CREATE INDEX IF NOT EXISTS idx_epidemic_reports_created_at ON public.epidemic_reports(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_epidemic_reports_status ON public.epidemic_reports(status);
CREATE INDEX IF NOT EXISTS idx_epidemic_reports_report_type ON public.epidemic_reports(report_type);

-- 启用 Row Level Security (RLS)
ALTER TABLE public.epidemic_reports ENABLE ROW LEVEL SECURITY;

-- RLS 策略：用户可以查看所有已验证的报告
CREATE POLICY "允许所有用户查看已验证的报告"
    ON public.epidemic_reports
    FOR SELECT
    USING (status = 'verified' OR auth.uid() = user_id);

-- RLS 策略：用户可以创建自己的报告
CREATE POLICY "允许认证用户创建报告"
    ON public.epidemic_reports
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- RLS 策略：用户可以更新自己的报告
CREATE POLICY "允许用户更新自己的报告"
    ON public.epidemic_reports
    FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- RLS 策略：用户可以删除自己的报告
CREATE POLICY "允许用户删除自己的报告"
    ON public.epidemic_reports
    FOR DELETE
    USING (auth.uid() = user_id);

-- 创建函数：获取指定范围内的疫情报告（基于地理位置）
CREATE OR REPLACE FUNCTION get_nearby_reports(
    lat DOUBLE PRECISION,
    lon DOUBLE PRECISION,
    radius_km DOUBLE PRECISION DEFAULT 5.0
)
RETURNS TABLE (
    id UUID,
    created_at TIMESTAMP WITH TIME ZONE,
    user_id UUID,
    report_type TEXT,
    location JSONB,
    description TEXT,
    images TEXT[],
    status TEXT,
    distance_km DOUBLE PRECISION
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        er.id,
        er.created_at,
        er.user_id,
        er.report_type,
        er.location,
        er.description,
        er.images,
        er.status,
        -- 计算距离（简化版，使用平面距离公式）
        SQRT(
            POW((er.location->>'latitude')::DOUBLE PRECISION - lat, 2) +
            POW((er.location->>'longitude')::DOUBLE PRECISION - lon, 2)
        ) * 111.0 AS distance_km
    FROM public.epidemic_reports er
    WHERE
        -- 简单的矩形范围过滤
        ABS((er.location->>'latitude')::DOUBLE PRECISION - lat) <= radius_km / 111.0
        AND ABS((er.location->>'longitude')::DOUBLE PRECISION - lon) <= radius_km / 111.0
        AND (er.status = 'verified' OR er.user_id = auth.uid())
    ORDER BY distance_km;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 添加注释
COMMENT ON TABLE public.epidemic_reports IS '疫情报告表，存储用户提交的疫情相关信息';
COMMENT ON COLUMN public.epidemic_reports.report_type IS '报告类型：confirmed（确诊）、suspected（疑似）、recovered（康复）、death（死亡）';
COMMENT ON COLUMN public.epidemic_reports.location IS 'JSON 格式的位置信息，包含 latitude、longitude 和可选的 address';
COMMENT ON COLUMN public.epidemic_reports.status IS '报告状态：pending（待审核）、verified（已验证）、rejected（已拒绝）';
