# AWS Portfolio Website

A beginner-friendly portfolio project built with `React + Vite` and deployed to AWS using `S3` and `CloudFront`.

## Project Overview

This project was created to practice a real frontend deployment workflow in AWS:

- local development with `React + Vite`
- production builds with `Vite`
- static file hosting in `Amazon S3`
- content delivery through `Amazon CloudFront`
- a simple multilingual interface with `RU / EN / TR`

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- Amazon S3
- Amazon CloudFront

## Features

- responsive one-page portfolio layout
- language switcher without external i18n libraries
- production build with `npm run build`
- static website deployment to `S3`
- global content delivery through `CloudFront`

## AWS Architecture

Project flow:

`User -> CloudFront -> S3`

Service roles:

- `S3` stores the website files
- `CloudFront` delivers cached content to users

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment Workflow

1. Update the project locally.
2. Run `npm run build`.
3. Upload the contents of the `dist/` folder to the `S3 bucket`.
4. Create a `CloudFront invalidation` with:

```text
/*
```

## Project Structure

```text
src/
  App.jsx
  App.css
  index.css
  main.jsx
public/
index.html
package.json
README.md
```

## What I Learned

- how frontend production builds work
- the difference between source files in `src/` and the generated `dist/` folder
- how to use `Amazon S3` for static website storage
- why `CloudFront` is used in front of `S3`
- how `CloudFront invalidation` works
- how to handle a basic AWS deployment workflow for a static site

## Current Status

Implemented:

- local frontend built with `React + Vite`
- deployment to `S3`
- delivery through `CloudFront`

Planned next:

- custom domain connection
- HTTPS with `ACM`
- DNS setup with `Route 53`

## Notes

- `dist/` is not committed to the repository
- direct `S3` URLs may stay private, which is expected
- public website access should go through `CloudFront`
