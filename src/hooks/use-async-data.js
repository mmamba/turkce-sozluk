import * as React from 'react'

export default function useAsyncData(fetcher) {
  const [data, setData] = React.useState(null)

  React.useEffect(() => {
    let cancelled = false

    fetcher().then(result => {
      if (!cancelled) {
        setData(result)
      }
    })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return data
}
