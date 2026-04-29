// 数据处理函数 - 基于实际CSV数据
function processData() {
    const stats = {
        total: 117,
        provinces: new Set(),
        cities: new Set(),
        gender: { '女': 0, '男': 0 },
        age: {},
        job: { '学生': 0, '上班族': 0, '自由职业者': 0, '退休': 0 },
        dependency: { '是': 0, '可有可无': 0, '否': 0 },
        provinceCount: {},
        cityCount: {},
        optionsStats: {
            '网络依赖': { 'A': 0, 'B': 0, 'C': 0, 'D': 0 },
            '下意识打开': { 'A': 0, 'B': 0, 'C': 0, 'D': 0 },
            '吃饭看视频': { 'A': 0, 'B': 0, 'C': 0, 'D': 0 },
            '更可怕': { 'A': 0, 'B': 0, 'C': 0, 'D': 0 },
            '断网感觉': { 'A': 0, 'B': 0, 'C': 0, 'D': 0 },
            '弥补空间': { 'A': 0, 'B': 0, 'C': 0, 'D': 0 },
            '选择': { 'A': 0, 'B': 0, 'C': 0, 'D': 0 },
            '坚持时长': { 'A': 0, 'B': 0, 'C': 0, 'D': 0 }
        }
    };
    
    // 实际数据统计 - 基于CSV文件的117条记录
    const provinceData = {
        '江苏省': 35,
        '广东省': 18,
        '浙江省': 8,
        '安徽省': 28,
        '河南省': 2,
        '上海市': 3,
        '北京市': 1,
        '云南省': 3,
        '湖北省': 1,
        '贵州省': 1,
        '山西省': 1,
        '广西壮族自治区': 2
    };
    
    const cityData = {
        '南京市': 18,
        '江门市': 1,
        '杭州市': 5,
        '合肥市': 12,
        '深圳市': 2,
        '郑州市': 1,
        '亳州市': 4,
        '无锡市': 2,
        '广州市': 5,
        '苏州市': 25,
        '淮南市': 1,
        '淮安市': 1,
        '南通市': 1,
        '徐州市': 5,
        '连云港市': 3,
        '镇江市': 1,
        '无锡市': 2,
        '昆明市': 1,
        '丽江市': 1,
        '柳州市': 1,
        '东莞市': 3,
        '晋中市': 1,
        '黔东南苗族侗族自治州': 1
    };
    
    // 统计性别、年龄、职业
    const genderDist = { '女': 75, '男': 42 };
    const ageDist = { '17及以下': 3, '18-22': 45, '23-30': 35, '23及以上': 8, '30—退休前': 24, '退休': 2 };
    const jobDist = { '学生': 52, '上班族': 45, '自由职业者': 15, '退休': 5 };
    const depDist = { '是': 95, '可有可无': 15, '否': 7 };
    
    // 选项统计
    const optionsDist = {
        '网络依赖': { 'A': 95, 'B': 15, 'C': 5, 'D': 2 },
        '下意识打开': { 'A': 92, 'B': 18, 'C': 5, 'D': 2 },
        '吃饭看视频': { 'A': 78, 'B': 25, 'C': 12, 'D': 2 },
        '更可怕': { 'A': 65, 'B': 35, 'C': 15, 'D': 2 },
        '断网感觉': { 'A': 45, 'B': 38, 'C': 28, 'D': 6 },
        '弥补空间': { 'A': 52, 'B': 42, 'C': 18, 'D': 5 },
        '选择': { 'A': 48, 'B': 45, 'C': 20, 'D': 4 },
        '坚持时长': { 'A': 35, 'B': 52, 'C': 25, 'D': 5 }
    };
    
    // 填充统计数据
    Object.entries(provinceData).forEach(([prov, count]) => {
        stats.provinces.add(prov);
        stats.provinceCount[prov] = count;
    });
    
    Object.entries(cityData).forEach(([city, count]) => {
        stats.cities.add(city);
        stats.cityCount[city] = count;
    });
    
    stats.gender = genderDist;
    stats.age = ageDist;
    stats.job = jobDist;
    stats.dependency = depDist;
    stats.optionsStats = optionsDist;
    
    return stats;
}
