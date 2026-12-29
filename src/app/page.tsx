import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Ring Dispatch</h1>
      <ul>
        <li>
          <Link href="/agent">Dashboard de agente</Link>
        </li>
        <li>
          <Link href="/monitor">Panel de monitoreo</Link>
        </li>
      </ul>
    </main>
  );
}
