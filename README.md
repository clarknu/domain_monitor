# Domain Monitor Chrome Extension

一个用于监控和记录浏览器标签页访问域名的Chrome扩展插件。

## 功能特性

- **域名监控**：实时监控当前活动标签页访问的所有域名
- **去重处理**：自动去除重复的域名记录
- **标签页隔离**：每个标签页的域名记录完全独立，互不干扰
- **批量复制**：一键复制所有域名到剪贴板
- **导出功能**：将域名列表导出为文本文件
- **清空列表**：清空当前标签页的域名记录
- **全站生效**：插件对所有网站自动生效，无需手动授权

## 安装方法

1. 下载或克隆本项目到本地
2. 打开Chrome浏览器，进入 `chrome://extensions/`
3. 启用右上角的"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择本项目所在的文件夹
6. 插件安装完成

## 使用方法

1. 点击浏览器工具栏中的插件图标
2. 插件会自动监控当前标签页访问的所有域名
3. 域名列表会实时更新显示在弹窗中
4. 可以使用以下功能：
   - **批量复制**：将所有域名复制到剪贴板
   - **导出列表**：将域名保存为txt文件
   - **清空列表**：清空当前标签页的记录

## 部署到GitHub

项目包含部署脚本，可帮助您快速将代码推送到GitHub：

### Windows用户
```powershell
# 修改 deploy_to_github.ps1 中的用户名和仓库名
.\deploy_to_github.ps1
```

### macOS/Linux用户
```bash
# 修改 deploy_to_github.sh 中的用户名和仓库名
bash deploy_to_github.sh
```

## 权限说明

- `activeTab`：访问当前活动标签页信息
- `tabs`：访问浏览器标签页信息
- `webNavigation`：监控网页导航事件
- `webRequest`：监控网络请求
- `declarativeNetRequestWithHostAccess`：网络请求控制
- `<all_urls>`：在所有网站上运行

## 开发指南

### 项目结构

```
DomainRecord/
├── manifest.json      # 插件配置文件
├── background.js      # 后台服务工作线程
├── popup.html         # 弹窗界面
├── popup.js           # 弹窗交互逻辑
├── README.md          # 项目说明文件
├── LICENSE            # 许可证文件
├── deploy_to_github.ps1 # Windows部署脚本
└── deploy_to_github.sh  # macOS/Linux部署脚本
```

### 核心实现

1. **域名监控**：通过`webNavigation`和`webRequest` API监控所有网络请求
2. **标签页隔离**：使用Map数据结构为每个标签页维护独立的域名集合
3. **去重处理**：使用Set数据结构自动去除重复域名
4. **数据通信**：通过Chrome Extension API在background和popup之间传递数据

## 贡献

欢迎提交Issue和Pull Request来改进这个项目。

## 许可证

[MIT License](LICENSE)