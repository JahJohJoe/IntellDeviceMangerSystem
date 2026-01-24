# IntellDeviceManagerSystem

智能设备信息线上管理系统 (iOS App 版)

## 项目结构

*   `backend/`: Python FastAPI 后端服务，提供 API 接口。
*   `mobile-app/`: React Native (Expo) 移动端应用。

## 快速开始

### 1. 后端 (Backend)

确保已安装 Python 3.8+。

```bash
cd backend
# 创建虚拟环境 (可选)
python3 -m venv venv
source venv/bin/activate  # macOS/Linux
# venv\Scripts\activate   # Windows

# 安装依赖
pip install -r requirements.txt

# 启动服务
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

后端启动后，访问 `http://localhost:8000/docs` 查看 API 文档。

### 2. 移动端 (Mobile App)

确保已安装 Node.js 和 npm。

```bash
cd mobile-app

# 安装依赖
npm install

# 启动 Expo 开发服务
npx expo start
```

*   按 `i` 在 iOS 模拟器运行 (需安装 Xcode)。
*   按 `a` 在 Android 模拟器运行 (需安装 Android Studio)。
*   或者在手机上下载 "Expo Go" App，扫描终端显示的二维码运行。

## 功能列表

*   **仪表盘**: 查看设备统计和最新维保记录。
*   **设备管理**: 浏览设备列表，查看详情。
*   **扫码识别**: 扫描二维码快速定位设备。
*   **维保填报**: 填写维保记录，支持拍照上传。
