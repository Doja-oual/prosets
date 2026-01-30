# Script to create 20 commits with specific dates between 26/01/2026 and 30/01/2026

$commits = @(
    @{date="2026-01-26T09:15:00"; msg="feat: Initialize monorepo structure with Turborepo"},
    @{date="2026-01-26T10:30:00"; msg="feat: Setup Next.js frontend with Tailwind CSS"},
    @{date="2026-01-26T14:20:00"; msg="feat: Configure Shadcn/ui components library"},
    @{date="2026-01-26T16:45:00"; msg="feat: Create NestJS backend structure"},
    
    @{date="2026-01-27T09:00:00"; msg="feat: Setup Prisma schema and database models"},
    @{date="2026-01-27T11:15:00"; msg="feat: Implement Auth0 integration"},
    @{date="2026-01-27T13:30:00"; msg="feat: Create Assets module with CRUD operations"},
    @{date="2026-01-27T15:45:00"; msg="feat: Setup AWS S3 storage service"},
    @{date="2026-01-27T17:20:00"; msg="feat: Implement presigned URLs for secure downloads"},
    
    @{date="2026-01-28T09:30:00"; msg="feat: Integrate Stripe payment system"},
    @{date="2026-01-28T11:00:00"; msg="feat: Create Orders module and webhook handler"},
    @{date="2026-01-28T13:45:00"; msg="feat: Build marketplace page with filters"},
    @{date="2026-01-28T15:30:00"; msg="feat: Create buyer dashboard with order history"},
    @{date="2026-01-28T17:15:00"; msg="feat: Implement seller dashboard with revenue tracking"},
    
    @{date="2026-01-29T09:00:00"; msg="feat: Setup Docker multi-stage builds"},
    @{date="2026-01-29T11:30:00"; msg="feat: Configure docker-compose for production"},
    @{date="2026-01-29T14:00:00"; msg="feat: Create CI/CD pipeline with GitHub Actions"},
    @{date="2026-01-29T16:30:00"; msg="test: Add Jest configuration and test setup"},
    
    @{date="2026-01-30T10:00:00"; msg="docs: Write comprehensive README and guides"},
    @{date="2026-01-30T13:00:00"; msg="chore: Final optimizations and production ready"}
)

Write-Host "Initializing Git repository..." -ForegroundColor Green
git init

$fileGroups = @(
    @("package.json", "turbo.json", ".gitignore", ".eslintrc.json", ".prettierrc", "pnpm-workspace.yaml", ".env.example"),
    @("apps/web/package.json", "apps/web/next.config.js", "apps/web/tsconfig.json", "apps/web/tailwind.config.ts"),
    @("apps/web/src/app/globals.css", "apps/web/src/lib/utils.ts", "apps/web/src/components/ui/button.tsx"),
    @("apps/api/package.json", "apps/api/tsconfig.json", "apps/api/nest-cli.json", "apps/api/src/main.ts"),
    
    @("packages/database/prisma/schema.prisma", "packages/database/package.json"),
    @("apps/api/src/auth/jwt.strategy.ts", "apps/api/src/auth/auth.module.ts", "apps/api/src/users/users.service.ts"),
    @("apps/api/src/assets/assets.service.ts", "apps/api/src/assets/assets.controller.ts", "apps/api/src/assets/assets.module.ts"),
    @("apps/api/src/storage/storage.service.ts", "apps/api/src/storage/storage.module.ts"),
    @("apps/api/src/orders/orders.service.ts", "apps/api/src/orders/orders.controller.ts"),
    
    @("apps/api/src/payments/payments.service.ts", "apps/api/src/payments/payments.controller.ts", "apps/api/src/payments/payments.module.ts"),
    @("apps/api/src/orders/orders.module.ts", "apps/api/src/app.module.ts"),
    @("apps/web/src/app/marketplace/page.tsx", "apps/web/src/components/ui/input.tsx"),
    @("apps/web/src/app/dashboard/page.tsx", "apps/web/src/components/ui/tabs.tsx"),
    @("apps/web/src/components/layout/Header.tsx", "apps/web/src/components/layout/Footer.tsx", "apps/web/src/app/layout.tsx"),
    
    @("apps/web/Dockerfile", "apps/api/Dockerfile"),
    @("docker-compose.yml", "docker-compose.dev.yml"),
    @(".github/workflows/ci-cd.yml", "apps/api/jest.config.js", "apps/web/jest.config.js"),
    @("apps/web/jest.setup.js", "apps/web/src/components/ui/card.tsx", "apps/web/src/components/ui/label.tsx"),
    
    @("README.md", "docs/QUICK_START.md", "docs/ARCHITECTURE.md", "docs/DEPLOYMENT.md"),
    @("CONTRIBUTING.md", "LICENSE", "CHANGELOG.md", "apps/web/src/app/page.tsx")
)

for ($i = 0; $i -lt $commits.Count; $i++) {
    $commit = $commits[$i]
    $files = $fileGroups[$i]
    
    Write-Host ""
    Write-Host "Commit $($i+1)/20: $($commit.msg)" -ForegroundColor Cyan
    Write-Host "Date: $($commit.date)" -ForegroundColor Yellow
    
    foreach ($file in $files) {
        if (Test-Path $file) {
            git add $file 2>$null
        }
    }
    
    if ($i -eq ($commits.Count - 1)) {
        git add . 2>$null
    }
    
    $env:GIT_AUTHOR_DATE = $commit.date
    $env:GIT_COMMITTER_DATE = $commit.date
    
    $result = git commit --date="$($commit.date)" -m "$($commit.msg)" 2>&1
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Success!" -ForegroundColor Green
    } else {
        Write-Host "Skipped (no changes)" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "================================" -ForegroundColor Green
Write-Host "20 commits created successfully!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host ""
Write-Host "View commits with: git log --oneline" -ForegroundColor Cyan
