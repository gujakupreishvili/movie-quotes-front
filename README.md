## Table of Contents

- [Introduction](#introduction)
- [Prerequisites](#prerequisites)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Local Setup](#local-setup)
- [Resources](#resources)

---

## Introduction



Movie Quote is a Next.js-based front-end application that provides a modern and responsive interface for interacting with movies and quotes.
It includes features such as user authentication (including Google OAuth), multilingual support, real-time notifications, and a fully interactive quote feed where users can like and comment on quotes.

Users can browse movies, view quotes linked to them, and engage with the community by leaving comments and liking their favorite quotes. The application communicates with the Laravel back-end via a RESTful API and supports both English and Georgian languages.

## Prerequisites

Before starting development, ensure you have the following installed:

Node.js@18 and up & npm@9 and up

---

## Tech Stack

- **Frontend:** Next.js (Pages Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Data Fetching:** TanStack React Query
- **Forms:** React Hook Form
- **HTTP Client:** Axios
- **Real-time:** Pusher + Laravel Echo
- **Internationalization:** i18next

---

## Getting Started

### Local Setup

1. **Clone the repository:**

```bash
git clone https://github.com/RedberryInternship/guja-kupreishvili-movie-quotes-front.git
cd guja-kupreishvili-movie-quotes-front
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

- [Database Schema (DrawSQL)](https://drawsql.app/teams/gsb-1/diagrams/quotes)
