.PHONY: help up down logs logs-backend logs-frontend shell-backend shell-frontend shell-db build rebuild clean prune

help:
	@echo "E-commerce Docker Commands"
	@echo ""
	@echo "Usage:"
	@echo "  make up              - Start all services"
	@echo "  make down            - Stop all services"
	@echo "  make build           - Build Docker images"
	@echo "  make rebuild         - Rebuild Docker images"
	@echo "  make logs            - View logs from all services"
	@echo "  make logs-backend    - View logs from backend service"
	@echo "  make logs-frontend   - View logs from frontend service"
	@echo "  make shell-backend   - Access backend container shell"
	@echo "  make shell-frontend  - Access frontend container shell"
	@echo "  make shell-db        - Access database container shell"
	@echo "  make clean           - Stop services and remove containers"
	@echo "  make prune           - Remove all unused Docker resources"
	@echo ""

up:
	@echo "Starting services..."
	docker-compose up -d
	@echo "Services started!"
	@echo "Frontend:  http://localhost:3000"
	@echo "Backend:   http://localhost:3001"
	@echo "API Docs:  http://localhost:3001/api/docs"

down:
	@echo "Stopping services..."
	docker-compose down

logs:
	docker-compose logs -f

logs-backend:
	docker-compose logs -f backend

logs-frontend:
	docker-compose logs -f frontend

shell-backend:
	docker-compose exec backend sh

shell-frontend:
	docker-compose exec frontend sh

shell-db:
	docker-compose exec postgres psql -U postgres -d ecommerce

build:
	@echo "Building Docker images..."
	docker-compose build

rebuild:
	@echo "Rebuilding Docker images..."
	docker-compose up --build

clean:
	@echo "Cleaning up..."
	docker-compose down -v
	@echo "Cleanup complete!"

prune:
	@echo "Removing unused Docker resources..."
	docker system prune -a --volumes
	@echo "Prune complete!"

ps:
	docker-compose ps

restart:
	docker-compose restart
