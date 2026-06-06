host := "127.0.0.1"
port := "4173"

# List available recipes
default:
    @just --list

# Explain the static-site build step
build:
    @echo "No build step: GitHub Pages serves the repo root directly."

# Run static checks
check:
    node --check assets/app.js
    git diff --check

# Run the local static dev server
dev:
    python3 -u -m http.server {{port}} --bind {{host}}
