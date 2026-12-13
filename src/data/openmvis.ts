// Copy for the OpenMVIS page (/zh/openmvis/, /en/openmvis/). Plan: mira docs/plans/ruidian-collab/website/openmvis-page.md.
// Videos are OpenMVIS public data (CC BY 4.0), shot with other boards, not Ruidian's: every caption says so.
// Result numbers are the reprojection medians on the matching openmvis.com pages (checked 2026-12-13).
import type { L } from './site';
const n = (zh: string, en: string): L => ({ zh, en });

export const links = {
  site: 'https://openmvis.com',
  github: 'https://github.com/openmvis/openmvis',
};

export const om = {
  title: n('用 OpenMVIS 标定', 'Calibrate with OpenMVIS'),
  notOurs: n('非睿点板', 'not a Ruidian board'),
  enOnly: n('（英文）', ''),
  heroKicker: 'CALIBRATE WITH OPENMVIS',
  heroH: n('用睿点标定板和开源工具箱 OpenMVIS 标定相机与 IMU', 'Calibrate cameras and IMUs with Ruidian boards and the open-source toolbox OpenMVIS'),
  heroP: n('OpenMVIS 是开源的标定工具箱：单相机、多相机、鱼眼和相机-IMU 标定，读棋盘格、AprilGrid、ChArUco 和 ArUco 平面板。板子选好，录一段数据，一条命令出标定结果和报告。',
           'OpenMVIS is an open-source calibration toolbox for single cameras, multi-camera rigs, fisheye lenses and camera-IMU systems. It reads chessboard, AprilGrid, ChArUco and ArUco boards. Pick a board, record, and one command gives the calibration and a report.'),
  btnGithub: n('GitHub 源码', 'Source on GitHub'),
  copy: n('复制', 'Copy'), copied: n('已复制', 'Copied'),
  heroCap: n('VI-Rig（3 台相机 + 4 个 IMU）：OpenMVIS 从一段录像解出的三维场景。AprilGrid 6×6',
             'VI-Rig (3 cameras + 4 IMUs): the 3D scene OpenMVIS solved from one recording. AprilGrid 6×6'),
  stats: [
    { n: '4', s: n('种平面板：棋盘格、AprilGrid、ChArUco、ArUco', 'board types: chessboard, AprilGrid, ChArUco, ArUco') },
    { n: '8', s: n('种畸变模型，含鱼眼 kb4、双球模型', 'distortion models, incl. fisheye kb4 and double sphere') },
    { n: 'GPL-3.0', s: n('开源许可，Zenodo DOI 可引用', 'open-source licence, citable Zenodo DOI') },
    { n: '1', s: n('条命令：mvis run -c 配置.yaml', 'command: mvis run -c config.yaml') },
  ],

  whatH: n('OpenMVIS 是什么', 'What OpenMVIS is'),
  whatP: n('OpenMVIS 是标定工具箱，纯 Python 安装，不用编译 C++，也不用装 ROS。', 'OpenMVIS is a calibration toolbox. It installs with pip: no C++ build, no ROS.'),
  whatCards: [
    { h: n('开源', 'Open source'), items: [n('GPL-3.0 许可', 'GPL-3.0 licence'), n('源码在 GitHub', 'Source on GitHub'), n('pip 安装：pymvis', 'pip package: pymvis'), n('Zenodo DOI，论文可引用', 'Zenodo DOI for citing')] },
    { h: n('标什么', 'What it calibrates'), items: [n('单相机内参与畸变', 'Camera intrinsics and distortion'), n('双目与多相机外参', 'Stereo and multi-camera extrinsics'), n('相机-IMU 外参与时间偏移', 'Camera-IMU extrinsics and time offset'), n('卷帘快门读出时间', 'Rolling-shutter readout time')] },
    { h: n('读哪些板', 'Boards it reads'), items: [n('棋盘格', 'Chessboard'), n('AprilGrid', 'AprilGrid'), n('ChArUco', 'ChArUco'), n('ArUco', 'ArUco')] },
    { h: n('输出', 'Output'), items: [n('标定结果 YAML', 'Calibration YAML'), n('结果数据 JSON', 'Result data JSON'), n('单文件 HTML 报告', 'Single-file HTML report'), n('Linux、macOS；Python 3.11–3.12', 'Linux, macOS; Python 3.11–3.12')] },
  ],

  boardsH: n('板子与任务对照', 'Boards and tasks'),
  boardsP: n('OpenMVIS 能读哪种睿点板，适合做哪种标定。', 'Which Ruidian boards OpenMVIS reads, and what each suits.'),
  cols: [n('睿点板型', 'Ruidian board'), n('单相机内参', 'Intrinsics'), n('鱼眼', 'Fisheye'), n('双目 / 多相机', 'Stereo / multi-camera'), n('相机-IMU', 'Camera-IMU'), n('示例视频', 'Video')],
  rows: [
    { img: 'chess-plain', name: n('棋盘格', 'Chessboard'), note: n('整块板要在画面里才能识别', 'The whole board must be in view'), ok: true, clip: { href: '#d455', label: n('D455 视频 ↓', 'D455 video ↓') } },
    { img: 'multi-panel', name: n('AprilGrid', 'AprilGrid'), note: n('每个码有编号，露出一部分也能识别', 'Every tag has an ID, so a partial view still works'), ok: true, clip: { href: '#gallery', label: n('3 段视频 ↓', '3 videos ↓') } },
    { img: 'tag-strip', name: n('ChArUco', 'ChArUco'), note: n('棋盘格的精度，加上码的编号', 'Chessboard corners plus marker IDs'), ok: true, pending: n('视频待补', 'video to come') },
    { img: 'coded-blocks', name: n('ArUco', 'ArUco'), note: n('单码或码阵', 'Single markers or marker grids'), ok: true },
    { img: 'dots-large', name: n('圆点板、三维靶标', 'Dot boards, 3D targets'), note: n('OpenMVIS 暂不支持', 'Not supported by OpenMVIS yet'), ok: false },
  ] as { img: string; name: L; note: L; ok: boolean; clip?: { href: string; label: L }; pending?: L }[],
  rowsNote: n('左列照片是睿点的同类产品，只作板型示意。', 'Photos show Ruidian boards of each type, for illustration.'),

  d455: {
    kicker: n('棋盘格 · 相机-IMU', 'Chessboard · camera-IMU'),
    h: n('RealSense D455：3 台相机 + IMU，一块棋盘格', 'RealSense D455: 3 cameras + IMU, one chessboard'),
    p: n('手持深度相机在棋盘格前移动，录一段数据。OpenMVIS 一次解出红外双目、RGB 相机和 IMU 的内参、外参和时间偏移。',
         'A hand-held depth camera moved in front of a chessboard. OpenMVIS solved the infrared stereo pair, the RGB camera and the IMU together: intrinsics, extrinsics and time offsets.'),
    med: '0.07',
    board: n('棋盘格 10×7 格（9×6 内角点），方格 75 mm，显示在屏幕上', 'Chessboard, 10×7 squares (9×6 inner corners), 75 mm squares, shown on a screen'),
    link: 'https://openmvis.com/devices/realsense-d455/',
    linkLabel: n('D455 设备页（英文）→', 'D455 device page →'),
    cap: n('左：OpenMVIS 解出的三维场景，板子按解出的位置画出。右下：RGB 相机画面，蓝点是检测到的角点。',
           'Left: the 3D scene OpenMVIS solved, with the board drawn where it was solved. Bottom right: the RGB camera, blue dots are the detected corners.'),
  },
  medLabel: n('重投影误差中位数', 'Reprojection median'),
  px: n('像素', 'px'),

  galH: n('实拍标定视频', 'Calibration videos'),
  galP: n('每段视频都是 OpenMVIS 从真实录像解出的三维场景：相机、IMU 轨迹和标定板。', 'Each video is the 3D scene OpenMVIS solved from a real recording: cameras, IMU path and board.'),
  lSensors: n('传感器', 'Sensors'), lTask: n('标定', 'Calibration'), lBoard: n('板子', 'Board'),
  videos: [
    { key: 'virig', name: 'VI-Rig', med: '0.25', link: 'https://openmvis.com/benchmark/examples/virig-4imus-3cams/', linkLabel: n('示例页（英文）→', 'Example page →'),
      sensors: n('3 台全局快门相机 + 4 个 IMU', '3 global-shutter cameras + 4 IMUs'), task: n('多相机 + 多 IMU，一次解出', 'All cameras and IMUs in one solve'), board: n('AprilGrid 6×6，码 88 mm', 'AprilGrid 6×6, 88 mm tags') },
    { key: 'x6', name: 'Insta360 X6', med: '0.27', link: 'https://openmvis.com/devices/insta360-x6/', linkLabel: n('设备页（英文）→', 'Device page →'),
      sensors: n('2 个背对背鱼眼（卷帘快门）+ IMU', '2 back-to-back fisheyes (rolling shutter) + IMU'), task: n('鱼眼 kb4 + 相机-IMU', 'Fisheye kb4 + camera-IMU'), board: n('AprilGrid，显示在屏幕上', 'AprilGrid on a monitor') },
    { key: 'l2pro', name: 'XGRIDS Lixel L2 Pro', med: '0.37', link: 'https://openmvis.com/devices/xgrids-lixel-l2-pro/', linkLabel: n('设备页（英文）→', 'Device page →'),
      sensors: n('手持激光扫描仪：2 个约 190° 鱼眼 + 200 Hz IMU', 'Handheld LiDAR scanner: 2 fisheyes of about 190° + 200 Hz IMU'), task: n('鱼眼 kb4 + 相机-IMU', 'Fisheye kb4 + camera-IMU'), board: n('AprilGrid，显示在电视上', 'AprilGrid on a TV') },
  ],
  galCredit: n('视频与数据：OpenMVIS，CC BY 4.0。误差为各设备页所列的一次标定结果（X6 为前镜头录像，L2 Pro 为第 2 段录像）。',
               'Videos and data: OpenMVIS, CC BY 4.0. Errors are one run each as listed on the device pages (X6: front-lens recording; L2 Pro: recording 2).'),

  stepsH: n('分步示例', 'Step by step'),
  stepsP: n('板子参数按睿点出厂图纸填写。下面的数值只是示例。', 'Fill in the board values from the Ruidian drawing. The numbers below are examples.'),
  tabs: [
    { label: n('① 棋盘格 · 单相机内参', '① Chessboard · intrinsics'), h: n('单相机内参：棋盘格', 'Camera intrinsics with a chessboard'),
      p: n('最常见的情况：一块棋盘格，标出相机的焦距、主点和畸变。', 'The common case: one chessboard gives a camera its focal length, principal point and distortion.'),
      steps: [n('安装：pip install pymvis', 'Install: pip install pymvis'), n('按板子图纸填好配置里的 board 部分（内角点数，不是方格数）', 'Fill in the board section from the drawing (inner corners, not squares)'), n('拿着板在相机前移动，板子要走到画面四角和边缘；整块板保持在画面内', 'Move the board out to the corners and edges of the image, keeping the whole board in view'), n('运行 mvis run -c chessboard.yaml，得到内参和 HTML 报告', 'Run mvis run -c chessboard.yaml for the intrinsics and an HTML report')],
      pending: n('结果：待用睿点板实拍。', 'Result: to come, from a recording with a Ruidian board.'),
      file: 'chessboard.yaml',
      yaml: n('mode: cam\nboard:\n  board_type: chessboard\n  rows: 6              # 内角点\n  cols: 9              # 内角点\n  square_size: 0.030   # m，按出厂图纸\ninput:\n  cameras:\n  - camera_id: 0\n    name: cam0\n    source_type: rosbag_topic\n    source_path: data/cam0.bag\n    topic: /cam0/image_raw\n    distortion_model: radtan',
              'mode: cam\nboard:\n  board_type: chessboard\n  rows: 6              # inner corners\n  cols: 9              # inner corners\n  square_size: 0.030   # m, from the drawing\ninput:\n  cameras:\n  - camera_id: 0\n    name: cam0\n    source_type: rosbag_topic\n    source_path: data/cam0.bag\n    topic: /cam0/image_raw\n    distortion_model: radtan') },
    { label: n('② 鱼眼 · kb4', '② Fisheye · kb4'), h: n('鱼眼：kb4 模型', 'Fisheye with the kb4 model'),
      p: n('大视场和鱼眼镜头用 Kannala-Brandt（kb4）模型，超过 90° 也成立。', 'Wide-angle and fisheye lenses use the Kannala-Brandt (kb4) model, which holds past 90°.'),
      steps: [n('板子用 AprilGrid 或 ChArUco：鱼眼边缘只能看到板的一部分，带编号的码仍能识别', 'Use an AprilGrid or ChArUco: near the fisheye edge only part of the board is seen, and coded tags are still read'), n('配置里把 distortion_model 设为 kb4', 'Set distortion_model to kb4 in the config'), n('录像时把板子带到画面最边缘；只在画面中心录，镜头位置会偏几毫米', 'Take the board out to the very edge of the image; a board only near the centre shifts the lens position by millimetres'), n('运行 mvis run -c fisheye.yaml', 'Run mvis run -c fisheye.yaml')],
      pending: n('结果：待用睿点板实拍。实例见上方 Insta360 X6 和 L2 Pro 视频。', 'Result: to come with a Ruidian board. See the Insta360 X6 and L2 Pro videos above.'),
      file: 'fisheye.yaml',
      yaml: n('mode: cam\nboard:\n  board_type: apriltag\n  rows: 6\n  cols: 6\n  tag_size: 0.088      # m，按出厂图纸\n  tag_spacing: 0.3\n  tag_family: t36h11\ninput:\n  cameras:\n  - camera_id: 0\n    name: cam0\n    source_type: rosbag_topic\n    source_path: data/fisheye.bag\n    topic: /cam0/image_raw\n    distortion_model: kb4',
              'mode: cam\nboard:\n  board_type: apriltag\n  rows: 6\n  cols: 6\n  tag_size: 0.088      # m, from the drawing\n  tag_spacing: 0.3\n  tag_family: t36h11\ninput:\n  cameras:\n  - camera_id: 0\n    name: cam0\n    source_type: rosbag_topic\n    source_path: data/fisheye.bag\n    topic: /cam0/image_raw\n    distortion_model: kb4') },
    { label: n('③ AprilGrid · 相机-IMU', '③ AprilGrid · camera-IMU'), h: n('相机-IMU：AprilGrid', 'Camera and IMU with an AprilGrid'),
      p: n('AprilGrid 每个码都有编号，设备快速晃动、板子只露出一部分时也能识别。', 'Every AprilGrid tag has its own ID, so the board is read even when the device moves fast and sees only part of it.'),
      steps: [n('安装：pip install "pymvis[apriltag]"', 'Install: pip install "pymvis[apriltag]"'), n('按图纸填 board 部分，再加相机和 IMU 的话题', 'Fill in the board section from the drawing, then add the camera and IMU topics'), n('板子固定不动，拿着设备在板前绕三个轴转动、沿三个方向平移，录一段数据包', 'Keep the board still; turn the device about all three axes and move it along all three, and record a bag'), n('运行 mvis run -c aprilgrid_imu.yaml，得到相机内参、相机到 IMU 的外参和时间偏移', 'Run mvis run -c aprilgrid_imu.yaml for the intrinsics, the camera-to-IMU extrinsics and the time offset')],
      pending: n('结果：待用睿点板实拍。实例见上方 VI-Rig 视频。', 'Result: to come with a Ruidian board. See the VI-Rig video above.'),
      file: 'aprilgrid_imu.yaml', part: n('（board 部分）', ' (board section)'),
      yaml: n('board:\n  board_type: apriltag\n  rows: 6\n  cols: 6\n  tag_size: 0.088      # m，按出厂图纸\n  tag_spacing: 0.3     # 码间距 / 码边长\n  tag_family: t36h11',
              'board:\n  board_type: apriltag\n  rows: 6\n  cols: 6\n  tag_size: 0.088      # m, from the drawing\n  tag_spacing: 0.3     # gap / tag size\n  tag_family: t36h11') },
    { label: n('④ ChArUco · 多相机', '④ ChArUco · multi-camera'), h: n('多相机：ChArUco', 'Multi-camera with a ChArUco board'),
      p: n('ChArUco 在棋盘格的白格里放 ArUco 码：角点精度同棋盘格，几台相机各看到一部分板也能对上编号。', 'A ChArUco board puts ArUco markers in the white squares of a chessboard: chessboard corners, and cameras that each see part of the board still agree on the IDs.'),
      steps: [n('按图纸填 board 部分：这里的 rows / cols 是方格数，不是内角点数', 'Fill in the board section: here rows / cols count squares, not inner corners'), n('aruco_dict 必须和板上印的码字典一致', 'aruco_dict must match the dictionary printed on the board'), n('让每台相机都看到板子，相邻相机同时看到板子的时刻越多越好', 'Let every camera see the board, with as many moments as possible where neighbouring cameras see it together'), n('运行 mvis run -c charuco.yaml，得到每台相机的内参和相机之间的外参', 'Run mvis run -c charuco.yaml for each camera\'s intrinsics and the extrinsics between them')],
      pending: n('结果：待用睿点板实拍。', 'Result: to come, from a recording with a Ruidian board.'),
      file: 'charuco.yaml', part: n('（board 部分）', ' (board section)'),
      yaml: n('board:\n  board_type: charuco\n  rows: 9              # 方格数\n  cols: 14             # 方格数\n  square_size: 0.04    # m\n  marker_size: 0.03    # m\n  aruco_dict: DICT_5X5_250',
              'board:\n  board_type: charuco\n  rows: 9              # squares\n  cols: 14             # squares\n  square_size: 0.04    # m\n  marker_size: 0.03    # m\n  aruco_dict: DICT_5X5_250') },
  ] as { label: L; h: L; p: L; steps: L[]; pending: L; file: string; part?: L; yaml: L }[],

  chooseH: n('怎么选板', 'Choosing a board'),
  chooseP: n('不确定的话，告诉我们相机型号和工作距离。', 'Unsure? Send us the camera model and the working distance.'),
  chooseHead: [n('考虑', 'Question'), n('建议', 'Advice')],
  choose: [
    [n('板型', 'Pattern'), n('单相机内参用棋盘格；鱼眼、相机-IMU 和多相机用 AprilGrid 或 ChArUco，露出一部分也能识别。', 'Chessboard for single-camera intrinsics; AprilGrid or ChArUco for fisheye, camera-IMU and multi-camera work, since a partial view still reads.')],
    [n('尺寸', 'Size'), n('板子在画面里占到大约一半宽度，工作距离越远，板子越大。', 'The board should fill about half the image width; the longer the working distance, the bigger the board.')],
    [n('基材', 'Material'), n('强光或反光环境选漫反射消光基材；高精度显微和背光用玻璃掩膜或菲林透射板。', 'Diffuse matte substrates for bright or reflective scenes; photomask glass or transmissive film for backlit and high-precision microscope work.')],
    [n('波段', 'Wavelength'), n('近红外和热红外相机用近红外、热红外标定板。这两类 OpenMVIS 只要图像能检测到角点即可，尚未用睿点板实测。', 'NIR and thermal boards for NIR and thermal cameras. OpenMVIS only needs detectable corners in the image; not yet tested with Ruidian boards.')],
  ] as [L, L][],
  chooseBtn: n('查看睿点标定板', 'See Ruidian boards'),

  faqH: n('常见问题', 'FAQ'),
  faq: [
    [n('OpenMVIS 收费吗？', 'Does OpenMVIS cost anything?'), n('不收费。OpenMVIS 是开源软件，GPL-3.0 许可，源码在 GitHub。', 'No. OpenMVIS is open-source software under GPL-3.0, with the source on GitHub.')],
    [n('支持哪些系统？', 'Which systems does it run on?'), n('Linux 和 macOS，Python 3.11–3.12。Windows 可以运行，但安装步骤还没写好。', 'Linux and macOS, Python 3.11–3.12. It has run on Windows, but the install steps are not written up yet.')],
    [n('遇到问题去哪里问？', 'Where do I ask for help?'), n('在 GitHub 上提 issue。标定板的选型、尺寸和报价请直接联系睿点。', 'Open an issue on GitHub. For board choice, sizes and quotes, contact Ruidian directly.')],
    [n('睿点的板是 OpenMVIS 认证的吗？', 'Are Ruidian boards certified by OpenMVIS?'), n('不是认证。我们写的是“用 OpenMVIS 标定”：板型 OpenMVIS 能读，示例会用睿点板实拍。', 'There is no certification. We say "calibrate with OpenMVIS": OpenMVIS reads these board types, and the examples will be recorded with Ruidian boards.')],
    [n('视频里用的是睿点的板吗？', 'Are the boards in the videos Ruidian\'s?'), n('现在还不是。这些视频来自 OpenMVIS 公开的数据，用的是别的板；用睿点板实拍的视频做好后会替换。', 'Not yet. These videos come from OpenMVIS public data recorded with other boards; videos with Ruidian boards will replace them.')],
  ] as [L, L][],

  ctaBuyH: n('买标定板：找睿点', 'Boards: ask Ruidian'),
  ctaToolH: n('用 OpenMVIS 标定', 'Calibrate with OpenMVIS'),
  ctaToolP: n('开源工具箱，文档、示例和数据都在网上。', 'An open-source toolbox; docs, examples and data are online.'),
  credit: n('视频：OpenMVIS，CC BY 4.0', 'Videos: OpenMVIS, CC BY 4.0'),

  teaserP: n('OpenMVIS 是开源的标定工具箱，做单相机、多相机、鱼眼和相机-IMU 标定，读棋盘格、AprilGrid、ChArUco 和 ArUco 平面板。视频是 RealSense D455 的标定：一块棋盘格，3 台相机加 IMU 一次解出。',
             'OpenMVIS is an open-source calibration toolbox for single cameras, multi-camera rigs, fisheyes and camera-IMU systems, reading chessboard, AprilGrid, ChArUco and ArUco boards. The video shows a RealSense D455: one chessboard, 3 cameras and an IMU solved together.'),
  teaserBtn: n('查看标定教程', 'See the how-to'),
  teaserCap: n('OpenMVIS 解出的三维场景和 RGB 相机画面。棋盘格显示在屏幕上，非睿点板。视频：OpenMVIS，CC BY 4.0',
               'The 3D scene OpenMVIS solved, with the RGB camera view. The chessboard is on a screen, not a Ruidian board. Video: OpenMVIS, CC BY 4.0'),
};
