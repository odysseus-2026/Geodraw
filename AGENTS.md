<!-- RDFZ lesson integration -->
# GeoDraw 接入说明

本仓库以根目录 `index.html` 作为免构建静态课件发布；只发布该入口及 `css`、`js` 目录。当前几何识别由浏览器中的规则库执行，待升级队列仅保存在本机 `localStorage`。没有学生提交、教师角色操作或实际模型 API 调用，因此保留原有匿名教学流程，不添加登录按钮。页面中的 Kimi 指引是让用户手动导出文件并在课件外交流，并非课件模型请求。

`js/identity.js` 随首页加载，监听宿主身份快照，并从当前课件挂载根的 `/_identity` 读取或重新确认学生身份。未来新增需要身份的用户操作时，在该操作的事件处理器中先调用 `GEO_IDENTITY.requestLogin()`；它在身份尚未确认时派发 `rdfz:lesson-identity` 并返回 `false`，调用方应停止本次操作。确认后可通过 `GEO_IDENTITY.getStudent()` 读取当前身份，或调用 `GEO_IDENTITY.refreshStudent()` 重新确认。页面加载、身份通知和本机队列读写不会主动打开登录框。未来若新增按身份提交的业务，服务端须逐次依据宿主请求上下文校验身份与权限，不能信任浏览器传入的学生 ID。

当前课件没有服务端模型业务。`examples/platform-model.cjs` 是未发布的服务端示例模块：未来增加服务桥接后，可在有效业务请求内调用 `await completeWithPlatform(runtimeServices, messages)` 并读取返回的文本。该模块不得加载到浏览器，平台模型服务只能由当前服务端请求使用。

源码检查确认入口、资源引用、浏览器本机存储及模型调用路径；本轮只读约束下未执行构建或运行测试。现有图片 OCR 按需加载外部 CDN 脚本，使用该功能需要网络连接。
