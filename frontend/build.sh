#!/usr/bin/env bash
# Exit on any error
set -o errexit

# Install dependencies
npm install

# Build the application
npm run build

