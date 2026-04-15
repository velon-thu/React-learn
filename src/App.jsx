/**
 * 本文件实操：待办事项（Todo）列表。
 *
 * 核心知识点：
 * 1) useState：管理「输入框的值」和「待办列表数组」两个状态。
 * 2) map：把数组里的每条数据映射成一段 JSX（列表渲染）。
 * 3) 条件渲染：列表为空时显示提示文字。
 * 4) 事件处理：点击添加、点击删除、输入框受控。
 * 5) key：React 用 key 追踪列表项，提高更新效率；这里用 Date.now() 生成简陋但唯一的 id。
 */

import { useState } from 'react'

function App() {
  /**
   * inputValue：输入框里当前的文字（受控组件）。
   * 「受控」指：输入框的 value 由 React 的 state 决定，用户每敲一个字都通过 onChange → setInputValue 更新。
   */
  const [inputValue, setInputValue] = useState('')

  /**
   * todos：待办事项数组，每一项是 { id, text }。
   * - id：唯一标识，用于 React 的 key 和删除时定位。
   * - text：待办内容文字。
   */
  const [todos, setTodos] = useState([])

  /**
   * handleAdd：点击「添加」按钮时执行。
   * 1) 先检查输入是否为空（trim() 去掉首尾空格后看长度）。
   * 2) 用展开运算符 ...todos 把旧数组里的项「展开」，再加一个新对象，组成新数组。
   *    为什么不 push？因为 React 要求「不要直接修改 state」，必须给一个全新的数组。
   * 3) 添加完后清空输入框。
   */
  const handleAdd = () => {
    if (inputValue.trim().length === 0) return
    setTodos([...todos, { id: Date.now(), text: inputValue.trim() }])
    setInputValue('')
  }

  /**
   * handleDelete：点击某条待办旁边的「删除」按钮时执行。
   * filter：遍历数组，只保留 id 不等于被删那条的项，返回一个新数组。
   */
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <div
      style={{
        maxWidth: '500px',
        margin: '40px auto',
        padding: '24px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1>待办事项</h1>

      {/* 输入区域：一个输入框 + 一个添加按钮 */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input
          /**
           * value={inputValue}：让输入框显示的内容始终等于 state 里的值（受控）。
           * onChange：用户每次输入触发，e.target.value 是输入框当前的新值。
           */
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          /**
           * onKeyDown：监听键盘事件。
           * 用户按回车时也触发添加，体验更好。
           */
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleAdd()
          }}
          placeholder="输入待办事项..."
          style={{
            flex: 1,
            padding: '8px 12px',
            fontSize: '16px',
            borderRadius: '6px',
            border: '1px solid #d1d5db',
          }}
        />
        <button
          onClick={handleAdd}
          style={{
            padding: '8px 20px',
            fontSize: '16px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: '#2563eb',
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          添加
        </button>
      </div>

      {/*
        条件渲染：
        - todos.length === 0 为真时，显示「没有待办事项」。
        - 否则用 map 把每一条 todo 渲染成 <li>。

        三元表达式：条件 ? 为真的 JSX : 为假的 JSX
      */}
      {todos.length === 0 ? (
        <p style={{ color: '#9ca3af' }}>没有待办事项</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {/*
            todos.map(...)：遍历数组，每一项返回一段 JSX。

            key={todo.id}：
            - React 要求列表里每个元素必须有唯一的 key。
            - 有了 key，React 才能高效地知道哪些项新增 / 删除 / 移动，而不用全部重画。
            - 这里用添加时的 Date.now() 作为 id，简单够用。
          */}
          {todos.map((todo) => (
            <li
              key={todo.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 12px',
                marginBottom: '8px',
                backgroundColor: '#f9fafb',
                borderRadius: '6px',
                border: '1px solid #e5e7eb',
              }}
            >
              <span>{todo.text}</span>
              <button
                onClick={() => handleDelete(todo.id)}
                style={{
                  padding: '4px 12px',
                  fontSize: '14px',
                  borderRadius: '4px',
                  border: 'none',
                  backgroundColor: '#ef4444',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                删除
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App
