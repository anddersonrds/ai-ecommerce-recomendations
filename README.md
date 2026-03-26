# AI E-commerce Recommendations

A web application that simulates an e-commerce platform with an AI-powered recommendation engine built with TensorFlow.js. Users can browse products, track purchases, and receive personalized recommendations based on their purchase history — all running directly in the browser.

![Demo](demo.png)

## Features

- **User profile selection** — switch between multiple user profiles with distinct purchase histories
- **Past purchase history** — visualize what each user has bought previously
- **Product catalog** — browse and purchase products with a single click
- **Session tracking** — purchases are tracked via `sessionStorage` during the session
- **ML model training** — train a TensorFlow.js neural network directly in the browser using a Web Worker
- **Real-time training visualization** — monitor training progress with TF Visor (accuracy, loss curves)
- **Personalized recommendations** — get product recommendations based on purchase patterns

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Language | TypeScript |
| Build tool | Vite |
| ML framework | TensorFlow.js 4.x |
| Linting | ESLint + typescript-eslint |
| Runtime | Browser (Web Workers) |

## Project Structure

```
src/
├── controller/        # Connects views and services
│   ├── ModelTrainingController.ts
│   ├── ProductController.ts
│   ├── TFVisorController.ts
│   ├── UserController.ts
│   └── WorkerController.ts
├── service/           # Business logic and data handling
│   ├── ProductService.ts
│   └── UserService.ts
├── view/              # DOM management and templates
│   ├── ModelTrainingView.ts
│   ├── ProductView.ts
│   ├── TFVisorView.ts
│   ├── UserView.ts
│   ├── View.ts
│   └── templates/
│       ├── past-purchase.html
│       └── product-card.html
├── workers/
│   └── modelTrainingWorker.ts   # TF.js training off the main thread
├── events/            # Custom event bus
├── types/             # TypeScript domain types
└── index.ts           # Application entry point
```

## Getting Started

### Prerequisites

- Node.js >= 18 or [Bun](https://bun.sh)

### Installation

```bash
npm install
# or
bun install
```

### Running locally

```bash
npm start
# or
bun run start
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## How It Works

1. **Select a user profile** from the sidebar to load their purchase history.
2. **Browse the product catalog** and click "Buy Now" to simulate purchases — these are stored in `sessionStorage`.
3. **Train the model** — click the training button to spin up a Web Worker that trains a TensorFlow.js neural network on the combined purchase data (historical + session).
4. **View training metrics** in the TF Visor panel (loss and accuracy per epoch).
5. **Receive recommendations** — after training, the model predicts which products each user is most likely to enjoy.

## Architecture Overview

```
index.ts
  └── UserController      ─── UserService ──► users JSON data
  └── ProductController   ─── ProductService ──► products JSON data
  └── WorkerController    ──► modelTrainingWorker (Web Worker)
                                    └── TensorFlow.js (training)
  └── TFVisorController   ──► TFVisorView (metrics dashboard)
  └── ModelTrainingController ──► ModelTrainingView
```

## Roadmap

- [ ] Collaborative filtering (user similarity analysis)
- [ ] Content-based filtering by product category and attributes
- [ ] Persist trained model with `IndexedDB`
- [ ] Recommendation confidence scores displayed in the UI
- [ ] Unit and integration tests

## License

ISC
