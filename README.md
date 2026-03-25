# 自介语料工坊-MVP

一个前端本地可运行的简介生成 MVP。

## 目录
- `index.html`：页面入口
- `styles.css`：样式
- `app.js`：标签渲染与生成逻辑
- `data/profile_corpus.json`：语料库主数据（可维护）
- `data/profile_corpus.js`：浏览器直接加载的数据脚本

## 使用
1. 双击打开 `index.html`
2. 填固定信息
3. 点选标签
4. 点击“生成简介”或“换一版”

## 数据结构说明（MVP）
- `taxonomy`：标签词典（带 `weight/intensity/conflicts/example_phrases`）
- `snippet_pool`：按槽位可复用语料片段
- `compose_rules`：拼接顺序、长度范围、冲突检查
- `safety_rules`：关键词清洗与年龄边界
