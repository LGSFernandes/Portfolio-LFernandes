/** Fundo ambiente: gradientes, grade, pontos e blobs lentos. Decorativo e fora da árvore de acessibilidade. */
export function BackgroundScene() {
  return (
    <div className="bg-scene" aria-hidden="true">
      <div className="bg-grid" />
      <div className="bg-dots" />
      <div className="bg-blob bg-blob-a" />
      <div className="bg-blob bg-blob-b" />
      <div className="bg-blob bg-blob-c" />
    </div>
  );
}
