host := "127.0.0.1"
port := "4321"

# List available recipes
default:
    @just --list

# Build the Astro site
build:
    bun run build

# Run static checks
check:
    bun run build
    git diff --check

# Run the local Astro dev server
dev:
    bun run dev -- --host {{host}} --port {{port}}
