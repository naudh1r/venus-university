import { useMemo, useSyncExternalStore } from 'react'
import { character, characterInfo, subscribeCharacter, subscribeCharacterInfo } from '@vx/modkit/renderer'
import { photoCompanionIds, type ChatPhoto } from '../../shared/photoTypes'

function useCompanionRecords<T>(
  photo: ChatPhoto | null,
  read: (id: string) => T | undefined,
  subscribe: (id: string, listener: () => void) => () => void
): readonly (T | undefined)[] {
  const key = JSON.stringify(photoCompanionIds(photo))
  const store = useMemo(() => {
    const ids = JSON.parse(key) as string[]
    let previous: (T | undefined)[] = []
    const snapshot = (): readonly (T | undefined)[] => {
      const values = ids.map(read)
      if (values.length !== previous.length || values.some((value, index) => value !== previous[index])) {
        previous = values
      }
      return previous
    }
    return {
      snapshot,
      follow(listener: () => void) {
        const stops = ids.map(id => subscribe(id, listener))
        return () => stops.forEach(stop => stop())
      }
    }
  }, [key, read, subscribe])
  return useSyncExternalStore(store.follow, store.snapshot, store.snapshot)
}

export function usePhotoCompanions(photo: ChatPhoto) {
  return useCompanionRecords(photo, character, subscribeCharacter)
}

export function usePhotoCompanionInfo(photo: ChatPhoto | null) {
  return useCompanionRecords(photo, characterInfo, subscribeCharacterInfo)
}
