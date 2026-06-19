# predictmind-reporting-service

PredictMind **reporting** microservice - Reporting, exports and analytics.

Part of the PredictMind platform (microservices architecture). Product and
architecture documentation lives in the private
[`predictmind/app`](https://github.com/predictmind/app) repository.

## Tech stack

- NestJS + TypeScript
- Default port: `3008` (overridable via `PORT`)
- Routed through the API gateway under `/api/v1/reporting`

## Getting started

```bash
npm install
npm run start:dev
```

Health check: `GET /api/v1/health`.

## Docker

```bash
docker build -t predictmind-reporting-service .
docker run -p 3008:3008 predictmind-reporting-service
```

## Quality & security

CI (lint + test + build), CodeQL code scanning, and Dependabot run on every push and PR.

## License

Proprietary - (c) PredictMind. All rights reserved.