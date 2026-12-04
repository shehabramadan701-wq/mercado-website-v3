import { Fragment } from 'react';

/** بيلوّن الكلام اللي بين *نجمتين* بالكلاس اللي تديهوله */
export function Highlight({ text, className }: { text: string; className: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, index) => (
        <Fragment key={index}>{part.startsWith('*') ? <span className={className}>{part.slice(1, -1)}</span> : part}</Fragment>
      ))}
    </>
  );
}
