/**
 * 本文件实操：主题切换器（亮色 / 暗色）。
 *
 * 核心知识点：
 * 1) useState：React 提供的「状态钩子」，让组件拥有可变的数据。
 * 2) 条件渲染 / 条件样式：根据 state 的值决定显示什么颜色、什么文字。
 * 3) 事件处理：onClick 绑定一个函数，用户点击时 React 自动调用。
 */

// 从 react 包里导入 useState（这是一个「Hook」，名字以 use 开头是 React 约定）。
import { useState } from 'react'

function App() {
  /**
   * useState(false) 做了两件事：
   * 1) 创建一个状态变量 isDark，初始值是 false（表示默认亮色模式）。
   * 2) 返回一个「修改函数」setIsDark；想改 isDark 的值，必须调 setIsDark(新值)。
   *
   * 为什么不能直接 isDark = true？
   * - 普通赋值不会触发页面重新渲染；调 setIsDark 后 React 才知道「数据变了，该重画了」。
   *
   * 解构写法：const [变量, 修改函数] = useState(初始值)
   * - 这里是数组解构（和之前学的对象解构不同，用 [] 而不是 {}）。
   */
  const [isDark, setIsDark] = useState(false)

  /**
   * 根据 isDark 决定页面的背景色和文字色。
   * 三元表达式：条件 ? 为真时的值 : 为假时的值
   */
  const bgColor = isDark ? '#1a1a2e' : '#ffffff'
  const textColor = isDark ? '#e2e8f0' : '#1a202c'

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: bgColor,
        color: textColor,
        padding: '32px',
        fontFamily: 'Arial, sans-serif',
        // transition：让颜色变化有 0.3 秒的平滑过渡，而不是瞬间跳变。
        transition: 'background-color 0.3s, color 0.3s',
      }}
    >
      <h1>主题切换器</h1>

      {/*
        按钮：点击时调用 setIsDark(!isDark)。
        - !isDark：取反，true 变 false，false 变 true，实现切换。
        - 按钮文字用三元表达式：isDark 为真显示「切换到亮色」，否则显示「切换到暗色」。
      */}
      <button
        onClick={() => setIsDark(!isDark)}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          borderRadius: '8px',
          border: 'none',
          cursor: 'pointer',
          // 按钮颜色也跟着主题反过来，保证对比度。
          backgroundColor: isDark ? '#e2e8f0' : '#1a1a2e',
          color: isDark ? '#1a1a2e' : '#e2e8f0',
          transition: 'background-color 0.3s, color 0.3s',
        }}
      >
        {isDark ? '切换到亮色' : '切换到暗色'}
      </button>

      {/* 下面放一些内容，让你直观看到主题切换的效果 */}
      <div style={{ marginTop: '32px' }}>
        <h2>关于这个练习</h2>
        <p style={{ lineHeight: 1.8 }}>
          这是一个用 <code>useState</code> 实现的简单主题切换器。
          点击上面的按钮，页面会在亮色模式和暗色模式之间切换。
        </p>
        <p style={{ lineHeight: 1.8 }}>
          核心原理：用一个布尔值 <code>isDark</code> 记录当前是否暗色模式，
          然后用三元表达式根据它的值决定背景色、文字色、按钮文字。
        </p>

        <h2 style={{ marginTop: '24px' }}>一些名言</h2>
        <ul style={{ lineHeight: 2 }}>
          <li>Talk is cheap. Show me the code. — Linus Torvalds</li>
          <li>Stay hungry, stay foolish. — Steve Jobs</li>
          <li>Code is like humor. When you have to explain it, it's bad. — Cory House</li>
        </ul>
      </div>
    </div>
  )
}

export default App
