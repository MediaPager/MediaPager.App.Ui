export function getAudioTrackOptions(trackList) {
  const length = Number(trackList?.length)
  if (!Number.isInteger(length) || length < 1) return []

  return Array.from({ length }, (_, index) => {
    const track = trackList[index]
    const label = String(track?.label ?? '').trim() ||
      String(track?.language ?? '').trim() ||
      `Audio ${index + 1}`
    const kind = String(track?.kind ?? '').trim()

    return {
      value: index,
      label: kind && kind !== 'main' ? `${label} · ${kind}` : label,
      enabled: Boolean(track?.enabled),
    }
  })
}

export function getEnabledAudioTrackIndex(options) {
  return options.find(option => option.enabled)?.value ?? null
}
