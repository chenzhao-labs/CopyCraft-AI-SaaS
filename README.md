# CopyCraft AI SaaS

一个用于学习全栈上线流程的 AI 营销文案 SaaS Demo。项目包含官网、用户工作台、后台管理、Supabase 登录、AI 生成与历史记录、模拟订阅支付。

> 说明：支付系统是学习用模拟支付，不会产生真实扣款。项目目标是跑通注册、登录、生成、保存、后台查看和 Vercel 部署流程。

## 技术栈

- Next.js App Router
- React
- Tailwind CSS
- Supabase Auth + Database
- DeepSeek API
- Vercel 部署

## 本地启动

安装依赖：

```bash
npm install
```

复制环境变量文件：

```bash
cp .env.example .env.local
```

在 `.env.local` 中填写：

```env
NEXT_PUBLIC_SUPABASE_URL=你的 Supabase Project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的 Supabase anon public key
SUPABASE_SERVICE_ROLE_KEY=你的 Supabase service_role secret key
DEEPSEEK_API_KEY=你的 DeepSeek API Key
DEEPSEEK_MODEL=deepseek-v4-flash
```

启动开发服务器：

```bash
npm run dev
```

打开：

```text
http://localhost:3000
```

## Supabase 初始化

在 Supabase 后台打开 `SQL Editor`，依次执行：

```text
supabase/profiles.sql
supabase/generations.sql
supabase/payment_orders.sql
```

这些 SQL 会创建：

- `profiles`：用户资料，包含 `email / role / plan`
- `generations`：AI 生成记录
- `payment_orders`：模拟支付订单

## 设置 Admin 账号

先在网站 `/app/register` 注册一个普通账号。

然后在 Supabase SQL Editor 执行，把邮箱换成你网站注册使用的邮箱：

```sql
update public.profiles
set role = 'admin'
where email = 'your-email@example.com';
```

验证：

```sql
select email, role, plan, created_at
from public.profiles
where email = 'your-email@example.com';
```

看到 `role = admin` 后，重新登录并访问：

```text
/admin
```

## Supabase Auth 配置

本地开发时，在 Supabase 后台确认：

```text
Authentication -> URL Configuration
Site URL: http://localhost:3000
```

部署到 Vercel 后，将 `Site URL` 改成线上域名，例如：

```text
https://your-project.vercel.app
```

当前项目只启用邮箱密码登录，Google/GitHub 登录入口已隐藏，所以暂时不需要配置 OAuth 回调。

## 部署到 Vercel

1. 将代码推送到 GitHub。
2. 打开 Vercel，选择 `Add New Project`。
3. 导入当前仓库。
4. Framework Preset 选择 `Next.js`。
5. 在 Vercel 的 `Environment Variables` 中添加：

```env
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
DEEPSEEK_API_KEY
DEEPSEEK_MODEL
```

注意：

- `SUPABASE_SERVICE_ROLE_KEY` 不要加 `NEXT_PUBLIC_`
- 不要把 `.env.local` 提交到 GitHub
- 支付系统是模拟支付，不需要 Stripe、微信支付或支付宝配置

6. 点击 Deploy。
7. 部署成功后，把 Vercel 域名填写到 Supabase Auth 的 `Site URL`。

## 部署前检查

本地执行：

```bash
npm run lint
npm run build
```

必须保证：

- `npm run build` 成功
- 环境变量完整
- Supabase SQL 已执行
- 至少有一个 admin 账号
- DeepSeek API Key 有可用额度

## 上线后验证流程

1. 打开 `/www`，确认官网可访问。
2. 打开 `/app/register`，注册一个用户。
3. 登录后进入 `/app/generate`。
4. 填写表单，点击“生成文案”。
5. 打开 `/app/history`，确认能看到生成历史。
6. 使用 admin 账号登录，打开 `/admin`。
7. 确认后台可以看到：
   - 用户列表
   - 生成记录
   - 订阅状态

## 常见问题

### 访问 `/admin` 被跳走

说明当前账号不是 admin。请检查：

```sql
select email, role
from public.profiles
where email = 'your-email@example.com';
```

### 后台加载失败

通常是 Vercel 没有配置：

```env
SUPABASE_SERVICE_ROLE_KEY
```

或者 Supabase SQL 没有执行完整。

### 生成失败

检查：

```env
DEEPSEEK_API_KEY
DEEPSEEK_MODEL
```

并确认 DeepSeek 账号有可用额度。
