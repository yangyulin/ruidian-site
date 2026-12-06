// All copy and product data for both languages. Draft: names, figures and captions follow
// Ruidian's 2025 company deck and wait for their sign-off. Photos are the deck's embedded
// originals (src/assets/photos), placeholders until Ruidian sends camera originals.
export type Lang = 'zh' | 'en';
export const langs: Lang[] = ['zh', 'en'];
export type L = Record<Lang, string>;

export const company = {
  name: { zh: '睿点视觉', en: 'Ruidian Vision' } as L,
  legal: { zh: '苏州市睿点视觉科技有限公司', en: 'Suzhou Ruidian Vision Technology Co., Ltd' } as L,
  founded: 2023,
  phone: '186 6235 5258',
  email: 'juki0512@163.com',
  contact: { zh: '何先生', en: 'Mr. He' } as L,
  address: {
    zh: '苏州工业园区翔浦路 15 号 华鼎产业园 5 幢 4 楼',
    en: 'Floor 4, Building 5, Huading Industrial Park, 15 Xiangpu Road, Suzhou Industrial Park',
  } as L,
  map: 'https://uri.amap.com/search?keyword=%E8%8B%8F%E5%B7%9E%E5%B7%A5%E4%B8%9A%E5%9B%AD%E5%8C%BA%E7%BF%94%E6%B5%A6%E8%B7%AF15%E5%8F%B7',
};
export const tel = `tel:+86${company.phone.replace(/\s/g, '')}`;

export const nav: { path: string; label: L }[] = [
  { path: 'boards/', label: { zh: '标定板', en: 'Boards' } },
  { path: 'targets/', label: { zh: '三维靶标', en: '3D targets' } },
  { path: 'rooms/', label: { zh: '标定间', en: 'Calibration rooms' } },
  { path: 'about/', label: { zh: '关于我们', en: 'About' } },
  { path: 'examples/', label: { zh: '标定示例', en: 'Calibration examples' } },
  { path: 'contact/', label: { zh: '联系我们', en: 'Contact' } },
];

export interface Item { img: string; name: L; note?: L }
export interface Group { id: string; title: L; intro?: L; items: Item[] }
const n = (zh: string, en: string): L => ({ zh, en });

// Flat boards by material, as on deck pages 5 and 6, finest stated accuracy first.
export interface Family { id: string; img: string; name: L; acc: number; light: L; note?: L }
export const families: Family[] = [
  { id: 'mask-glass', img: 'mask-glass', acc: 0.001, name: n('玻璃掩膜板', 'Photomask glass'), light: n('透射', 'Backlit') },
  { id: 'film-trans', img: 'film-trans', acc: 0.005, name: n('高精度透射菲林', 'Transmissive film'), light: n('透射', 'Backlit'), note: n('厚 0.18 mm', '0.18 mm thick') },
  { id: 'film-glass', img: 'film-glass', acc: 0.008, name: n('菲林贴合玻璃', 'Film on glass'), light: n('透射', 'Backlit'), note: n('漫反射款精度 0.01 mm', 'Diffuse version 0.01 mm') },
  { id: 'film-diffuse', img: 'film-diffuse', acc: 0.01, name: n('高精度漫反射菲林', 'Diffuse film'), light: n('漫反射', 'Diffuse'), note: n('厚 0.2 mm', '0.2 mm thick') },
  { id: 'ceramic', img: 'ceramic', acc: 0.01, name: n('陶瓷', 'Ceramic'), light: n('漫反射', 'Diffuse') },
  { id: 'alu-glass', img: 'alu-glass', acc: 0.01, name: n('航空铝贴合玻璃', 'Glass on aviation aluminium'), light: n('漫反射', 'Diffuse'), note: n('超平玻璃基材', 'Flat glass substrate') },
  { id: 'alumina', img: 'alumina', acc: 0.01, name: n('氧化铝', 'Anodised aluminium'), light: n('漫反射', 'Diffuse') },
  { id: 'acrylic-alu', img: 'acrylic-alu', acc: 0.01, name: n('亚克力贴合氧化铝', 'Acrylic on anodised aluminium'), light: n('漫反射', 'Diffuse') },
  { id: 'honeycomb', img: 'honeycomb', acc: 0.01, name: n('蜂窝铝', 'Honeycomb aluminium'), light: n('漫反射', 'Diffuse') },
  { id: 'nir', img: 'nir-chess', acc: 0.01, name: n('近红外相机标定板', 'Near-infrared board'), light: n('近红外', 'Near infrared') },
  { id: 'thermal', img: 'thermal', acc: 0.01, name: n('热红外标定板', 'Thermal infrared board'), light: n('热红外', 'Thermal infrared') },
];

export const boardGroups: Group[] = [
  { id: 'other', title: n('其他图案与背光板', 'Other patterns and backlit boards'),
    intro: n('深水机器人、AGV、轨道、背光源用板，ISO 12233 图卡，ArUco 码板，标定布等，按图制作。',
             'Boards for underwater robots, AGVs and rail, backlit boards, ISO 12233 charts, ArUco boards and calibration cloth, made to your drawing.'),
    items: [
      { img: 'backlit-red', name: n('红色背光圆点板', 'Red backlit dot board') },
      { img: 'backlit-blue', name: n('蓝色背光圆点板', 'Blue backlit dot board') },
      { img: 'backlight', name: n('背光源', 'Backlight panel') },
      { img: 'iso12233', name: n('ISO 12233 解析力图卡', 'ISO 12233 resolution chart') },
      { img: 'chess-coded', name: n('带编码标记的棋盘格', 'Chessboard with coded markers') },
      { img: 'chess-yellow', name: n('黄黑棋盘格', 'Yellow and black chessboard') },
      { img: 'chess-plain', name: n('棋盘格', 'Chessboard') },
      { img: 'dots-large', name: n('大圆点板', 'Large-dot board') },
      { img: 'coded-blocks', name: n('编码块靶标', 'Coded block target') },
      { img: 'tag-strip', name: n('长条码板', 'Long tag board') },
      { img: 'dot-strip', name: n('长条圆点板', 'Long dot board') },
      { img: 'square-target', name: n('同心方框靶标', 'Concentric square target') },
      { img: 'glass-disc', name: n('玻璃圆片', 'Glass disc') },
    ] },
  { id: 'smt', title: n('SMT 与非标自动化', 'SMT and automation'),
    intro: n('CPK 校正块、校准治具、光源校正，精度 0.01 mm。', 'CPK blocks, calibration fixtures and light calibration, 0.01 mm.'),
    items: [
      { img: 'cpk-ring', name: n('贴片机 CPK 校正块', 'Mounter CPK block'), note: n('0.01 mm', '0.01 mm') },
      { img: 'cpk-qfp', name: n('贴片机 CPK 校正块，QFP', 'Mounter CPK block, QFP'), note: n('0.01 mm', '0.01 mm') },
      { img: 'cpk-disc', name: n('贴片机 CPK 校正块，圆标', 'Mounter CPK block, round mark'), note: n('0.01 mm', '0.01 mm') },
      { img: 'cpk-grey', name: n('贴片机 CPK 校正块，灰度', 'Mounter CPK block, grey'), note: n('0.01 mm', '0.01 mm') },
      { img: 'cpk-dots', name: n('贴片机 CPK 圆点板', 'Mounter CPK dot plate'), note: n('0.01 mm', '0.01 mm') },
      { img: 'aoi-fixture', name: n('3D 相机、AOI、SPI 校准治具', '3D camera, AOI and SPI fixture'), note: n('0.01 mm', '0.01 mm') },
      { img: 'aoi-steps', name: n('高度台阶块', 'Height step block'), note: n('SUF CLE < 0.8 mm', 'SUF CLE < 0.8 mm') },
      { img: 'aoi-grid', name: n('细网格校正板', 'Fine grid plate'), note: n('0.01 mm', '0.01 mm') },
      { img: 'colour-chart', name: n('光源颜色校正色卡', 'Light colour chart') },
    ] },
  { id: 'stands', title: n('支架类标定板', 'Boards on stands'),
    intro: n('漫反射，精度 0.01 mm。三脚架、落地架、带轮底座。', 'Diffuse, 0.01 mm. Tripods, floor stands and wheeled bases.'),
    items: [
      { img: 'stand-tripod', name: n('三脚架棋盘格', 'Chessboard on tripod') },
      { img: 'stand-floor', name: n('落地架棋盘格', 'Chessboard on floor stand') },
      { img: 'stand-diamond', name: n('菱形安装棋盘格', 'Diamond-mounted chessboard') },
      { img: 'stand-tall', name: n('高位单格板', 'High single-square board') },
      { img: 'stand-tilt', name: n('可倾斜圆点板', 'Tilting dot board') },
      { img: 'stand-wheel', name: n('带轮底座棋盘格', 'Chessboard on wheeled base') },
    ] },
];

export const targetGroups: Group[] = [
  { id: 'corner', title: n('三面角靶标', 'Three-plane corners'),
    intro: n('三块板互相垂直，一张图里有三个方向。', 'Three panels at right angles: three directions in one image.'),
    items: [
      { img: 'corner-b', name: n('AprilGrid 三面角', 'AprilGrid corner') },
      { img: 'corner-a', name: n('AprilGrid 三面角，大号', 'AprilGrid corner, large') },
      { img: 'corner-chess', name: n('棋盘格三面角', 'Chessboard corner') },
      { img: 'corner-white', name: n('白底棋盘格三面角', 'Chessboard corner on white') },
      { img: 'corner-bench', name: n('台面式三面角', 'Bench corner') },
    ] },
  { id: 'cube', title: n('立方体与箱体', 'Cubes and boxes'),
    items: [
      { img: 'cube-a', name: n('码板立方体', 'Tag cube') },
      { img: 'cube-b', name: n('开口码板箱', 'Open tag box') },
      { img: 'dot-box', name: n('圆点隧道箱', 'Dot tunnel box') },
    ] },
  { id: 'fisheye', title: n('鱼眼靶标', 'Fisheye targets'),
    intro: n('图案铺到鱼眼图像的边缘。', 'The pattern reaches the edge of a fisheye image.'),
    items: [
      { img: 'fisheye-rig', name: n('五面棋盘格', 'Five-panel chessboard') },
      { img: 'fisheye-round', name: n('环形多面靶标', 'Ring target') },
    ] },
  { id: 'lidar', title: n('相机-激光雷达联合标定板', 'Camera-LiDAR boards'),
    intro: n('圆孔给激光雷达，码给相机。漫反射，精度 0.01 mm。', 'Holes for the LiDAR, tags for the camera. Diffuse, 0.01 mm.'),
    items: [
      { img: 'lidar-board', name: n('四孔联合标定板', 'Four-hole board') },
      { img: 'panel-holes', name: n('四孔码板', 'Four-hole tag board') },
      { img: 'multi-panel', name: n('多块联合标定板', 'Board set') },
      { img: 'lidar-site', name: n('现场使用', 'In use on site') },
      { img: 'lidar-scan', name: n('激光雷达标定现场', 'LiDAR calibration on site') },
    ] },
  { id: 'cross', title: n('十字编码标尺', 'Coded cross bars'),
    intro: n('大空间多相机系统用。', 'For multi-camera systems in large spaces.'),
    items: [
      { img: 'cross-plain', name: n('十字标尺', 'Cross bar') },
      { img: 'cross-tripod', name: n('三脚架十字标尺', 'Cross bar on tripod') },
      { img: 'cross-x', name: n('X 形标尺', 'X bar') },
      { img: 'cross-bar', name: n('十字标尺，落地', 'Cross bar, floor stand') },
      { img: 'cross-and-panel', name: n('标尺与码板', 'Bar and tag board') },
    ] },
  { id: 'sphere', title: n('球形靶标与标尺', 'Sphere rig and bars'),
    items: [
      { img: 'sphere-rig', name: n('多球编码点靶标', 'Multi-sphere coded target') },
      { img: 'bar-dots', name: n('圆点标尺', 'Dot bar') },
      { img: 'bar-glass', name: n('玻璃标尺', 'Glass bar') },
    ] },
  { id: 'dic', title: n('DIC 标定', 'DIC calibration'),
    items: [
      { img: 'dic-b', name: n('DIC 圆点板', 'DIC dot board') },
      { img: 'dic-a', name: n('DIC 相机现场', 'DIC cameras on site') },
    ] },
];

export const rooms: Item[] = [
  { img: 'room-walls', name: n('整面墙码板的标定间', 'Room with tag panels on every wall') },
  { img: 'room-robots', name: n('机器人标定间', 'Robot calibration room') },
  { img: 'room-bay', name: n('产线标定工位', 'Line calibration bay') },
];

export const qc: Item[] = [
  { img: 'qc-vmm', name: n('二次元测量设备', '2D vision measuring machine') },
  { img: 'qc-aoi', name: n('AOI 图像缺陷检测', 'AOI defect inspection') },
  { img: 'qc-scope', name: n('显微镜', 'Microscope') },
  { img: 'qc-lightbox', name: n('摄像头标定灯箱', 'Camera calibration light box') },
  { img: 'qc-ir', name: n('红外成像检测', 'Infrared imaging check') },
];

export const packing: Item[] = [
  { img: 'pack-case', name: n('铝箱', 'Aluminium case') },
  { img: 'pack-case-open', name: n('铝箱内衬', 'Case lining') },
  { img: 'pack-case-yellow', name: n('棋盘格装箱', 'Chessboards packed') },
  { img: 'pack-case-colour', name: n('色卡装箱', 'Colour charts packed') },
  { img: 'pack-cases', name: n('批量铝箱', 'Cases in a batch') },
  { img: 'pack-cases-row', name: n('铝箱出货', 'Cases ready to ship') },
  { img: 'pack-box-small', name: n('小件收纳盒', 'Small-part box') },
  { img: 'pack-box-tags', name: n('码板收纳盒', 'Tag board box') },
  { img: 'pack-crate-foam', name: n('木箱泡棉固定', 'Crate with foam blocks') },
  { img: 'pack-crate-board', name: n('大板木箱', 'Large board in crate') },
  { img: 'pack-crate', name: n('木箱', 'Wooden crate') },
  { img: 'pack-pallet', name: n('托盘', 'Pallet') },
  { img: 'pack-pallet-top', name: n('托盘装货', 'Pallet loaded') },
];

export const uses: L[] = [
  n('AGV 与工业机器人定位', 'AGV and robot positioning'),
  n('汽车 ADAS 与激光雷达联合标定', 'Automotive ADAS and camera-LiDAR'),
  n('智能座舱与车路协同', 'Cabin cameras and V2X'),
  n('多传感器融合', 'Multi-sensor fusion'),
  n('VR、AR 设备', 'VR and AR devices'),
  n('无人机与热红外', 'Drones and thermal cameras'),
  n('3D 扫描', '3D scanning'),
  n('半导体封装与显微成像', 'Semiconductor packaging and microscopy'),
  n('AOI 与 SPI 检测设备', 'AOI and SPI equipment'),
  n('安防监控与内窥镜畸变校正', 'Security cameras and endoscope distortion'),
  n('CT、MRI 医疗影像校正', 'CT and MRI correction'),
  n('激光焊接、CNC、点胶机、贴片机、激光切割', 'Laser welding, CNC, dispensers, mounters, laser cutting'),
];

export const t = {
  title: n('睿点视觉｜标定板、三维靶标、标定间', 'Ruidian Vision | Calibration boards, 3D targets, calibration rooms'),
  desc: n('苏州市睿点视觉科技有限公司，生产玻璃、陶瓷、菲林、铝基标定板和三维靶标，搭建标定间。',
          'Suzhou Ruidian Vision makes calibration boards on glass, ceramic, film and aluminium, 3D targets, and builds calibration rooms.'),
  hotline: n('服务热线', 'Phone'),
  homeH: n('标定板、三维靶标和标定间', 'Calibration boards, 3D targets and calibration rooms'),
  homeP: n('苏州工业园区的标定板工厂，2023 年成立。玻璃掩膜、菲林、陶瓷、氧化铝、蜂窝铝等十余种材料，标称图案精度 0.001 至 0.01 mm，尺寸和图案按图制作。',
           'A calibration-board maker in Suzhou Industrial Park, founded 2023. More than ten materials, from photomask glass and film to ceramic and aluminium, with stated pattern accuracy from 0.001 to 0.01 mm. Size and pattern are made to your drawing.'),
  wechatScan: n('微信扫码咨询', 'Scan to message us on WeChat'),
  indexH: n('产品', 'Products'),
  idxBoards: n('平面标定板', 'Flat boards'),
  idxBoardsN: n('11 种材料', '11 materials'),
  idxOther: n('其他图案与背光板', 'Other patterns, backlit'),
  idxSmt: n('SMT 与自动化校正块', 'SMT and automation blocks'),
  idxStands: n('支架类标定板', 'Boards on stands'),
  idxTargets: n('三维靶标', '3D targets'),
  idxRooms: n('标定间', 'Calibration rooms'),
  items: n('款', 'items'),
  idxQc: n('检验与包装', 'Inspection and packing'),
  roomH: n('标定间搭建', 'Calibration rooms'),
  roomP: n('按传感器、视场和工作距离布置靶标，生产、安装到现场。下面是做过的几间。',
           'We lay out targets for your sensors, fields of view and working distances, then make and install them. Some rooms we have built:'),
  roomSend: n('谈标定间时请告诉我们', 'For a room, tell us'),
  roomList: [
    n('传感器类型和数量', 'Sensor types and how many'),
    n('视场角和工作距离', 'Fields of view and working distances'),
    n('房间或工位尺寸，最好附照片', 'Room or bay size, with photos if you can'),
    n('标定软件', 'Calibration software'),
  ] as L[],
  qcH: n('检验设备', 'Inspection equipment'),
  packH: n('包装', 'Packing'),
  packP: n('玻璃和陶瓷板用铝箱加泡棉内衬，小件用收纳盒，大板用木箱和托盘。',
           'Glass and ceramic boards ship in foam-lined aluminium cases, small parts in boxes, large boards in crates and on pallets.'),
  usesH: n('应用', 'Where the boards are used'),
  aboutH: n('关于睿点视觉', 'About Ruidian Vision'),
  aboutP1: n('苏州市睿点视觉科技有限公司成立于 2023 年，设计、生产视觉标定板，也为客户搭建标定间。',
             'Suzhou Ruidian Vision Technology was founded in 2023. We design and make calibration boards for machine vision, and build calibration rooms.'),
  aboutP2: n('材料有光刻掩膜板、玻璃、纤维板、氧化铝、陶瓷、热红外、背光板、特种纸张、高精度菲林。表面做漫反射消光处理，可以做不反光、防刮、防水、耐高温、回归反射等要求的标定板。',
             'Materials include photomask, glass, fibreboard, anodised aluminium, ceramic, thermal-infrared, backlit panels, special papers and precision film. Surfaces get a matte diffuse finish, and boards can be made glare-free, scratch-proof, waterproof, heat-resistant or retroreflective.'),
  boardsH: n('标定板', 'Calibration boards'),
  boardsP: n('平面标定板按材料分 11 种，下表按标称图案精度从细到粗排列。图案、尺寸、行列数都按图制作。',
             'Flat boards come in 11 materials, listed finest stated pattern accuracy first. Pattern, size and grid are made to your drawing.'),
  rulerUnit: n('标称图案精度，mm', 'Stated pattern accuracy, mm'),
  colMaterial: n('材料', 'Material'),
  colAcc: n('标称精度', 'Stated accuracy'),
  colLight: n('光路', 'Lighting'),
  colNote: n('说明', 'Notes'),
  targetsH: n('三维靶标', '3D targets'),
  targetsP: n('一块平板不够时用：鱼眼和大视场相机、相机加激光雷达、多相机系统。',
              'For when one flat board is not enough: fisheye and wide-angle cameras, camera plus LiDAR, multi-camera systems.'),
  exH: n('标定示例', 'Calibration examples'),
  exP: n('用睿点的标定板和开源工具箱 OpenMVIS 做标定的例子：用哪块板，配置怎么写，数据怎么录，结果是什么样。',
         'Worked examples of calibrating with Ruidian boards and the open-source toolbox OpenMVIS: which board, how to write the config, how to record, and what the result looks like.'),
  exAbout: n('OpenMVIS 做相机和相机-IMU 标定，读棋盘格、AprilGrid、ChArUco 和 ArUco 平面板。圆点板和三维靶标目前不在它的范围内。',
             'OpenMVIS calibrates cameras and camera-IMU rigs from planar chessboard, AprilGrid, ChArUco and ArUco boards. Dot boards and 3D targets are outside its scope for now.'),
  exConfig: n('配置', 'Config'),
  exSteps: n('做法', 'Steps'),
  exResult: n('结果', 'Result'),
  exPending: n('待做。用睿点板实拍的数据标完后，这里放重投影误差、标定参数和 OpenMVIS 报告。',
               'To do. Once data shot with a Ruidian board is calibrated, the reprojection error, the calibrated parameters and the OpenMVIS report go here.'),
  exValues: n('数值是示例，实际按板子的出厂图纸填写。', 'Values are examples; use the numbers on the board drawing.'),
  examples: [
    {
      img: 'stand-tripod' as string | null,
      file: 'chessboard.yaml',
      h: n('单相机内参：棋盘格', 'Camera intrinsics with a chessboard'),
      p: n('常见的情况：棋盘格板标一台相机的焦距、主点和畸变。', 'The common case: a chessboard gives one camera its focal length, principal point and distortion.'),
      yaml: 'board:\n  board_type: chessboard\n  rows: 6          # inner corners\n  cols: 8          # inner corners\n  square_size: 0.030   # m',
      steps: [
        n('安装：pip install pymvis', 'Install: pip install pymvis'),
        n('按板子图纸填好配置里的 board 部分', 'Fill in the board section of the config from the board drawing'),
        n('拿着板在相机前移动，让板子走到画面四角和边缘，录一段视频或一组图片', 'Move the board in front of the camera, out to the corners and edges of the image, and record a video or a set of images'),
        n('运行 mvis run -c chessboard.yaml，得到内参和报告', 'Run mvis run -c chessboard.yaml for the intrinsics and a report'),
      ] as L[],
    },
    {
      img: null,
      file: 'aprilgrid_imu.yaml',
      h: n('相机-IMU：AprilGrid', 'Camera and IMU with an AprilGrid'),
      p: n('AprilGrid 每个码都有编号，板子只露出一部分也能识别，适合快速晃动的相机-IMU 标定。', 'Every AprilGrid tag has its own ID, so a partly visible board is still read. That suits camera-IMU calibration, where the rig moves fast.'),
      yaml: 'board:\n  board_type: apriltag\n  rows: 6\n  cols: 6\n  tag_size: 0.0880    # m\n  tag_spacing: 0.3\n  tag_family: t36h11',
      steps: [
        n('安装：pip install "pymvis[apriltag]"', 'Install: pip install "pymvis[apriltag]"'),
        n('按板子图纸填好配置里的 board 部分，再加相机和 IMU 的话题', 'Fill in the board section from the drawing, then add the camera and IMU topics'),
        n('板子固定不动，拿着设备在板前绕各个轴转动和平移，录一段数据包', 'Keep the board still and move the device in front of it, turning and shifting along every axis, and record a bag'),
        n('运行 mvis run -c aprilgrid_imu.yaml，得到相机内参、相机到 IMU 的外参和时间偏移', 'Run mvis run -c aprilgrid_imu.yaml for the camera intrinsics, the camera-to-IMU extrinsics and the time offset'),
      ] as L[],
    },
  ],
  contactH: n('联系我们', 'Contact'),
  quoteH: n('报价需要', 'For a quote, send'),
  quoteList: [
    n('图案类型：棋盘格、圆点、AprilGrid 等', 'Pattern: chessboard, dots, AprilGrid or other'),
    n('行列数，方格或圆点的尺寸', 'Rows and columns, square or dot size'),
    n('外形尺寸和材料', 'Outer size and material'),
    n('数量', 'Quantity'),
  ] as L[],
  quoteUnsure: n('不确定选什么，告诉我们相机型号和工作距离也可以。', 'If you are unsure, the camera model and working distance are enough to start.'),
  lPerson: n('联系人', 'Contact'), lPhone: n('电话', 'Phone'), lMail: n('邮箱', 'Email'),
  lAddr: n('地址', 'Address'), lWechat: n('微信', 'WeChat'), mapLink: n('在高德地图打开', 'Open in Amap'),
  mailSubject: n('标定板询价', 'Calibration board quote'),
  icp: n('苏ICP备（待备案）', 'ICP filing pending'),
  draft: n('设计稿，未发布。图片取自 2025 版公司介绍，上线前换成原图；文字和精度数据等睿点确认。',
           'Design draft, not published. Photos come from the 2025 company deck and will be replaced by originals; copy and accuracy figures await Ruidian\'s sign-off.'),
  other: n('English', '中文'),
};
