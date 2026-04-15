/**
 * 本文件实操：GitHub 用户卡片。
 *
 * 核心知识点：
 * 1) useState：管理输入框值、用户数据、加载状态、错误状态。
 * 2) fetch()：浏览器原生 API，用来发 HTTP 请求拿远程数据。
 * 3) async / await：让异步代码（网络请求）写起来像同步的，更易读。
 * 4) 条件渲染：根据「加载中 / 出错 / 有数据 / 无数据」显示不同内容。
 */

import { useState } from 'react'

function App() {
  // 输入框当前的文字
  const [username, setUsername] = useState('')

  /**
   * user：从 GitHub API 拿回来的用户信息对象，初始为 null（还没查过）。
   * 拿到后大致长这样：{ avatar_url, name, login, bio, followers, ... }
   */
  const [user, setUser] = useState(null)

  // loading：是否正在请求中。为 true 时页面显示「加载中...」。
  const [loading, setLoading] = useState(false)

  /**
   * error：错误提示文字，默认空字符串表示没出错。
   * 404 时设为「用户不存在」；其他异常设为通用提示。
   */
  const [error, setError] = useState('')

  /**
   * handleSearch：点击「查询」或按回车时执行。
   *
   * 流程：
   * 1) 校验输入不为空。
   * 2) 重置旧状态（清掉上次的 user 和 error），打开 loading。
   * 3) fetch 请求 GitHub API。
   * 4) 判断响应状态：404 → 用户不存在；其他非 ok → 通用错误。
   * 5) 成功则把 JSON 数据存进 user。
   * 6) 无论成败，最后关闭 loading（放在 finally 里保证执行）。
   *
   * 为什么用 async/await？
   * - fetch 返回的是 Promise（「将来才会有结果」的对象）。
   * - await 会「等这个 Promise 完成」再往下走，代码读起来像同步的。
   * - 要用 await，外层函数必须标记 async。
   */
  const handleSearch = async () => {
    if (username.trim().length === 0) return

    setUser(null)
    setError('')
    setLoading(true)

    try {
      const response = await fetch(
        `https://api.github.com/users/${username.trim()}`
      )

      if (response.status === 404) {
        setError('用户不存在')
        return
      }

      if (!response.ok) {
        setError('请求失败，请稍后重试')
        return
      }

      /**
       * response.json() 也是异步的（要把响应体读完并解析成对象）。
       * 解析后得到的 data 就是 GitHub 返回的用户信息。
       */
      const data = await response.json()
      setUser(data)
    } catch {
      setError('网络错误，请检查网络连接')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        maxWidth: '480px',
        margin: '40px auto',
        padding: '24px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1>GitHub 用户卡片</h1>

      {/* 输入区域 */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearch()
          }}
          placeholder="输入 GitHub 用户名..."
          style={{
            flex: 1,
            padding: '8px 12px',
            fontSize: '16px',
            borderRadius: '6px',
            border: '1px solid #d1d5db',
          }}
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          style={{
            padding: '8px 20px',
            fontSize: '16px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: '#2563eb',
            color: '#fff',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1,
          }}
        >
          查询
        </button>
      </div>

      {/*
        条件渲染：多个状态用「短路求值」依次判断。
        - loading 为 true → 显示「加载中...」
        - error 不为空 → 显示红色错误提示
        - user 不为 null → 显示用户卡片
        每个条件互斥（handleSearch 里已保证），所以同一时间只会命中一个。
      */}

      {loading && (
        <p style={{ color: '#6b7280' }}>加载中...</p>
      )}

      {error && (
        <p style={{ color: '#ef4444' }}>{error}</p>
      )}

      {user && (
        <div
          style={{
            border: '1px solid #e5e7eb',
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            gap: '16px',
            alignItems: 'center',
          }}
        >
          {/*
            img 标签显示头像。
            user.avatar_url 是 GitHub 返回的头像链接。
          */}
          <img
            src={user.avatar_url}
            alt={user.login}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
            }}
          />
          <div>
            {/*
              user.name 可能为 null（有些用户没填昵称），这时用 user.login（用户名）兜底。
              || 是「或」运算：左边为 null/undefined/空字符串时取右边的值。
            */}
            <h2 style={{ margin: '0 0 4px', fontSize: '20px' }}>
              {user.name || user.login}
            </h2>
            <p style={{ margin: '0 0 4px', color: '#6b7280' }}>
              @{user.login}
            </p>
            {user.bio && (
              <p style={{ margin: '0 0 8px', lineHeight: 1.5 }}>{user.bio}</p>
            )}
            <p style={{ margin: 0, color: '#2563eb', fontWeight: 600 }}>
              Followers: {user.followers}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
