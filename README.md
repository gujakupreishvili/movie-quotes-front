## Table of Contents

- [Introduction](#introduction)
- [Prerequisites](#prerequisites)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Local Setup](#local-setup)
- [Resources](#resources)

---

## Introduction



Quiz-Wiz is a full-stack quiz platform. This frontend application consumes a Laravel-powered REST API and provides a modern, user-friendly interface for taking and managing quizzes.

Features

- Browse quizzes with filtering and sorting

- Quiz play view with timer and answer submission

- User authentication system:

  - Signup / Login

  - Email verification

  - Password reset

- Fully responsive UI (mobile-friendly)

- Dedicated error pages (404, 500)

## Prerequisites

Before starting development, ensure you have the following installed:

Node.js@18 and up & npm@9 and up

---

## Tech Stack

---

## Getting Started

### Local Setup

1. **Clone the repository:**

```bash
git clone https://github.com/RedberryInternship/guja-kupreishvili-quiz-wiz-front
cd guja-kupreishvili-quiz-wiz-front
```

2. Install Node.js dependencies and build assets:

```bash
npm install
npm run build
```

3. Copy the .env.example file to .env:

```bash
cp .env.example .env
```

4. And now you should provide .env file all the necessary environment variables:

```bash
 VITE_API_URL=http://localhost:8000
```

5. After you have installed all the dependencies, it's time to start the development server:

```bash
npm run dev
```

---

## Resources

- [Database Schema (DrawSQL)](https://drawsql.app/teams/gsb-1/diagrams/quizwiz)
