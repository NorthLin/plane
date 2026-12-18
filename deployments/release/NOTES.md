Plane v1.5.5 — 社区稳定同步与安全加固

以定制 v1.5.4 为基础合入社区稳定 v1.5.2 的 48 个提交，保留 CLI、持久回调、实时事件、评论 IME 输入保护和安全部署入口。改进移动端日历与导航、子工作项展开状态、附件识别与上传，以及非数值 estimate 的统计处理。

升级 Django 及锁定依赖；加固邀请 token 与邮箱验证、guest 数据权限、资产归属、HTML 清洗和密码重置限流。Live 文档转换现在要求 API 与 Live 共用非空 LIVE_SERVER_SECRET_KEY，PDF 导出要求有效会话和 workspace 成员权限。

升级不能只换镜像：备份数据库、附件及原 .env，使用本版本 docker-compose.yml，保留原 Compose 项目名、卷名和所有凭据。将原 .env 的 APP_RELEASE 改为 v1.5.5；Compose 会将其作为 APP_VERSION 传给 API/后台任务/migrator/Live。缺失 LIVE_SERVER_SECRET_KEY 时仅新增一次随机值，所有服务必须一致，禁止重新运行 configure.sh 覆盖现有配置。NUM_PROXIES 默认 1，额外反向代理/CDN 必须按真实层数设置，同时收紧 TRUSTED_PROXIES；检查 SMTP/邮箱验证配置。完整配置说明见 DEPLOYMENT.md。

停止业务写入后执行 docker compose pull、docker compose run --rm migrator，确认迁移成功后 docker compose up -d。相对 v1.5.4 无新增迁移节点，仍须运行 migrator；更早版本需应用已有迁移。不要使用 down -v。回滚数据库迁移需要匹配备份。

六个 Docker Hub 镜像使用统一 v1.5.5，均提供 Linux amd64/arm64，不更新旧版本或 latest。CLI 提供 Linux/macOS 的 amd64/arm64 压缩包；部署包与安装脚本均包含在 SHA256SUMS 中。下载后使用 sha256sum -c SHA256SUMS 校验；仅安装匹配平台的 CLI 包。
