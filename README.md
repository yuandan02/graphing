# 袁丹研究图库 GitHub Pages 部署包

本目录是经过精简的纯静态部署包，只包含 GitHub Pages 运行所需文件。

## 正确上传方式

请把下列运行文件直接放在 GitHub 仓库根目录：

- `index.html`
- `catalog-data.js`
- `.nojekyll`
- `og.png`

不要在仓库根目录外面再套一层文件夹。

然后进入 GitHub 仓库：`Settings → Pages → Build and deployment`，选择：

- Source：`Deploy from a branch`
- Branch：`main`
- Folder：`/(root)`

保存后等待 Pages 部署完成。

## 功能边界

该静态 Demo 可以浏览图库、搜索指标、在线画图，并把自建图片永久保存在当前浏览器。`index.html` 可以直接双击检查，不依赖服务器。不同访客的本地作品不会互相同步；多人共享保存需要完整后台数据库版本。

`public/` 和 `build_catalog_data.mjs` 是数据底稿与重建脚本，可以保留在仓库中，但网页运行只依赖上述文件。
