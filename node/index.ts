import type { SimpleCloudMusicOptions } from '../types'
import { defineValaxyAddon } from 'valaxy'
import pkg from '../package.json'

export const addonSimpleCloudMusic = defineValaxyAddon<SimpleCloudMusicOptions>(options => ({
  name: pkg.name,
  enable: true,
  options,
}))
