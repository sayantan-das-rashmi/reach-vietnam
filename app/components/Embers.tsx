export default function Embers({ n = 22 }: { n?: number }) {
  return (
    <div className="embers" aria-hidden="true">
      {Array.from({ length: n }).map((_, i) => {
        const left = (i * 37 + 11) % 100;
        const size = 3 + ((i * 7) % 6);
        const dur = 7 + ((i * 5) % 9);
        const delay = -((i * 3) % 12);
        return <i key={i} style={{ left: `${left}%`, width: size, height: size, animationDuration: `${dur}s`, animationDelay: `${delay}s` }} />;
      })}
    </div>
  );
}
