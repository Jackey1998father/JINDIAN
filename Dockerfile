# ===== 阶段一：构建 =====
FROM node:20-alpine AS builder

WORKDIR /app

# 先复制依赖文件，利用 Docker 层缓存
COPY package.json package-lock.json ./
RUN npm ci

# 复制源码并构建
COPY . .
RUN npm run build

# ===== 阶段二：运行（不用 nginx，用 serve 静态服务器）=====
FROM node:20-alpine

WORKDIR /app

# 只安装 serve，用于托管静态文件（-s 开启 SPA 回退，支持 history 路由）
RUN npm install -g serve@14

# 从构建阶段复制产物
COPY --from=builder /app/dist ./dist

ENV NODE_ENV=production
EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]
