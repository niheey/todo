// app/test-no-css/page.tsx
import '../../global.css'; // ここで例のCSSを読み込む
import TestContent from '../../TestContent';

export default function NoCssPage() {
  return <TestContent />;
}
