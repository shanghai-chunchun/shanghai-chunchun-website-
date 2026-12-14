上海纯纯企业官网 V1.0
==========================

项目内容
- public/index.html：官网前台
- public/admin.html：内容管理后台
- public/assets/：由你提供的设计稿裁切出的参考图片
- data/content.json：网站初始内容数据
- server.js：Node.js 服务端、后台登录、内容 API、图片上传
- package.json：依赖与启动命令

本地运行
1. 安装 Node.js 18 或更高版本。
2. 在项目目录执行：npm install
3. 设置管理员密码（建议必须设置）：
   macOS/Linux:
     ADMIN_USER=admin ADMIN_PASSWORD='设置一个强密码' SESSION_SECRET='设置随机长密钥' npm start
   Windows PowerShell:
     $env:ADMIN_USER='admin'
     $env:ADMIN_PASSWORD='设置一个强密码'
     $env:SESSION_SECRET='设置随机长密钥'
     npm start
4. 浏览器打开 http://localhost:3000
5. 后台地址：http://localhost:3000/admin

默认登录信息（仅用于本地首次测试）
账号：admin
密码：ChangeMe_2026!
部署到公网前务必通过环境变量修改账号密码和 SESSION_SECRET，并启用 HTTPS。

后台功能
- Banner、业务、新闻、资质、合作伙伴：新增、编辑、删除、排序、图片上传
- 公司简介：文字与图片编辑
- 品牌视频：配置 MP4 地址
- 网站设置：企业名称、电话、邮箱、地址、版权信息
- 数据保存到 data/content.json，上传图片保存在 public/uploads/

重要说明
- 目前图片是从你上传的长图设计稿中裁切出来的预览素材，并非原始高清摄影文件。
- 正式 1:1 还原需要提供原设计稿中的高清原图、透明背景 Logo、证书原图、合作伙伴 Logo 源文件、品牌视频。
- 请核对并替换企业介绍、电话、邮箱、地址、新闻内容等资料。示例资料不能直接作为企业正式对外信息。
- 当前是可部署的基础网站与管理后台工程。正式公网运营前，建议配置 HTTPS、定期备份 data/content.json 和 uploads，并进一步配置安全的管理员密码策略与邮件找回机制。
