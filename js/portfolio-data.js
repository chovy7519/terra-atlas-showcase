// Terra Atlas · 泰拉巨构 — Visual Portfolio & Storyboard Data Registry
// Pure lightweight image + animated preview portfolio (no heavy video blobs)

window.TERRA_PORTFOLIO = {
  repoUrl: 'https://github.com/chovy7519/terra-atlas-showcase',
  films: [
    {
      id: 'ep02',
      code: 'EP-02 // PHASE 5 · v2.5',
      theme: 'lonetrail',
      year: 'TERRA 1099-11-21',
      title: {
        zh: '孤星 · 特里蒙 1099：穿云之光与 6152.31 米破天',
        en: 'Lone Trail · Trimounts 1099: Light Piercing Clouds & 6152.31 m Sky-Break',
      },
      shortTitle: {
        zh: '孤星 · 特里蒙',
        en: 'Lone Trail · Trimounts',
      },
      subtitle: {
        zh: '哥伦比亚 12 板块移动城沙盘 × 地下 3000 米静滞所 × 6152.31 米折射星荚破天',
        en: 'Columbia 12-Plate Mobile City × -3000 m Hall of Stasis × 6152.31 m Refractive Starpod Breach',
      },
      synopsis: {
        zh: '基于 ADR-005 混合制片架构打造的 4 分 44 秒原生 2K60 沙盘叙事长片。全片横跨 -3000 米前文明静滞所、地表 12 板块特里蒙四态分析沙盘（陶瓷白模 / 黑金战术 / 深青 CAD / 冰蓝聚焦）、+240 米泰拉首次空战、+5000 米万星园开启，直至 6152.31 米击穿星荚与近地轨道告别。Godot 4.8（20 镜）与 Blender 5.3 Cycles OptiX（22 镜）在统一 AgX 色彩空间与 60fps 同构锚点追踪下无缝剪辑。',
        en: 'A 4m44s native 2K60 hybrid-engine narrative film built on ADR-005. Spanning from the -3000 m Hall of Stasis through four Godot 4.8 analytical sandtable modes (Ceramic Maquette, Contour Clay, Dark CAD, Ice Focus) across 12-plate Trimounts, +240 m first aerial combat, +5000 m Galleria Stellaria, and the 6152.31 m refractive Starpod breach into Low Terra Orbit. 20 Godot Forward+ shots and 22 Blender Cycles OptiX shots cut seamlessly under unified AgX color management and 60fps isomorphic 3D tracking.',
      },
      poster: 'assets/films/ep02-poster.jpg',
      coverPoster: 'assets/films/ep02-cover-4x3.jpg',
      previewGif: 'assets/films/ep02-preview.gif',
      durationText: '04:44 · 2K60',
      specs: [
        { k: { zh: '母版规格', en: 'Native Master' }, v: '2560×1440 @ 60fps' },
        { k: { zh: '总帧数 / 镜头', en: 'Frames / Shots' }, v: '17,040 f · 42 Shots' },
        { k: { zh: '双引擎配比', en: 'Hybrid Split' }, v: '20 Godot + 22 Blender' },
        { k: { zh: '响度 / 色彩', en: 'Audio / Color' }, v: '-18.3 LUFS · AgX' },
      ],
      highlights: {
        zh: '全片 343/343 自动化测试通过 · 0.000s 倒计时重拍锁定 · 30/30 逐帧精修审片闭环',
        en: '343/343 automated repo checks PASS · 0.000 s countdown drop lock · 30/30 frame-accurate QA passes',
      },
      chapters: [
        {
          time: '00:00', act: 'ACT I', engine: 'Godot 4.8 + MH', metric: '0 M · TRIMOUNTS',
          img: 'assets/films/ep02-01-opening.jpg',
          zh: '序幕 · 复古航天三色丝带与特里蒙冷白夜灯',
          en: 'Prologue · Tri-Color Ribbon & Trimounts Skyline',
          note: {
            zh: '官方《孤星》复古航天三色丝带、1:1 复刻莱茵生命双环徽标与 12 板块特里蒙天际线开篇定场。',
            en: 'Retro Apollo tri-color ribbon, 1:1 Rhine Lab ∞ lockup, and 12-plate Trimounts night skyline.',
          },
        },
        {
          time: '00:15', act: 'ACT I', engine: 'Godot 4.8', metric: '0 M · CERAMIC WIPE',
          img: 'assets/films/ep02-02-ceramic-wipe.jpg',
          zh: '莱茵总部双环陶瓷白模 → 对角扫描切入实景',
          en: 'Rhine HQ Ceramic Maquette → Diagonal Scan Wipe',
          note: {
            zh: '亮白陶瓷实体白模搭配 Rhine Lab Analysis OS 45° 标注卡，像素级对角扫描无缝切入实景夜城。',
            en: 'Rhine ceramic maquette with 45° Analysis OS callouts wiping pixel-locked into realistic night.',
          },
        },
        {
          time: '00:36', act: 'ACT I', engine: 'Godot 4.8', metric: '0 M · LOCKDOWN',
          img: 'assets/films/ep02-03-diamond-wipe.jpg',
          zh: '四师七基地黑金封城 → 45° 菱形网格转场戒严',
          en: '4-Division Contour Clay → 45° Diamond Mosaic Lockdown',
          note: {
            zh: '32 组 OBB 黑金战术白模与实路 A* 封控合围矢量，经 45° 菱形网格马赛克转场切入全城戒严。',
            en: '32-OBB contour clay & live on-road A* cordon arrows melting via 45° diamond mosaic into lockdown.',
          },
        },
        {
          time: '00:48', act: 'ACT II', engine: 'Godot 4.8 + MH', metric: '0 M → CAD TRACE',
          img: 'assets/films/ep02-04-dark-cad.jpg',
          zh: '深青全息 CAD 线框 · 娜斯提三年地下导能脉',
          en: 'Dark CAD Wireframe · Nasti Underground Conduit Trace',
          note: {
            zh: '102 号基地 C 栋隐藏通道以午夜青全息线框呈现，配合实时十六进制内存寄存器监控面板。',
            en: 'Facility 102 Building C hidden conduit rendered in midnight-teal CAD wireframe with live registers.',
          },
        },
        {
          time: '01:02', act: 'ACT II', engine: 'Blender 5.3 Cycles', metric: '-3,000 M · STASIS',
          img: 'assets/films/ep02-05-stasis-hall.jpg',
          zh: '地下 3000 米静滞所 · 无尽石棺矩阵与保存者低语',
          en: '-3,000 m Hall of Stasis · Ancient Vault & Preserver',
          note: {
            zh: '切入 Blender Cycles OptiX 离线光追英雄镜：波纹黑沙、无尽石棺矩阵与保存者琥珀光环。',
            en: 'Seamless switch into Blender Cycles OptiX hero plate: rippled obsidian sand, sarcophagi & amber rings.',
          },
        },
        {
          time: '01:52', act: 'ACT III', engine: 'Hybrid Cycles + Godot', metric: '+240 M · AIR BATTLE',
          img: 'assets/films/ep02-06-air-battle.jpg',
          zh: '+240 米泰拉首次空战 · 聚焦发生器与三组无人机拦截',
          en: '+240 m First Air Battle · H.A.M.H.R.R. & Intercept Drones',
          note: {
            zh: '真实 12 板块特里蒙夜景底板与 Cycles 聚焦发生器、4 艘哥伦比亚飞艇及 14 架拦截无人机交火合成。',
            en: 'Real Trimounts night plate composited with Cycles H.A.M.H.R.R., 4 airships & 14 interceptor drones.',
          },
        },
        {
          time: '02:20', act: 'ACT III', engine: 'Godot 4.8 + MH', metric: 'T-02 · 90% FLUX',
          img: 'assets/films/ep02-ch07-countdown.jpg',
          zh: '十秒逐级充能倒计时（0.000s 精准锁定点火重拍）',
          en: '10-to-1 Vocal Countdown (0.000 s Ignition Drop Lock)',
          note: {
            zh: '城外 260 米能量井逐级充能，克丽斯腾十秒倒计时与《Control\'s Wishes》重拍误差 0.000 秒锁死。',
            en: 'Outskirts 260 m Energy Well progressive charge synced with 0.000 s precision to the ignition drop.',
          },
        },
        {
          time: '02:27', act: 'ACT III', engine: 'Godot 4.8 AgX', metric: '+1,200 M · ZONE-1',
          img: 'assets/films/ep02-07-light-beam.jpg',
          zh: '《穿云之光》· Zone-1 体积光柱贯通特里蒙夜空',
          en: 'Light Piercing Clouds · Unified Zone-1 Volumetric Beam',
          note: {
            zh: '能量井点火冲天，香槟金体积光柱照亮 12 板块特里蒙与 4 米米制玻璃幕墙天际线。',
            en: 'Unified Zone-1 volumetric beam piercing the night sky and illuminating the 12-plate skyline.',
          },
        },
        {
          time: '02:49', act: 'ACT IV', engine: 'Blender 5.3 + Matte', metric: '+5,000 M · GALLERIA',
          img: 'assets/films/ep02-08-galleria.jpg',
          zh: '+5000 米万星园两段顿挫开启 · 浑天仪与前景遮罩大字',
          en: '+5,000 m Galleria Stellaria 2-Beat Opening & Matte',
          note: {
            zh: '精简 540 帧两段机械顿挫展开 24 瓣花瓣穹顶，WebGL2 Object-ID 遮罩让大字穿行于浑天仪之后。',
            en: '540-frame 2-beat mechanical dome sweep with Object-ID matte occluding typography behind the armillary.',
          },
        },
        {
          time: '03:34', act: 'ACT IV', engine: 'Blender 5.3 Cycles', metric: '+6,152.31 M · BREACH',
          img: 'assets/films/ep02-09-lensing.jpg',
          zh: '6152.31 米红线击碎 · 12 秒《星际穿越》级折射星荚破天',
          en: '6152.31 m Redline · 12 s Refractive Starpod Breach',
          note: {
            zh: '12 秒无间断 3D 光学折射星荚波纹，右侧海拔测控标尺实时突破 1075 年莱特夫妇 6152.31 米纪录。',
            en: 'Uninterrupted 12-second 3D refractive Starpod lensing breaching the 6152.31 m altitude redline.',
          },
        },
        {
          time: '03:46', act: 'ACT IV', engine: 'Blender 5.3 Cycles', metric: '+80 KM · RHINE HOLE',
          img: 'assets/films/ep02-10-twin-moons.jpg',
          zh: '莱茵空洞 · 12 秒卡冈图雅光子环与真实双月神圣重叠',
          en: 'Rhine Hole · 12 s Photon Ring & Binary Twin Moons',
          note: {
            zh: '深空仰拍莱茵空洞紫色光子环，银白主月与珠光伴月在手绘感星云漩涡中斜向交叠。',
            en: 'Gargantua-inspired photon ring revealing the diagonal silver-ivory & pearl binary Twin Moons.',
          },
        },
        {
          time: '04:19', act: 'ACT V', engine: 'Blender 5.3 Cycles', metric: '400 KM · LEO HUSH',
          img: 'assets/films/ep02-11-farewell.jpg',
          zh: '《再见，泰拉》· 14 秒舒缓近地轨道静默告别',
          en: 'Goodbye, Terra · 14 s Ethereal LEO Farewell',
          note: {
            zh: '瑞利散射蓝金晨昏弧线与 -38 dBFS 轨道轻韵留白，2.2 秒光学叠化收束至原典定格。',
            en: 'Rayleigh Terra horizon dissolving over -38 dBFS orbital hush into the canonical farewell frame.',
          },
        },
        {
          time: '04:33', act: 'ACT V', engine: 'Godot 4.8', metric: '0 M · NEW DAWN',
          img: 'assets/films/ep02-12-dawn-avenue.jpg',
          zh: '破晓特里蒙 · 莱茵橙箭大道与起伏天际线缓缓拉起',
          en: 'Trimounts Dawn · Rhine Avenue & Skyline Pull-Up',
          note: {
            zh: '暖金朝阳洒向双环 ∞ 莱茵总部与 98 米橙箭大道，回到哥伦比亚红岩高原落幕致谢。',
            en: 'Golden dawn across the Double-Ring Rhine HQ and 98 m orange-block ceremonial avenue.',
          },
        },
      ],
    },
    {
      id: 'ep01',
      code: 'EP-01 // PHASE 4 · R4 FINAL',
      theme: 'lungmen',
      year: 'TERRA 1097',
      title: {
        zh: '切尔诺伯格逼近龙门 · 五幕双城沙盘战记',
        en: 'Chernobog Approaching Lungmen · 5-Act Dual-City Chronicle',
      },
      shortTitle: {
        zh: '龙门 · 切尔诺伯格',
        en: 'Lungmen · Chernobog',
      },
      subtitle: {
        zh: '9 板块龙门实景与 10 板块乌萨斯核心城对峙 · 136 BPM 四乐章精准卡点',
        en: '9-Plate Lungmen Metropolis vs. 10-Plate Ursus Core City · 4-Movement 136 BPM Sync',
      },
      synopsis: {
        zh: '基于 ADR-004 离线确定性 PCG 与 Godot 4.8 Forward+ 实机渲染打造的 3 分 07 秒原生 2K60 试点终版。在 Copernicus 30 米真实黄土河谷高程与 4,239 栋程序化龙门建筑底座上，融合黑金战术白模、54 镜声明式导演运镜、3D 投影追踪锚点、168 米刃形主塔前景遮罩大字、双路声波通讯示波器与 136 BPM 核心塔高潮对决。',
        en: 'A 3m07s native 2K60 pilot chronicle powered by ADR-004 offline deterministic PCG and Godot 4.8 Forward+. Set on real Copernicus 30 m river-valley DEM terrain with 4,239 procedural Lungmen buildings and a 10-plate armored Chernobog core city, combining black-gold tactical clay overlays, 54 declarative director beats, 3D-projected HUD tracking, 168 m blade-tower foreground matte typography, dual oscilloscope comms, and a 136 BPM extended tower climax.',
      },
      poster: 'assets/films/ep01-poster.jpg',
      coverPoster: 'assets/films/ep01-poster.jpg',
      previewGif: 'assets/films/ep01-preview.gif',
      durationText: '03:07 · 2K60',
      specs: [
        { k: { zh: '母版规格', en: 'Native Master' }, v: '2560×1440 @ 60fps' },
        { k: { zh: '总帧数 / 节拍', en: 'Frames / Beats' }, v: '11,224 f · 54 Beats' },
        { k: { zh: '双城体量', en: 'Dual-City Scale' }, v: '5,370 Bldgs · 19 Plates' },
        { k: { zh: '合成管线', en: 'Compositing' }, v: 'Godot + MotionHarness' },
      ],
      highlights: {
        zh: '54 镜声明式导演时间轴 · .r16 地形防穿模校验 0 违例 · 136 BPM 四小节高潮加长终版',
        en: '54-beat declarative 3D director · 0 terrain clearance violations · extended 136 BPM 2K60 final cut',
      },
      chapters: [
        {
          time: '00:02', act: 'ACT I', engine: 'Godot 4.8 + MH', metric: '110 BPM · HARBOUR',
          img: 'assets/films/ep01-01-opening.jpg',
          zh: '第一幕 · 龙门 1097 暮夜水岸与霓虹天际线',
          en: 'Act I · Lungmen 1097 Dusk Harbour Swoop',
          note: {
            zh: '4,239 栋程序化建筑与 9 座地标建筑沿黄土河谷铺展，俯冲切入 1097 年龙门夜色。',
            en: '4,239 procedural buildings and 9 hero landmarks overlooking the dusk river valley.',
          },
        },
        {
          time: '00:06', act: 'ACT I', engine: 'Godot 4.8', metric: '110 BPM · BLUEPRINT',
          img: 'assets/films/ep01-02-blueprint.jpg',
          zh: '黑金白模 · 龙门 3×3 移动板块与水岸码头格局',
          en: 'Architectural Blueprint · 9-Plate Lungmen Layout',
          note: {
            zh: '战术白模视角直观拆解上城 CBD、中环、贫民区沟壑与固定水岸码头空间分层。',
            en: 'Tactical clay pass revealing uptown CBD, midtown, southern slums, and fixed riverside dock.',
          },
        },
        {
          time: '00:32', act: 'ACT II', engine: 'Godot 4.8 + MH', metric: '110 BPM · LOCKDOWN',
          img: 'assets/films/ep01-ch02-lockdown.jpg',
          zh: '第二幕 · 全域停航与五区检疫口入城盘查',
          en: 'Act II · Full Halt Lockdown & District 5 Checkpoint',
          note: {
            zh: '9 板块移动城液压锁止停航，3D 锚点精准追踪贫民区至主城五区检疫口态势。',
            en: 'Hydraulic lock halt across 9 mobile plates with 3D-tracked District 5 checkpoint callouts.',
          },
        },
        {
          time: '00:54', act: 'ACT III', engine: 'Godot 4.8 + VFX', metric: '150 BPM · LGD SIEGE',
          img: 'assets/films/ep01-03-lgd-siege.jpg',
          zh: '第三幕 · 深夜奇袭近卫局大楼与中环巷战火线',
          en: 'Act III · LGD HQ Night Siege & Midtown Crossfire',
          note: {
            zh: '150 BPM 高燃推进，街区探照灯扫掠与 3D 绑定交火、火线蔓延粒子演出同步展开。',
            en: '150 BPM urban siege featuring sweeping searchlights and 3D-anchored crossfire & fire VFX.',
          },
        },
        {
          time: '01:24', act: 'ACT III', engine: 'Godot 4.8', metric: 'DAWN · NW HORIZON',
          img: 'assets/films/ep01-ch04-dawn-shadow.jpg',
          zh: '破晓惊变 · 西北地平线 168 米钢铁黑影逼近',
          en: 'Dawn Horizon · Incoming 168 m Chernobog Silhouette',
          note: {
            zh: '巷战余波未散，西北荒原地平线上 10 板块装甲双体核心城轮廓缓缓压境。',
            en: 'At dawn, the 10-plate armored catamaran silhouette of Chernobog looms on the NW horizon.',
          },
        },
        {
          time: '01:39', act: 'ACT IV', engine: 'Godot + Matte', metric: '136 BPM · BLADE MATTE',
          img: 'assets/films/ep01-04-blade-matte.jpg',
          zh: '第四幕 · 切城核心脱队与 168 米刃形主塔前景遮罩大字',
          en: 'Act IV · Core Detach & 168 m Blade-Tower Matte',
          note: {
            zh: '实机前景遮罩（Matte）将巨幅 CHERNOBOG CORE CITY 标题干净穿插于 168 米刃形主塔之后。',
            en: 'Real-time foreground matte cleanly tucking kinetic typography behind the 168 m command spire.',
          },
        },
        {
          time: '01:43', act: 'ACT IV', engine: 'Godot 4.8', metric: '136 BPM · TRUNK VECTOR',
          img: 'assets/films/ep01-05-radar-vector.jpg',
          zh: '宏观矢量 · 28 km 真实河谷等高线与双城撞击倒计时',
          en: 'Macro Vector · 28 km Valley Contours & Radar Lock',
          note: {
            zh: 'Copernicus 30 米真实河谷等高线底图叠加贴路红箭矢量与逐拍扩散六角警戒格。',
            en: 'Copernicus 30 m valley contours overlaid with trunk trajectory vectors and beat-synced hex radar.',
          },
        },
        {
          time: '01:55', act: 'ACT IV', engine: 'MotionHarness', metric: '48 kHz · COMMS OSC',
          img: 'assets/films/ep01-ch06-oscilloscope.jpg',
          zh: '危机通讯 · 凯尔希 × 陈双路 48kHz 实时声波示波器',
          en: 'Crisis Comms · Dual 48 kHz Audio Oscilloscope',
          note: {
            zh: '从语音轨实时提取振幅包络驱动双通道加密通讯示波器，呈现龙门外交与军事危机。',
            en: 'Envelope-driven dual-channel encrypted oscilloscope HUD visualizing the diplomatic standoff.',
          },
        },
        {
          time: '02:19', act: 'ACT IV', engine: 'MotionHarness + VFX', metric: '136 BPM · APEX CLIMAX',
          img: 'assets/films/ep01-06-climax-duel.jpg',
          zh: '136 BPM 高潮加长段 · 核心塔顶宿命对决与赤霄斩击',
          en: '136 BPM Extended Climax · Apex Tower Duel',
          note: {
            zh: '2K60 终版独有 4 小节 136 BPM 高潮加长演出，鼓点触发光剑斩切与多级硬件电影辉光。',
            en: 'Extended 4-bar 136 BPM climax choreography with beat-triggered cleave VFX and cinema bloom.',
          },
        },
        {
          time: '02:29', act: 'ACT IV', engine: 'Godot 4.8', metric: '0.0 KM/H · HALTED',
          img: 'assets/films/ep01-ch08-core-halt.jpg',
          zh: '紧急刹停 · 核心城于龙门西门外 1.6 公里蒸汽泄压制动',
          en: 'Core City Halted · 1.6 km NW of Quarantine Gate',
          note: {
            zh: '核心控制塔失能，庞大装甲城体在龙门城外 1.6 公里处紧急制动、汽轮机高压泄压。',
            en: 'Massive armored core city brakes to 0.0 km/h 1.6 km NW of Lungmen with venting steam plumes.',
          },
        },
        {
          time: '02:58', act: 'ACT V', engine: 'Godot 4.8', metric: 'EPILOGUE · CURTAIN CALL',
          img: 'assets/films/ep01-08-epilogue.jpg',
          zh: '第五幕 · 维港蓝调暮色、灯火重燃与河谷长行落幕',
          en: 'Act V · Twilight Harbour Lights Rekindled',
          note: {
            zh: '余波平息后龙门天际线万家灯火重燃，镜头沿黄土河谷缓缓拉远进入演职员谢幕。',
            en: 'Lungmen rekindles at twilight dusk as the camera pulls back across the valley into curtain call.',
          },
        },
      ],
    },
  ],

  gallery: [
    // Contact Sheets & Technical Proof
    {
      src: 'assets/films/ep02-cover-4x3.jpg', category: 'sheets', filmId: 'ep02', chapterIdx: 0,
      engine: 'Official Cover · 4:3',
      title: { zh: '《孤星 · 特里蒙》4:3 作品集主视觉封面', en: 'Lone Trail · Trimounts Official 4:3 Key Visual' },
      desc: { zh: '融合万星园破天光柱、莱茵生命双环徽标、三色丝带与完整版权透明致谢。', en: 'Signature key visual combining the sky-piercing beam, Rhine Lab ∞ lockup & tri-color ribbon.' },
    },
    {
      src: 'assets/films/ep02-cross-engine-cuts.jpg', category: 'sheets', filmId: 'ep02', chapterIdx: 7,
      engine: 'ADR-005 Parity',
      title: { zh: '孤星 · 跨引擎切镜校验（Godot 4.8 ↔ Blender 5.3）', en: 'Lone Trail · Cross-Engine Cut Parity Sheet' },
      desc: { zh: '多组地表 Godot 与地下/高空 Blender 硬切镜头在 AgX 色彩空间下的曝光与光柱连续性实证。', en: 'Verified AgX exposure, scale, and beam continuity across Godot↔Blender cuts.' },
    },
    {
      src: 'assets/films/ep02-vfx-showcase.jpg', category: 'sheets', filmId: 'ep02', chapterIdx: 9,
      engine: 'VFX & Modes · 4×2',
      title: { zh: '孤星 · 8 大核心视觉技术高光总览', en: 'Lone Trail · 8 Signature VFX & Sandtable Modes' },
      desc: { zh: '集中呈现四态分析白模、对角/菱形转场、Zone-1 光柱、万星园前景遮罩与 6152.31m 折射星荚。', en: 'All 4 analytical modes, pixel-locked wipes, Zone-1 beam, Galleria matte & Starpod lensing.' },
    },
    {
      src: 'assets/films/ep02-shots-01-21.jpg', category: 'sheets', filmId: 'ep02', chapterIdx: 1,
      engine: '42-Shot Sheet · 01–21',
      title: { zh: '孤星 · 全片 42 镜分镜总览（#01–#21 上半部）', en: 'Lone Trail · Complete Contact Sheet (Shots 01–21)' },
      desc: { zh: '涵盖 Act I 特里蒙四态封城、Act II 地下 3000m 静滞所与 Act III 空战及十秒倒计时。', en: 'Acts I–III: Trimounts lockdown, -3000 m Hall of Stasis, +240 m air battle & countdown.' },
    },
    {
      src: 'assets/films/ep02-shots-22-42.jpg', category: 'sheets', filmId: 'ep02', chapterIdx: 8,
      engine: '42-Shot Sheet · 22–42',
      title: { zh: '孤星 · 全片 42 镜分镜总览（#22–#42 下半部）', en: 'Lone Trail · Complete Contact Sheet (Shots 22–42)' },
      desc: { zh: '涵盖穿云之光、万星园开启、6152.31m 破天、双月莱茵空洞、近地告别与特里蒙破晓。', en: 'Acts III–V: Light Piercing Clouds, Galleria, 6152.31 m breach, Twin Moons & golden dawn.' },
    },
    {
      src: 'assets/films/ep01-stills-sheet-1.jpg', category: 'sheets', filmId: 'ep01', chapterIdx: 0,
      engine: '54-Beat Sheet · 01–18',
      title: { zh: '龙门切城 · 54 镜导演总览（#01–#18）', en: 'Lungmen–Chernobog · Contact Sheet (Beats 01–18)' },
      desc: { zh: 'Act I–III：龙门 1097 暮夜入画、蓝图白模、全域锁止、贫民区渗入与近卫局奇袭。', en: 'Acts I–III: Lungmen harbour, blueprint clay, lockdown, infiltration & LGD HQ siege.' },
    },
    {
      src: 'assets/films/ep01-stills-sheet-2.jpg', category: 'sheets', filmId: 'ep01', chapterIdx: 5,
      engine: '54-Beat Sheet · 19–36',
      title: { zh: '龙门切城 · 54 镜导演总览（#19–#36）', en: 'Lungmen–Chernobog · Contact Sheet (Beats 19–36)' },
      desc: { zh: 'Act III–IV：巷战反攻、破晓地平线切城剪影、核心城脱队、刃形主塔前景遮罩与宏观矢量。', en: 'Acts III–IV: Counterattack, dawn Chernobog silhouette, core detach & 168 m blade matte.' },
    },
    {
      src: 'assets/films/ep01-stills-sheet-3.jpg', category: 'sheets', filmId: 'ep01', chapterIdx: 9,
      engine: '54-Beat Sheet · 37–54',
      title: { zh: '龙门切城 · 54 镜导演总览（#37–#54）', en: 'Lungmen–Chernobog · Contact Sheet (Beats 37–54)' },
      desc: { zh: 'Act IV–V：强登核心城、双城河谷对峙、蒸汽刹停、半年回溯与维港灯火重燃落幕。', en: 'Acts IV–V: Boarding intercept, dual-city standoff, steam halt & twilight epilogue.' },
    },

    // EP02 Selected Stills
    {
      src: 'assets/films/ep02-02-ceramic-wipe.jpg', category: 'ep02', filmId: 'ep02', chapterIdx: 1,
      engine: 'Godot 4.8',
      title: { zh: '莱茵总部 · 陶瓷白模对角扫描', en: 'Rhine Lab HQ · Ceramic Maquette Scan Wipe' },
      desc: { zh: '双环 ∞ 总部综合体在陶瓷实体白模与夜城实景间像素级对角扫描切换。', en: 'Pixel-locked diagonal scanline wipe from ceramic maquette to realistic night.' },
    },
    {
      src: 'assets/films/ep02-03-diamond-wipe.jpg', category: 'ep02', filmId: 'ep02', chapterIdx: 2,
      engine: 'Godot 4.8',
      title: { zh: '全城戒严 · 45° 菱形网格转场', en: 'Citywide Lockdown · 45° Diamond Mosaic Wipe' },
      desc: { zh: '32-OBB 黑金战术白模与 A* 实路封控箭头经菱形马赛克转场切入夜城。', en: 'Contour clay & on-road A* cordon arrows wiping into locked-down Trimounts.' },
    },
    {
      src: 'assets/films/ep02-05-stasis-hall.jpg', category: 'ep02', filmId: 'ep02', chapterIdx: 4,
      engine: 'Blender 5.3 Cycles',
      title: { zh: '地下 -3000 米 · 前文明静滞所', en: '-3,000 m · Hall of Stasis Ancient Vault' },
      desc: { zh: 'Cycles OptiX 离线光追无尽石棺矩阵与保存者琥珀巨眼。', en: 'Cycles OptiX sarcophagus matrix & Preserver amber rings paired with archive reference.' },
    },
    {
      src: 'assets/films/ep02-07-light-beam.jpg', category: 'ep02', filmId: 'ep02', chapterIdx: 7,
      engine: 'Godot 4.8 AgX',
      title: { zh: '《穿云之光》· Zone-1 体积光柱点火', en: 'Light Piercing Clouds · Zone-1 Beam Ignition' },
      desc: { zh: '0.000 秒锁死十秒倒计时重拍，城外 260 米能量井光柱贯通特里蒙夜空。', en: 'Locked to 0.000 s countdown drop, illuminating the Trimounts skyline.' },
    },
    {
      src: 'assets/films/ep02-08-galleria.jpg', category: 'ep02', filmId: 'ep02', chapterIdx: 8,
      engine: 'Blender 5.3 + Matte',
      title: { zh: '+5000 米 · 万星园穹顶与遮罩大字', en: '+5,000 m · Galleria Stellaria & Matte' },
      desc: { zh: '540 帧两段机械顿挫展开穹顶，WebGL2 Object-ID 遮罩实现大字穿行浑天仪后方。', en: '540f 2-beat dome sweep with Object-ID matte occlusion behind the golden armillary.' },
    },
    {
      src: 'assets/films/ep02-09-lensing.jpg', category: 'ep02', filmId: 'ep02', chapterIdx: 9,
      engine: 'Blender 5.3 Cycles',
      title: { zh: '+6152.31 米 · 折射星荚引力透镜破天', en: '+6,152.31 m · Refractive Starpod Breach' },
      desc: { zh: '12 秒无间断《星际穿越》级 3D 光学折射波纹与海拔标尺击穿红线。', en: '12 s uninterrupted 3D refractive Starpod lensing breaching 6152.31 m.' },
    },
    {
      src: 'assets/films/ep02-10-twin-moons.jpg', category: 'ep02', filmId: 'ep02', chapterIdx: 10,
      engine: 'Blender 5.3 Cycles',
      title: { zh: '莱茵空洞 · 光子环与真实双月重叠', en: 'Rhine Hole · Photon Ring & Binary Twin Moons' },
      desc: { zh: '12 秒深空仰拍卡冈图雅光子环，银白主月与珠光伴月斜向交叠。', en: '12 s Gargantua photon ring opening onto the diagonal binary Twin Moons.' },
    },
    {
      src: 'assets/films/ep02-12-dawn-avenue.jpg', category: 'ep02', filmId: 'ep02', chapterIdx: 12,
      engine: 'Godot 4.8',
      title: { zh: '破晓特里蒙 · 莱茵橙箭大道拉起', en: 'Trimounts Dawn · Rhine Avenue Pull-Up' },
      desc: { zh: '暖金朝阳照亮双环莱茵总部与 98 米橙箭迎宾大道。', en: 'Golden dawn over Double-Ring Rhine HQ and 98 m ceremonial avenue.' },
    },

    // EP01 Selected Stills
    {
      src: 'assets/films/ep01-01-opening.jpg', category: 'ep01', filmId: 'ep01', chapterIdx: 0,
      engine: 'Godot 4.8 + MH',
      title: { zh: '龙门 1097 · 暮夜维港霓虹天际线', en: 'Lungmen 1097 · Neon Harbour Dusk Swoop' },
      desc: { zh: '4,239 栋程序化龙门建筑与 9 座地标建筑构成的高密度滨水都市。', en: '4,239 procedural buildings & 9 hero landmarks overlooking the dusk valley.' },
    },
    {
      src: 'assets/films/ep01-04-blade-matte.jpg', category: 'ep01', filmId: 'ep01', chapterIdx: 5,
      engine: 'Godot + Matte',
      title: { zh: '切城核心 · 168 米刃形主塔前景遮罩', en: 'Chernobog Core · 168 m Blade-Tower Matte' },
      desc: { zh: '实机前景遮罩让巨幅标题干净穿插于 168 米乌萨斯刃形主塔后方。', en: 'Foreground matte cleanly occluding kinetic typography behind the 168 m spire.' },
    },
    {
      src: 'assets/films/ep01-05-radar-vector.jpg', category: 'ep01', filmId: 'ep01', chapterIdx: 6,
      engine: 'Godot 4.8',
      title: { zh: '宏观矢量 · 28 km 河谷干道与雷达锁定', en: 'Macro Vector · 28 km Valley Trunk & Radar' },
      desc: { zh: 'Copernicus 30m 真实河谷等高线叠加贴路推进红箭与逐拍六边形扩散。', en: 'Copernicus DEM contours with trunk trajectory vectors and beat-synced hex radar.' },
    },
    {
      src: 'assets/films/ep01-06-climax-duel.jpg', category: 'ep01', filmId: 'ep01', chapterIdx: 8,
      engine: 'MotionHarness',
      title: { zh: '136 BPM 高潮加长段 · 核心塔顶对决', en: '136 BPM Extended Climax · Apex Tower Duel' },
      desc: { zh: '2K60 终版独有 4 小节 136 BPM 核心塔顶对决演出与无缝回归 3D 河谷。', en: '4-bar extended 136 BPM duel choreography seamlessly returning to the 3D standoff.' },
    },
    {
      src: 'assets/films/ep01-07-standoff.jpg', category: 'ep01', filmId: 'ep01', chapterIdx: 8,
      engine: 'MotionHarness + VFX',
      title: { zh: '核心控制塔 · 烈焰焚天与赤霄斩击', en: 'Core Command Tower · Blazing Climax Cleave' },
      desc: { zh: '136 BPM 鼓点触发全屏斩击特效与零滤镜多级硬件电影辉光。', en: 'Beat-synced cleave VFX and custom multi-pass cinema bloom on the core tower.' },
    },
    {
      src: 'assets/films/ep01-ch08-core-halt.jpg', category: 'ep01', filmId: 'ep01', chapterIdx: 9,
      engine: 'Godot 4.8',
      title: { zh: '核心城紧急刹停 · 距龙门西门 1.6 km', en: 'Core City Steam Halt · 1.6 km NW of Gate' },
      desc: { zh: '10 板块装甲核心城 0.0 km/h 紧急制动，汽轮机高压蒸汽泄压。', en: '10-plate armored core city halts at 0.0 km/h with venting steam plumes.' },
    },

    // Engineering & PCG Foundations (Preserved)
    {
      src: 'assets/02-g0-terrain3d-vs-clipmap.jpg', category: 'tech',
      engine: 'G0 · GPU Clipmap',
      title: { zh: 'G0 地形引擎基准 · 自研 GPU Clipmap 827 FPS', en: 'G0 Benchmark · Custom GPU Clipmap (827 FPS)' },
      desc: { zh: '28×28 km 真实 DEM 地形：827.2 FPS 均值 / 613.5 FPS 1% Low，较 Terrain3D 提升 2.9×。', en: '28×28 km real DEM heightfield: 2.9× avg FPS & 10× 1% low vs. Terrain3D.' },
    },
    {
      src: 'assets/06-g2-blueprint-to-greybox.jpg', category: 'tech',
      engine: 'ADR-004 PCG',
      title: { zh: 'ADR-004 管线 · 张量场路网与 OBB 地块到实机 3D', en: 'ADR-004 Pipeline · Tensor Roads & OBB to Godot 3D' },
      desc: { zh: '离线 Python 确定性生成 4,939 条道路与 OBB 细分地块，Godot 零生成逻辑直载渲染。', en: 'Deterministic offline Python tensor-field roads & OBB parcels loaded straight into Godot.' },
    },
    {
      src: 'assets/12-g2-l5-lod-impostor.jpg', category: 'tech',
      engine: 'G2-E · L5 LOD',
      title: { zh: 'L5 三级 LOD 与 1-Draw-Call 全景公告板', en: 'L5 3-Tier LOD & 1-Draw-Call Panoramic Impostor' },
      desc: { zh: '13.19M 三角面龙门全城在 2560×1415 稳跑 66.4 FPS，远景单 Draw Call 呈现。', en: 'Holds 66.4 FPS across 13.19M tris with merged hull proxies & 1-DC distant impostor.' },
    },
    {
      src: 'assets/16-g3b-departure-storyboard.jpg', category: 'tech',
      engine: 'G3-B · Chassis',
      title: { zh: 'G3-B 龙门 9 板块全城起航 6 阶段编排', en: 'G3-B 6-Phase Full-City Departure Choreography' },
      desc: { zh: '90 组液压支腿收起、泄压蒸汽与 57 条持久化履带压痕，4K60 可逆离线编排。', en: '90 hydraulic jacks, venting steam & 57 persistent track trails in reversible 4K60 choreography.' },
    },
    {
      src: 'assets/18-g3c-lungmen-vs-chernobog.jpg', category: 'tech',
      engine: 'G3-C · Grammar',
      title: { zh: 'G3-C 跨文明文法验证 · 龙门 vs 切尔诺伯格', en: 'G3-C Cross-Faction Proof · Lungmen vs. Chernobog' },
      desc: { zh: '同一 PCG 引擎零代码分叉，仅切换 YAML 建筑文法与双体装甲底盘即生成乌萨斯核心城。', en: 'Same PCG engine with pure YAML grammar & catamaran chassis swap generates Ursus Chernobog.' },
    },
    {
      src: 'assets/24-web-mvp-diorama-vs-prts.jpg', category: 'tech',
      engine: 'Phase 3 · Three.js',
      title: { zh: 'Phase 3 Web 3D 核心圈沙盘 · 微缩 / PRTS 双态', en: 'Phase 3 Web 3D MVP · Diorama vs. PRTS Tactical View' },
      desc: { zh: 'React 19 + TypeScript + Three.js 500 六角格沙盘，0.35s 丝滑切换微缩与战术全息视角。', en: '500-hex Three.js strategy sandbox with 0.35 s transition between Diorama and PRTS HUD.' },
    },
  ],

  milestones: [
    {
      phase: 'Phase 5 · v2.5',
      name: { zh: '《孤星》特里蒙混合制片长片', en: 'Lone Trail · Trimounts Hybrid Feature' },
      scope: {
        zh: '12 板块哥伦比亚沙盘、4 态分析白模、地下 -3000m 静滞所、+240m 首次空战、+5000m 万星园、+6152.31m 折射星荚与双月；ADR-005 混合制片',
        en: '12-plate Trimounts, 4 analytical sandtable modes, -3000 m Hall of Stasis, +240 m air battle, +5000 m Galleria, +6152.31 m Starpod breach & Twin Moons (ADR-005)',
      },
      metric: '4m44s Native 2K60 · 42 Shots · 343/343 Tests PASS',
    },
    {
      phase: 'Phase 4 · R4',
      name: { zh: '《切尔诺伯格逼近龙门》2K60 终版', en: 'Chernobog Approaching Lungmen 2K60 Final' },
      scope: {
        zh: '54 镜声明式导演系统、4 乐章 136 BPM 精准卡点、168m 刃形塔前景遮罩大字、双路声波通讯与核心塔顶加长高潮',
        en: '54-beat declarative 3D director, 4-movement 136 BPM beat sync, 168 m blade-tower matte, dual oscilloscope comms & extended tower climax',
      },
      metric: '3m07s Native 2K60 · 11,224 Frames · 0.0 m Clearance Error',
    },
    {
      phase: 'G3-A / B / C',
      name: { zh: '参数化履带底盘 · 全城起航 · 切城双城文法', en: 'Parametric Chassis · Departure · Chernobog Grammar' },
      scope: {
        zh: '15 套 Blender 履带套件、90 支液压支腿、6 阶段全城起航与 57 条履带印迹；零分叉 YAML 文法生成 10 板块切尔诺伯格',
        en: '15 Blender chassis kits (15/15 QA), 90 hydraulic jacks, 6-phase departure, plus 10-plate Chernobog via pure YAML grammar swap',
      },
      metric: '1,131 Chernobog Bldgs · 41 GLBs · 638 MB VRAM',
    },
    {
      phase: 'G2 · City PCG',
      name: { zh: '龙门全城离线 PCG 与 L5 三级 LOD', en: 'Lungmen Offline PCG & L5 3-Tier LOD' },
      scope: {
        zh: '对称张量场路网（4,939 边）、OBB 细分、WFC 贫民区、4,239 栋程序化建筑、9 座地标与 1-Draw-Call 远景公告板',
        en: 'Tensor roads (4,939 edges), OBB parcels, WFC slums, 4,239 procedural buildings, 9 landmarks & 1-DC distant impostor',
      },
      metric: '66.4 FPS @ 2560×1415 · 13.19M Tris · 1-DC LOD2',
    },
    {
      phase: 'G0 – G1',
      name: { zh: 'Copernicus DEM 地形与自研 GPU Clipmap', en: 'Real DEM Terrain & Custom GPU Clipmap' },
      scope: {
        zh: '28×28 km 真实 30m 高程、Taichi CUDA 水力侵蚀、D8 河网、8 层地貌混合、坡度 A* 高速高架与 45,611 植被散布',
        en: '28×28 km Copernicus GLO-30 DEM, Taichi CUDA hydraulic erosion, D8 rivers, 8-layer biomes, A* viaducts & 45,611 scatter',
      },
      metric: '827.2 FPS Avg · 613.5 FPS 1% Low · 64.5 ms Cold Load',
    },
    {
      phase: 'Phase 3',
      name: { zh: 'Web 3D 核心圈可玩沙盘原型', en: 'Web 3D Core Circle Interactive MVP' },
      scope: {
        zh: 'React 19 + TypeScript + Three.js 500 六角格 4 阵营战略循环，微缩 3D 沙盘与 PRTS 全息视图双态切换',
        en: 'React 19 + TypeScript + Three.js 500-hex 4-faction loop with 0.35 s Diorama / PRTS tactical transition',
      },
      metric: '134/134 Vitest PASS · Playwright E2E Verified',
    },
  ],
};
