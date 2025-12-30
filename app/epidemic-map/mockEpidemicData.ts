/**
 * 宣城市各区县中心点坐标及大致范围
 */
export const XUANCHENG_DISTRICTS = [
  { name: '宣州区', center: { latitude: 30.9405, longitude: 118.7589 }, radius: 0.1 },
  { name: '郎溪县', center: { latitude: 31.1256, longitude: 119.1792 }, radius: 0.08 },
  { name: '广德市', center: { latitude: 30.8937, longitude: 119.4175 }, radius: 0.08 },
  { name: '泾县', center: { latitude: 30.6889, longitude: 118.4195 }, radius: 0.08 },
  { name: '绩溪县', center: { latitude: 30.0678, longitude: 118.5822 }, radius: 0.06 },
  { name: '旌德县', center: { latitude: 30.2886, longitude: 118.5503 }, radius: 0.06 },
  { name: '宁国市', center: { latitude: 30.6333, longitude: 118.9836 }, radius: 0.08 },
];

export interface EpidemicDataPoint {
  latitude: number;
  longitude: number;
  intensity: number;
  type?: 'confirmed' | 'suspected' | 'close_contact';
}

/**
 * 随机生成疫情数据点
 */
export const generateMockEpidemicData = (): EpidemicDataPoint[] => {
  const points: EpidemicDataPoint[] = [];

  XUANCHENG_DISTRICTS.forEach((district) => {
    // 每个区县随机生成 10-30 个点
    const count = Math.floor(Math.random() * 21) + 10;

    for (let i = 0; i < count; i++) {
      // 在中心点附近随机分布
      const latOffset = (Math.random() - 0.5) * district.radius * 2;
      const lngOffset = (Math.random() - 0.5) * district.radius * 2;

      const typeRand = Math.random();
      let type: EpidemicDataPoint['type'] = 'close_contact';
      if (typeRand < 0.2) type = 'confirmed';
      else if (typeRand < 0.5) type = 'suspected';

      points.push({
        latitude: district.center.latitude + latOffset,
        longitude: district.center.longitude + lngOffset,
        intensity: Math.random() * 0.7 + 0.3, // 0.3 - 1.0
        type,
      });
    }
  });

  return points;
};

export const getEpidemicStats = (points: EpidemicDataPoint[]) => {
  const stats = {
    confirmed: 0,
    suspected: 0,
    close_contact: 0,
    total: points.length,
  };

  points.forEach((p) => {
    if (p.type) {
      stats[p.type]++;
    }
  });

  return stats;
};
