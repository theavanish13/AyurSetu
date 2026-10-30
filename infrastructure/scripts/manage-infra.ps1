# PowerShell script for managing AyurSetu infrastructure
param(
    [ValidateSet('start', 'stop', 'restart', 'status', 'seed')]
    [string]$Action = 'start'
)

$ComposeFile = "infrastructure/docker/docker-compose.yml"

switch ($Action) {
    'start' {
        Write-Host "Starting PostgreSQL, Redis, and Meilisearch containers..." -ForegroundColor Green
        docker compose -f $ComposeFile up -d
    }
    'stop' {
        Write-Host "Stopping AyurSetu containers..." -ForegroundColor Yellow
        docker compose -f $ComposeFile down
    }
    'restart' {
        Write-Host "Restarting AyurSetu containers..." -ForegroundColor Cyan
        docker compose -f $ComposeFile restart
    }
    'status' {
        docker compose -f $ComposeFile ps
    }
    'seed' {
        Write-Host "Running baseline database seed..." -ForegroundColor Magenta
        npm run db:seed --workspace=apps/api
    }
}
