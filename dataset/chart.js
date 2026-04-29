// 初始化所有图表
document.addEventListener('DOMContentLoaded', function() {
    const stats = processFullData();
    
    // 初始化图表
    initGenderChart(stats);
    initAgeChart(stats);
    initJobChart(stats);
    initOptionsChart();
    initMapChart(stats);
    initScreenTimeChart();
    
    // 响应式处理
    window.addEventListener('resize', function() {
        const charts = document.querySelectorAll('[id$="Chart"]');
        charts.forEach(el => {
            const chart = echarts.getInstanceByDom(el);
            if (chart) chart.resize();
        });
    });
});

// 性别分布饼图
function initGenderChart(stats) {
    const chart = echarts.init(document.getElementById('genderChart'));
    const data = [
        { value: stats.gender['女'] || 0, name: '女' },
        { value: stats.gender['男'] || 0, name: '男' }
    ];
    
    chart.setOption({
        tooltip: { trigger: 'item' },
        legend: { 
            orient: 'bottom',
            textStyle: { fontSize: 11 }
        },
        series: [{
            type: 'pie',
            radius: '60%',
            data: data,
            emphasis: {
                itemStyle: {
                    shadowBlur: 10,
                    shadowOffsetX: 0,
                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
            },
            label: {
                formatter: '{b}: {d}%',
                fontSize: 11
            }
        }]
    });
}

// 年龄段分布柱状图
function initAgeChart(stats) {
    const chart = echarts.init(document.getElementById('ageChart'));
    const ageOrder = ['17及以下', '18-22', '23-30', '23及以上', '30—退休前', '退休'];
    const data = ageOrder.map(age => stats.age[age] || 0);
    
    chart.setOption({
        tooltip: { trigger: 'axis' },
        xAxis: {
            type: 'category',
            data: ageOrder,
            axisLabel: { interval: 0, rotate: 45, fontSize: 10 }
        },
        yAxis: { type: 'value' },
        series: [{
            data: data,
            type: 'bar',
            itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#667eea' },
                    { offset: 1, color: '#764ba2' }
                ])
            }
        }],
        grid: { bottom: 50, left: 50, right: 20, top: 20 }
    });
}

// 职业分布
function initJobChart(stats) {
    const chart = echarts.init(document.getElementById('jobChart'));
    const jobs = ['学生', '上班族', '自由职业者', '退休'];
    const data = jobs.map(job => stats.job[job] || 0);
    
    chart.setOption({
        tooltip: { trigger: 'axis' },
        xAxis: {
            type: 'category',
            data: jobs,
            axisLabel: { interval: 0, rotate: 45, fontSize: 11 }
        },
        yAxis: { type: 'value' },
        series: [{
            data: data,
            type: 'bar',
            itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#f093fb' },
                    { offset: 1, color: '#f5576c' }
                ])
            }
        }],
        grid: { bottom: 50, left: 50, right: 20, top: 20 }
    });
}

// ABCD选项统计折线图 - 显示所有18个问题
function initOptionsChart() {
    const chart = echarts.init(document.getElementById('optionsChart'));
    const stats = processFullData();
    
    // 获取所有问题和选项数据
    const questions = Object.keys(stats.questions).map(q => q.split('.')[1]); // 提取问题简称
    
    const optionA = questions.map((_, i) => Object.values(stats.questions)[i]['A']);
    const optionB = questions.map((_, i) => Object.values(stats.questions)[i]['B']);
    const optionC = questions.map((_, i) => Object.values(stats.questions)[i]['C']);
    const optionD = questions.map((_, i) => Object.values(stats.questions)[i]['D']);
    
    chart.setOption({
        tooltip: { 
            trigger: 'axis',
            formatter: function(params) {
                let result = params[0].axisValue + '<br/>';
                params.forEach(param => {
                    result += param.marker + param.seriesName + ': ' + param.value + '人<br/>';
                });
                return result;
            }
        },
        legend: {
            data: ['选项A', '选项B', '选项C', '选项D'],
            orient: 'bottom',
            textStyle: { fontSize: 10 }
        },
        xAxis: {
            type: 'category',
            data: questions,
            axisLabel: { 
                interval: 0, 
                rotate: 45,
                fontSize: 9
            },
            boundaryGap: true
        },
        yAxis: { 
            type: 'value',
            name: '人数',
            axisLabel: { fontSize: 10 }
        },
        series: [
            {
                name: '选项A',
                data: optionA,
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 3,
                itemStyle: { color: '#667eea' },
                areaStyle: { color: 'rgba(102, 126, 234, 0.15)' },
                lineStyle: { width: 2 }
            },
            {
                name: '选项B',
                data: optionB,
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 3,
                itemStyle: { color: '#f093fb' },
                areaStyle: { color: 'rgba(240, 147, 251, 0.15)' },
                lineStyle: { width: 2 }
            },
            {
                name: '选项C',
                data: optionC,
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 3,
                itemStyle: { color: '#4facfe' },
                areaStyle: { color: 'rgba(79, 172, 254, 0.15)' },
                lineStyle: { width: 2 }
            },
            {
                name: '选项D',
                data: optionD,
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 3,
                itemStyle: { color: '#fa709a' },
                areaStyle: { color: 'rgba(250, 112, 154, 0.15)' },
                lineStyle: { width: 2 }
            }
        ],
        grid: { 
            bottom: 80,
            left: 60,
            right: 20,
            top: 20
        }
    });
}

// 地理分布热力图 - 按市统计，使用散点图显示城市位置
function initMapChart(stats) {
    const chart = echarts.init(document.getElementById('mapChart'));
    
    // 城市坐标和数据 - [经度, 纬度, 问卷数]
    const cityCoordinates = {
        '南京市': [118.7969, 32.0603, stats.cityCount['南京市'] || 0],
        '苏州市': [120.5954, 31.2989, stats.cityCount['苏州市'] || 0],
        '无锡市': [120.3055, 31.4913, stats.cityCount['无锡市'] || 0],
        '徐州市': [117.1205, 34.2658, stats.cityCount['徐州市'] || 0],
        '淮安市': [119.0186, 32.6959, stats.cityCount['淮安市'] || 0],
        '淮南市': [116.8074, 32.6272, stats.cityCount['淮南市'] || 0],
        '连云港市': [119.1248, 34.6001, stats.cityCount['连云港市'] || 0],
        '南通市': [120.8954, 32.0011, stats.cityCount['南通市'] || 0],
        '镇江市': [119.4543, 32.1908, stats.cityCount['镇江市'] || 0],
        '杭州市': [120.1551, 30.2875, stats.cityCount['杭州市'] || 0],
        '合肥市': [117.2272, 31.8604, stats.cityCount['合肥市'] || 0],
        '亳州市': [115.7781, 32.8706, stats.cityCount['亳州市'] || 0],
        '郑州市': [113.6254, 34.7466, stats.cityCount['郑州市'] || 0],
        '广州市': [113.2644, 23.1291, stats.cityCount['广州市'] || 0],
        '深圳市': [114.0579, 22.5431, stats.cityCount['深圳市'] || 0],
        '东莞市': [113.7519, 23.0489, stats.cityCount['东莞市'] || 0],
        '江门市': [113.0626, 22.5811, stats.cityCount['江门市'] || 0],
        '昆明市': [102.7103, 24.8801, stats.cityCount['昆明市'] || 0],
        '丽江市': [100.2299, 26.8154, stats.cityCount['丽江市'] || 0],
        '柳州市': [109.4336, 24.3365, stats.cityCount['柳州市'] || 0],
        '北京市': [116.4074, 39.9042, stats.cityCount['北京市'] || 0],
        '上海市': [121.4737, 31.2304, stats.cityCount['上海市'] || 0],
        '晋中市': [112.7489, 37.8739, stats.cityCount['晋中市'] || 0]
    };
    
    // 转换为ECharts格式的数据
    const cityData = Object.entries(cityCoordinates)
        .filter(([_, [__, ___, value]]) => value > 0)
        .map(([name, [lng, lat, value]]) => ({
            name: name,
            value: [lng, lat, value]
        }))
        .sort((a, b) => b.value[2] - a.value[2]);
    
    // 获取最大值用于大小和颜色映射
    const maxValue = Math.max(...(cityData.map(d => d.value[2]).concat([1]))); // 避免空数据报错
    
    // 显示加载提示
    chart.showLoading({
        text: '地图加载中...',
        color: '#667eea',
        textColor: '#333',
        maskColor: 'rgba(255, 255, 255, 0.8)'
    });

    // ========== 核心修改：替换为GitHub可访问的地图数据源 ==========
    // 使用 GitHub 镜像的中国地图 GeoJSON（解决跨域问题）
    const mapJsonUrl = 'https://cdn.jsdelivr.net/gh/echarts-maps/echarts-china-maps@master/json/china.json';
    
    // 备用方案：如果CDN加载失败，使用ECharts内置简化地图
    fetch(mapJsonUrl)
        .then(response => {
            if (!response.ok) throw new Error('CDN加载失败');
            return response.json();
        })
        .then(chinaJson => {
            chart.hideLoading();
            echarts.registerMap('china', chinaJson);
            
            chart.setOption({
                tooltip: {
                    trigger: 'item',
                    formatter: function(params) {
                        if (params.componentSubType === 'scatter') {
                            const percentage = ((params.value[2] / 117) * 100).toFixed(1);
                            return params.name + '<br/>问卷数量: ' + params.value[2] + ' 份<br/>占比: ' + percentage + '%';
                        }
                        return params.name;
                    },
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    borderColor: '#667eea',
                    borderWidth: 1,
                    textStyle: {
                        color: '#333',
                        fontSize: 12
                    }
                },
                visualMap: {
                    min: 0,
                    max: maxValue,
                    text: ['多', '少'],
                    realtime: true,
                    calculable: true,
                    inRange: {
                        color: ['#e0f3f8', '#abd9e9', '#74add1', '#4575b4', '#313695']
                    },
                    textStyle: {
                        color: '#333'
                    },
                    left: 'left',
                    top: 'bottom'
                },
                geo: {
                    map: 'china',
                    roam: true,
                    scaleLimit: {
                        min: 0.8,
                        max: 3
                    },
                    itemStyle: {
                        areaColor: '#f3f3f3',
                        borderColor: '#999',
                        borderWidth: 0.5
                    },
                    emphasis: {
                        itemStyle: {
                            areaColor: '#e8e8e8'
                        }
                    }
                },
                series: [{
                    name: '问卷数量',
                    type: 'scatter',
                    coordinateSystem: 'geo',
                    data: cityData,
                    symbolSize: function(val) {
                        return Math.max(val[2] * 1.5, 8);
                    },
                    itemStyle: {
                        color: function(params) {
                            const value = params.value[2];
                            const ratio = value / maxValue;
                            if (ratio > 0.8) return '#313695';
                            if (ratio > 0.6) return '#4575b4';
                            if (ratio > 0.4) return '#74add1';
                            if (ratio > 0.2) return '#abd9e9';
                            return '#e0f3f8';
                        },
                        borderColor: '#fff',
                        borderWidth: 1,
                        shadowBlur: 10,
                        shadowColor: 'rgba(0, 0, 0, 0.3)'
                    },
                    label: {
                        show: true,
                        formatter: '{b}',
                        fontSize: 10,
                        color: '#333',
                        fontWeight: 'bold',
                        offset: [0, 15]
                    },
                    emphasis: {
                        itemStyle: {
                            color: '#ffd700',
                            borderColor: '#333',
                            borderWidth: 2,
                            shadowBlur: 15,
                            shadowColor: 'rgba(0, 0, 0, 0.5)'
                        },
                        label: {
                            show: true,
                            fontSize: 12,
                            fontWeight: 'bold'
                        }
                    },
                    animationDuration: 1000,
                    animationEasing: 'cubicOut'
                }]
            });
            
            // 添加动态效果 - 定时更新高亮
            let highlightIndex = 0;
            setInterval(() => {
                chart.dispatchAction({
                    type: 'downplay',
                    seriesIndex: 0,
                    dataIndex: highlightIndex
                });
                
                highlightIndex = (highlightIndex + 1) % cityData.length;
                
                chart.dispatchAction({
                    type: 'highlight',
                    seriesIndex: 0,
                    dataIndex: highlightIndex
                });
            }, 2000);
        })
        .catch(error => {
            console.error('地图加载失败:', error);
            chart.hideLoading();
            
            // 降级方案：不加载地图，直接显示城市列表
            chart.setOption({
                title: {
                    text: '城市问卷分布',
                    left: 'center',
                    top: 10,
                    textStyle: { fontSize: 16, color: '#333' }
                },
                tooltip: { trigger: 'item' },
                xAxis: {
                    type: 'category',
                    data: cityData.map(item => item.name),
                    axisLabel: { rotate: 45, fontSize: 10 }
                },
                yAxis: { type: 'value', name: '问卷数量' },
                series: [{
                    type: 'bar',
                    data: cityData.map(item => ({
                        name: item.name,
                        value: item.value[2]
                    })),
                    itemStyle: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                            { offset: 0, color: '#667eea' },
                            { offset: 1, color: '#764ba2' }
                        ])
                    }
                }],
                grid: { bottom: 80, left: 50, right: 20, top: 50 }
            });
        });
}

// 屏幕使用时长与年龄关联图表
function initScreenTimeChart() {
    const container = document.getElementById('screenTimeChart');
    console.log('screenTimeChart container:', container);
    console.log('container size:', container.offsetWidth, container.offsetHeight);
    
    const chart = echarts.init(container);
    
    // 年龄和屏幕使用时长的标签
    const ageLabels = ['17及以下', '18-22', '23-30', '30—退休前', '退休'];
    const screenTimeLabels = ['0-6小时', '8小时', '12-16小时', '16小时以上'];
    
    // 屏幕使用时长与年龄的关联数据（基于CSV统计）
    const screenTimeData = {
        '0-6小时': [1, 9, 4, 22, 1],      
        '8小时': [1, 25, 13, 11, 0],
        '12-16小时': [0, 23, 5, 0, 0],
        '16小时以上': [0, 0, 0, 0, 0]
    };
    
    // 为每个屏幕使用时长创建一条线
    const colors = ['#667eea', '#f093fb', '#4facfe', '#fa709a'];
    const series = screenTimeLabels.map((timeLabel, index) => {
        const data = screenTimeData[timeLabel] || [0, 0, 0, 0, 0];
        
        return {
            name: timeLabel,
            type: 'line',
            data: data,
            smooth: true,
            symbol: 'circle',
            symbolSize: 8,
            itemStyle: { color: colors[index] },
            lineStyle: { width: 2.5 },
            areaStyle: { color: colors[index] + '30' },
            emphasis: {
                itemStyle: {
                    borderColor: '#fff',
                    borderWidth: 2,
                    shadowBlur: 10,
                    shadowColor: 'rgba(0, 0, 0, 0.3)'
                }
            }
        };
    });
    
    chart.setOption({
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#667eea',
            textStyle: { color: '#333' },
            formatter: function(params) {
                let result = params[0].axisValue + '<br/>';
                params.forEach(param => {
                    result += param.marker + param.seriesName + ': ' + param.value + '人<br/>';
                });
                return result;
            }
        },
        legend: {
            data: screenTimeLabels,
            orient: 'bottom',
            textStyle: { fontSize: 12, color: '#333' }
        },
        xAxis: {
            type: 'category',
            data: ageLabels,
            axisLabel: { fontSize: 12, color: '#666' },
            axisLine: { lineStyle: { color: '#ddd' } }
        },
        yAxis: {
            type: 'value',
            name: '人数',
            axisLabel: { fontSize: 12, color: '#666' },
            axisLine: { lineStyle: { color: '#ddd' } },
            splitLine: { lineStyle: { color: '#eee' } }
        },
        series: series,
        grid: { left: 60, right: 20, top: 20, bottom: 80 }
    });
}
