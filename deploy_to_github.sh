#!/bin/bash

# GitHub仓库部署脚本
# 使用方法:
# 1. 修改变量 YOUR_USERNAME 和 YOUR_REPOSITORY_NAME
# 2. 在终端中运行: bash deploy_to_github.sh

# 配置变量
YOUR_USERNAME="your-github-username"
YOUR_REPOSITORY_NAME="domain-monitor"

# 初始化git仓库
git init

# 添加所有文件
git add .

# 创建初始提交
git commit -m "Initial commit: Domain Monitor Chrome Extension"

# 在GitHub上创建仓库 (需要GitHub CLI)
gh repo create $YOUR_REPOSITORY_NAME --public --source=. --remote=origin

# 或者如果您已经创建了远程仓库，使用以下命令:
# git remote add origin https://github.com/$YOUR_USERNAME/$YOUR_REPOSITORY_NAME.git

# 推送到GitHub
git push -u origin main

echo "部署完成！您的项目已推送到GitHub"
echo "访问地址: https://github.com/$YOUR_USERNAME/$YOUR_REPOSITORY_NAME"