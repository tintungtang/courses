export function NxWelcome({ title }: { title: string }) {
  return (
    <section className="panel remote-panel">
      <p className="eyebrow">React remote</p>
      <h1>{title}</h1>
      <p>Placeholder order experience served by the order remote.</p>
    </section>
  );
}

export default NxWelcome;
