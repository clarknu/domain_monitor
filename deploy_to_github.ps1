# GitHub仓库部署脚本 (PowerShell版本)
# 使用方法:
# 1. 修改变量 $username 和 $repositoryName
# 2. 在PowerShell中运行: .\deploy_to_github.ps1

# 配置变量
$username = "your-github-username"
$repositoryName = "domain-monitor"

# 初始化git仓库
git init

# 添加所有文件
git add .

# 创建初始提交
git commit -m "Initial commit: Domain Monitor Chrome Extension"

# 添加远程仓库 (请确保您已在GitHub上创建了同名仓库)
$remoteUrl = "https://github.com/$username/$repositoryName.git"
git remote add origin $remoteUrl

# 推送到GitHub
git push -u origin main

Write-Host "部署完成！您的项目已推送到GitHub"
Write-Host "访问地址: https://github.com/$username/$repositoryName"