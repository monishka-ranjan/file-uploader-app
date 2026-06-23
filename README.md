# 🚀 File Uploader App

A modern and responsive **File Uploader Web Application** built using **React, TypeScript, Vite, and Tailwind CSS**.

## ✨ Features

* Upload multiple files simultaneously
* Drag & Drop file upload
* Upload progress tracking (0–100%)
* Parallel uploads with a concurrency limit of **3**
* Cancel upload using `AbortController`
* Retry failed or cancelled uploads
* Toast notifications for success and error states
* Chunked upload simulation with progress updates

## 🛠️ Tech Stack

* React 18
* TypeScript
* Vite
* Tailwind CSS
* React Hot Toast

## 📁 Project Structure

```bash
src

├── components
│   ├── FileCard.tsx
│   ├── FileDropzone.tsx
│   ├── FileList.tsx
│   └── ProgressBar.tsx

├── hooks
│   └── useFileUpload.ts

├── services
│   └── uploadService.ts

├── types.ts

├── App.tsx

└── main.tsx
```

## 🏗️ Architecture

* **Components** handle only UI rendering.
* **useFileUpload Hook** manages upload queue, progress, cancellation, retry, and concurrency.
* **uploadService** simulates chunked uploads, network delays, failures, and cancellation.

## 🚀 Installation

```bash
git clone <repo-url>

cd file-uploader-app

npm install

npm run dev
```

Open:

```text
http://localhost:5173
```

## 📌 Demo Features

* Upload 5+ files at once
* Only 3 files upload simultaneously
* Cancel uploads midway
* Retry failed uploads
* Files containing **"fail"** simulate upload failure
* Success and error toast notifications

---

Built with ❤️ using React + TypeScript.
  