import Link from 'next/link';

export default function NoCssPage() {
  return (
    <>
      <div>
        <Link href="/use">CSSあり</Link>
      </div>
      <div>
        <Link href="/not-use">CSSなし</Link>
      </div>
    </>
  );
}
