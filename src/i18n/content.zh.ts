import type { Brand, Category, Product } from '../data/products'

/* Chinese translations for the catalog and company data. Everything is keyed
   by the Persian source so the Persian data stays the single source of truth. */

type LocalizedCategory = Pick<Category, 'name' | 'short' | 'tagline' | 'description'>

type LocalizedProduct = Pick<
  Product,
  'name' | 'subtitle' | 'origin' | 'summary' | 'specs' | 'compatibility' | 'features' | 'stock' | 'leadTime'
>

type LocalizedBrand = Pick<Brand, 'country' | 'focus' | 'note'>

export const zhCategories: Record<string, LocalizedCategory> = {
  braking: {
    name: '制动系统',
    short: '制动',
    tagline: '刹车盘、卡钳、刹车片、液压',
    description: '热匹配刹车盘、整体式卡钳与陶瓷刹车片配方，适应连续重载工况。',
  },
  engine: {
    name: '发动机与过滤',
    short: '发动机',
    tagline: '涡轮总成、正时套件、过滤系统',
    description: '与原厂匹配的旋转总成、正时系统与按工厂公差设计的过滤系统。',
  },
  suspension: {
    name: '悬挂与转向',
    short: '悬挂',
    tagline: '减震器、控制臂、转向机',
    description: '锻造与铸造悬挂件，经认证的弹簧刚度、强化衬套与调校几何。',
  },
  electrical: {
    name: '电气与传感器',
    short: '电气',
    tagline: 'ECU 传感器、喷油器、点火系统',
    description: '经标定的传感器与喷射设备，在试验台上验证公差，全程可追溯。',
  },
  cooling: {
    name: '冷却与热管理',
    short: '冷却',
    tagline: '散热器、中冷器、节温器',
    description: '铝制芯体与板翅式中冷器，经压力测试，适应持续热负荷。',
  },
  drivetrain: {
    name: '传动系统',
    short: '传动',
    tagline: '半轴、飞轮、离合器总成',
    description: '传动部件经热处理、动平衡并在发货前完成密封。',
  },
}

export const zhProducts: Record<string, LocalizedProduct> = {
  'caliper-front-maxima-41001-2y500': {
    name: '马克西玛前刹车卡钳',
    subtitle: 'TAYOMEI · 台湾 · 导向销式',
    origin: '台湾',
    summary:
      '导向销式前刹车卡钳，带橡胶防尘套；铸件本体，金属原色表面。台湾 TAYOMEI 制造，附原厂纸箱与标签，零件号 41001-2Y500。',
    specs: [
      { label: '类型', value: '导向销式浮动卡钳' },
      { label: '轴位', value: '前轴' },
      { label: '零件号', value: '41001-2Y500' },
      { label: '制造商', value: 'TAYOMEI' },
      { label: '产地', value: '台湾' },
      { label: '包装', value: '原厂纸箱附标签' },
    ],
    compatibility: [
      { model: '日产 马克西玛 / 风度', years: '—', notes: '前轴 · 最终适配请用 VIN 确认' },
    ],
    features: ['导向销带橡胶防尘套', '纸箱附制造商标签与零件号', '价格与库存请询价'],
    stock: '库存请询价',
    leadTime: '请询价',
  },
  'blower-motor-pickup-27220-8m500': {
    name: '皮卡暖风/空调鼓风机电机',
    subtitle: '日产 Frontier 带空调 · 2001–2004',
    origin: '台湾',
    summary:
      '皮卡暖风与空调鼓风机电机，多叶片塑料风轮、黑色金属外壳，带已安装的电源插头。按制造商标签适用于 2001 至 2004 年带空调的日产皮卡。',
    specs: [
      { label: '类型', value: '鼓风机（暖风/空调电机）' },
      { label: '零件号', value: '27220-8M500' },
      { label: '制造商编号', value: 'TIY-40049' },
      { label: '风轮', value: '多叶片塑料' },
      { label: '产地', value: '台湾' },
      { label: '包装', value: '原厂纸箱' },
    ],
    compatibility: [
      { model: '日产 Frontier 皮卡（带空调）', years: '2001 – 2004', notes: '依据制造商标签：FOR NS FRNTR W/AC 01-04' },
    ],
    features: ['塑料风轮与金属外壳', '电机带电源插头', '价格与库存请询价'],
    stock: '库存请询价',
    leadTime: '请询价',
  },
  'ceramic-composite-brake-disc-380': {
    name: '陶瓷复合刹车盘',
    subtitle: '380 × 34 毫米 · 打孔划线',
    origin: '德国',
    summary:
      '碳陶复合刹车盘，适用于重载工况——既要求抗热衰退，又要减轻簧下质量。摩擦环铸造在铝合金盘毂外圈，端面跳动公差加工至 0.02 毫米，出厂前完成动平衡。',
    specs: [
      { label: '直径', value: '380 毫米' },
      { label: '厚度', value: '34 毫米（最小 32）' },
      { label: '结构', value: '碳陶复合，铝合金盘毂' },
      { label: '重量', value: '单盘 7.4 公斤' },
      { label: '工作温度', value: '最高 900 °C' },
      { label: '标准', value: 'ECE R90、TÜV' },
      { label: '保修', value: '36 个月或 120,000 公里' },
      { label: '产地', value: '德国斯图加特' },
    ],
    compatibility: [
      { model: '奥迪 Q7 / SQ7 (4M)', years: '2016 – 2024', notes: '前轴，380 毫米版本' },
      { model: '保时捷卡宴 (PO536)', years: '2018 – 2023', notes: '需 20 英寸以上轮毂' },
      { model: '大众途锐 CR', years: '2018 – 2025', notes: '原厂 380 毫米制动车型' },
    ],
    features: [
      '高负荷下连续 40 次制动无衰退',
      '簧下质量比铸铁版本减轻 47%',
      '附带匹配刹车片与安装附件',
    ],
    stock: '现货 · 42 件',
    leadTime: '24 小时内发货',
  },
  'monobloc-caliper-6-piston': {
    name: '整体式刹车卡钳',
    subtitle: '六活塞 · 径向安装',
    origin: '德国',
    summary:
      '航空级铝合金锻造整体式卡钳。活塞直径按阶梯布置，使刹车片在持续热负荷下的磨损保持均匀。',
    specs: [
      { label: '活塞', value: '6 个 · 阶梯 30/34/38 毫米' },
      { label: '适配盘径', value: '365 – 390 毫米' },
      { label: '结构', value: '整体锻造铝合金' },
      { label: '重量', value: '3.9 公斤' },
      { label: '表面', value: '石墨色硬质阳极氧化' },
      { label: '标准', value: 'ECE R90' },
      { label: '保修', value: '24 个月' },
      { label: '产地', value: '德国斯图加特' },
    ],
    compatibility: [
      { model: '奥迪 A6 / A7 (C7, C8)', years: '2011 – 至今', notes: '需 380 毫米刹车盘' },
      { model: '保时捷 Macan', years: '2014 – 至今', notes: '附转接套件' },
      { model: '大众途锐 CR', years: '2018 – 至今', notes: '原厂安装位' },
    ],
    features: ['阶梯活塞，刹车片磨损更均匀', '不锈钢放气螺钉与隔热护板', '维修包作为常备库存'],
    stock: '现货 · 18 件',
    leadTime: '24 小时内发货',
  },
  'turbocharger-assembly-20-tdi': {
    name: '涡轮增压器总成',
    subtitle: '2.0 TDI · 可变截面',
    origin: '德国',
    summary:
      '可变截面涡轮增压器总成，在 Schenck 设备上完成动平衡，并在出厂前对全工况图谱做流量测试。随附真空执行器、密封垫与机油管。',
    specs: [
      { label: '适配', value: '2.0 TDI EA288' },
      { label: '类型', value: 'VGT，水冷' },
      { label: '增压', value: '最高 1.8 bar' },
      { label: '重量', value: '9.2 公斤' },
      { label: '动平衡', value: '残余量低于 0.4 g·mm' },
      { label: '标准', value: 'IATF 16949' },
      { label: '保修', value: '24 个月' },
      { label: '产地', value: '德国巴伐利亚' },
    ],
    compatibility: [
      { model: '大众帕萨特 B8 2.0 TDI', years: '2014 – 2020', notes: 'CUAA / DFCA 发动机' },
      { model: '斯柯达速派 III', years: '2015 – 2023', notes: '直接替换' },
      { model: '奥迪 A4 B9 2.0 TDI', years: '2015 – 2023', notes: '需软件匹配' },
    ],
    features: ['真空执行器按流量报告校准', '随附完整密封垫与机油管套件', '车队客户可享旧件回收抵扣'],
    stock: '现货 · 9 件',
    leadTime: '48 小时内发货',
  },
  'timing-chain-kit-ea888': {
    name: '正时链条套装',
    subtitle: 'EA888 第三代 · 全套',
    origin: '德国',
    summary:
      '完整正时系统：链条、张紧器、导轨与链轮作为一套匹配件更换，使各磨损面同步更新。每条链条均经预拉伸与载荷测试。',
    specs: [
      { label: '适配', value: '1.8 / 2.0 TSI EA888 第三代' },
      { label: '套件内容', value: '链条、张紧器、3 条导轨、2 个链轮' },
      { label: '链条类型', value: '单排，预拉伸' },
      { label: '拉伸测试', value: '18 kN' },
      { label: '标准', value: 'IATF 16949' },
      { label: '保修', value: '24 个月' },
      { label: '产地', value: '德国巴伐利亚' },
    ],
    compatibility: [
      { model: '高尔夫 VII GTI', years: '2013 – 2020', notes: 'CHHB / DKFA' },
      { model: '奥迪 S3 8V', years: '2013 – 2020', notes: 'CJXC / DJHA' },
      { model: '西雅特 Leon Cupra 5F', years: '2014 – 2020', notes: 'CJXC' },
    ],
    features: ['磨损面作为一套同步更换', '随附更新版张紧器', '六种语言的螺栓扭矩卡'],
    stock: '现货 · 64 套',
    leadTime: '24 小时内发货',
  },
  'coilover-suspension-kit-55': {
    name: '绞牙避震套装',
    subtitle: '55 毫米 · 高度与阻尼可调',
    origin: '意大利',
    summary:
      '公路与赛道两用绞牙套装，单筒阻尼、可调弹簧座与经过验证的阻尼曲线。每套均提供四轮配重与定位目标值。',
    specs: [
      { label: '筒身', value: '55 毫米单筒，镀锌' },
      { label: '调节', value: '回弹 16 段' },
      { label: '弹簧刚度', value: '前 70 N/mm · 后 55 N/mm' },
      { label: '降低范围', value: '25 – 70 毫米' },
      { label: '重量', value: '整套 21.4 公斤' },
      { label: '标准', value: 'TÜV 零部件认证' },
      { label: '保修', value: '24 个月' },
      { label: '产地', value: '意大利都灵' },
    ],
    compatibility: [
      { model: '宝马 3 系 G20', years: '2019 – 至今', notes: '不含 xDrive' },
      { model: '宝马 4 系 G22', years: '2020 – 至今', notes: '不含 xDrive' },
      { model: '丰田 Supra A90', years: '2019 – 至今', notes: '需转接套件' },
    ],
    features: ['每根轴的阻尼曲线均经台架验证', '阳极氧化铝弹簧座', '可维修——减震器可整套翻新'],
    stock: '现货 · 12 套',
    leadTime: '72 小时内发货',
  },
  'forged-control-arm-set': {
    name: '锻造控制臂套装',
    subtitle: '前轴 · 强化衬套',
    origin: '意大利',
    summary:
      '锻造铝合金控制臂，配强化衬套，适合载荷更高的车队。几何结构与原厂安装点完全一致——无需任何改动。',
    specs: [
      { label: '材质', value: '6082-T6 锻造铝' },
      { label: '套装内容', value: '2 根上臂、2 根下臂' },
      { label: '衬套', value: '75 Shore A 聚氨酯' },
      { label: '减重', value: '每轴 3.1 公斤' },
      { label: '标准', value: 'TÜV 零部件认证' },
      { label: '保修', value: '36 个月' },
      { label: '产地', value: '意大利都灵' },
    ],
    compatibility: [
      { model: '梅赛德斯 Sprinter 907', years: '2018 – 至今', notes: '所有轴距' },
      { model: '大众 Crafter II', years: '2017 – 至今', notes: '所有轴距' },
      { model: 'MAN TGE', years: '2017 – 至今', notes: '所有轴距' },
    ],
    features: ['直接安装，无需调整几何', '双道防腐涂层', '衬套可单独作为维修件供应'],
    stock: '现货 · 26 套',
    leadTime: '48 小时内发货',
  },
  'common-rail-injector-set': {
    name: '共轨喷油器套装',
    subtitle: '四支装 · 台架匹配',
    origin: '日本',
    summary:
      '四支共轨喷油器，全工况流量差小于 1%。每支均在试验台上单独测试，并带有专属标定代码。',
    specs: [
      { label: '数量', value: '4 支喷油器' },
      { label: '流量差', value: '组内 ≤ 1%' },
      { label: '共轨压力', value: '最高 2,200 bar' },
      { label: '测试规程', value: '全图谱台架测试' },
      { label: '标准', value: 'IATF 16949' },
      { label: '保修', value: '24 个月' },
      { label: '产地', value: '日本名古屋' },
    ],
    compatibility: [
      { model: '丰田 Hilux 2.4 D-4D', years: '2015 – 至今', notes: '1GD-FTV' },
      { model: '丰田兰德酷路泽 2.8', years: '2015 – 至今', notes: '1GD-FTV' },
      { model: '日野 300 系列', years: '2016 – 至今', notes: 'N04C' },
    ],
    features: ['每支喷油器独立标定代码', '附密封件与铜垫', '旧件回收可抵扣'],
    stock: '现货 · 21 套',
    leadTime: '24 小时内发货',
  },
  'ecu-sensor-pack': {
    name: 'ECU 传感器套装',
    subtitle: '八通道 · 原厂标定',
    origin: '日本',
    summary:
      '诊断中最常更换的八个传感器组合：MAP、MAF、曲轴、凸轮轴、爆震、冷却液、进气温度与氧传感器。每支均按原厂输出曲线标定。',
    specs: [
      { label: '内容', value: '8 个传感器 + 线束卡扣' },
      { label: '输出公差', value: '± 1.5%' },
      { label: '接口', value: '防水，兼容原厂' },
      { label: '工作范围', value: '-40 至 +150 °C' },
      { label: '标准', value: 'IATF 16949' },
      { label: '保修', value: '24 个月' },
      { label: '产地', value: '日本名古屋' },
    ],
    compatibility: [
      { model: 'VAG MQB 平台', years: '2012 – 至今', notes: '汽油与柴油' },
      { model: '丰田 TNGA 平台', years: '2015 – 至今', notes: '汽油与混动' },
      { model: '现代 / 起亚 GDI', years: '2011 – 至今', notes: '汽油' },
    ],
    features: ['独立序列号便于追溯', '原厂接口防水，无需转接', '修理厂 5 套起享套装价'],
    stock: '现货 · 88 套',
    leadTime: '24 小时内发货',
  },
  'aluminium-radiator-42': {
    name: '全铝散热器',
    subtitle: '42 毫米芯体 · 钎焊',
    origin: '德国',
    summary:
      '全铝钎焊散热器，42 毫米芯体，适合持续重载运行的车辆。每台均经 2.5 bar 压力测试，出厂前做流量测试。',
    specs: [
      { label: '芯体', value: '42 毫米，双排钎焊' },
      { label: '水室', value: '冲压铝' },
      { label: '测试压力', value: '2.5 bar' },
      { label: '重量', value: '8.6 公斤' },
      { label: '冷却液容量', value: '6.4 升' },
      { label: '标准', value: 'ECE R90' },
      { label: '保修', value: '36 个月' },
      { label: '产地', value: '德国汉堡' },
    ],
    compatibility: [
      { model: '梅赛德斯 Sprinter 906', years: '2006 – 2018', notes: '全部发动机' },
      { model: '大众 Crafter I', years: '2006 – 2016', notes: '全部发动机' },
      { model: '依维柯 Daily VI', years: '2011 – 2019', notes: '附转接支架' },
    ],
    features: ['每台均做压力与流量测试', '侧边加强通道抗振动', '原厂安装点完整保留'],
    stock: '现货 · 15 件',
    leadTime: '48 小时内发货',
  },
  'bar-and-plate-intercooler': {
    name: '板翅式中冷器',
    subtitle: '600 × 300 × 76 毫米',
    origin: '德国',
    summary:
      '板翅式增压空气冷却器，76 毫米芯体，适用于改装与重载工况。铸造铝端箱采用 TIG 焊接，并经 4 bar 压力测试。',
    specs: [
      { label: '芯体尺寸', value: '600 × 300 × 76 毫米' },
      { label: '结构', value: '板翅式，TIG 焊接' },
      { label: '测试压力', value: '4 bar' },
      { label: '压降', value: '400 马力时低于 0.12 bar' },
      { label: '重量', value: '11.2 公斤' },
      { label: '保修', value: '24 个月' },
      { label: '产地', value: '德国汉堡' },
    ],
    compatibility: [
      { model: '通用 · 2.5 英寸接口', years: '—', notes: '需自制支架' },
      { model: '宝马 N55 / B58', years: '2010 – 至今', notes: '配 HK-IC-AD 转接套件' },
      { model: 'VAG EA888', years: '2008 – 至今', notes: '配 HK-IC-VAG 转接套件' },
    ],
    features: ['铸造端箱，内部通道平滑', '4 bar 测试并附测试报告', '常见平台可选安装套件'],
    stock: '现货 · 11 件',
    leadTime: '48 小时内发货',
  },
  'cv-axle-assembly': {
    name: '等速万向节半轴总成',
    subtitle: '前左 / 前右 · 动平衡',
    origin: '日本',
    summary: '完整半轴总成，热处理万向节、耐热防尘套与动平衡轴身。开箱即装，随附全新卡箍。',
    specs: [
      { label: '轴身', value: '直径 33 毫米，感应淬火' },
      { label: '万向节', value: '热处理铬钢' },
      { label: '防尘套材质', value: '耐热 TPE' },
      { label: '动平衡', value: '残余量低于 8 g·cm' },
      { label: '标准', value: 'IATF 16949' },
      { label: '保修', value: '36 个月或 100,000 公里' },
      { label: '产地', value: '日本大阪' },
    ],
    compatibility: [
      { model: '丰田 Hilux VIII', years: '2015 – 至今', notes: '前轴，四驱' },
      { model: '丰田 Fortuner', years: '2015 – 至今', notes: '前轴，四驱' },
      { model: '五十铃 D-Max II', years: '2012 – 2020', notes: '前轴，四驱' },
    ],
    features: ['润滑脂与卡箍已预装', '工作转速下完成动平衡', '从锻造到装配的批次追溯'],
    stock: '现货 · 34 件',
    leadTime: '24 小时内发货',
  },
  'dual-mass-flywheel': {
    name: '双质量飞轮',
    subtitle: '含离合器套装 · 动平衡',
    origin: '日本',
    summary:
      '双质量飞轮与完整离合器套装匹配并整体动平衡，使动力总成作为一个经验证的单元安装。适合车队大修计划。',
    specs: [
      { label: '直径', value: '240 毫米' },
      { label: '套装内容', value: '飞轮、离合器、分离轴承' },
      { label: '动平衡', value: '残余量低于 6 g·cm' },
      { label: '扭矩容量', value: '420 N·m' },
      { label: '标准', value: 'IATF 16949' },
      { label: '保修', value: '36 个月' },
      { label: '产地', value: '日本大阪' },
    ],
    compatibility: [
      { model: '梅赛德斯 Sprinter 907', years: '2018 – 至今', notes: '2.0 / 2.1 柴油' },
      { model: '大众 Crafter II', years: '2017 – 至今', notes: '2.0 TDI' },
      { model: 'MAN TGE', years: '2017 – 至今', notes: '2.0 TDI' },
    ],
    features: ['整套作为单元动平衡', '随附对中工具', '旧件可抵扣下次订单'],
    stock: '现货 · 19 套',
    leadTime: '48 小时内发货',
  },
}

export const zhBrands: Record<string, LocalizedBrand> = {
  'VERTEX PART': {
    country: '中国',
    focus: '刹车片与离合器风扇',
    note: '伊朗独家代理；全套刹车片与离合器风扇，提供保修与质保。',
  },
  'Cherry Gasket': {
    country: '中国',
    focus: '发动机密封垫',
    note: '缸垫与发动机密封套件；中国车与合资车配件市场的常用品牌。',
  },
  GMB: {
    country: '日本',
    focus: '水泵与传动轴',
    note: '日本产水泵、传动轴与轴承；在重负荷保养中经得起考验。',
  },
  LKT: {
    country: '中国',
    focus: '发动机零件',
    note: '公差受控的发动机零件，适配伊朗市场的中国车与合资车型。',
  },
  SECO: {
    country: '中国',
    focus: '易损件与保养件',
    note: '易损件与定期保养件，为代理网络提供稳定供货量。',
  },
  IZUMI: {
    country: '日本',
    focus: '发动机零件',
    note: '日本制造发动机零件，原厂包装，整批可追溯。',
  },
  RIK: {
    country: '日本',
    focus: '活塞环',
    note: '耐热涂层活塞环组，适合发动机大修。',
  },
  DAIKIN: {
    country: '日本',
    focus: '离合器套件',
    note: '离合器与压盘套件，结合平顺，在城市拥堵中耐用。',
  },
  Valeo: {
    country: '法国',
    focus: '离合器、雨刮与照明',
    note: '离合器总成、雨刮与照明系统；全球装配线供应商。',
  },
  ART: {
    country: '—',
    focus: '垫片与密封',
    note: '公差受控的垫片与密封套件；发动机保养高频件。',
  },
  TEXTAR: {
    country: '德国',
    focus: '刹车片与刹车盘',
    note: '刹车片与刹车盘，经测试的摩擦配方，城市路况制动更可靠。',
  },
  SKF: {
    country: '瑞典',
    focus: '轴承与轮毂',
    note: '轴承、轮毂与惰轮；高里程下最先磨损的部件之一。',
  },
  MITSUBISHI: {
    country: '日本',
    focus: '原厂件与发动机总成',
    note: '原厂件与发动机总成，技术编号清晰，可按车架号匹配。',
  },
  NPR: {
    country: '日本',
    focus: '活塞环',
    note: '工厂公差活塞环；发动机大修的标准选择。',
  },
  TAIHO: {
    country: '日本',
    focus: '发动机轴瓦',
    note: '三金属合金轴瓦，应对高负荷与苛刻润滑。',
  },
  NDC: {
    country: '日本',
    focus: '发动机轴瓦',
    note: '发动机轴瓦与标准衬套，用于精准曲轴修复。',
  },
  'MK Kashiyama': {
    country: '日本',
    focus: '垫片与气门室盖垫',
    note: '缸垫与气门室盖垫，高温下密封持久。',
  },
  Seiken: {
    country: '日本',
    focus: '油封与密封',
    note: '油封、O 形圈与发动机密封件；渗漏往往从这些地方开始。',
  },
  NTN: {
    country: '日本',
    focus: '轴承与惰轮',
    note: '经耐久测试的轴承与惰轮；全球装配线供应商。',
  },
  Koyo: {
    country: '日本',
    focus: '轴承与轮毂',
    note: '高承载日本轴承；更换轮毂的可靠选择。',
  },
  Nachi: {
    country: '日本',
    focus: '轴承与液压',
    note: '工厂公差轴承与液压总成，适合重负荷保养。',
  },
  '555': {
    country: '日本',
    focus: '悬挂与转向',
    note: '球头、控制臂与转向件；在颠簸路况下最先磨损的部件。',
  },
  'DAE Systems': {
    country: '—',
    focus: '发动机与电气件',
    note: '发动机与电气总成，面向修理厂网络的高性价比选择。',
  },
  'TKD Parts': {
    country: '—',
    focus: '机油泵与发动机零件',
    note: '机油泵与发动机零件，每批货均做质量管控。',
  },
  Mazda: {
    country: '日本',
    focus: '原厂件',
    note: '马自达原厂件，技术编号清晰，可按车架号匹配。',
  },
  Fownix: {
    country: '中国',
    focus: '车身与发动机件',
    note: '伊朗市场 Fownix 车型配件；直接从生产线供货。',
  },
  Cara: {
    country: '—',
    focus: '易损件',
    note: '中国车与合资车型的易损件与定期保养件。',
  },
  'Pars Khodro': {
    country: '伊朗',
    focus: '整车与原厂件',
    note: 'Pars Khodro 车型及其共享平台的配件。',
  },
  ZXAuto: {
    country: '中国',
    focus: '车身与发动机零件',
    note: '众泰（ZXAuto）车型的车身与发动机零件；工厂直供。',
  },
  Lamari: {
    country: '伊朗',
    focus: '原厂件',
    note: '拉马里（Lamari）原厂件及其与伊朗市场中国车型共享的平台。',
  },
  Respect: {
    country: '伊朗',
    focus: '车身与发动机零件',
    note: '瑞斯佩克特（Respect）车身、发动机与易损件；中国直供，保证正品。',
  },
  Bahman: {
    country: '伊朗',
    focus: '原厂件',
    note: '巴哈曼（Bahman）车型的原厂件及共享平台配件。',
  },
  'Great Wall': {
    country: '中国',
    focus: '皮卡与SUV',
    note: '长城汽车配件；伊朗市场的皮卡与SUV，编号清晰。',
  },
  Dignity: {
    country: '伊朗',
    focus: '车身与发动机零件',
    note: '迪格尼提（Dignity）配件；伊朗市场最早的进口商之一。',
  },
  Fidelity: {
    country: '伊朗',
    focus: '车身与发动机零件',
    note: '菲德利提（Fidelity）及其共享平台配件；中国直供，常备库存。',
  },
  Capra: {
    country: '伊朗',
    focus: '保养件',
    note: '卡普拉（Capra）配件；从常用保养件到车身件。',
  },
  Changan: {
    country: '中国',
    focus: '发动机与车身零件',
    note: '长安汽车配件；伊朗市场的轿车与SUV。',
  },
  Toyota: {
    country: '日本',
    focus: '发动机与保养件',
    note: '丰田配件；进口车与车队的常用保养件。',
  },
  Haima: {
    country: '中国',
    focus: '发动机与车身零件',
    note: '海马配件；涵盖伊朗市场各车型的发动机、底盘与车身件。',
  },
  Chery: {
    country: '中国',
    focus: '发动机与底盘零件',
    note: '奇瑞配件；瑞虎与艾瑞泽系列的保养与发动机件。',
  },
  JAC: {
    country: '中国',
    focus: '发动机与传动零件',
    note: '江淮配件；皮卡与SUV的发动机、变速箱与底盘件。',
  },
  KMC: {
    country: '伊朗',
    focus: '组装车型与配件',
    note: '克尔曼汽车配件；本地组装车型的定期保养与车身件。',
  },
  Haval: {
    country: '中国',
    focus: 'SUV 配件',
    note: '哈弗配件；该品牌SUV的发动机与悬挂件。',
  },
  'رستاپژوه': {
    country: '伊朗',
    focus: '配件供应与分销',
    note: '伊朗本土配件供应与分销品牌；易损件与定期保养件。',
  },
}

export const zhCompany = {
  name: '塔扎里',
  latin: 'TAZARI TRADING',
  legal: '塔扎里贸易公司',
  founded: '1974',
  phone: '+98 21 8844 2002',
  phoneHref: 'tel:+982188442002',
  email: 'info@tazari-trading.ir',
  address: '德黑兰，Mirdamad 大街，Madar 广场，Negin 大厦 6 层，35 单元',
  hours: '周六至周三 · 9:00 – 18:00',
}

export const zhBranches = [
  { name: '总店', address: 'Amirkabir 街，Kashani 商厦，三层，341 号' },
  { name: '第二分店', address: 'Amirkabir 街，Sepehr 商厦，F348 号' },
  { name: '第三分店', address: 'Amirkabir 街，Sepehr 商厦，F227 号' },
  { name: '第四分店', address: 'Amirkabir 街，Sepehr 商厦，F221 号' },
]

export const zhCoverage = [
  '马自达（轿车与皮卡）',
  'Cara',
  'Capra（新老款）',
  'Wingle',
  'Pickup',
  'Maxima',
  'Fidelity（新老款）',
  'Dignity Prime',
  'Dignity Prestige',
  'Respect',
  'Lamari',
  'Klot',
]
