/**
 * =============================================================================
 * 本文件在学什么（建议按顺序看一遍）
 * =============================================================================
 * 1) 函数组件：一个返回「页面片段」的函数就是组件。
 * 2) JSX：在 JS 里写长得像 HTML 的标记；由 Vite/React 编译成浏览器能跑的代码。
 * 3) props：父组件给子组件传数据的方式（只读约定：子组件不要改 props）。
 * 4) 解构：function X({ a, b }) 等价于先拿到 props 再 const { a, b } = props。
 * 5) 内联样式：style={{ ... }}，本质是「JS 对象描述 CSS」。
 * 6) 组件复用：同一个 ProfileCard 写三次，每次传入不同的 props，就得到三张不同卡片。
 *
 * 阅读顺序：ProfileCard → App → 文件末尾的 export default
 * =============================================================================
 */

/**
 * ProfileCard：展示「姓名 / 职位或角色 / 简介」的资料卡片。
 *
 * 为什么组件名要大写？
 * - React 用小写标签表示原生 HTML（如 <div>），用大写开头表示自定义组件（如 <ProfileCard />）。
 *
 * ({ name, role, bio }) 是什么？
 * - React 调用你的组件时，会把父组件传入的属性打包成一个对象，习惯叫 props。
 * - 这里用解构，直接从 props 里取出 name、role、bio 三个字段，代码更短。
 *
 * 等价写法（不解构）：
 *   function ProfileCard(props) {
 *     const name = props.name
 *     const role = props.role
 *     const bio = props.bio
 *     ...
 *   }
 */
function ProfileCard({ name, role, bio }) {
  /**
   * return 的括号里是 JSX。
   *
   * 最外层 <div>...</div>：卡片容器。用 div 没有语义压力，只是分组；也可以用 <article> 等语义标签。
   *
   * style={{ ... }} 再讲一遍（初学者最容易晕）：
   * - 第一个 {：进入「JSX 里的 JS 表达式」。
   * - 第二个 {：开始一个「普通对象字面量」，对象的属性名对应 CSS，属性值是字符串或数字。
   * - 所以写成两对大括号，不是 React 故意刁难，而是「表达式里放对象」的自然结果。
   */
  return (
    <div
      style={{
        // border：边框。'1px solid #d1d5db' 表示 1 像素、实线、浅灰色（Tailwind 里 gray-300 左右）。
        border: '1px solid #d1d5db',

        // borderRadius：圆角。越大越「圆润」；12px 是常见卡片圆角。
        borderRadius: '12px',

        // padding：内边距，内容与边框之间的距离；四边都是 16px。
        padding: '16px',

        // backgroundColor：背景色（注意驼峰）。#ffffff 即白色。
        backgroundColor: '#ffffff',

        // boxShadow：阴影。四个数字大致是：右偏移、下偏移、模糊半径、扩散（这里为 0）、颜色。
        // rgba(0,0,0,0.08) 是半透明黑，阴影很淡，让卡片轻微「浮起来」。
        boxShadow: '0 4px 14px rgba(0, 0, 0, 0.08)',
      }}
    >
{/*       
        下面三行是「标题 + 两段文字」。
        {name}：花括号在 JSX 里表示「插入一段 JS 表达式的结果」。
        这里表达式就是变量 name，所以最终会显示父组件传入的 name 字符串。
      */}
      <h2
        style={{
          // margin: '上 右 下 左' 的简写这里是 '上 右 下' 三值：上 0、左右 0、下 8px（标题和下面段落留缝）。
          margin: '0 0 8px',
          // fontSize：字号。写成字符串带单位 '20px'；也可以写成数字 20 表示 20px（仅部分属性支持数字简写）。
          fontSize: '20px',
        }}
      >
        {name}
      </h2>
      <p
        style={{
          margin: '0 0 6px',
          // color：文字颜色。这里用蓝色突出「角色」这一行。
          color: '#2563eb',
          // fontWeight：字重。600 相当于半粗体（介于 normal 与 bold 之间）；也可以写 '600' 字符串。
          fontWeight: 600,
        }}
      >
        {role}
      </p>
      <p
        style={{
          // margin: 0 表示四边外边距都是 0（去掉 p 标签默认留白，排版更可控）。
          margin: 0,
          // 深灰字，适合大段说明文字。
          color: '#4b5563',
          // lineHeight：行高。1.6 表示「字体大小的 1.6 倍」，可读性更好；无单位时是相对当前字号。
          lineHeight: 1.6,
        }}
      >
        {bio}
      </p>
    </div>
  )
}

/**
 * App：应用的主界面组件（在 main.jsx 里会被挂到页面上）。
 * 它的职责：搭整体布局（灰底、留白、标题）+ 放三张 ProfileCard。
 */
function App() {
  return (
    // 页面最外层容器：控制整页背景与内边距。
    <div
      style={{
        // minHeight: '100vh'：至少占满浏览器视口高度（viewport height）。
        // 这样即使用户屏幕很高，背景色也能铺到底，不会半截空白。
        minHeight: '100vh',

        // 浅灰页面底，让白色卡片更醒目。
        backgroundColor: '#f3f4f6',

        // 页面内容与浏览器窗口边缘保持距离，避免贴边难看。
        padding: '32px',

        // fontFamily：字体列表，从左到右依次尝试；都没有则用系统默认无衬线字体。
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1
        style={{
          // marginBottom：标题与下面网格区域之间的间距。
          marginBottom: '20px',
        }}
      >
        Profile Cards
      </h1>

      {/*
        这是一个「布局容器」，不负责显示文字，只负责把子元素排成网格。

        display: 'grid'：启用 CSS Grid 布局（二维：行和列都可控）。

        gridTemplateColumns：
        - repeat(auto-fit, minmax(240px, 1fr)) 是响应式常用写法。
        - minmax(240px, 1fr)：每一列宽度至少 240px；若剩余空间更大，各列会按比例分（1fr 表示一份弹性空间）。
        - auto-fit：能摆几列就摆几列；窗口变窄时列数自动减少，卡片会换行。

        gap: '16px'：网格单元之间的间隙（行间距、列间距都是 16px）。
      */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '16px',
        }}
      >
        {/*
          三个 <ProfileCard ... />：三次调用同一个组件函数，传入不同的 props。

          写法说明：
          - name="Linus Torvalds"：双引号里是字符串，等价于 name={'Linus Torvalds'}。
          - 若年龄是数字：age={26}（花括号里是 JS 数字，不是字符串）。
          - 自闭合：组件没有子节点时写成 <ProfileCard ... />；有子节点时才用 <ProfileCard>...</ProfileCard>。

          React 会生成三棵「子树」，每棵对应一张卡片；数据各自独立，互不影响。
        */}
        <ProfileCard
          name="Linus Torvalds"
          role="Linux Creator"
          bio="Talk is cheap. Show me the code."
        />
        <ProfileCard
          name="小吴"
          role="Frontend Learner"
          bio="我在学 React，目标是做出一个能上线的项目。"
        />
        <ProfileCard
          name="Alan Turing"
          role="Computer Science Pioneer"
          bio="Those who can imagine anything, can create the impossible."
        />
      </div>
    </div>
  )
}

/**
 * export default App
 *
 * - 「导出」：告诉模块系统「别的文件可以 import 我提供的某个东西」。
 * - default（默认导出）：一个文件最多一个；import 时可以自由起名，例如 import MyApp from './App.jsx'。
 * - main.jsx 里通常是 import App from './App.jsx'，再 createRoot(...).render(<App />)。
 *
 * 对比「命名导出」（本文件没用，了解即可）：
 *   export function helper() {}
 *   另一文件：import { helper } from './App.jsx'
 */
export default App
