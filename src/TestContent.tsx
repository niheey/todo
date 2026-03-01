export default function TestContent() {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>CSS Layout Test</h1>

      {/* 1. テーブルの突き破りテスト */}
      <section style={{ marginBottom: '40px' }}>
        <h2>1. Table Break Test</h2>
        <table border={1} style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ width: '150px' }}>Category</th>
              <th>Long Content (URL/Hash)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Transaction ID</td>
              <td>0xABCDEF1234567890ABCDEF1234567890ABCDEF1234567890ABCDEF1234567890ABCDEF1234567890</td>
            </tr>
            <tr>
              <td>Reference URL</td>
              <td>https://example.com/very/long/path/name/to/test/if/it/breaks/the/table/layout/properly/without/any/spaces/or/breaks</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* 2. 画像の歪み・突き抜けテスト */}
      <section style={{ marginBottom: '40px' }}>
        <h2>2. Image Responsiveness</h2>
        <div style={{ width: '300px', border: '2px red solid' }}>
          <p>Parent width: 300px (Red border)</p>
          <img
            src="https://placehold.co/600x400"
            alt="Test"
          />
        </div>
      </section>

      {/* 3. フォームのフォントとズーム（スマホ想定） */}
      <section>
        <h2>3. Form Elements</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input type="text" placeholder="Check font size and zoom" />
          <button>Submit Button</button>
        </div>
      </section>
    </div>
  );
}
