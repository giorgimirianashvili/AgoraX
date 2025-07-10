# Project Overview

This project is a backend server built with **NestJS** and **TypeScript**, using **Prisma** as the ORM for a PostgreSQL database. It is designed to manage users and products, supporting authentication, product creation, and user-product relationships.

---

## Main Features

- **User Management:** Handles user registration, authentication, and stores user-related data.
- **Product Management:** Allows users to create and manage products, each linked to an owner.
- **Authentication:** Uses JWT and Passport for secure authentication.
- **Email Verification:** Includes modules for email verification.
- **Prisma ORM:** Models for `user` and `product` with relations managed via arrays of identifiers.
- **Modular Structure:** Organized into services, controllers, and modules for scalability and maintainability.

---

## Key Directories & Files

- `src/`  
  Main source code, including modules for authentication, products, email verification, and more.

  - `app.module.ts` - Root module.
  - `main.ts` - Application entry point.
  - `products/` - Product-related controllers, services, DTOs, and entities.
  - `auth/` - Authentication logic, DTOs, and entities.
  - `email-ver/` - Email verification logic.
  - `ver/` - Likely for additional verification or versioning features.

- `services/`  
  Shared services such as encryption, buffer combinator, Prisma service, and more.

- `prisma/`  
  Prisma schema and migrations.

  - `schema.prisma` - Defines the `user` and `product` models.
  - `migrations/` - Database migration files.

- `global/`  
  Global configuration files.

- `test/`  
  End-to-end and unit tests.

- `docker-compose.yaml`  
  For containerized development and deployment.

- `package.json`  
  Project dependencies and scripts.

---

## Database Models (Prisma)

- **user**

  - `id`: UUID (primary key)
  - `identifier`: Unique string
  - `name`, `surname`, `email`, `password`: User info
  - `product_ids`: Array of product identifiers (relation to products)

- **product**
  - `id`: UUID (primary key)
  - `identifier`: Unique string
  - `name`, `owner`: Product info and owner identifier
  - `images`: Array of image URLs/paths
  - `price`, `description`, `stars`, `createdAt`, `quantity`: Product details

---

## How to Run

1. **Install dependencies:**  
   `yarn install`

2. **Development:**  
   `yarn run start:dev`

3. **Production:**  
   `yarn run start:prod`

4. **Testing:**
   - Unit: `yarn run test`
   - E2E: `yarn run test:e2e`
   - Coverage: `yarn run test:cov`

---

## Notable Packages

- `@nestjs/*` - Core NestJS framework and modules
- `@prisma/client` & `prisma` - ORM and database toolkit
- `bcrypt` - Password hashing
- `passport`, `@nestjs/passport`, `@nestjs/jwt` - Authentication
- `nodemailer` - Email sending
- `class-validator`, `class-transformer` - DTO validation

---

## Additional Notes

- The project is structured for scalability, with clear separation of concerns.
- Uses environment variables for sensitive configuration (see `.env` and `prisma/schema.prisma`).
- Includes Docker support for easy deployment.
