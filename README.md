# shuang-qian-ui

> shuang-qian-ui 管理后台前端 - 基于 Vue3 + Vite4 + Element Plus + TypeScript

## 项目介绍

shuang-qian-ui 是管理后台前端项目，用于管理代理、会员、AI 生成等功能。

### 技术栈

| 框架 | 说明 | 版本 |
|------|------|------|
| Vue | Vue 框架 | 3.5.12 |
| Vite | 开发与构建工具 | 5.1.4 |
| Element Plus | UI 组件库 | 2.11.1 |
| TypeScript | JavaScript 的超集 | 5.3.3 |
| Pinia | Vue 存储库 | 2.1.7 |
| Vue Router | Vue 路由 | 4.4.5 |
| Vue I18n | 国际化 | 9.10.2 |
| UnoCSS | 原子 CSS | 0.58.5 |

### 核心功能

- **代理管理**: 代理用户管理、代理配置、积分分配
- **会员管理**: 会员信息、会员等级、积分记录
- **AI 管理**: AI 模型配置、生成记录
- **系统管理**: 用户、角色、权限、字典
- **支付管理**: 充值记录、钱包管理

## 快速开始

### 环境要求

- Node.js >= 16.0.0
- pnpm >= 8.6.0

### 安装依赖

```bash
pnpm install
```

### 本地开发

```bash
pnpm dev
```

访问地址：http://localhost:3000

### 构建打包

```bash
# 本地构建
pnpm build:local

# 开发环境构建
pnpm build:dev

# 生产环境构建
pnpm build:prod
```

## 配置说明

### 环境配置

| 文件 | 说明 |
|------|------|
| `.env.local` | 本地开发环境 |
| `.env.dev` | 开发环境 |
| `.env.prod` | 生产环境 |

### 主要配置项

```bash
# 接口地址
VITE_API_URL=/admin-api

# 后端服务地址
VITE_BASE_URL=http://localhost:48080

# 是否显示验证码
VITE_APP_CAPTCHA_ENABLE=false
```

## 项目结构

```
shuang-qian-ui/
├── build/                  # Vite 配置
├── public/                 # 静态资源
├── src/
│   ├── api/               # API 接口
│   ├── assets/            # 资源文件
│   ├── components/        # 公共组件
│   ├── directives/        # 指令
│   ├── layout/            # 布局
│   ├── router/            # 路由
│   ├── stores/            # 状态管理
│   ├── styles/            # 样式
│   ├── utils/             # 工具类
│   ├── views/             # 页面
│   │   ├── system/        # 系统管理
│   │   ├── agency/        # 代理管理
│   │   ├── member/        # 会员管理
│   │   ├── ai/            # AI 管理
│   │   └── pay/           # 支付管理
│   ├── App.vue            # 根组件
│   └── main.ts            # 入口文件
├── types/                 # TypeScript 类型定义
├── package.json           # 依赖配置
└── vite.config.ts         # Vite 配置
```

## 开发规范

### 命名规范

- 组件：大驼峰命名，如 `AgencyUser.vue`
- API 函数：小驼峰命名，如 `getAgencyUserList`
- 变量：小驼峰命名
- 常量：大写下划线，如 `API_URL`

### 代码风格

- 使用 TypeScript 编写
- 使用 Composition API (setup 语法糖)
- 使用 UnoCSS 进行样式编写
- 组件采用 props + emits 方式进行通信

### Git 提交规范

```
feat: 新功能
fix: 修复 bug
docs: 文档更新
style: 代码格式调整
refactor: 重构代码
test: 测试相关
chore: 构建/工具链相关
```

## 相关项目

- 后端：[shuang-pro](https://github.com/shuang-pro/shuang-pro)
- 前端 H5：[shuang-ui-h5](https://github.com/shuang-pro/shuang-ui-h5)

## 许可证

MIT License
