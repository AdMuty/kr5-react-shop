export default function LoadStatus({ error, retry }) {
  if (!error) return <p className="load-status" role="status">Загружаем данные о турах…</p>

  return (
    <div className="load-status" role="alert">
      <p>{error}</p>
      <button type="button" onClick={retry}>Попробовать снова</button>
    </div>
  )
}
