@echo off
docker compose %*
if %errorlevel% equ 0 (
  echo.
  echo   PostgreSQL no ar: localhost:5432
  echo.
  echo   Para subir backend e frontend, abra outro terminal e rode:
  echo   npm run dev
  echo.
  echo   Frontend:  http://localhost:3000
  echo   Backend:   http://localhost:3001
  echo   Swagger:   http://localhost:3001/api/docs
  echo.
)
