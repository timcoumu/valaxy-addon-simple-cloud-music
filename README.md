# valaxy-addon-simple-cloud-music

一个 Valaxy 全站音乐播放器插件：由于网易云音乐官方 outchain iframe，无需自建后端，固定在页面左下角，默认收起成一个小按钮，点击展开；切换页面不会中断播放。

## 特性

- 全站生效：不需要在文章里写任何标签
- 默认收起：只占一个按钮的位置，点击展开 / 收起
- 三种类型：单曲、专辑、歌单
- 三档高度：small / medium / large
- 宽度跟随屏幕：约为视口宽度的一半

```bash
pnpm add valaxy-addon-simple-cloud-music
```


## 启用

```ts
// valaxy.config.ts
import { defineValaxyConfig } from 'valaxy'
import { addonSimpleCloudMusic } from 'valaxy-addon-simple-cloud-music'

export default defineValaxyConfig({
  addons: [
    addonSimpleCloudMusic({
      id: 曲目id,
      type: '类型',
      size: '播放器尺寸',
    }),
  ],
})
```

## 配置项

| 选项 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `number` | 是 | 单曲 / 专辑 / 歌单的 ID |
| `type` | `'song' \| 'album' \| 'playlist'` | 是 | 播放类型，对应官方 `type=2 / 1 / 0` |
| `size` | `'small' \| 'medium' \| 'large'` | 是 | 播放器高度档位，对应 `32 / 66 / 200` px |

### type 与 id 的对应关系

| `type` | 官方 `type` | id 从哪里来 |
| --- | --- | --- |
| `song` | 2 | 单曲页 `#/song?id=...` |
| `album` | 1 | 专辑页 `#/album?id=...` |
| `playlist` | 0 | 歌单页 `#/playlist?id=...` |

类型和 id 不匹配时，播放器会显示空白，请先确认这个 id 属于哪种资源。

## 使用

装上即生效。

- 默认收起，页面左下角只显示一个小按钮；
- 点击按钮展开播放器，再点一次收起；
- 组件挂在路由外层，SPA 切页时 iframe 不会重建，音乐可以连续播放。

## 项目结构

```
valaxy-addon-simple-cloud-music/
├── package.json      "global": true，让 App.vue 全站挂载
├── index.ts          export * from './node'
├── node/index.ts     defineValaxyAddon，声明插件名与配置
├── types/index.ts    SimpleCloudMusicOptions 与 SIZE / TYPE 常量
└── App.vue           播放器 UI 与展开 / 收起逻辑
```

## 常见问题

**播放器空白**

- `type` 与 `id` 不匹配（最常见）；
- 该歌曲 / 专辑 / 歌单存在版权或地区限制，官方 iframe 同样播不了。

**插件兼容性**
- 当[valaxy-addon-meting](https://valaxy.site/zh/addons/official/meting)和此插件都固定在左下角时，meting 的封面可能会挡住这个插件的展开按钮。在我们的测试中，使用 meting 的 inline 模式是正常的。

## License

[MIT](./LICENSE)
