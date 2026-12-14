# Show available commands
default:
    @just --list

# Install locked dependencies and Git hooks
setup:
    npm ci

# Check local prerequisites
doctor:
    npm run doctor

# Start the Next.js dev server
dev:
    npm run dev

# Build the production site
build:
    npm run build

# Typecheck and lint the site
check:
    npm run check

# Format TypeScript and TSX
format:
    npm run prettier:write

# Compile and validate the résumé
resume:
    npm run resume:check

# Update the website PDF as you edit
resume-watch:
    npm run resume:watch
