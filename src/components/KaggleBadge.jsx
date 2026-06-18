// Verified Kaggle dataset badge — links to the canonical /competitions/ or /datasets/ URL.

export default function KaggleBadge({ dataset }) {
  if (!dataset) return null
  const isBuiltin = dataset.builtin
  return (
    <a
      className="kaggle"
      href={dataset.url}
      target="_blank"
      rel="noreferrer"
    >
      <span className="kico">{isBuiltin ? 'sk' : 'K'}</span>
      <span>
        <span className="kt">{dataset.name}</span>
        <br />
        <span className="ks">{dataset.slug}</span>
      </span>
      <span className="arr">↗</span>
    </a>
  )
}
