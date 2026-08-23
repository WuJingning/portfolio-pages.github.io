# 极简编辑式个人作品集

一个参照极简编辑式排版风格的作品集，纯 HTML / CSS / JavaScript 实现，无需构建步骤。页面采用左侧固定索引 + 右侧编号分节的单页结构，大字号排版是视觉主角。

## 运行

直接用浏览器打开 `index.html` 即可。也可以启动本地静态服务器：

```bash
python -m http.server 8080
```

然后访问 <http://localhost:8080>。

## 文件结构

- `index.html` — 首页结构与分节框架
- `detail.html` — 作品详情页框架
- `css/styles.css` — 全部样式
- `js/data.js` — 个人信息、作品、来源与社交链接配置
- `js/main.js` — 内容渲染、导航、滚动高亮与交互动效
- `assets/projects/` — 本地作品图片（按项目文件夹存放）

## 修改内容

所有可修改的文案和数据都集中在 `js/data.js`：

- `name` / `monogram` — 姓名与字母组合
- `role` / `location` / `availability` / `years` — 身份、地点、可接项目状态与年份
- `email` / `socials` — 联系邮箱与社交链接
- `bio` / `about` / `philosophy` — 首页、关于与设计理念段落
- `process` — 设计流程的四个阶段
- `sources` — 参考书目与设计师列表
- `WORKS` — 作品列表

每个作品支持以下字段：

- `title` / `category` / `year` / `index` — 标题、分类、年份、页码
- `description` — 详情页描述
- `thumb` / `hero` — 列表缩略图与详情页主图
- `slides` — 详情页画廊（数组，可留空或省略）
- `related` — 相关作品 id 列表

## 图片

把图片放进 `assets/projects/<项目>/` 文件夹，并在 `WORKS` 中填写相对路径即可。当前尚未替换的示例作品使用 `https://picsum.photos/` 作为占位图，上线前请替换为本地图片，以免外网不可用。

## 字体

页面优先加载 Google Fonts 的 `Archivo`，加载失败时会自动回退到系统无衬线字体。如果你在大陆访问 Google Fonts 不稳定，可以下载 `Archivo`（OFL 协议）放到本地并在 `index.html` / `detail.html` 中改为本地路径。

## 说明

版式与信息架构参考了极简编辑式作品集的结构，但所有文案、图标与代码均为重新实现，未复制原站的文字、图片与视觉资产。
