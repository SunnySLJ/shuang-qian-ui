# shuang-qian-ui 开发规范

## 项目信息

- **项目名称**: shuang-qian-ui
- **项目描述**: shuang-qian-ui 管理后台前端
- **技术栈**: Vue3 + Vite4 + Element Plus + TypeScript
- **Node 版本**: >= 16.0.0
- **包管理器**: pnpm >= 8.6.0

## 核心业务模块

### 代理管理
- 代理用户列表
- 代理等级配置
- 积分分配记录

### 会员管理
- 会员信息
- 会员等级
- 积分记录

### AI 管理
- AI 模型配置
- 生成记录
- API 密钥管理

## 开发规范

### 1. 代码风格

- 使用 TypeScript 编写
- 使用 Composition API (`<script setup lang="ts">`)
- 使用 UnoCSS 进行样式编写
- 组件采用 props + emits 方式进行通信

### 2. 命名规范

| 类型 | 规范 | 示例 |
|------|------|------|
| 组件 | 大驼峰命名 | `AgencyUser.vue` |
| API 函数 | 小驼峰命名 | `getAgencyUserList` |
| 变量 | 小驼峰命名 | `userList` |
| 常量 | 大写下划线 | `API_BASE_URL` |
| 文件 | 小写中划线 | `agency-user.ts` |

### 3. 目录结构

```
src/
├── api/              # API 接口
│   ├── agency/       # 代理相关
│   ├── member/       # 会员相关
│   ├── ai/           # AI 相关
│   └── system/       # 系统相关
├── views/            # 页面
│   ├── agency/       # 代理页面
│   ├── member/       # 会员页面
│   └── ai/           # AI 页面
├── components/       # 公共组件
├── stores/           # 状态管理
├── router/           # 路由
├── utils/            # 工具类
└── types/            # 类型定义
```

### 4. API 调用规范

```typescript
// api/agency/user.ts
import request from '@/utils/request'

export function getAgencyUserList(params: any) {
  return request({
    url: '/admin-api/agency/user/list',
    method: 'get',
    params
  })
}

export function upgradeAgencyUser(data: any) {
  return request({
    url: '/admin-api/agency/user/upgrade',
    method: 'post',
    data
  })
}
```

### 5. 组件开发规范

```vue
<script setup lang="ts">
import { ref, computed } from 'vue'

// Props
const props = defineProps<{
  modelValue: string
  title?: string
}>()

// Emits
const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

// 逻辑代码
</script>
```

### 6. Git 提交规范

```
feat: 新功能
fix: 修复 bug
docs: 文档更新
style: 代码格式调整
refactor: 重构代码
test: 测试相关
chore: 构建/工具链相关
```

## 常用命令

```bash
# 安装依赖
pnpm install

# 本地开发
pnpm dev

# 代码检查
pnpm lint:eslint
pnpm lint:format

# 构建打包
pnpm build:local
pnpm build:prod

# 清理缓存
pnpm clean
pnpm clean:cache
```

## 注意事项

1. 所有 API 请求路径以 `/admin-api` 开头
2. 使用 request 工具封装 axios 请求
3. 响应数据统一使用 `CommonResult` 格式
4. 错误处理使用统一的错误提示组件
5. 新增页面需要在路由中配置权限

## 后端 API 文档

Swagger 地址：http://localhost:48080/swagger-ui.html

## 后端项目

[shuang-pro](https://github.com/shuang-pro/shuang-pro)
