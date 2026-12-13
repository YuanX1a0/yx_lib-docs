/* yx_lib documentation site — no build step, no dependencies. */
(function () {
  'use strict';

  var NAV = [
    {
      label: '开始',
      items: [
        { id: 'overview', title: '概览', href: '#/' },
        { id: 'installation', title: '安装', href: '#/installation' },
        { id: 'quickstart', title: '快速开始', href: '#/quickstart' },
        { id: 'migration', title: '从 ox_target 迁移', href: '#/migration' },
      ],
    },
    {
      label: '交互',
      items: [
        { id: 'interaction', title: '情境交互', href: '#/interaction' },
        { id: 'design', title: '提示与动效', href: '#/design/prompt' },
        { id: 'compat', title: 'Target 兼容', href: '#/compat' },
        { id: 'provider', title: '切换 Provider', href: '#/provider' },
      ],
    },
    {
      label: 'UI 组件',
      items: [
        { id: 'ui', title: '组件总览', href: '#/ui' },
        { id: 'notify', title: 'Notification', href: '#/notify' },
        { id: 'textui', title: 'Text UI', href: '#/textui' },
        { id: 'progress', title: 'Progress', href: '#/progress' },
        { id: 'listmenu', title: 'List Menu', href: '#/listmenu' },
        { id: 'contextmenu', title: 'Context Menu', href: '#/contextmenu' },
        { id: 'radialmenu', title: 'Radial Menu', href: '#/radialmenu' },
        { id: 'input', title: 'Input Dialog', href: '#/input' },
        { id: 'alert', title: 'Alert Dialog', href: '#/alert' },
        { id: 'skill', title: 'Skill Check', href: '#/skill' },
      ],
    },
    {
      label: 'API',
      items: [
        { id: 'api', title: '注册交互点', href: '#/api' },
        { id: 'options', title: '选项与图标', href: '#/options' },
        { id: 'exports', title: '导出总览', href: '#/exports' },
        { id: 'server', title: '服务端 API', href: '#/server' },
        { id: 'utils', title: 'Keybind / 语言 / 工具', href: '#/utils' },
        { id: 'zones', title: 'Points / Zones', href: '#/zones' },
        { id: 'lifecycle', title: '生命周期与焦点', href: '#/lifecycle' },
      ],
    },
    {
      label: '参考',
      items: [
        { id: 'configuration', title: '配置项', href: '#/configuration' },
        { id: 'settings', title: '设置面板', href: '#/settings' },
        { id: 'debug', title: '调试与排错', href: '#/debug' },
        { id: 'performance', title: '性能', href: '#/performance' },
        { id: 'security', title: '安全边界', href: '#/security' },
        { id: 'limitations', title: '限制与边界', href: '#/limitations' },
        { id: 'faq', title: '常见问题', href: '#/faq' },
        { id: 'changelog', title: '更新日志', href: '#/changelog' },
        { id: 'roadmap', title: '开发路线', href: '#/roadmap' },
      ],
    },
  ];

  var PAGES = {};

  PAGES.overview = {
    title: '概览',
    group: '开始',
    description: 'yx_lib 是一个面向 FiveM 的通用 UI 与情境交互框架。',
    body: `
      <h1>yx_lib</h1>
      <p class="lede">FiveM 通用 UI 与情境交互框架。交互提示贴在物体本身：看向可交互的点，点上出现图标、动作名称和确认键；多个动作在滚筒上滚动切换。</p>

      <h2 id="status">当前状态</h2>
      <p>情境交互与全部 11 类 UI 组件均已有实现代码：</p>
      <ul>
        <li><strong>情境交互</strong>：实体、模型、区域、网络实体、全局目标与自身目标；骨骼锚点；滚筒、按住、圆点与遮挡。</li>
        <li><strong>Notification</strong>：四类语义、计时、堆叠与队列上限。</li>
        <li><strong>Text UI、Progress Bar、Progress Circle</strong>：非阻断提示与客户端计时进度。</li>
        <li><strong>List Menu</strong>：场景交互的纵向列表，↑ / ↓ 选择、<code>E</code> 确认、<code>ESC</code> 退出。</li>
        <li><strong>Context Menu</strong>：对象操作，支持多级子菜单、危险项与分组。</li>
        <li><strong>Input Dialog、Alert Dialog</strong>：键鼠 / 键盘可操作的模态。</li>
        <li><strong>Radial Menu、Skill Check</strong>：方向选择与限时判定。</li>
        <li><strong>Target 兼容</strong>：回答 <code>ox_target</code>、<code>qtarget</code>、<code>qb-target</code> 的客户端导出。</li>
      </ul>
      <p>所有组件共用同一套 <code>--yx-*</code> 设计令牌与 NUI 页面，并已通过浏览器预览和离线 Lua 测试；尚未在真实 FiveM 客户端验证。</p>

      <div class="callout warn">
        <span class="ico">!</span>
        <div>
          <p><strong>未在真实服务器验证。</strong>当前行为已在浏览器预览与离线 Lua 测试中验证；手感、分辨率、原生 HUD 冲突与手柄映射仍需进服确认。</p>
        </div>
      </div>

      <h2 id="quick-start">最小示例</h2>
      <p>在任意客户端资源里注册一个带两个动作的点。第二个动作需要按住 1.2 秒。</p>
      <pre data-lang="lua"><code>exports.yx_lib:registerEntity({
    entity = vehicle,
    label = 'Vehicle',
    options = {
        {
            id = 'hood',
            label = 'Open hood',
            icon = 'fa-solid fa-car',
            bone = 'bonnet',
            onSelect = function(entity)
                SetVehicleDoorOpen(entity, 4, false, false)
            end,
        },
        {
            id = 'inspect',
            label = 'Inspect',
            icon = 'fa-solid fa-magnifying-glass',
            hold = 1200,
            onSelect = function(entity) print(('inspected %s'):format(entity)) end,
        },
    },
})</code></pre>

      <h2 id="interaction-glance">交互一览</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>规则</th><th>默认值</th></tr></thead>
          <tbody>
            <tr><td>圆点显示距离</td><td>7.0 m</td></tr>
            <tr><td>提示打开距离</td><td>2.6 m + 0.75 缓冲</td></tr>
            <tr><td>聚焦范围</td><td>屏幕中心 0.22（按宽高比校正）</td></tr>
            <tr><td>确认 / 切换</td><td><code>E</code> / 滚轮、D-pad</td></tr>
            <tr><td>遮挡</td><td>摄像机射线，100 ms 缓存</td></tr>
          </tbody>
        </table>
      </div>
      <p>完整行为见 <a href="#/interaction">情境交互</a>，视觉参数见 <a href="#/design/prompt">提示与动效</a>。</p>

      <h2 id="reference-project">与 sd-interact 的关系</h2>
      <p>交互语义与视觉参数参考了 <a href="https://github.com/Samuels-Development/sd-interact" target="_blank" rel="noreferrer">sd-interact</a> 的公开行为：贴点提示、滚筒、按住描边、圆点与设备键位。yx_lib 是独立实现，没有复制其源码或素材；两者的 API、注册模型和配置结构不同。</p>

      <h2 id="security">安全边界</h2>
      <div class="callout danger">
        <span class="ico">!</span>
        <div>
          <p><strong>客户端交互不是授权。</strong>提示层只负责展示与派发回调。金钱、物品、权限、距离、所有权与奖励必须由服务端使用权威数据复核。</p>
        </div>
      </div>
    `,
  };

  PAGES.installation = {
    title: '安装',
    group: '开始',
    description: '构建 NUI、部署 Resource，并让现有 ox_target 脚本直接出现提示。',
    body: `
      <h1>安装</h1>
      <p class="lede">yx_lib 是单个 FiveM Resource。构建一次前端，把整个目录放进 resources，按顺序启动即可。</p>

      <h2 id="build">构建 NUI</h2>
      <pre data-lang="bash"><code>cd web
npm install
npm run build</code></pre>
      <p>构建产物在 <code>web/dist/</code>，由 <code>fxmanifest.lua</code> 的 <code>ui_page</code> 加载。</p>

      <h2 id="deploy">部署</h2>
      <ol>
        <li>把完整的 <code>yx_lib</code> 目录复制到服务器的 resources 目录，包含 <code>fxmanifest.lua</code>、<code>client/</code> 与 <code>web/dist/</code>。</li>
        <li>在 <code>server.cfg</code> 中先启动 yx_lib，再启动调用它的资源。</li>
        <li>重启服务器或在控制台执行 <code>ensure yx_lib</code>。</li>
      </ol>
      <pre data-lang="cfg"><code>ensure yx_lib
ensure my_scripts</code></pre>

      <h2 id="first-prompt">第一个提示</h2>
      <p>用一个现有 ox_target 调用测试。脚本不需要改：yx_lib 在真正的 ox_target 未运行时回答它的客户端导出。</p>
      <pre data-lang="lua"><code>local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)

exports.ox_target:addLocalEntity(vehicle, {
    {
        name = 'demo:hood',
        label = 'Open hood',
        icon = 'fa-solid fa-car',
        bones = { 'bonnet' },
        distance = 2.0,
        onSelect = function(data)
            SetVehicleDoorOpen(data.entity, 4, false, false)
        end,
    },
})</code></pre>
      <p>走近车头并看向引擎盖：提示会出现在引擎盖的骨骼位置，而不是车辆中心。</p>

      <h2 id="replace-target">替换 ox_target</h2>
      <p>兼容层只在一个 provider 名称没有被其他资源占用时生效。两种常见做法：</p>
      <ul>
        <li>从服务器移除真正的 <code>ox_target</code>，让 yx_lib 回答它的导出。</li>
        <li>脚本硬声明了 <code>dependency 'ox_target'</code> 时，保留一个同名空资源，或给该脚本的 manifest 加上 <code>provide 'ox_target'</code>。</li>
      </ul>
      <div class="callout warn">
        <span class="ico">!</span>
        <div><p>不要让真正的 target 资源与兼容层同时运行。yx_lib 检测到同名 provider 运行时会主动让位，但两个资源同时回答导出会产生不可预测的行为。</p></div>
      </div>

      <h2 id="verify">验证清单</h2>
      <ul>
        <li>靠近可交互点 7 m 内出现圆点。</li>
        <li>进入 2.6 m 左右，提示在物体上打开。</li>
        <li>滚轮切换动作，<code>E</code> 执行；带 <code>hold</code> 的动作需要按住。</li>
        <li>转身或被墙遮挡时提示关闭。</li>
        <li>进入载具、开镜、打开暂停菜单或 NUI 菜单时提示隐藏。</li>
      </ul>
    `,
  };

  PAGES.interaction = {
    title: '情境交互',
    group: '交互',
    description: '焦点选择、距离、遮挡、圆点、按住与输入规则。',
    body: `
      <h1>情境交互</h1>
      <p class="lede">一个点是否显示、是否打开、是否被选中，由客户端每帧计算；提示层只接收结果。</p>

      <h2 id="distances">距离</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>概念</th><th>默认</th><th>作用</th></tr></thead>
          <tbody>
            <tr><td><code>distance</code></td><td>7.0 m</td><td>点进入这个范围后显示为圆点</td></tr>
            <tr><td><code>interactDistance</code></td><td>2.6 m</td><td>提示可以打开的距离</td></tr>
            <tr><td><code>Slack</code></td><td>0.75 m</td><td>加到可用距离上；玩家伸手够到柜台或车门近侧</td></tr>
            <tr><td>选项 <code>distance</code></td><td>—</td><td>该动作单独要求更近，同样加 Slack</td></tr>
          </tbody>
        </table>
      </div>
      <p>实际打开距离是 <code>interactDistance + Slack</code>。如果点的 <code>distance</code> 小于可用距离，会被提升到可用距离。</p>

      <h2 id="focus">谁获得焦点</h2>
      <ol>
        <li>候选必须满足：在屏幕内、在可用距离内、离屏幕中心不超过 <code>FocusRadius</code>（0.22，按宽高比校正）。</li>
        <li>打分 = 离中心距离 + 玩家距离 × 0.01。分数最低者胜出。</li>
        <li>当前焦点有粘性：另一个点需要比它近中心 0.03 以上才会抢走焦点，避免视角微动时闪烁。</li>
        <li>如果胜出者被墙挡住，会跳过它并重新选择，最多尝试 3 个。</li>
      </ol>

      <h2 id="dots">圆点与环</h2>
      <p>范围内的其他点显示为圆点。透明度随距离衰减：越远越淡，最低 0.25。进入可用距离后变成环。以下情况圆点会消失：</p>
      <ul>
        <li>与当前提示在同一个实体上（同一辆车的其他部件不重复画点）。</li>
        <li>离打开的提示太近（默认 120 px @1080p）。</li>
        <li>屏幕外或被遮挡。</li>
      </ul>
      <p>屏幕上靠得太近的圆点（默认 28 px）会合并成一个，按透明度加权取平均位置。</p>

      <h2 id="occlusion">遮挡</h2>
      <p>从摄像机向锚点发射射线（flags = 地图、载具、物体），忽略目标自身实体；命中点距离锚点小于 0.2 m 视为可见。结果缓存 <code>LosEveryMs</code>（100 ms）。</p>

      <h2 id="hold">按住</h2>
      <p>选项带 <code>hold</code>（毫秒）时，按下开始计时，方块外圈顺时针填充；提前松开会回退并取消。完成时再次确认选项仍然存在且是同一个，才执行回调。</p>

      <h2 id="hide">何时隐藏</h2>
      <ul>
        <li>暂停菜单打开。</li>
        <li>NUI 菜单持有焦点（<code>IsNuiFocused</code>）。</li>
        <li>玩家死亡。</li>
        <li>玩家自由瞄准（<code>HideWhileAiming</code>）。</li>
        <li>玩家在载具内，除非该点设置 <code>allowInVehicle = true</code>。</li>
      </ul>

      <h2 id="controls">输入</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>行为</th><th>键鼠</th><th>手柄</th></tr></thead>
          <tbody>
            <tr><td>确认</td><td><code>E</code></td><td>D-pad 右</td></tr>
            <tr><td>下一个</td><td>滚轮下</td><td>D-pad 下</td></tr>
            <tr><td>上一个</td><td>滚轮上</td><td>D-pad 上</td></tr>
          </tbody>
        </table>
      </div>
      <p>这些是 FiveM key mapping，玩家可在 <em>设置 → 按键绑定 → FiveM</em> 中改绑，键位块会显示实际绑定键。选项多于一个时，客户端会屏蔽滚轮、D-pad 和手机相关控制，避免同时切换武器或打开电话。</p>
      <p><strong>滚动不循环：</strong>到第一项或最后一项就停住，和参考实现一致。</p>

      <h2 id="after-action">执行之后</h2>
      <p>执行前会重新扫描：目标或动作已经失效时直接关闭，不调用回调。执行后提示立即关闭；如果动作改变了世界状态（例如打开车门），下一次扫描会按新状态重新生成选项。</p>
    `,
  };

  PAGES.design = {
    title: '提示与动效',
    group: '交互',
    description: '提示层的结构、尺寸、颜色、状态与动画参数。',
    body: `
      <h1>提示与动效</h1>
      <p class="lede">提示由「贴点方块 + 滚筒 + 标题/键位」组成，1080p 为设计基准，随屏幕高度缩放。</p>

      <h2 id="anatomy">结构</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>元素</th><th>规格（1080p）</th></tr></thead>
          <tbody>
            <tr><td>选中方块</td><td>38 × 38，圆角 11，暖白 <code>#f8f8f6</code>，深墨图标</td></tr>
            <tr><td>相邻方块</td><td>28 × 28，圆角 8，玻璃底 50%，1 px 内描边 18%</td></tr>
            <tr><td>行距</td><td>44；只绘制选中项与上下各一项</td></tr>
            <tr><td>图标</td><td>选中 19，相邻 14，线宽 2.25</td></tr>
            <tr><td>标题</td><td>17 px / 700，行高 22，字距 -0.012em</td></tr>
            <tr><td>描述</td><td>12.5 px / 500，行高 17，最多 340 px 宽</td></tr>
            <tr><td>键位块</td><td>高 21，圆角 6，暖白底深墨字</td></tr>
            <tr><td>按住描边</td><td>外扩 4，路径 46 × 46，圆角 15，线宽 2.25</td></tr>
            <tr><td>圆点 / 环</td><td>7 / 12，暖白；透明度随距离衰减</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="colors">颜色</h2>
      <dl class="kv">
        <dt>--yx-bone</dt><dd><code>#f8f8f6</code> 选中文案、键位块、描边</dd>
        <dt>--yx-ink</dt><dd><code>#141619</code> 选中方块上的图标与文字</dd>
        <dt>--yx-glass</dt><dd><code>rgba(16, 18, 22, 0.5)</code> 未选中方块</dd>
        <dt>--yx-glass-edge</dt><dd><code>rgba(255, 255, 255, 0.18)</code> 内描边</dd>
        <dt>阴影</dt><dd>三层文字投影 + 方块外部轻投影，保证亮墙前可读</dd>
      </dl>

      <h2 id="motion">动效</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>动作</th><th>参数</th></tr></thead>
          <tbody>
            <tr><td>展开</td><td>240 ms，从 0.8 放大，<code>cubic-bezier(.2,1.35,.45,1)</code></td></tr>
            <tr><td>收起</td><td>150 ms，缩到 0.9 并淡出</td></tr>
            <tr><td>滚筒位移</td><td>180 ms，<code>cubic-bezier(.2,.8,.2,1)</code></td></tr>
            <tr><td>标题切换</td><td>170 ms 左移淡入</td></tr>
            <tr><td>点间滑移</td><td>140 ms 三次缓出</td></tr>
            <tr><td>减少动态</td><td><code>prefers-reduced-motion</code> 下全部降为 0.01 ms</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="glyphs">设备键位</h2>
      <p>手柄按键用 SVG 绘制：面键是字母圆形，D-pad 是十字并填充被按下的那一臂，肩键 / 扳机是短标签。键鼠显示实际绑定的键名，超过 6 个字符会截断。</p>

      <h2 id="accessibility">可读性</h2>
      <ul>
        <li>标题与键位块保持高对比；文字始终带暗色投影。</li>
        <li>状态不只靠颜色：按住有描边进度，动作有名称。</li>
        <li>提示不抢 NUI 焦点，不显示鼠标指针。</li>
        <li>跟随屏幕高度的缩放下限 0.75，避免小窗口字号不可读。</li>
      </ul>
    `,
  };

  PAGES.api = {
    title: '注册交互点',
    group: 'API',
    description: 'registerEntity、registerModel、registerZone 与共享字段。',
    body: `
      <h1>注册交互点</h1>
      <p class="lede">所有注册都是客户端本地声明。它们只决定显示与回调，不授予服务端权限。</p>

      <h2 id="exports">导出函数</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>导出</th><th>参数</th><th>返回</th></tr></thead>
          <tbody>
            <tr><td><code>registerEntity</code></td><td><code>data</code></td><td>registration id</td></tr>
            <tr><td><code>registerModel</code></td><td><code>data</code></td><td>registration id</td></tr>
            <tr><td><code>registerZone</code></td><td><code>data</code></td><td>registration id</td></tr>
            <tr><td><code>update</code></td><td><code>id, patch</code></td><td>boolean</td></tr>
            <tr><td><code>unregister</code></td><td><code>id</code></td><td>boolean</td></tr>
            <tr><td><code>unregisterOwner</code></td><td><code>resourceName</code></td><td>移除数量</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="entity">实体</h2>
      <pre data-lang="lua"><code>local id = exports.yx_lib:registerEntity({
    entity = vehicle,
    label = 'Vehicle',
    icon = 'fa-solid fa-car',
    distance = 7.0,
    interactDistance = 2.6,
    bone = 'bonnet',          -- 可选：骨骼名
    anchor = vector3(0, 0, 0.2), -- 可选：本地偏移
    priority = 0,
    canInteract = function(entity, distance, id) return IsVehicleSeatFree(entity, -1) end,
    options = {
        {
            id = 'open',
            label = 'Open hood',
            icon = 'fa-solid fa-car',
            onSelect = function(entity) SetVehicleDoorOpen(entity, 4, false, false) end,
        },
    },
})</code></pre>

      <h2 id="model">模型</h2>
      <pre data-lang="lua"><code>exports.yx_lib:registerModel({
    models = { 'prop_vend_soda_01', 'prop_vend_soda_02' },
    label = 'Vending machine',
    interactDistance = 1.8,
    options = {
        { id = 'use', label = 'Buy a drink', icon = 'fa-solid fa-cup-soda', onSelect = function(entity) end },
    },
})</code></pre>
      <p>模型注册只考虑玩家 12 m 内、模型哈希匹配的 ped / object / vehicle。每秒重新枚举实体池。</p>

      <h2 id="zone">区域</h2>
      <pre data-lang="lua"><code>exports.yx_lib:registerZone({
    shape = 'circle', -- circle | sphere | box | poly
    coords = vector3(100.0, 200.0, 30.0),
    radius = 1.5,
    height = 2.0,      -- 可选：限制 Z 范围
    label = 'Service counter',
    options = {
        { id = 'serve', label = 'Request service', onSelect = function() end },
    },
})</code></pre>
      <p><code>box</code> 使用 <code>size = vector3(width, length, height)</code> 与 <code>heading</code>；<code>poly</code> 使用 <code>points</code>（至少三个点）。</p>

      <h2 id="shared">共享字段</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>字段</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>id</code></td><td>可选；省略时自动生成，重复会报错</td></tr>
            <tr><td><code>owner</code></td><td>可选；通常由调用资源自动推断，资源停止时自动清理</td></tr>
            <tr><td><code>label</code></td><td>交互点名称（提示层不直接显示，保留给调试与 API）</td></tr>
            <tr><td><code>icon</code></td><td>默认图标，选项可覆盖</td></tr>
            <tr><td><code>distance</code></td><td>圆点显示距离，默认 7.0</td></tr>
            <tr><td><code>interactDistance</code></td><td>提示打开距离，默认 2.6</td></tr>
            <tr><td><code>surface</code></td><td>为 true 时锚定到模型包围盒离玩家最近的一面</td></tr>
            <tr><td><code>lineOfSight</code></td><td>默认 true；设为 false 可关闭该点的遮挡检测</td></tr>
            <tr><td><code>allowInVehicle</code></td><td>允许在载具内显示这个点</td></tr>
            <tr><td><code>priority</code></td><td>同分时的优先值，默认 0</td></tr>
            <tr><td><code>options</code></td><td>数组或返回数组的函数</td></tr>
          </tbody>
        </table>
      </div>
      <p><code>options</code> 为函数时签名是 <code>(entity, distance, registrationId)</code>，每次扫描调用，必须轻量且无副作用。</p>

      <h2 id="update">更新与清理</h2>
      <pre data-lang="lua"><code>exports.yx_lib:update(id, { label = 'Updated', options = newOptions })
exports.yx_lib:unregister(id)
exports.yx_lib:unregisterOwner(GetCurrentResourceName())</code></pre>
      <p>注册归属于调用资源；该资源停止时，它的注册会自动移除。</p>
    `,
  };

  PAGES.options = {
    title: '选项与图标',
    group: 'API',
    description: '动作字段、条件显示、动态标签与图标解析。',
    body: `
      <h1>选项与图标</h1>
      <p class="lede">一个选项就是滚筒里的一项。不可用的选项会被隐藏，而不是显示成灰色行。</p>

      <h2 id="fields">字段</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>字段</th><th>类型</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>id</code></td><td>string</td><td>必填；同一点内必须唯一，重复会跳过</td></tr>
            <tr><td><code>label</code></td><td>string</td><td>必填；可用 <code>canInteract</code> 的第二个返回值动态替换</td></tr>
            <tr><td><code>onSelect</code></td><td>function</td><td>必填；<code>(entity, optionId)</code></td></tr>
            <tr><td><code>description</code></td><td>string</td><td>标题下方第二行</td></tr>
            <tr><td><code>icon</code></td><td>string</td><td>Font Awesome 类名或图标名</td></tr>
            <tr><td><code>hold</code></td><td>number</td><td>按住毫秒数；0 / 省略为点按</td></tr>
            <tr><td><code>distance</code></td><td>number</td><td>该动作额外要求的距离</td></tr>
            <tr><td><code>order</code></td><td>number</td><td>排序值，默认数组顺序</td></tr>
            <tr><td><code>args</code></td><td>any</td><td>透传给 <code>canInteract</code></td></tr>
            <tr><td><code>canInteract</code></td><td>function</td><td><code>(entity, coords, args, distance)</code>，可返回第二个值作为当前标签</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="gating">条件显示</h2>
      <pre data-lang="lua"><code>{
    id = 'rob',
    label = 'Rob the till',
    icon = 'fa-solid fa-hand',
    hold = 3000,
    canInteract = function(entity, coords, args, distance)
        if IsPedArmed(PlayerPedId(), 4) then return true, 'Rob the till' end
        return false
    end,
    onSelect = function(entity) end,
}</code></pre>
      <p>返回 <code>false</code> 时该选项完全隐藏。没有 <code>onSelect</code>、ID 重复、超出自身距离的选项同样不会显示。</p>

      <h2 id="icons">图标</h2>
      <p><code>icon</code> 先用 Font Awesome 风格解析（<code>fa-solid fa-car</code>），再按名称匹配内置图标（<code>car</code>、<code>hand</code>、<code>key</code>、<code>box</code>、<code>phone</code>、<code>warehouse</code> 等）。未知名称回退为圆点，不会留下空方块。</p>
      <p>图标由 <a href="https://lucide.dev" target="_blank" rel="noreferrer">Lucide</a>（ISC）渲染，不包含 Rockstar 或 GTA 资产。</p>

      <h2 id="example-hold">按住示例</h2>
      <pre data-lang="lua"><code>{
    id = 'seize',
    label = 'Seize',
    description = 'Keep the key down until the outline fills',
    icon = 'fa-solid fa-hand',
    hold = 1500,
    onSelect = function(entity, id) TriggerServerEvent('my:seize', NetworkGetNetworkIdFromEntity(entity)) end,
}</code></pre>

      <div class="callout warn">
        <span class="ico">!</span>
        <div><p>回调在客户端执行，必须快速且无阻塞。重要结果交给服务端事件，并用服务端数据重新校验。</p></div>
      </div>
    `,
  };

  PAGES.compat = {
    title: 'Target 兼容',
    group: 'API',
    description: 'yx_lib 如何回答 ox_target、qtarget 与 qb-target 的客户端导出。',
    body: `
      <h1>Target 兼容</h1>
      <p class="lede">现有脚本不用改调用点：yx_lib 通过 <code>__cfx_export_&lt;resource&gt;_&lt;name&gt;</code> 事件回答其他资源的导出。</p>

      <h2 id="how">工作方式</h2>
      <p>客户端启动时，<code>client/compat.lua</code> 为三个 provider 名称注册回调。脚本调用 <code>exports.ox_target:addLocalEntity(...)</code> 时，FiveM 会询问谁提供这个导出，yx_lib 接住并把参数转换成自己的注册。</p>
      <p>如果同名真实资源已经在运行，yx_lib 检测到后不回答该名称，避免两个 provider 同时响应。</p>

      <h2 id="enabled">启用与关闭</h2>
      <pre data-lang="lua"><code>YX.Config.CompatTargets = {
    ox_target = true,
    qtarget = true,
    ['qb-target'] = true,
}</code></pre>
      <p>把某一项设为 <code>false</code> 即可停止回答该名称。</p>

      <h2 id="supported">支持的调用</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Provider</th><th>覆盖范围</th></tr></thead>
          <tbody>
            <tr><td><code>ox_target</code></td><td>box / sphere / poly zone；local entity、network entity、model、global、self；<code>name</code>、<code>label</code>、<code>icon</code>、<code>distance</code>、<code>canInteract</code>、<code>onSelect</code>、<code>export</code>、<code>event</code>、<code>serverEvent</code>、<code>command</code>、<code>bones</code>、<code>offset</code></td></tr>
            <tr><td><code>qtarget</code> / <code>qb-target</code></td><td>box / circle / poly / combo / entity zone；目标实体、模型、骨骼、全局；<code>action</code>、<code>event</code>（client / server / command / qbcommand）、job、gang、citizenid 与物品检查（可用框架 / 库存时）</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="bones">引擎盖与部件锚点</h2>
      <p>带 <code>bones</code> 或 <code>offset</code> 的选项会注册成独立的世界锚点，所以「打开引擎盖」出现在引擎盖上，而不是车辆中心。同一个骨骼上的多个选项会合并成一个滚筒。</p>
      <pre data-lang="lua"><code>exports.ox_target:addLocalEntity(vehicle, {
    { name = 'open',  label = 'Open hood', bones = { 'bonnet' }, onSelect = openHood },
    { name = 'close', label = 'Close hood', bones = { 'bonnet' }, onSelect = closeHood },
})</code></pre>

      <h2 id="differences">与真实 provider 的差异</h2>
      <ul>
        <li>没有目标资源的光标 UI、模型高亮或 provider 专属检查 API。</li>
        <li>距离语义：provider 的 <code>distance</code> 转换为 yx_lib 的 <code>interactDistance</code>；圆点仍按 7 m 显示。</li>
        <li>provider 的服务端行为、权限与奖励逻辑不会复制；这些仍由原资源负责。</li>
      </ul>

      <h2 id="switch">切换 provider</h2>
      <p>同时安装 yx_lib 与真正的 ox_target 时，玩家可输入 <code>/target</code> 选择：</p>
      <ul>
        <li><strong>yx_lib</strong>：显示 yx_lib 提示，并回答 target 兼容导出。</li>
        <li><strong>ox_target</strong>：隐藏 yx_lib 目标提示，兼容导出返回 <code>nil</code>，由运行中的 ox_target 接管。</li>
      </ul>
      <p>选择按玩家保存在 <code>yx_lib:targetProvider</code> KVP 中。<strong>切换不会把运行中的 ox_target 里的选项复制出来</strong>：用 <code>exports.ox_target:addLocalEntity</code> 注册的车门只存在于 ox_target 内部。要让它在 yx_lib 中显示，需要停止 ox_target 并重启注册该选项的资源，或改用 <code>exports.yx_lib</code> 注册；ox_target 未运行时选择它会导致暂时没有目标 UI。</p>

      <h2 id="dependency">依赖同名资源</h2>
      <p>脚本写死 <code>dependency 'ox_target'</code> 时，必须有同名资源存在才能启动。用一个空壳资源，或在那个脚本的 manifest 里加一行：</p>
      <pre data-lang="lua"><code>provide 'ox_target'</code></pre>
    `,
  };

  PAGES.ui = {
    title: '通知 / 文本 / 进度',
    group: 'UI 模块',
    description: '非阻断反馈、底部文字提示与进度。',
    body: `
      <h1>通知 / 文本 / 进度</h1>
      <p class="lede">这些组件不获取 NUI 焦点，不显示鼠标，也不会打断玩家操作。它们共用 --yx-* 色彩、间距与动效令牌。</p>

      <h2 id="notify">Notification</h2>
      <p>堆叠在右上角，默认 4 秒后自动消失；<code>duration = 0</code> 时保持到手动移除。最多同时显示 4 条，超出后最早的一条先退出。</p>
      <pre data-lang="lua"><code>exports.yx_lib:notify({
    type = 'success', -- inform | success | warning | error
    title = 'Payment received',
    message = '$2,450 wired to your account',
    duration = 4000,
    icon = 'banknote',
})</code></pre>
      <div class="table-wrap">
        <table>
          <thead><tr><th>字段</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>type</code></td><td>决定左侧色条与图标，默认 <code>inform</code></td></tr>
            <tr><td><code>id</code></td><td>相同 ID 会替换旧通知；省略自动生成</td></tr>
            <tr><td><code>duration</code></td><td>毫秒；0 为常驻</td></tr>
            <tr><td><code>icon</code></td><td>Lucide 名称或 Font Awesome 类名</td></tr>
          </tbody>
        </table>
      </div>
      <p>还提供 <code>notifyRemove(id)</code> 与 <code>notifyClear()</code>。</p>

      <h2 id="textui">Text UI</h2>
      <pre data-lang="lua"><code>exports.yx_lib:textUI({ label = 'Talk to the mechanic', key = 'E', icon = 'wrench' })
exports.yx_lib:hideTextUI()</code></pre>
      <p>位于屏幕底部中央、进度条之上，只显示一条；再次调用会替换内容。</p>

      <h2 id="progress">Progress Bar / Circle</h2>
      <pre data-lang="lua"><code>exports.yx_lib:progressBar({
    label = 'Repairing engine',
    duration = 5000,
    position = 'bottom', -- bottom | middle
    canCancel = true,
    onFinish = function() end,
    onCancel = function() end,
})

exports.yx_lib:progressCircle({ label = 'Lockpicking', duration = 3000 })</code></pre>
      <p>客户端计时驱动 UI 与回调；<code>canCancel</code> 时按退格取消。进度完成不代表服务端任务完成，奖励与库存仍要由服务端校验。</p>

      <div class="callout">
        <span class="ico">i</span>
        <div><p>这些组件不会抢焦点，因此玩家在驾驶、瞄准或战斗时仍可操作。是否显示由调用方决定，不要用通知替代必须确认的危险操作。</p></div>
      </div>
    `,
  };

  PAGES.modals = {
    title: '三种菜单与模态',
    group: 'UI 模块',
    description: 'List Menu、Radial Menu、Context Menu，以及输入、确认与技能判定。',
    body: `
      <h1>三种菜单与模态</h1>
      <p class="lede">菜单按使用场景分工；同一时间只允许一个模态存在，新的会以 <code>nil</code> 关闭旧的。关闭后焦点与游戏输入立即恢复。</p>

      <h2 id="menu-types">三种菜单</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>类型</th><th>主要用途</th><th>交互方式</th></tr></thead>
          <tbody>
            <tr><td><strong>List Menu</strong></td><td>场景交互：车辆、门、电脑、物品</td><td>↑ / ↓ 选择，<code>E</code> 确认，<code>ESC</code> 退出；无光标</td></tr>
            <tr><td><strong>Radial Menu</strong></td><td>快捷操作：装备、动作、车辆功能</td><td>鼠标角度、方向键或 D-pad 选择</td></tr>
            <tr><td><strong>Context Menu</strong></td><td>对象操作：针对物品、玩家或实体</td><td>浮动面板，多级子菜单；方向键或鼠标</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="list">List Menu</h2>
      <p>纵向编号列表，键盘优先，打开时不显示光标，接近 GTA 原生菜单的操作节奏，但视觉使用 yx_lib 的设计令牌。</p>
      <pre data-lang="lua"><code>exports.yx_lib:listMenu({
    title = 'Vehicle',
    subtitle = 'Bravado Banshee',
    position = 'left', -- left | center
    options = {
        { id = 'hood', label = 'Open hood', description = 'Lift the bonnet', icon = 'car' },
        { id = 'lock', label = 'Lock doors', right = 'Locked', icon = 'lock' },
        { id = 'sell', label = 'Sell vehicle', icon = 'banknote', danger = true },
    },
}, function(selected)
    print(selected) -- option id, or nil
end)</code></pre>
      <p>↑ / ↓（或 W / S）移动，<code>E</code> / Enter 确认，<code>ESC</code> 退出；当前项的描述显示在列表下方。</p>

      <h2 id="context">Context Menu</h2>
      <pre data-lang="lua"><code>exports.yx_lib:contextMenu({
    title = 'Vehicle',
    options = {
        { id = 'hood', label = 'Open hood', description = 'Lift the bonnet', icon = 'car' },
        { id = 'lock', label = 'Lock doors', icon = 'lock' },
        { id = 'sell', label = 'Sell vehicle', danger = true, icon = 'banknote' },
        { id = 'inspect', label = 'Inspect', icon = 'search', disabled = true },
    },
}, function(selected)
    print(selected) -- option id, or nil
end)</code></pre>
      <p>↑ / ↓ 或鼠标移动焦点，Enter 或点击选择，Esc 返回上一级或取消。选项可带 <code>submenu</code> 子菜单、<code>right</code> 右侧值与 <code>group</code> 分组。</p>
      <pre data-lang="lua"><code>{
    id = 'doors', label = 'Doors', icon = 'door-open',
    submenu = {
        { id = 'lock', label = 'Lock all doors', icon = 'lock' },
        { id = 'unlock', label = 'Unlock all doors', icon = 'unlock' },
    },
}</code></pre>

      <h2 id="input">Input Dialog</h2>
      <pre data-lang="lua"><code>exports.yx_lib:inputDialog({
    title = 'New contact',
    rows = {
        { type = 'input', name = 'name', label = 'Name', required = true },
        { type = 'number', name = 'phone', label = 'Phone number', min = 100 },
        { type = 'select', name = 'type', label = 'Relationship', value = 'friend',
          options = { { value = 'friend', label = 'Friend' }, { value = 'work', label = 'Work' } } },
        { type = 'checkbox', name = 'favorite', label = 'Add to favourites', value = true },
    },
}, function(values)
    print(values and values.name)
end)</code></pre>
      <p>支持文本、数字、复选与下拉；必填与数字范围在提交前校验，错误显示在对应字段下方。Esc 返回 <code>nil</code>。</p>

      <h2 id="alert">Alert Dialog</h2>
      <pre data-lang="lua"><code>exports.yx_lib:alertDialog({
    title = 'Sell the vehicle?',
    message = 'This cannot be undone.',
    confirmLabel = 'Sell',
    cancelLabel = 'Keep',
    danger = true,
}, function(confirmed)
    print(confirmed) -- true | false | nil
end)</code></pre>
      <p>危险操作默认聚焦取消；← / → 切换按钮，Enter 确认，Esc 取消。</p>

      <h2 id="radial">Radial Menu</h2>
      <pre data-lang="lua"><code>exports.yx_lib:radialMenu({
    title = 'Vehicle',
    items = {
        { id = 'hood', label = 'Open hood', icon = 'car' },
        { id = 'trunk', label = 'Open trunk', icon = 'box' },
        { id = 'lock', label = 'Lock doors', icon = 'lock' },
        { id = 'inspect', label = 'Inspect', icon = 'search' },
    },
}, function(selected)
    print(selected)
end)</code></pre>
      <p>2–8 项。鼠标角度或 ← / → 选择，Enter 或点击确认，Esc 取消；中间显示当前项。</p>

      <h2 id="skill">Skill Check</h2>
      <pre data-lang="lua"><code>exports.yx_lib:skillCheck({
    label = 'Hotwire the car',
    difficulty = 'medium', -- easy | medium | hard
    rounds = 2,
    key = 'E',
}, function(success)
    print(success)
end)</code></pre>
      <p>指示物在轨道上来回移动，必须在绿色区域内按键，连续通过所有轮次才算成功。难度预设移动速度、判定区宽度与轮次，可用 <code>speed</code>、<code>zone</code>、<code>rounds</code>、<code>timeout</code> 覆盖。</p>

      <div class="callout warn">
        <span class="ico">!</span>
        <div><p>技能判定结果来自客户端，只适合作为表现层。决定奖励、开门或偷车成功与否时，仍需由服务端根据权威状态复核。</p></div>
      </div>

      <h2 id="debug-commands">调试命令</h2>
      <p>资源启动时会注册下列 F8 客户端命令；生产环境可在 <code>client/config.lua</code> 设置 <code>DebugCommands = false</code> 关闭。</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>命令</th><th>作用</th></tr></thead>
          <tbody>
            <tr><td><code>/yxlib_notify [type] [message]</code></td><td>推送通知</td></tr>
            <tr><td><code>/yxlib_text [label]</code></td><td>显示 4 秒文本提示</td></tr>
            <tr><td><code>/yxlib_bar [duration]</code></td><td>可取消进度条</td></tr>
            <tr><td><code>/yxlib_circle [duration]</code></td><td>圆形进度</td></tr>
            <tr><td><code>/yxlib_list</code> / <code>/yxlib_context</code></td><td>列表菜单 / 上下文菜单（含子菜单）</td></tr>
            <tr><td><code>/yxlib_input</code> / <code>/yxlib_alert</code></td><td>输入对话框 / 危险确认</td></tr>
            <tr><td><code>/yxlib_radial</code> / <code>/yxlib_skill</code></td><td>环形菜单 / 技能判定</td></tr>
            <tr><td><code>/yxlib_prompt</code></td><td>在面前 1.2 m 注册/移除测试交互点</td></tr>
            <tr><td><code>/yxlib_hood</code> / <code>/yxlib_door</code></td><td>给最近车辆的引擎盖 / 前左车门注册交互点</td></tr>
            <tr><td><code>/yxlib_status</code></td><td>打印 provider、注册数量与提示状态</td></tr>
            <tr><td><code>/yxlib_close</code> / <code>/yxlib_focus</code></td><td>关闭全部 UI / 强制清除 NUI 焦点</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="lifecycle">生命周期</h2>
      <ul>
        <li>打开：获取 NUI 焦点与光标，屏蔽游戏输入。</li>
        <li>提交 / 取消 / Esc：调用回调并恢复焦点。</li>
        <li>暂停菜单、玩家死亡、资源停止：自动关闭并按取消处理。</li>
        <li>新的模态打开：旧的以 <code>nil</code> 关闭，避免回调悬挂。</li>
      </ul>
    `,
  };

  PAGES.configuration = {
    title: '配置项',
    group: '参考',
    description: 'client/config.lua 中的距离、焦点、遮挡、动效与按键配置。',
    body: `
      <h1>配置项</h1>
      <p class="lede">所有配置集中在 <code>client/config.lua</code> 的 <code>YX.Config</code> 表。默认值来自当前实现。</p>

      <h2 id="distances">距离与焦点</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>键</th><th>默认</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>ShowDistance</code></td><td>7.0</td><td>点显示为圆点的距离</td></tr>
            <tr><td><code>InteractDistance</code></td><td>2.6</td><td>提示打开的默认距离</td></tr>
            <tr><td><code>Slack</code></td><td>0.75</td><td>加到可用距离上的缓冲</td></tr>
            <tr><td><code>DefaultDistance</code></td><td>2.0</td><td>兼容层缺省 reach</td></tr>
            <tr><td><code>FocusRadius</code></td><td>0.22</td><td>离屏幕中心多近才能获得焦点</td></tr>
            <tr><td><code>Stickiness</code></td><td>0.03</td><td>当前焦点的粘性</td></tr>
            <tr><td><code>LineOfSight</code></td><td>true</td><td>是否启用遮挡检测</td></tr>
            <tr><td><code>LosEveryMs</code></td><td>100</td><td>视线结果缓存时长</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="scan">扫描与隐藏</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>键</th><th>默认</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>ScanEveryMs</code></td><td>200</td><td>候选与选项刷新间隔</td></tr>
            <tr><td><code>ModelScanRange</code></td><td>12.0</td><td>模型 / 全局实体的搜索半径</td></tr>
            <tr><td><code>HideInVehicle</code></td><td>true</td><td>载具内隐藏（可被点覆盖）</td></tr>
            <tr><td><code>HideWhileAiming</code></td><td>true</td><td>自由瞄准时隐藏</td></tr>
            <tr><td><code>HideWhenNuiFocused</code></td><td>true</td><td>其他 NUI 持有焦点时隐藏</td></tr>
            <tr><td><code>HideWhenDead</code></td><td>true</td><td>死亡时隐藏</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="dots">圆点与动效</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>键</th><th>默认</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>Dots</code></td><td>true</td><td>是否显示圆点</td></tr>
            <tr><td><code>DotSize</code></td><td>7</td><td>圆点直径（1080p）</td></tr>
            <tr><td><code>DotAlpha</code></td><td>165</td><td>圆点基础透明度（0–255）</td></tr>
            <tr><td><code>DotMerge</code></td><td>28</td><td>合并阈值（px）</td></tr>
            <tr><td><code>DotClear</code></td><td>120</td><td>提示周围不画点的范围（px）</td></tr>
            <tr><td><code>DotFade</code></td><td>10</td><td>淡入淡出速度</td></tr>
            <tr><td><code>GlideMs</code></td><td>140</td><td>点间滑移时长</td></tr>
            <tr><td><code>LeaveMs</code></td><td>150</td><td>退出动画时长</td></tr>
            <tr><td><code>Scale</code></td><td>1.08</td><td>1080p 下的提示缩放</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="ui-config">UI 模块</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>键</th><th>默认</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>UI.NotificationDuration</code></td><td>4000</td><td>通知默认停留毫秒</td></tr>
            <tr><td><code>UI.NotificationLimit</code></td><td>4</td><td>同时显示的通知上限</td></tr>
            <tr><td><code>UI.ProgressCancelControl</code></td><td>177</td><td>取消进度的控制（退格）</td></tr>
            <tr><td><code>UI.MaxContextOptions</code></td><td>12</td><td>上下文菜单最多条目</td></tr>
            <tr><td><code>UI.MaxRadialItems</code></td><td>8</td><td>环形菜单最多条目</td></tr>
            <tr><td><code>UI.SkillTimeout</code></td><td>8000</td><td>技能判定总超时</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="controls">按键</h2>
      <pre data-lang="lua"><code>Controls = {
    Key = 'E',
    Next = 'IOM_WHEEL_DOWN',
    Prev = 'IOM_WHEEL_UP',
    Pad = 'LRIGHT_INDEX',
    PadNext = 'LDOWN_INDEX',
    PadPrev = 'LUP_INDEX',
    Block = { 14, 15, 16, 17, 99, 100, 261, 262, 27, 172, 173, 19 },
}</code></pre>
      <p><code>Key</code>、<code>Next</code> 等只是默认绑定；玩家可以在 FiveM 按键设置里改绑。修改默认值只影响尚未改绑的玩家。</p>

      <h2 id="locale">语言</h2>
      <p><code>Locale</code> 默认为 <code>en</code>，内置 <code>zh</code>。它会用于按键映射名称和「按住」提示。切换为 <code>zh</code> 后，提示中的按键绑定名称也会变成中文。</p>
    `,
  };

  PAGES.debug = {
    title: '调试与排错',
    group: '参考',
    description: '游戏内调试命令、浏览器预览、情境交互排查与常见问题。',
    body: `
      <h1>调试与排错</h1>
      <p class="lede">按“浏览器 → 离线 Lua → 进服”的顺序排查，大部分问题不需要重启服务器就能定位。</p>

      <h2 id="commands">游戏内调试命令</h2>
      <p><code>ensure yx_lib</code> 后，在 F8 客户端控制台执行。生产环境可设置 <code>YX.Config.DebugCommands = false</code> 关闭。</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>命令</th><th>作用</th></tr></thead>
          <tbody>
            <tr><td><code>/yxlib_notify [type] [消息]</code></td><td>推送通知</td></tr>
            <tr><td><code>/yxlib_text [文案]</code></td><td>显示 4 秒文本提示</td></tr>
            <tr><td><code>/yxlib_bar [毫秒]</code> / <code>/yxlib_circle [毫秒]</code></td><td>进度条 / 圆形进度</td></tr>
            <tr><td><code>/yxlib_list</code> / <code>/yxlib_context</code></td><td>列表菜单 / 上下文菜单（含子菜单）</td></tr>
            <tr><td><code>/yxlib_input</code> / <code>/yxlib_alert</code></td><td>输入对话框 / 危险确认</td></tr>
            <tr><td><code>/yxlib_radial</code> / <code>/yxlib_skill</code></td><td>环形菜单 / 技能判定</td></tr>
            <tr><td><code>/yxlib_prompt</code></td><td>在面前 1.2 m 注册/移除测试交互点</td></tr>
            <tr><td><code>/yxlib_hood</code> / <code>/yxlib_door</code></td><td>最近车辆的引擎盖 / 前左车门交互点</td></tr>
            <tr><td><code>/yxlib_status</code></td><td>打印 provider、注册数与提示状态</td></tr>
            <tr><td><code>/yxlib_close</code> / <code>/yxlib_focus</code></td><td>关闭全部 UI / 强制清除 NUI 焦点</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="no-prompt">看不到情境交互</h2>
      <p>yx_lib 本身不创建交互点，必须有脚本调用 <code>registerEntity</code>、<code>registerModel</code>、<code>registerZone</code>。先用 <code>/yxlib_prompt</code> 或 <code>/yxlib_door</code> 确认提示层正常，再检查：</p>
      <ul>
        <li><code>/yxlib_status</code> 的 <code>provider</code> 是否为 <code>yx_lib</code>，注册数是否大于 0。</li>
        <li>距离：7 m 内显示圆点，<code>interactDistance + 0.75</code>（默认 2.6 + 0.75）内才开提示。</li>
        <li>焦点：点必须在屏幕中心 <code>FocusRadius</code>（0.22）内。</li>
        <li>是否在载具内、自由瞄准、暂停菜单、其他 NUI 菜单持有焦点。</li>
        <li>视线是否被墙挡住；可给该点设置 <code>lineOfSight = false</code> 验证。</li>
      </ul>

      <h2 id="provider">切到 yx_lib 后 ox_target 的车门没提示</h2>
      <p>这是预期行为。<code>/target</code> 只切换由谁显示目标 UI，<strong>不会复制运行中的 ox_target 内部选项</strong>。用 <code>exports.ox_target:addLocalEntity</code> 注册的车门只存在于 ox_target。</p>
      <ol>
        <li><code>stop ox_target</code>。</li>
        <li>重启注册车门的那个资源，让它的调用落到 yx_lib 兼容层。</li>
        <li>或把该脚本改为 <code>exports.yx_lib:registerEntity</code>。</li>
        <li>快速验证：<code>/yxlib_door</code> 看最近车辆的前左车门。</li>
      </ol>

      <h2 id="black-screen">启动后黑屏</h2>
      <ul>
        <li>确认 <code>web/dist/index.html</code> 存在；仓库与发行包现已包含构建产物。</li>
        <li>确认 <code>ui_page</code> 指向 <code>web/dist/index.html</code>，资源名是 <code>yx_lib</code>。</li>
        <li>改过 <code>web/src</code> 后执行 <code>npm run build</code> 并 <code>restart yx_lib</code>。</li>
        <li>其他资源抢占 NUI 或页面加载失败时，查 F8 报错。</li>
      </ul>

      <h2 id="browser">浏览器预览</h2>
      <pre data-lang="bash"><code>cd web
npm run dev</code></pre>
      <p><code>#mock</code>、<code>#mock&amp;hold</code>、<code>#preview</code>、<code>#preview-list</code>、<code>#preview-context</code>、<code>#preview-input</code>、<code>#preview-alert</code>、<code>#preview-radial</code>、<code>#preview-skill</code>。修改 hash 后需刷新页面。</p>

      <h2 id="offline">离线测试</h2>
      <pre data-lang="bash"><code>npx --yes --package fengari-node-cli fengari tests/compat_smoke.lua</code></pre>

      <h2 id="focus">模态卡住 / 光标不消失</h2>
      <p>执行 <code>/yxlib_focus</code> 强制释放 NUI 焦点，再用 <code>/yxlib_close</code> 关闭残留 UI。若仍复现，检查是否有其他资源调用 <code>SetNuiFocus</code>。</p>
    `,
  };

  PAGES.limitations = {
    title: '限制与边界',
    group: '参考',
    description: '当前实现已知的限制，以及进服前需要确认的事项。',
    body: `
      <h1>限制与边界</h1>
      <p class="lede">这些限制是当前实现的真实状态，不应在文档或宣传中省略。</p>

      <h2 id="in-game">未进服验证</h2>
      <p>提示层已在浏览器 <code>#mock</code> 与离线 Lua 冒烟测试中验证，但没有在真实 FiveM 客户端确认手感、UI 缩放、原生 HUD 冲突和手柄按键。实机测试是下一阶段的必要步骤。</p>

      <h2 id="nui">NUI 叠加层，不是 DUI 精灵</h2>
      <p>提示由 NUI 页面绘制，通过客户端射线隐藏被遮挡的目标。它不像 DUI + <code>DrawSprite</code> 那样被世界几何逐像素裁切，极端遮挡（栏杆、玻璃、半透明物体）可能出现视觉穿透。关闭 <code>LineOfSight</code> 会完全依赖距离判断。</p>

      <h2 id="key-label">键位显示</h2>
      <p>默认读取 <code>GetControlInstructionalButton</code> 的绑定；如果目标客户端返回空值，会退回 <code>Controls.Key</code>。玩家在游戏中改绑后，提示应在下一次显示时更新；未更新时以配置为准。</p>

      <h2 id="merge">跨资源合并</h2>
      <p>同一个 target 调用里、同一骨骼上的多个选项会合并成一个滚筒。不同资源在同一个实体中心注册的点仍是各自独立的候选，极近距离可能只有一个能获得焦点。需要合并时应由调用方把它们注册成同一个点。</p>

      <h2 id="provider">兼容层差异</h2>
      <p>兼容层只回答客户端导出，不复制 provider 的服务端验证、光标、模型高亮、专属检查 API 或全部边界行为。替换真实 target 资源前必须检查依赖它的脚本。</p>

      <h2 id="authority">客户端不是权威</h2>
      <div class="callout danger">
        <span class="ico">!</span>
        <div><p>任何经济、物品、权限、所有权或奖励动作都必须在服务端按权威数据校验。UI 回调、距离和可见性都可以被客户端伪造。</p></div>
      </div>

      <h2 id="performance">性能</h2>
      <p>扫描默认 200 ms 一次；模型与全局目标只搜索玩家 12 m 内的实体。大量注册、复杂 <code>canInteract</code> 或超大实体池仍需在目标服务器采样。</p>
    `,
  };

  PAGES.roadmap = {
    title: '开发路线',
    group: '参考',
    description: '从情境交互到完整 UI 框架的阶段计划。',
    body: `
      <h1>开发路线</h1>
      <p class="lede">当前里程碑是情境交互。后续组件按依赖顺序推进，先验证输入、焦点与 NUI 生命周期，再扩展 UI 模块。</p>

      <h2 id="done">已完成</h2>
      <ul>
        <li>研究与设计系统文档（<code>docs/research/</code>）。</li>
        <li>情境交互引擎：实体 / 模型 / 区域 / 全局 / 自身目标。</li>
        <li>提示层：滚筒、按住、圆点、设备键位、遮挡、滑移。</li>
        <li>Notification、Text UI、Progress Bar / Circle。</li>
        <li>List Menu、Context Menu（多级）、Input Dialog、Alert Dialog、Radial Menu、Skill Check。</li>
        <li>ox_target / qtarget / qb-target 客户端兼容层。</li>
        <li>统一 <code>--yx-*</code> 令牌、离线冒烟测试与浏览器预览。</li>
      </ul>

      <h2 id="next">下一阶段</h2>
      <ol>
        <li><strong>实机验证：</strong>逐项确认距离、缩放、焦点、原生 HUD 冲突、手柄与改绑行为。</li>
        <li><strong>Target Engine 拆分：</strong>把目标检测、仲裁与 UI 呈现完全解耦，定义稳定的目标 ID 与取消语义。</li>
        <li><strong>组件增强：</strong>上下文菜单子菜单、输入字段类型扩展、更多技能判定模板。</li>
        <li><strong>主题与可配置性：</strong>把 prompt 与 UI 模块的颜色、缩放、层级暴露为运行时配置。</li>
        <li><strong>性能与可访问性：</strong>在大量注册、低分辨率与减少动态模式下采样与验收。</li>
      </ol>

      <h2 id="principles">实现原则</h2>
      <ul>
        <li>所有颜色、间距、圆角、动效、层级使用 <code>--yx-*</code> token，不私自定义。</li>
        <li>键盘与手柄是完整输入；鼠标悬停不是唯一入口。</li>
        <li>不复制 GTA / Rockstar 素材、字体、Logo 或源码。</li>
        <li>UI 不承担服务端权限判断。</li>
        <li>资源停止、失焦、死亡、暂停菜单都必须清理提示与输入状态。</li>
      </ul>

      <h2 id="contributing">反馈</h2>
      <p>问题与建议请记录到仓库 Issue，并注明测试的服务器版本、分辨率、输入设备与复现步骤。涉及 UI 的改动请附截图或录屏。</p>
    `,
  };

  PAGES.quickstart = {
    title: '快速开始',
    group: '开始',
    description: '从一个空的 FiveM 服务器到第一个可交互点。',
    body: `
      <h1>快速开始</h1>
      <p class="lede">十分钟内跑通：启动资源、注册一个测试点、看到提示、执行回调。</p>

      <h2 id="step-1">1. 启动资源</h2>
      <pre data-lang="cfg"><code>ensure yx_lib</code></pre>
      <p>从发行包解压时已经包含 <code>web/dist</code>；从源码克隆时也已在仓库内。只有修改 <code>web/src</code> 后才需要重新构建。</p>

      <h2 id="step-2">2. 注册第一个交互点</h2>
      <p>把下面代码放进任意客户端脚本。它会在玩家脚下生成一个 1.5 米半径的圆区。</p>
      <pre data-lang="lua"><code>CreateThread(function()
    while GetResourceState('yx_lib') ~= 'started' do Wait(200) end

    local coords = GetEntityCoords(PlayerPedId())

    exports.yx_lib:registerZone({
        id = 'my_resource:first_point',
        shape = 'circle',
        coords = coords,
        radius = 1.5,
        label = '测试点',
        options = {
            {
                id = 'hello',
                label = '打个招呼',
                description = '这是第一个 yx_lib 交互',
                icon = 'hand',
                onSelect = function()
                    exports.yx_lib:notify({
                        type = 'success',
                        title = 'yx_lib',
                        message = '回调执行成功',
                    })
                end,
            },
        },
    })
end)</code></pre>

      <h2 id="step-3">3. 看向交互点</h2>
      <ul>
        <li>7 米内出现圆点。</li>
        <li>进入约 3.35 米（2.6 + 0.75）并且靠近屏幕中心时，提示打开。</li>
        <li>滚轮切换动作，<code>E</code> 执行；带 <code>hold</code> 的动作需要按住。</li>
      </ul>

      <h2 id="step-4">4. 用内置命令验证</h2>
      <p>如果自己的注册没有出现，先用调试命令确认提示层本身正常：</p>
      <pre data-lang="text"><code>/yxlib_prompt   -- 面前 1.2 米注册一个点
/yxlib_hood     -- 最近车辆的引擎盖
/yxlib_door     -- 最近车辆的前左车门
/yxlib_status   -- provider、注册数、是否激活</code></pre>

      <h2 id="next">下一步</h2>
      <ul>
        <li><a href="#/interaction">情境交互</a>：距离、焦点、遮挡、圆点。</li>
        <li><a href="#/api">注册交互点</a>：实体、模型、区域字段。</li>
        <li><a href="#/notify">Notification</a> 等组件页：每个 UI 模块的独立规范。</li>
        <li><a href="#/migration">从 ox_target 迁移</a>：现有脚本如何切换。</li>
      </ul>
    `,
  };

  PAGES.migration = {
    title: '从 ox_target 迁移',
    group: '开始',
    description: '保留现有调用点，或改用 yx_lib 原生 API。',
    body: `
      <h1>从 ox_target 迁移</h1>
      <p class="lede">两种方式：让 yx_lib 接管 ox_target 的客户端导出，或把注册改成 yx_lib 原生 API。</p>

      <h2 id="compat">方式一：兼容层接管</h2>
      <p>适用于第三方脚本，不改代码。步骤必须是这个顺序：</p>
      <ol>
        <li><code>stop ox_target</code>，不要两个 provider 同时运行。</li>
        <li><code>ensure yx_lib</code>。</li>
        <li>重启注册交互的资源，让它的 <code>exports.ox_target:addLocalEntity</code> 等调用重新执行。</li>
      </ol>
      <pre data-lang="cfg"><code>stop ox_target
ensure yx_lib
restart my_door_script</code></pre>
      <div class="callout warn">
        <span class="ico">!</span>
        <div><p>不重启脚本就不会迁移：选项在脚本启动时注册进 ox_target 的内存，切换 provider 不会自动搬家。</p></div>
      </div>

      <h2 id="mapping">调用对照</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>ox_target</th><th>yx_lib 原生</th></tr></thead>
          <tbody>
            <tr><td><code>addLocalEntity(entity, options)</code></td><td><code>registerEntity({ entity, options })</code></td></tr>
            <tr><td><code>addEntity(netId, options)</code></td><td><code>registerEntity</code> / 内部 netId 兼容</td></tr>
            <tr><td><code>addModel(models, options)</code></td><td><code>registerModel({ models, options })</code></td></tr>
            <tr><td><code>addBoxZone / addSphereZone / addPolyZone</code></td><td><code>registerZone({ shape, coords, ... })</code></td></tr>
            <tr><td><code>addGlobalVehicle / Ped / Object</code></td><td>兼容层覆盖；原生按需使用 zone/model</td></tr>
            <tr><td><code>addSelfTarget</code></td><td>兼容层覆盖</td></tr>
            <tr><td><code>removeLocalEntity / removeZone</code></td><td><code>unregister(id)</code> / <code>unregisterOwner(resource)</code></td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="option-map">选项字段</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>ox_target</th><th>yx_lib</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>name</code></td><td><code>id</code></td><td>动作唯一标识</td></tr>
            <tr><td><code>label</code></td><td><code>label</code></td><td>显示名称</td></tr>
            <tr><td><code>icon</code></td><td><code>icon</code></td><td><code>fa-solid fa-*</code> 或内置名</td></tr>
            <tr><td><code>distance</code></td><td><code>distance</code> / <code>interactDistance</code></td><td>兼容层转成可用距离</td></tr>
            <tr><td><code>bones</code> / <code>bone</code></td><td><code>bone</code></td><td>骨骼锚点</td></tr>
            <tr><td><code>offset</code></td><td><code>anchor</code></td><td>实体本地偏移</td></tr>
            <tr><td><code>onSelect</code> / <code>export</code> / <code>event</code> / <code>serverEvent</code> / <code>command</code></td><td>同名</td><td>兼容层全部转成回调</td></tr>
            <tr><td><code>canInteract</code></td><td><code>canInteract</code></td><td>返回 false 隐藏</td></tr>
            <tr><td>—</td><td><code>hold</code></td><td>yx_lib 额外支持按住</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="differences">行为差异</h2>
      <ul>
        <li>yx_lib 的提示贴在点上，不是屏幕中央菜单；动作用滚筒滚动。</li>
        <li>兼容层不复制 ox_target 的光标、模型高亮、专属检查 API。</li>
        <li>服务端权限、物品、金钱仍由原资源验证。</li>
        <li>依赖 <code>dependency 'ox_target'</code> 的脚本需要一个同名占位资源，或在 manifest 加 <code>provide 'ox_target'</code>。</li>
      </ul>
    `,
  };

  PAGES.provider = {
    title: '切换 Provider',
    group: '交互',
    description: '/target 的用途、限制与正确切换步骤。',
    body: `
      <h1>切换 Provider</h1>
      <p class="lede"><code>/target</code> 是每个玩家自己的选择：由 yx_lib 还是运行中的 ox_target 显示目标 UI。</p>

      <h2 id="usage">使用</h2>
      <pre data-lang="text"><code>/target</code></pre>
      <p>打开 List Menu，选择 <code>yx_lib</code> 或 <code>ox_target</code>。选择保存在 <code>yx_lib:targetProvider</code> KVP，下次进入自动恢复。</p>

      <h2 id="behaviour">选择后的行为</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>选择</th><th>提示</th><th>兼容导出</th></tr></thead>
          <tbody>
            <tr><td><code>yx_lib</code></td><td>显示 yx_lib 提示</td><td>正常回答 ox_target / qtarget / qb-target 调用</td></tr>
            <tr><td><code>ox_target</code></td><td>隐藏 yx_lib 目标提示</td><td>返回 <code>nil</code>，由运行中的 ox_target 接管</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="limitation">最重要的限制</h2>
      <div class="callout danger">
        <span class="ico">!</span>
        <div><p><strong>切换不会复制 ox_target 已注册的选项。</strong>用 <code>exports.ox_target:addLocalEntity</code> 注册的车门、车辆等只存在于 ox_target 内部。切到 yx_lib 后它们不会自动出现。</p></div>
      </div>
      <p>要看到那些选项，必须：</p>
      <ol>
        <li><code>stop ox_target</code>。</li>
        <li>重启注册该选项的资源。</li>
        <li>或把注册改成 <code>exports.yx_lib:registerEntity</code>。</li>
      </ol>

      <h2 id="when">什么时候适合用</h2>
      <ul>
        <li>开发期对比两种 target 的视觉与手感。</li>
        <li>服务器同时保留两个 provider，但只允许玩家使用其中一个。</li>
        <li>逐步迁移期间，给玩家一个临时开关。</li>
      </ul>
      <p>生产环境仍建议只运行一个 provider，避免注册、输入与提示重复。</p>
    `,
  };

  PAGES.notify = {
    title: 'Notification',
    group: 'UI 组件',
    description: '非阻断通知：类型、计时、队列与替换。',
    body: `
      <h1>Notification</h1>
      <p class="lede">屏幕右上角的短反馈。不抢焦点、不显示鼠标、不打断驾驶或战斗。</p>

      <h2 id="api">API</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>导出</th><th>参数</th><th>返回</th></tr></thead>
          <tbody>
            <tr><td><code>notify</code></td><td><code>data</code></td><td>通知 id</td></tr>
            <tr><td><code>notifyRemove</code></td><td><code>id</code></td><td>—</td></tr>
            <tr><td><code>notifyClear</code></td><td>—</td><td>—</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="fields">字段</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>字段</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>type</code></td><td><code>inform</code> / <code>success</code> / <code>warning</code> / <code>error</code></td></tr>
            <tr><td><code>title</code></td><td>第一行标题，省略时回退到 message</td></tr>
            <tr><td><code>message</code></td><td>正文，可省略</td></tr>
            <tr><td><code>duration</code></td><td>毫秒；<code>0</code> 表示常驻，需要手动移除</td></tr>
            <tr><td><code>id</code></td><td>相同 id 会替换旧通知，省略自动生成</td></tr>
            <tr><td><code>icon</code></td><td>Lucide 名称或 Font Awesome 类名</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="example">示例</h2>
      <pre data-lang="lua"><code>local id = exports.yx_lib:notify({
    type = 'success',
    title = '付款成功',
    message = '账户收到 $2,450',
    duration = 5000,
})

-- 常驻通知，稍后手动移除
exports.yx_lib:notify({ id = 'sync', type = 'inform', title = '同步中', duration = 0 })
exports.yx_lib:notifyRemove('sync')</code></pre>

      <h2 id="behaviour">行为</h2>
      <ul>
        <li>同时最多显示 4 条（<code>YX.Config.UI.NotificationLimit</code>），超出时最早的一条先退出。</li>
        <li>底部有一条按剩余时间收缩的计时线。</li>
        <li>同 id 复用同一个位置，不会堆两条。</li>
        <li>类型只决定左侧色条与图标；文字始终由调用方提供。</li>
      </ul>

      <div class="callout warn">
        <span class="ico">!</span>
        <div><p>通知不是确认机制。危险操作必须用 Alert Dialog 或服务端结果，不要用一条会自动消失的通知替代。</p></div>
      </div>
    `,
  };

  PAGES.textui = {
    title: 'Text UI',
    group: 'UI 组件',
    description: '底部单行提示与键位，不抢焦点。',
    body: `
      <h1>Text UI</h1>
      <p class="lede">屏幕底部中央的一行提示，用来告诉玩家“现在按什么”。同一时间只显示一条。</p>

      <h2 id="api">API</h2>
      <pre data-lang="lua"><code>exports.yx_lib:textUI({ label = '与修理工交谈', key = 'E', icon = 'wrench' })
exports.yx_lib:hideTextUI()</code></pre>

      <h2 id="fields">字段</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>字段</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>label</code></td><td>提示文案，必填</td></tr>
            <tr><td><code>key</code></td><td>可选的键位芯片，如 <code>E</code></td></tr>
            <tr><td><code>icon</code></td><td>可选图标，Lucide 名称或 Font Awesome 类名</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="layout">布局</h2>
      <ul>
        <li>固定在底部中央，位于进度条上方，避免与 Progress 重叠。</li>
        <li>再次调用会替换当前内容，不会叠加。</li>
        <li>不获取焦点，玩家仍可移动、驾驶和瞄准。</li>
        <li>需要用计时器主动调用 <code>hideTextUI</code>，组件本身不会自动消失。</li>
      </ul>

      <h2 id="example">示例</h2>
      <pre data-lang="lua"><code>CreateThread(function()
    while true do
        local coords = GetEntityCoords(PlayerPedId())
        if #(coords - vector3(100.0, 200.0, 30.0)) < 2.0 then
            exports.yx_lib:textUI({ label = '使用 ATM', key = 'E', icon = 'banknote' })
        else
            exports.yx_lib:hideTextUI()
        end
        Wait(250)
    end
end)</code></pre>

      <p>如果提示需要“按住确认”或“多个动作”，用情境交互或 List Menu，不要用 Text UI 模拟。</p>
    `,
  };

  PAGES.progress = {
    title: 'Progress',
    group: 'UI 组件',
    description: '线性与圆形进度、取消与回调。',
    body: `
      <h1>Progress</h1>
      <p class="lede">表示有起止点的任务。进度由客户端计时驱动，完成/取消各回调一次。</p>

      <h2 id="api">API</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>导出</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>progressBar</code></td><td>底部线性进度</td></tr>
            <tr><td><code>progressCircle</code></td><td>屏幕中部圆形进度</td></tr>
            <tr><td><code>cancelProgress</code></td><td>手动取消当前进度</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="fields">字段</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>字段</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>label</code></td><td>任务名称</td></tr>
            <tr><td><code>duration</code></td><td>毫秒，必须大于 0</td></tr>
            <tr><td><code>position</code></td><td><code>bottom</code> / <code>middle</code></td></tr>
            <tr><td><code>canCancel</code></td><td>是否允许按退格取消</td></tr>
            <tr><td><code>onFinish</code> / <code>onCancel</code></td><td>结束回调，各只执行一次</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="example">示例</h2>
      <pre data-lang="lua"><code>exports.yx_lib:progressBar({
    label = '维修引擎',
    duration = 5000,
    position = 'bottom',
    canCancel = true,
    onFinish = function()
        TriggerServerEvent('my_resource:repairDone')
    end,
    onCancel = function()
        exports.yx_lib:notify({ type = 'warning', message = '已取消维修' })
    end,
})</code></pre>

      <h2 id="notes">注意事项</h2>
      <ul>
        <li>取消键是控制 177（退格），可在 <code>UI.ProgressCancelControl</code> 修改。</li>
        <li>打开模态 UI 会取消正在进行的进度，避免两套界面互相覆盖。</li>
        <li>进度完成只是客户端计时结束，不代表服务端任务完成。</li>
        <li>不要在 <code>onFinish</code> 里直接发奖励；让服务端根据权威状态判定。</li>
      </ul>
    `,
  };

  PAGES.listmenu = {
    title: 'List Menu',
    group: 'UI 组件',
    description: '键盘优先的纵向列表，用于场景交互。',
    body: `
      <h1>List Menu</h1>
      <p class="lede">左侧纵向列表，编号行、当前项描述和右侧值。打开时不显示鼠标，接近 GTA 原生菜单的操作节奏。</p>

      <h2 id="api">API</h2>
      <pre data-lang="lua"><code>exports.yx_lib:listMenu(data, function(selected)
    print(selected) -- 选项 id，取消时为 nil
end)</code></pre>

      <h2 id="data">data</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>字段</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>title</code></td><td>标题</td></tr>
            <tr><td><code>subtitle</code></td><td>小写副标题，如车型</td></tr>
            <tr><td><code>position</code></td><td><code>left</code>（默认）/ <code>center</code></td></tr>
            <tr><td><code>footer</code></td><td>底部补充说明</td></tr>
            <tr><td><code>options</code></td><td>选项数组，最多 12 条</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="option">选项字段</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>字段</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>id</code> / <code>label</code></td><td>必填</td></tr>
            <tr><td><code>description</code></td><td>显示在列表下方</td></tr>
            <tr><td><code>icon</code></td><td>图标</td></tr>
            <tr><td><code>right</code></td><td>行尾短值，如“已锁”“运行中”</td></tr>
            <tr><td><code>disabled</code></td><td>跳过不可选项</td></tr>
            <tr><td><code>danger</code></td><td>危险项红色文字</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="keys">键盘</h2>
      <ul>
        <li><code>↑</code> / <code>↓</code> 或 <code>W</code> / <code>S</code> 移动，自动跳过 disabled。</li>
        <li><code>E</code> 或 Enter 确认，<code>Esc</code> 取消。</li>
        <li>到两端停住，不循环。</li>
        <li>没有鼠标光标；需要鼠标时用 Context Menu。</li>
      </ul>

      <h2 id="example">示例</h2>
      <pre data-lang="lua"><code>exports.yx_lib:listMenu({
    title = '车辆',
    subtitle = 'Bravado Banshee',
    options = {
        { id = 'hood', label = '打开引擎盖', description = '抬起引擎盖', icon = 'car' },
        { id = 'lock', label = '锁车门', right = '已锁', icon = 'lock' },
        { id = 'sell', label = '出售车辆', icon = 'banknote', danger = true },
    },
}, function(selected)
    if selected == 'hood' then SetVehicleDoorOpen(vehicle, 4, false, false) end
end)</code></pre>

      <h2 id="when">什么时候不用</h2>
      <ul>
        <li>需要鼠标精确点击对象：用 Context Menu。</li>
        <li>只有 2–4 个即时方向动作：用 Radial Menu。</li>
        <li>只是告知玩家按什么：用 Text UI。</li>
      </ul>
    `,
  };

  PAGES.contextmenu = {
    title: 'Context Menu',
    group: 'UI 组件',
    description: '对象操作面板，支持分组、右侧值与多级子菜单。',
    body: `
      <h1>Context Menu</h1>
      <p class="lede">浮动面板，适合针对某个物品、玩家或实体列出相关操作。支持鼠标与键盘，支持多级子菜单。</p>

      <h2 id="api">API</h2>
      <pre data-lang="lua"><code>exports.yx_lib:contextMenu(data, function(selected)
    print(selected) -- 最终选项 id，取消时为 nil
end)</code></pre>

      <h2 id="data">data</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>字段</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>title</code></td><td>面板标题</td></tr>
            <tr><td><code>options</code></td><td>选项数组，最多 12 条</td></tr>
            <tr><td><code>backLabel</code></td><td>子菜单里 Esc 的提示文案，默认“返回”</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="option">选项字段</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>字段</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>id</code> / <code>label</code></td><td>必填</td></tr>
            <tr><td><code>description</code></td><td>第二行说明</td></tr>
            <tr><td><code>icon</code></td><td>图标</td></tr>
            <tr><td><code>right</code></td><td>行尾短值</td></tr>
            <tr><td><code>group</code></td><td>分组标题，连续相同值只显示一次</td></tr>
            <tr><td><code>disabled</code></td><td>不可点击</td></tr>
            <tr><td><code>danger</code></td><td>危险项红色</td></tr>
            <tr><td><code>submenu</code></td><td>嵌套选项数组，进入下一级</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="example">带子菜单的示例</h2>
      <pre data-lang="lua"><code>exports.yx_lib:contextMenu({
    title = '车辆',
    options = {
        { id = 'hood', label = '打开引擎盖', icon = 'car' },
        {
            id = 'doors',
            label = '车门',
            icon = 'door-open',
            submenu = {
                { id = 'lock', label = '锁上全部车门', icon = 'lock' },
                { id = 'unlock', label = '解锁全部车门', icon = 'unlock' },
                { id = 'front-left', label = '打开前左车门', icon = 'door-open' },
            },
        },
        { id = 'sell', label = '出售车辆', danger = true, icon = 'banknote' },
    },
}, function(selected)
    print(selected) -- 子菜单返回最末级 id
end)</code></pre>

      <h2 id="keys">交互</h2>
      <ul>
        <li><code>↑</code> / <code>↓</code> 或鼠标悬停移动焦点，Enter 或点击选择。</li>
        <li><code>Esc</code> 在子菜单里返回上一级；在顶层取消并返回 nil。</li>
        <li>子菜单的返回箭头也执行返回。</li>
      </ul>

      <div class="callout">
        <span class="ico">i</span>
        <div><p>Context Menu 与 List Menu 的区别：前者是对象操作、带鼠标与子菜单；后者是场景交互、纯键盘、节奏更接近原生菜单。</p></div>
      </div>
    `,
  };

  PAGES.radialmenu = {
    title: 'Radial Menu',
    group: 'UI 组件',
    description: '方向选择的环形菜单，2–8 项。',
    body: `
      <h1>Radial Menu</h1>
      <p class="lede">选项围绕中心排列，用鼠标角度、方向键或 D-pad 选择。适合装备、动作、车辆功能等少量即时选项。</p>

      <h2 id="api">API</h2>
      <pre data-lang="lua"><code>exports.yx_lib:radialMenu(data, function(selected)
    print(selected) -- 选项 id，取消时为 nil
end)</code></pre>

      <h2 id="fields">字段</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>字段</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>title</code></td><td>中心标题</td></tr>
            <tr><td><code>items</code></td><td>2–8 项，超出会被截断</td></tr>
            <tr><td><code>items[].id</code> / <code>label</code></td><td>必填</td></tr>
            <tr><td><code>items[].icon</code></td><td>图标</td></tr>
            <tr><td><code>items[].disabled</code></td><td>不可选中</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="example">示例</h2>
      <pre data-lang="lua"><code>exports.yx_lib:radialMenu({
    title = '车辆',
    items = {
        { id = 'hood', label = '打开引擎盖', icon = 'car' },
        { id = 'trunk', label = '打开后备箱', icon = 'box' },
        { id = 'lock', label = '锁车门', icon = 'lock' },
        { id = 'inspect', label = '检查车辆', icon = 'search' },
    },
}, function(selected)
    if selected == 'lock' then TriggerServerEvent('my_resource:lockVehicle') end
end)</code></pre>

      <h2 id="keys">交互</h2>
      <ul>
        <li>鼠标在圆环上移动，自动高亮最近的方向。</li>
        <li><code>←</code> / <code>→</code> 或 <code>↑</code> / <code>↓</code> 循环切换。</li>
        <li>Enter 或点击确认，<code>Esc</code> 取消。</li>
        <li>中心始终显示当前项名称与操作提示。</li>
      </ul>

      <h2 id="when">什么时候不用</h2>
      <ul>
        <li>选项超过 8 个：用 Context Menu 或 List Menu。</li>
        <li>文字很长或需要说明：环形放不下，用列表。</li>
        <li>需要精确点击某个实体：用 Context Menu。</li>
      </ul>
    `,
  };

  PAGES.input = {
    title: 'Input Dialog',
    group: 'UI 组件',
    description: '文本、数字、下拉与复选，带校验。',
    body: `
      <h1>Input Dialog</h1>
      <p class="lede">收集短表单。提交前做必填与数字范围校验，错误显示在对应字段下方。</p>

      <h2 id="api">API</h2>
      <pre data-lang="lua"><code>exports.yx_lib:inputDialog(data, function(values)
    print(values and values.name) -- 取消时为 nil
end)</code></pre>

      <h2 id="rows">行类型</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>type</th><th>额外字段</th></tr></thead>
          <tbody>
            <tr><td><code>input</code></td><td><code>name</code>、<code>placeholder</code>、<code>required</code>、<code>value</code></td></tr>
            <tr><td><code>number</code></td><td><code>min</code>、<code>max</code>、<code>required</code></td></tr>
            <tr><td><code>select</code></td><td><code>options = { { value, label } }</code>、<code>value</code></td></tr>
            <tr><td><code>checkbox</code></td><td><code>value</code>（布尔）</td></tr>
          </tbody>
        </table>
      </div>
      <p>每行都需要 <code>label</code>；<code>name</code> 省略时用 label 作为结果键。</p>

      <h2 id="example">示例</h2>
      <pre data-lang="lua"><code>exports.yx_lib:inputDialog({
    title = '新建联系人',
    rows = {
        { type = 'input', name = 'name', label = '姓名', required = true },
        { type = 'number', name = 'phone', label = '电话号码', min = 100 },
        { type = 'select', name = 'type', label = '关系', value = 'friend',
          options = { { value = 'friend', label = '朋友' }, { value = 'work', label = '同事' } } },
        { type = 'checkbox', name = 'favorite', label = '加入收藏', value = true },
    },
}, function(values)
    if not values then return end
    print(values.name, values.phone, values.type, values.favorite)
end)</code></pre>

      <h2 id="behaviour">行为</h2>
      <ul>
        <li>打开时自动聚焦第一个输入框。</li>
        <li>Enter 提交，<code>Esc</code> 取消并返回 nil。</li>
        <li>校验失败时不会关闭，焦点与错误提示保留在字段上。</li>
        <li>需要 NUI 焦点与鼠标光标，打开期间游戏输入被屏蔽。</li>
      </ul>

      <div class="callout warn">
        <span class="ico">!</span>
        <div><p>客户端输入值不可信。涉及金额、数量、物品名时，服务端必须重新校验范围与权限。</p></div>
      </div>
    `,
  };

  PAGES.alert = {
    title: 'Alert Dialog',
    group: 'UI 组件',
    description: '危险或重要操作的阻断式确认。',
    body: `
      <h1>Alert Dialog</h1>
      <p class="lede">用于不可逆或高风险操作。危险模式下默认聚焦“取消”，避免误按。</p>

      <h2 id="api">API</h2>
      <pre data-lang="lua"><code>exports.yx_lib:alertDialog(data, function(confirmed)
    print(confirmed) -- true / false / nil（取消）
end)</code></pre>

      <h2 id="fields">字段</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>字段</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>title</code></td><td>标题</td></tr>
            <tr><td><code>message</code></td><td>后果说明</td></tr>
            <tr><td><code>confirmLabel</code> / <code>cancelLabel</code></td><td>按钮文字</td></tr>
            <tr><td><code>danger</code></td><td>危险配色，并默认聚焦取消</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="example">示例</h2>
      <pre data-lang="lua"><code>exports.yx_lib:alertDialog({
    title = '出售这辆车？',
    message = '此操作无法撤销，车辆将从车库移除。',
    confirmLabel = '出售',
    cancelLabel = '保留',
    danger = true,
}, function(confirmed)
    if confirmed then TriggerServerEvent('garage:sellVehicle') end
end)</code></pre>

      <h2 id="keys">键盘</h2>
      <ul>
        <li>危险模式初始焦点在“取消”。</li>
        <li><code>←</code> / <code>→</code> 或 Tab 切换按钮。</li>
        <li>Enter 执行当前焦点，<code>Esc</code> 返回 nil。</li>
        <li>点击遮罩等同于取消。</li>
      </ul>

      <p>确认结果只代表玩家意图。真正执行前，服务端必须再次验证所有权、距离和状态。</p>
    `,
  };

  PAGES.skill = {
    title: 'Skill Check',
    group: 'UI 组件',
    description: '轨道判定：在绿色区域内按键，多轮成功。',
    body: `
      <h1>Skill Check</h1>
      <p class="lede">指示物在轨道上来回移动，玩家必须在绿色区域内按键。所有轮次通过才算成功。</p>

      <h2 id="api">API</h2>
      <pre data-lang="lua"><code>exports.yx_lib:skillCheck(data, function(success)
    print(success) -- true / false
end)</code></pre>

      <h2 id="fields">字段</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>字段</th><th>默认</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>label</code></td><td>技能判定</td><td>标题</td></tr>
            <tr><td><code>difficulty</code></td><td><code>medium</code></td><td><code>easy</code> / <code>medium</code> / <code>hard</code></td></tr>
            <tr><td><code>speed</code></td><td>按难度</td><td>指示物往返速度</td></tr>
            <tr><td><code>zone</code></td><td>按难度</td><td>绿色区域宽度（0–1）</td></tr>
            <tr><td><code>rounds</code></td><td>按难度</td><td>需要的成功轮次</td></tr>
            <tr><td><code>timeout</code></td><td>8000</td><td>总超时毫秒</td></tr>
            <tr><td><code>key</code></td><td><code>E</code></td><td>判定键，也可用空格</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="example">示例</h2>
      <pre data-lang="lua"><code>exports.yx_lib:skillCheck({
    label = '撬接车辆线路',
    difficulty = 'medium',
    rounds = 2,
    key = 'E',
}, function(success)
    if success then
        TriggerServerEvent('my_resource:hotwireDone')
    else
        exports.yx_lib:notify({ type = 'error', message = '失败了' })
    end
end)</code></pre>

      <h2 id="notes">注意</h2>
      <ul>
        <li>判定结果来自客户端，只能作为表现层。</li>
        <li>奖励、开门、偷车等结果必须由服务端根据权威状态复核。</li>
        <li>超时或按 Esc 都返回失败。</li>
        <li>打开期间获取 NUI 焦点，关闭后立即恢复游戏输入。</li>
      </ul>
    `,
  };

  PAGES.exports = {
    title: '导出总览',
    group: 'API',
    description: 'yx_lib 客户端导出的完整签名与返回值。',
    body: `
      <h1>导出总览</h1>
      <p class="lede">全部为客户端导出，调用方式 <code>exports.yx_lib:name(...)</code>。UI 导出只负责呈现与回调，不是权限边界。</p>

      <h2 id="registrations">情境交互</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>导出</th><th>参数</th><th>返回</th></tr></thead>
          <tbody>
            <tr><td><code>registerEntity</code></td><td><code>data</code></td><td>registration id</td></tr>
            <tr><td><code>registerModel</code></td><td><code>data</code></td><td>registration id</td></tr>
            <tr><td><code>registerZone</code></td><td><code>data</code></td><td>registration id</td></tr>
            <tr><td><code>update</code></td><td><code>id, patch</code></td><td>boolean</td></tr>
            <tr><td><code>unregister</code></td><td><code>id</code></td><td>boolean</td></tr>
            <tr><td><code>unregisterOwner</code></td><td><code>resourceName</code></td><td>移除数量</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="feedback">反馈与非阻断 UI</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>导出</th><th>参数</th><th>返回</th></tr></thead>
          <tbody>
            <tr><td><code>notify</code></td><td><code>data</code></td><td>通知 id</td></tr>
            <tr><td><code>notifyRemove</code></td><td><code>id</code></td><td>—</td></tr>
            <tr><td><code>notifyClear</code></td><td>—</td><td>—</td></tr>
            <tr><td><code>textUI</code></td><td><code>data</code></td><td>—</td></tr>
            <tr><td><code>hideTextUI</code></td><td>—</td><td>—</td></tr>
            <tr><td><code>progressBar</code></td><td><code>data</code></td><td>progress id</td></tr>
            <tr><td><code>progressCircle</code></td><td><code>data</code></td><td>progress id</td></tr>
            <tr><td><code>cancelProgress</code></td><td>—</td><td>—</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="modals">模态</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>导出</th><th>回调值</th></tr></thead>
          <tbody>
            <tr><td><code>listMenu(data, cb)</code></td><td>选项 id 或 nil</td></tr>
            <tr><td><code>contextMenu(data, cb)</code></td><td>最终选项 id 或 nil</td></tr>
            <tr><td><code>radialMenu(data, cb)</code></td><td>选项 id 或 nil</td></tr>
            <tr><td><code>inputDialog(data, cb)</code></td><td>values 表或 nil</td></tr>
            <tr><td><code>alertDialog(data, cb)</code></td><td>true / false / nil</td></tr>
            <tr><td><code>skillCheck(data, cb)</code></td><td>true / false</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="core">客户端核心</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>导出</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>triggerCallback(name, cb, ...)</code></td><td>调用服务端 callback，15 秒超时</td></tr>
            <tr><td><code>registerKeybind(data)</code></td><td>注册按键与按下/松开回调</td></tr>
            <tr><td><code>getKeybind(id)</code> / <code>listKeybinds()</code></td><td>读取当前绑定 / 列出全部</td></tr>
            <tr><td><code>unregisterKeybind(id)</code></td><td>移除按键</td></tr>
            <tr><td><code>getCache()</code></td><td>ped / coords / vehicle / weapon / dead</td></tr>
            <tr><td><code>requestModel</code>、<code>requestAnimDict</code>、<code>requestTextureDict</code>、<code>requestPtfxAsset</code></td><td>带超时的资源请求</td></tr>
            <tr><td><code>getClosestPlayer</code> / <code>getClosestVehicle</code></td><td>返回实体与距离</td></tr>
            <tr><td><code>getVehicleProperties</code> / <code>setVehicleProperties</code></td><td>常用载具属性读写</td></tr>
            <tr><td><code>print(level, message)</code></td><td>统一日志前缀</td></tr>
            <tr><td><code>registerContext</code> / <code>showContext</code> / <code>getContext</code> / <code>getContexts</code></td><td>上下文菜单注册表</td></tr>
            <tr><td><code>addZone</code> / <code>removeZone</code> / <code>getZones</code></td><td>公共区域与进入/离开回调</td></tr>
            <tr><td><code>addPoint</code> / <code>removePoint</code> / <code>getPoints</code></td><td>公共点与距离回调</td></tr>
            <tr><td><code>getSettings</code> / <code>setSettings</code> / <code>resetSettings</code> / <code>openSettings</code></td><td>玩家 UI 设置</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="server">服务端</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>导出</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><code>registerCallback(name, fn)</code></td><td>注册客户端可调用的服务端回调</td></tr>
            <tr><td><code>unregisterCallback(name)</code></td><td>移除回调</td></tr>
            <tr><td><code>registerCommand(name, data)</code></td><td>带 ACE 权限的命令</td></tr>
            <tr><td><code>unregisterCommand(name)</code></td><td>移除命令</td></tr>
            <tr><td><code>getPlayer(source)</code> / <code>getPlayers()</code></td><td>玩家结构</td></tr>
            <tr><td><code>hasPermission(source, ace)</code></td><td>ACE 检查</td></tr>
            <tr><td><code>notify(source, data)</code></td><td>向玩家推送通知</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="internal">不对外承诺的接口</h2>
      <ul>
        <li><code>YX.internal</code> 是兼容层与调试命令使用的内部桥，不是稳定 API。</li>
        <li><code>YX.ui.closeAll()</code> 仅用于调试命令；正式资源请关闭自己打开的模态。</li>
        <li>调试命令列表见 <a href="#/debug">调试与排错</a>。</li>
      </ul>
    `,
  };

  PAGES.server = {
    title: '服务端 API',
    group: 'API',
    description: '服务端 callback、命令、权限与玩家查询。',
    body: `
      <h1>服务端 API</h1>
      <p class="lede">所有涉及权限、物品、金钱、所有权的结果都必须在这里验证；客户端 UI 只表达意图。</p>

      <h2 id="callback">Callback</h2>
      <p>客户端发请求，服务端返回值。客户端是回调风格，不阻塞。</p>
      <pre data-lang="lua"><code>-- 服务端
exports.yx_lib:registerCallback('my_resource:getCash', function(source)
    local player = exports.yx_lib:getPlayer(source)
    return player and 1250 or 0
end)

-- 客户端
exports.yx_lib:triggerCallback('my_resource:getCash', function(cash, ok)
    print(ok, cash)
end)</code></pre>
      <div class="table-wrap">
        <table>
          <thead><tr><th>端</th><th>导出</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td>服务端</td><td><code>registerCallback(name, fn)</code></td><td>fn(source, ...) 的返回值回传给客户端</td></tr>
            <tr><td>服务端</td><td><code>unregisterCallback(name)</code></td><td>移除</td></tr>
            <tr><td>客户端</td><td><code>triggerCallback(name, cb, ...)</code></td><td>cb(result, ok)，15 秒超时</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="commands">命令与权限</h2>
      <pre data-lang="lua"><code>exports.yx_lib:registerCommand('repaircar', {
    permission = 'my_resource.repair',
    handler = function(source, args, raw)
        local player = exports.yx_lib:getPlayer(source)
        if not player then return end
        TriggerClientEvent('my_resource:repair', source)
    end,
})

-- server.cfg
add_ace group.admin my_resource.repair allow</code></pre>
      <p>控制台（source = 0）不受权限限制；玩家执行时若缺少 ACE，会收到一条中文错误通知。</p>

      <h2 id="helpers">辅助函数</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>导出</th><th>返回</th></tr></thead>
          <tbody>
            <tr><td><code>getPlayer(source)</code></td><td><code>{ source, name, ped, coords, identifier }</code> 或 nil</td></tr>
            <tr><td><code>getPlayers()</code></td><td>所有在线玩家的同上结构</td></tr>
            <tr><td><code>hasPermission(source, ace)</code></td><td>boolean；控制台返回 true</td></tr>
            <tr><td><code>notify(source, data)</code></td><td>向单个玩家推送通知</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="notify">客户端通知桥</h2>
      <p>服务端可以直接调用 <code>notify</code>；客户端内部通过 <code>yx_lib:client:notify</code> 事件接收。</p>

      <div class="callout danger">
        <span class="ico">!</span>
        <div><p>callback 的返回值必须来自服务端权威数据。不要把客户端传入的金额、数量、物品名原样回传或用于发奖励。</p></div>
      </div>
    `,
  };

  PAGES.utils = {
    title: 'Keybind / 语言 / 工具',
    group: 'API',
    description: '按键注册、语言文件、缓存、资源请求与载具属性。',
    body: `
      <h1>Keybind / 语言 / 工具</h1>
      <p class="lede">P0–P1 补齐的基础设施：按键、语言、缓存、资源请求、最近目标与载具属性。</p>

      <h2 id="keybind">Keybind</h2>
      <pre data-lang="lua"><code>exports.yx_lib:registerKeybind({
    id = 'my_resource:openMenu',
    key = 'F7',
    description = '打开我的菜单',
    onPress = function() print('pressed') end,
    onRelease = function() print('released') end, -- 可选
})

local key = exports.yx_lib:getKeybind('my_resource:openMenu')
local all = exports.yx_lib:listKeybinds()
exports.yx_lib:unregisterKeybind('my_resource:openMenu')</code></pre>
      <p>底层使用 FiveM key mapping，玩家可在设置里改绑；<code>getKeybind</code> 读取当前绑定并显示实际键名。</p>

      <h2 id="locale">语言</h2>
      <p>语言文件位于 <code>locales/en.json</code>、<code>locales/zh.json</code>。玩家在 <code>/yxlib</code> 设置面板的「语言」中选择，和主题、位置、音量一起保存。</p>
      <p>Lua 侧用 <code>YX.locale(key, ...)</code> 读取。设置面板本身会随语言即时切换；其他 React 组件的固定文案目前以中文为主。</p>

      <h2 id="cache">缓存</h2>
      <pre data-lang="lua"><code>local cache = exports.yx_lib:getCache()
-- { ped, coords, vehicle, weapon, dead }</code></pre>
      <p>每 500 ms 刷新一次，避免在自己的循环里重复调用昂贵原生。</p>

      <h2 id="requests">资源请求</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>导出</th><th>返回</th></tr></thead>
          <tbody>
            <tr><td><code>requestModel(model, timeout)</code></td><td>hash 或 false</td></tr>
            <tr><td><code>requestAnimDict(dict, timeout)</code></td><td>boolean</td></tr>
            <tr><td><code>requestTextureDict(dict, timeout)</code></td><td>boolean</td></tr>
            <tr><td><code>requestPtfxAsset(asset, timeout)</code></td><td>boolean</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="closest">最近目标</h2>
      <pre data-lang="lua"><code>local player, distance = exports.yx_lib:getClosestPlayer(5.0)
local vehicle, distance = exports.yx_lib:getClosestVehicle(5.0)</code></pre>

      <h2 id="vehicle">载具属性</h2>
      <pre data-lang="lua"><code>local props = exports.yx_lib:getVehicleProperties(vehicle)
exports.yx_lib:setVehicleProperties(vehicle, props)</code></pre>
      <p>覆盖车牌、车身/引擎健康、污渍、颜色、珠光/轮毂色、涂装与 0–16 号改装槽。</p>

      <h2 id="print">日志</h2>
      <pre data-lang="lua"><code>exports.yx_lib:print('info', '资源已启动')
YX.print('warn', '这是一条警告')</code></pre>
    `,
  };

  PAGES.zones = {
    title: 'Points / Zones',
    group: 'API',
    description: '公共点与区域：进入/离开回调、调试绘制。',
    body: `
      <h1>Points / Zones</h1>
      <p class="lede">与情境交互注册分开：这里只关心玩家是否进入一个点或区域，适合任务触发、安全区、商店范围、场景脚本。</p>

      <h2 id="zone">区域</h2>
      <pre data-lang="lua"><code>local id = exports.yx_lib:addZone({
    name = 'my_resource:garage',
    shape = 'box', -- box | sphere | circle | poly
    coords = vector3(100.0, 200.0, 30.0),
    size = vector3(6.0, 6.0, 3.0),
    heading = 0.0,
    debug = true,
    onEnter = function(zone) print('enter', zone.id) end,
    onExit = function(zone) print('exit', zone.id) end,
    onInside = function(zone) end, -- 可选的每 200ms 回调
})

exports.yx_lib:removeZone(id)</code></pre>

      <h2 id="shapes">形状</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>shape</th><th>字段</th></tr></thead>
          <tbody>
            <tr><td><code>box</code></td><td><code>size = vector3(x,y,z)</code>、<code>heading</code></td></tr>
            <tr><td><code>sphere</code> / <code>circle</code></td><td><code>radius</code>；circle 只算 XY，可用 <code>height</code> 限制 Z</td></tr>
            <tr><td><code>poly</code></td><td><code>points</code>（至少三点）、可选 <code>height</code></td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="point">点</h2>
      <pre data-lang="lua"><code>exports.yx_lib:addPoint({
    name = 'my_resource:delivery',
    coords = vector3(120.0, 210.0, 30.0),
    distance = 2.5,
    debug = true,
    onEnter = function(point) end,
    onExit = function(point) end,
})</code></pre>

      <h2 id="debug">调试与查询</h2>
      <pre data-lang="lua"><code>exports.yx_lib:setZoneDebug(true)  -- 全部绘制
exports.yx_lib:getZones()
exports.yx_lib:getPoints()
exports.yx_lib:clearZones()</code></pre>
      <p>注册归属调用资源，资源停止时自动清理。调试标记只在 <code>debug = true</code> 或全局调试开启时绘制。</p>

      <h2 id="difference">和情境交互的区别</h2>
      <ul>
        <li>情境交互：看向物体、显示提示、执行动作。</li>
        <li>Points/Zones：玩家进入范围时触发脚本回调，不显示 UI。</li>
      </ul>
    `,
  };

  PAGES.settings = {
    title: '设置面板',
    group: '参考',
    description: '/yxlib 玩家设置：主题、位置、动画、音量和提示缩放。',
    body: `
      <h1>设置面板</h1>
      <p class="lede">玩家在游戏内输入 <code>/yxlib</code> 打开，选择按玩家保存在 KVP 中。</p>

      <h2 id="options">可配置项</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>分组</th><th>选项</th></tr></thead>
          <tbody>
            <tr><td>语言</td><td>中文 / English（读取 locales/*.json）</td></tr>
            <tr><td>颜色主题</td><td>琥珀 / 深蓝 / 翠绿 / 玫红 / 紫罗兰</td></tr>
            <tr><td>通知</td><td>位置（四角 + 顶部/底部居中）、动画（滑入/淡入/缩放）、提示音开关、音量 0–100%</td></tr>
            <tr><td>进度</td><td>位置（顶部/中部/底部）、动画</td></tr>
            <tr><td>文本提示</td><td>顶部 / 底部</td></tr>
            <tr><td>情境提示</td><td>提示缩放 80%–130%</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="api">API</h2>
      <pre data-lang="lua"><code>local settings = exports.yx_lib:getSettings()
exports.yx_lib:setSettings({ theme = 'blue', notification = { volume = 0.3 } })
exports.yx_lib:resetSettings()
exports.yx_lib:openSettings()</code></pre>
      <p>设置变化会立即发送给 NUI；颜色通过 <code>--yx-*</code> 变量应用，提示缩放只影响情境提示。</p>

      <h2 id="sound">提示音</h2>
      <p>提示音由 NUI 合成，不依赖外部音频文件；音量来自通知设置。CEF 可能要求一次用户输入后才允许播放。</p>

      <h2 id="storage">存储</h2>
      <p>键名 <code>yx_lib:settings</code>，内容是 JSON。换角色或换服务器不会共享。</p>

      <div class="callout">
        <span class="ico">i</span>
        <div><p>语言也在本面板中配置，与主题、位置、音量和提示缩放一起保存到同一份设置。</p></div>
      </div>
    `,
  };

  PAGES.lifecycle = {
    title: '生命周期与焦点',
    group: 'API',
    description: 'NUI 焦点、模态互斥、进度与资源停止时的清理。',
    body: `
      <h1>生命周期与焦点</h1>
      <p class="lede">UI 出问题通常不是样式，而是焦点没有正确获取或释放。</p>

      <h2 id="modal">模态</h2>
      <ul>
        <li>同一时间只允许一个模态。打开新的会以 <code>nil</code> 关闭旧的。</li>
        <li>模态打开时获取 NUI 焦点；List Menu 不显示光标，其余模态显示光标。</li>
        <li>提交、取消、Esc 都会调用回调并释放焦点。</li>
        <li>暂停菜单、玩家死亡、资源停止时自动按取消关闭。</li>
      </ul>

      <h2 id="progress">进度与通知</h2>
      <ul>
        <li>进度、通知、Text UI 不获取焦点。</li>
        <li>打开模态会取消正在进行的进度。</li>
        <li>通知按自己的 duration 消失；<code>duration = 0</code> 必须手动移除。</li>
      </ul>

      <h2 id="focus">焦点冲突</h2>
      <p>如果关闭后光标还在、不能移动，依次检查：</p>
      <ol>
        <li><code>/yxlib_focus</code> 强制 <code>SetNuiFocus(false, false)</code>。</li>
        <li><code>/yxlib_close</code> 清掉残留模态。</li>
        <li>是否有其他资源也在调用 <code>SetNuiFocus</code>。</li>
        <li>模态回调里是否抛错，导致没有走到关闭流程。</li>
      </ol>

      <h2 id="stop">资源停止</h2>
      <p>yx_lib 在 <code>onResourceStop</code> 时清空注册、关闭模态、取消进度、隐藏 Text UI 并释放焦点。调用方资源停止时，它的注册也会被自动移除。</p>

      <h2 id="target">与 Target 的关系</h2>
      <ul>
        <li>模态打开时 <code>IsNuiFocused()</code> 为 true，情境提示自动隐藏。</li>
        <li><code>/target</code> 切换 provider 不影响已打开的模态，但会影响下一次扫描是否显示目标提示。</li>
        <li>进度进行中切换 provider 不会恢复已取消的进度。</li>
      </ul>
    `,
  };

  PAGES.performance = {
    title: '性能',
    group: '参考',
    description: '扫描频率、实体池、NUI 消息与可调参数。',
    body: `
      <h1>性能</h1>
      <p class="lede">默认参数面向普通服务器；密集场景或大量注册需要采样后再调。</p>

      <h2 id="scan">扫描</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>项</th><th>默认</th><th>影响</th></tr></thead>
          <tbody>
            <tr><td><code>ScanEveryMs</code></td><td>200</td><td>候选与选项刷新；调低更跟手，但 canInteract 调用更频繁</td></tr>
            <tr><td><code>ModelScanRange</code></td><td>12 m</td><td>模型/全局实体搜索半径</td></tr>
            <tr><td><code>LosEveryMs</code></td><td>100</td><td>视线结果缓存</td></tr>
            <tr><td><code>FocusRadius</code></td><td>0.22</td><td>参与焦点的范围，越小越少候选</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="cost">主要开销</h2>
      <ul>
        <li>实体位置与投影：每帧对候选执行，候选越多越贵。</li>
        <li><code>canInteract</code> 与选项 provider：每次扫描执行，必须轻量、无副作用。</li>
        <li>模型 / 全局注册会枚举附近实体池，缓存 1 秒。</li>
        <li>NUI 每帧发送轻量位置帧；结构变化才发完整选项快照。</li>
        <li>圆点每 3 帧计算一次并合并，数量上限 12。</li>
      </ul>

      <h2 id="tips">优化建议</h2>
      <ul>
        <li>能用 Entity / Model 就不要用 Global；Global 会枚举大量实体。</li>
        <li>不要在 provider / canInteract 里请求数据、发事件或遍历大表。</li>
        <li>密集区域用 Zone 收敛候选，而不是给每个物体注册一个点。</li>
        <li>不需要遮挡的点设置 <code>lineOfSight = false</code>，省射线。</li>
        <li>先 <code>/yxlib_status</code> 看注册数量，再决定调扫描频率。</li>
      </ul>

      <h2 id="measure">采样</h2>
      <p>在目标服务器用 <code>profiler record 30</code> 或资源监视工具采样，重点看扫描线程与 NUI 消息频率。不要只凭开发机判断。</p>
    `,
  };

  PAGES.security = {
    title: '安全边界',
    group: '参考',
    description: '客户端 UI 不是权限验证，哪些必须由服务端复核。',
    body: `
      <h1>安全边界</h1>
      <p class="lede">所有 UI 导出都运行在客户端。玩家可以伪造输入、距离、可见性和回调结果。</p>

      <h2 id="never">不能信任的东西</h2>
      <ul>
        <li><code>canInteract</code> 的返回值：只用于隐藏选项，不是授权。</li>
        <li>情境交互的距离判定：客户端可改。</li>
        <li>Input Dialog 的 values：数量、金额、物品名都可能被篡改。</li>
        <li>Alert Dialog 的 true：只代表玩家点了确认。</li>
        <li>Skill Check 的 success：可被绕过。</li>
        <li>NUI 回调本身：可被伪造请求。</li>
      </ul>

      <h2 id="server">服务端必须验证</h2>
      <ol>
        <li>实体是否存在、是否属于该玩家、是否仍是同一辆。</li>
        <li>距离与视线，使用服务端坐标。</li>
        <li>物品、金钱、库存与冷却。</li>
        <li>职业、帮派、权限与所有权。</li>
        <li>奖励只发一次，使用服务端状态去重。</li>
      </ol>

      <h2 id="pattern">推荐模式</h2>
      <pre data-lang="lua"><code>-- 客户端：只表达意图
onSelect = function(entity)
    TriggerServerEvent('my_resource:openTrunk', NetworkGetNetworkIdFromEntity(entity))
end

-- 服务端：重新验证
RegisterNetEvent('my_resource:openTrunk', function(netId)
    local src = source
    local entity = NetworkGetEntityFromNetworkId(netId)
    if not entity or entity == 0 then return end
    if #(GetEntityCoords(GetPlayerPed(src)) - GetEntityCoords(entity)) > 3.0 then return end
    -- 权限、物品、所有权检查……
end)</code></pre>

      <h2 id="debug">调试命令</h2>
      <p><code>/yxlib_*</code> 命令只打开本地 UI，不产生服务端效果；但仍建议在生产环境设置 <code>YX.Config.DebugCommands = false</code>，避免玩家误触。</p>
    `,
  };

  PAGES.faq = {
    title: '常见问题',
    group: '参考',
    description: '提示、菜单、焦点与图标的高频问题。',
    body: `
      <h1>常见问题</h1>
      <p class="lede">先看这里，再查调试与排错。</p>

      <h2 id="no-prompt">完全看不到情境交互</h2>
      <ul>
        <li>yx_lib 本身不创建交互点，必须有脚本注册，或执行 <code>/yxlib_prompt</code>。</li>
        <li><code>/yxlib_status</code> 看 provider 与注册数量。</li>
        <li>是否在载具内、自由瞄准、暂停菜单或 NUI 菜单中。</li>
        <li>是否离屏幕中心太远（<code>FocusRadius</code> 0.22）。</li>
      </ul>

      <h2 id="door">切到 yx_lib 后 ox_target 的车门没提示</h2>
      <p>ox_target 的选项存在它内部，<code>/target</code> 不会复制。先 <code>stop ox_target</code>，再重启注册脚本；或改用 <code>exports.yx_lib</code> 注册。详见 <a href="#/migration">从 ox_target 迁移</a>。</p>

      <h2 id="black">启动后黑屏</h2>
      <ul>
        <li>确认 <code>web/dist/index.html</code> 存在。</li>
        <li>改过前端后执行 <code>npm run build</code> 并重启资源。</li>
        <li>其他资源抢占 NUI 时查 F8 报错。</li>
      </ul>

      <h2 id="keys">List Menu 键盘没反应</h2>
      <p>它使用 <code>SetNuiFocus(true, false)</code>，没有光标但有键盘焦点。检查是否有其他资源在用 <code>SetNuiFocus(false, false)</code> 抢焦点。</p>

      <h2 id="cursor">关闭后光标不消失</h2>
      <p>执行 <code>/yxlib_focus</code>；若仍复现，检查模态回调是否抛错、是否有别的资源接管焦点。</p>

      <h2 id="icon">图标显示成圆点</h2>
      <p>名称不在映射表。用 <code>fa-solid fa-car</code> 或内置名：<code>car</code>、<code>hand</code>、<code>key</code>、<code>box</code>、<code>lock</code>、<code>search</code>、<code>banknote</code>、<code>door-open</code> 等。</p>

      <h2 id="text-overlap">文本提示和进度条重叠</h2>
      <p>默认 Text UI 位于进度条上方。若自定义了位置或层级，保持两者至少 30 px 间距。</p>

      <h2 id="progress-cancel">进度无法取消</h2>
      <p>需要 <code>canCancel = true</code>，并确认退格控制 177 没被其他资源禁用。</p>

      <h2 id="notify-stuck">通知不消失</h2>
      <p><code>duration = 0</code> 表示常驻，需要 <code>notifyRemove(id)</code> 或 <code>notifyClear()</code>。</p>

      <h2 id="submenu">Context Menu 子菜单进不去</h2>
      <p>选项必须有非空 <code>submenu</code> 数组，且当前行不是 <code>disabled</code>。</p>
    `,
  };

  PAGES.changelog = {
    title: '更新日志',
    group: '参考',
    description: 'yx_lib 各版本的主要变化。',
    body: `
      <h1>更新日志</h1>
      <p class="lede">按时间倒序。完整 Release 见 GitHub。</p>

      <h2 id="v032">0.3.2 — 语言并入设置</h2>
      <ul>
        <li>语言选择移入 <code>/yxlib</code> 设置面板，与主题、位置、动画、音量一起保存。</li>
        <li>设置面板随语言即时切换中英文；移除独立的 <code>/lang</code> 命令。</li>
      </ul>

      <h2 id="v031">0.3.1 — 设置面板与 Zones</h2>
      <ul>
        <li>新增公共 Points / Zones：进入/离开回调、box/sphere/circle/poly、调试绘制。</li>
        <li>新增 <code>/yxlib</code> 设置面板：主题、通知位置/动画/音效/音量、进度位置/动画、文本提示位置、提示缩放。</li>
        <li>通知支持四角与顶部/底部居中；进度支持顶部；文本提示支持顶部。</li>
        <li>NUI 合成提示音，无需外部音频文件。</li>
        <li>设置按玩家保存在 <code>yx_lib:settings</code> KVP。</li>
      </ul>

      <h2 id="v030">0.3.0 — 服务端与基础设施</h2>
      <ul>
        <li>服务端核心：callback、命令、ACE 权限、玩家查询与通知桥。</li>
        <li>客户端核心：callback、Keybind、语言文件与语言设置、缓存、资源请求、最近玩家/车辆、载具属性、日志。</li>
        <li>模态手柄导航（可配置控制 ID）、Target 实体描边高亮。</li>
        <li>Context 菜单注册表；Input 新增 slider 与 textarea。</li>
        <li>ESX / QBox / QBCore 职业帮派桥接。</li>
        <li>新增服务端冒烟测试与 GitHub Actions CI。</li>
      </ul>

      <h2 id="v024">0.2.4 — 中文与文档</h2>
      <ul>
        <li>调试命令、Provider 菜单、NUI 文案全部中文化。</li>
        <li>新增 <code>/yxlib_prompt</code>、<code>/yxlib_hood</code>、<code>/yxlib_door</code>、<code>/yxlib_status</code>。</li>
        <li>文档站新增“调试与排错”，部署到公开仓库 yx_lib-docs。</li>
      </ul>

      <h2 id="v023">0.2.3 — 情境交互调试</h2>
      <ul>
        <li>测试交互点、引擎盖与车门调试命令。</li>
        <li><code>/target</code> 切换到 yx_lib 时警告 ox_target 选项不会迁移。</li>
      </ul>

      <h2 id="v022">0.2.2 — 调试命令</h2>
      <ul>
        <li>新增 <code>/yxlib_notify</code> 等一系列 UI 调试命令。</li>
        <li>可通过 <code>DebugCommands = false</code> 关闭。</li>
      </ul>

      <h2 id="v021">0.2.1 — 透明与构建</h2>
      <ul>
        <li>修复启动黑屏：移除深色 color-scheme、强制 NUI 透明。</li>
        <li>仓库开始提交 <code>web/dist</code>，克隆即可启动。</li>
        <li>新增 <code>/target</code> provider 切换。</li>
      </ul>

      <h2 id="v020">0.2.0 — 全 UI 组件</h2>
      <ul>
        <li>Notification、Text UI、Progress、List/Context/Radial Menu、Input、Alert、Skill Check。</li>
        <li>情境交互与 ox_target/qtarget/qb-target 兼容层。</li>
      </ul>

      <h2 id="v010">0.1.0 — 研究与设计</h2>
      <ul>
        <li>GTA VI UI 研究与 yx_lib 设计系统文档。</li>
        <li>交互契约、设计令牌、组件规范与强制规则。</li>
      </ul>
    `,
  };

  /* ---------------- helpers ---------------- */

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  var KEYWORDS = new Set(
    ('local function if then else elseif end return for in do while repeat until break ' +
      'not and or nil true false export exports CreateThread Wait AddEventHandler ' +
      'const let var type interface import from new class extends public private async await ' +
      'return false true null undefined').split(' ')
  );

  function highlight(code, lang) {
    var pattern = /(\/\/[^\n]*|--[^\n]*|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    var out = '';
    var last = 0;
    var match;
    while ((match = pattern.exec(code))) {
      out += escapeHtml(code.slice(last, match.index));
      var token = match[0];
      var cls = '';
      if (token.indexOf('//') === 0 || token.indexOf('--') === 0 || (lang === 'bash' && token[0] === '#')) {
        cls = 'tok-com';
      } else if (token[0] === '"' || token[0] === "'") {
        cls = 'tok-str';
      } else if (/^\d/.test(token)) {
        cls = 'tok-num';
      } else if (KEYWORDS.has(token)) {
        cls = 'tok-key';
      } else if (code[match.index + token.length] === '(') {
        cls = 'tok-fn';
      }
      out += cls ? '<span class="' + cls + '">' + escapeHtml(token) + '</span>' : escapeHtml(token);
      last = match.index + token.length;
    }
    out += escapeHtml(code.slice(last));
    return out;
  }

  function slugify(text, used) {
    var base = text
      .toLowerCase()
      .replace(/[^\w\u4e00-\u9fa5-]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'section';
    var slug = base;
    var n = 2;
    while (used[slug]) {
      slug = base + '-' + n++;
    }
    used[slug] = true;
    return slug;
  }

  function flatPages() {
    var out = [];
    NAV.forEach(function (group) {
      group.items.forEach(function (item) {
        out.push({ id: item.id, title: item.title, group: group.label, href: item.href });
      });
    });
    return out;
  }

  function currentId() {
    var hash = location.hash || '#/';
    if (hash === '#/' || hash === '#' || hash === '') return 'overview';
    var path = hash.replace(/^#\//, '').split('?')[0];
    if (path === 'design/prompt') return 'design';
    if (PAGES[path]) return path;
    return 'overview';
  }

  /* ---------------- render ---------------- */

  function renderNav(activeId) {
    var nav = document.getElementById('nav');
    var html = '';
    NAV.forEach(function (group) {
      html += '<div class="nav-group"><span class="nav-label">' + escapeHtml(group.label) + '</span>';
      group.items.forEach(function (item) {
        var active = item.id === activeId ? ' class="active"' : '';
        html += '<a href="' + item.href + '"' + active + '>' + escapeHtml(item.title) + '</a>';
      });
      html += '</div>';
    });
    nav.innerHTML = html;
  }

  function renderPage() {
    var id = currentId();
    var page = PAGES[id] || PAGES.overview;
    var list = flatPages();
    var index = list.findIndex(function (item) { return item.id === id; });
    if (index < 0) index = 0;

    renderNav(id);
    document.title = 'yx_lib · ' + page.title;
    document.getElementById('breadcrumbs').innerHTML =
      '<span>' + escapeHtml(page.group) + '</span><span class="sep">/</span><strong>' +
      escapeHtml(page.title) + '</strong>';

    var content = document.getElementById('content');
    content.innerHTML = page.body;
    decorate(content);
    buildToc(content);

    var prev = list[index - 1];
    var next = list[index + 1];
    var pager = '';
    if (prev) {
      pager += '<a class="prev" href="' + prev.href + '"><span class="dir">上一页</span><strong>' + escapeHtml(prev.title) + '</strong></a>';
    }
    if (next) {
      pager += '<a class="next" href="' + next.href + '"><span class="dir">下一页</span><strong>' + escapeHtml(next.title) + '</strong></a>';
    }
    document.getElementById('pager').innerHTML = pager;

    window.scrollTo({ top: 0, behavior: 'auto' });
    closeSidebar();
  }

  function decorate(root) {
    var used = {};
    root.querySelectorAll('h2, h3').forEach(function (heading) {
      if (heading.id) {
        used[heading.id] = true;
      } else {
        heading.id = slugify(heading.textContent, used);
      }
    });

    root.querySelectorAll('pre').forEach(function (pre) {
      var code = pre.querySelector('code');
      if (!code) return;
      var lang = pre.getAttribute('data-lang') || '';
      var source = code.textContent;
      code.innerHTML = highlight(source, lang);
      if (lang) {
        var tag = document.createElement('span');
        tag.className = 'lang';
        tag.textContent = lang;
        pre.appendChild(tag);
      }
      var button = document.createElement('button');
      button.className = 'copy-btn';
      button.type = 'button';
      button.textContent = '复制';
      button.addEventListener('click', function () {
        var text = code.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            button.textContent = '已复制';
            setTimeout(function () { button.textContent = '复制'; }, 1200);
          });
        } else {
          var area = document.createElement('textarea');
          area.value = text;
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          area.remove();
        }
      });
      pre.appendChild(button);
    });

    root.querySelectorAll('table').forEach(function (table) {
      if (table.parentElement && table.parentElement.classList.contains('table-wrap')) return;
      var wrap = document.createElement('div');
      wrap.className = 'table-wrap';
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
  }

  function buildToc(root) {
    var toc = document.getElementById('toc');
    var headings = root.querySelectorAll('h2[id], h3[id]');
    if (!headings.length) {
      toc.innerHTML = '';
      return;
    }
    var html = '<div class="toc-title">本页目录</div>';
    headings.forEach(function (heading) {
      html += '<a class="lvl-' + heading.tagName.slice(1) + '" href="#' + heading.id + '">' +
        escapeHtml(heading.textContent) + '</a>';
    });
    toc.innerHTML = html;
    toc.querySelectorAll('a').forEach(function (link, index) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        headings[index].scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ---------------- search ---------------- */

  function setupSearch() {
    var input = document.getElementById('search');
    var pop = null;
    var results = [];
    var active = 0;

    function close() {
      if (pop) {
        pop.remove();
        pop = null;
      }
    }

    function buildResults(query) {
      var q = query.trim().toLowerCase();
      if (!q) return [];
      return flatPages()
        .map(function (item) {
          var page = PAGES[item.id];
          var haystack = (item.title + ' ' + item.group + ' ' + (page.description || '') + ' ' + page.body).toLowerCase();
          var titleHit = item.title.toLowerCase().indexOf(q) >= 0 ? 3 : 0;
          var descHit = (page.description || '').toLowerCase().indexOf(q) >= 0 ? 2 : 0;
          var bodyHit = haystack.indexOf(q) >= 0 ? 1 : 0;
          return { item: item, score: titleHit + descHit + bodyHit };
        })
        .filter(function (entry) { return entry.score > 0; })
        .sort(function (a, b) { return b.score - a.score; })
        .slice(0, 7);
    }

    function paint() {
      close();
      if (!input.value.trim()) return;
      pop = document.createElement('div');
      pop.className = 'search-pop';
      if (!results.length) {
        pop.innerHTML = '<div class="hint">没有匹配的页面</div>';
      } else {
        results.forEach(function (entry, index) {
          var link = document.createElement('a');
          link.href = entry.item.href;
          link.textContent = entry.item.group + ' / ' + entry.item.title;
          if (index === active) link.className = 'active';
          link.addEventListener('click', close);
          pop.appendChild(link);
        });
      }
      document.body.appendChild(pop);
    }

    input.addEventListener('input', function () {
      results = buildResults(input.value);
      active = 0;
      paint();
    });

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        input.value = '';
        close();
        input.blur();
        return;
      }
      if (!results.length) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        active = (active + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
        paint();
      } else if (event.key === 'Enter') {
        event.preventDefault();
        location.hash = results[active].item.href;
        input.value = '';
        close();
      }
    });

    document.addEventListener('keydown', function (event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        input.focus();
        input.select();
      }
    });

    document.addEventListener('click', function (event) {
      if (pop && !pop.contains(event.target) && event.target !== input) close();
    });
  }

  /* ---------------- chrome ---------------- */

  function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('scrim').hidden = true;
    document.getElementById('menu').setAttribute('aria-expanded', 'false');
  }

  function setupChrome() {
    var root = document.documentElement;
    var stored = null;
    try { stored = localStorage.getItem('yx-docs-theme'); } catch (error) { /* ignore */ }
    if (stored === 'light' || stored === 'dark') root.setAttribute('data-theme', stored);

    document.getElementById('theme').addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('yx-docs-theme', next); } catch (error) { /* ignore */ }
    });

    var menu = document.getElementById('menu');
    var sidebar = document.getElementById('sidebar');
    var scrim = document.getElementById('scrim');
    menu.addEventListener('click', function () {
      var open = !sidebar.classList.contains('open');
      sidebar.classList.toggle('open', open);
      scrim.hidden = !open;
      menu.setAttribute('aria-expanded', String(open));
    });
    scrim.addEventListener('click', closeSidebar);
  }

  window.addEventListener('hashchange', renderPage);
  setupChrome();
  setupSearch();
  renderPage();
})();
