#!/bin/bash

echo "🚀 Setting up DDoS Guard..."

echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo "📝 Creating environment files..."
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

echo "✅ Setup complete!"
echo ""
echo "To start the application:"
echo "  1. Using Docker: docker-compose up -d"
echo "  2. Manual:"
echo "     - Backend: cd backend && npm run dev"
echo "     - Frontend: cd frontend && npm run dev"
echo ""
echo "Access the application at http://localhost:3000"
