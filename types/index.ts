export interface SimpleCloudMusicOptions {
  id:number,
  type:TypeKey,
  size:SizeKey
}

export const SIZE = {
  small: 32,
  medium: 66,
  large: 200,
} as const
export type SizeKey = keyof typeof SIZE


export const TYPE = {
  song: 2,
  album: 1,
  playlist: 0,
} as const
export type TypeKey = keyof typeof TYPE
