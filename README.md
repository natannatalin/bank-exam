# Operations

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.8.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

# Polymorphic Calculator - Angular 21 Client Application

A high-performance Single Page Application (SPA) built using **Angular 21 Signals**, **Angular Material**, and **Bootstrap 5**. It consumes the polymorphically driven C# backend calculator API to handle and animate complex processing logs across **Numbers**, **Strings** and **Vectors**.

### 1. Install Project Packages
Open your terminal window (PowerShell or Command Prompt), navigate into your Angular directory root, and install the local packages:

```powershell
npm install
```
### 2. Run Project
After install C# part of this project and run MSSQLSERVER and C# - run Angular by command 'ng serve'

### 🧭 Navigation Map Reference
* `http://localhost:4200/main/numbers` - Numeric math operations panel (Double Decimals).
* `http://localhost:4200/main/strings` - Text mutations, substring trims, and phrase mergers.
* `http://localhost:4200/main/vectors` - Array algorithms accepting brackets layout strings (`[1, 2, 3]`).

## 🔒 Automated Memory Cleanups Rule
Every component utilized in this project pipes its asynchronous observable pipelines through **`takeUntilDestroyed`** from `@angular/core/rxjs-interop`