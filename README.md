# Code Challenge Sorter

## Overview

This project implements `sort(width, height, length, mass)` which routes a package to one of the following stacks:

- **STANDARD**: not bulky and not heavy
- **SPECIAL**: bulky or heavy (but not both)
- **REJECTED**: bulky and heavy

Rules (units: **cm** and **kg**):

- A package is **bulky** if:
  - `width * height * length >= 1_000_000` (cm³), or
  - any dimension is `>= 150` (cm)
- A package is **heavy** if:
  - `mass >= 20` (kg)

## Prerequisites

- Node.js + npm

## Install

```bash
npm install
```

## Run tests

```bash
npm test
```

Tests are located in `testCoverage.spec.ts`.

## Run the demo script (optional)

There is a small demo loop in `index.ts` that logs results for a few sample packages.

```bash
npm start
```
# sortingchallenge
