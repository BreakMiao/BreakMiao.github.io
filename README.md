# Break Cat GitHub Pages

休息猫项目的产品落地页、隐私声明和用户协议，提供英文、简体中文和繁体中文版本。

正式站点：

- 产品页：<https://breakmiao.github.io/en/>
- 隐私声明统一入口：<https://breakmiao.github.io/privacy/>
- 用户协议统一入口：<https://breakmiao.github.io/terms/>

站点使用纯静态 HTML 与 CSS，由 GitHub Pages 从 `main` 分支根目录直接发布。

## 页面结构

- `/`：按浏览器语言进入对应版本，无法识别时使用英文。
- `/privacy/`、`/terms/`：语言中立的法律文档入口；支持 `?lang=zh-Hans`、`?lang=zh-Hant`、`?lang=en`，没有参数时按浏览器语言检测。
- `/support/`：语言中立的支持页入口，语言检测规则与法律文档入口一致。
- `/zh-Hans/`、`/zh-Hant/`、`/en/`：产品页。
- `/{language}/privacy/`：隐私声明。
- `/{language}/terms/`：用户协议。
- `/{language}/support/`：支持页，提供联系邮箱。

英文法律文本为控制版本。站点不加载外部字体、分析脚本或 Cookie。

## 本地预览

在仓库根目录运行：

```sh
python3 -m http.server 4173
```

然后访问 <http://localhost:4173/> 或任一语言目录。
