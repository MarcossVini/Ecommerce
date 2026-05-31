@echo off
echo.
echo === E-commerce - Iniciar ambiente ===
echo.

if not exist .env (
    copy .env.example .env >nul
    echo [OK] .env criado
)

echo [1/2] Subindo PostgreSQL no Docker...
docker compose up postgres -d
if errorlevel 1 (
    echo [ERRO] Docker nao respondeu. Abra o Docker Desktop e tente de novo.
    pause
    exit /b 1
)

timeout /t 3 /nobreak >nul

echo [2/2] Subindo backend e frontend...
echo.
echo   Frontend:  http://localhost:3000
echo   Backend:   http://localhost:3001
echo   Swagger:   http://localhost:3001/api/docs
echo.

npm run dev
