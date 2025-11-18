#!/bin/bash

# NETRASYS NEXUS - Startup Script
# This script helps you start the application quickly

set -e

echo "🚀 NETRASYS NEXUS - Starting Application..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if MongoDB is running
echo -e "${BLUE}Checking MongoDB...${NC}"
if ! pgrep -x "mongod" > /dev/null; then
    echo -e "${YELLOW}MongoDB is not running. Attempting to start...${NC}"
    
    # Try to start MongoDB
    if command -v brew &> /dev/null; then
        brew services start mongodb-community 2>/dev/null || {
            echo -e "${RED}Failed to start MongoDB with brew. Please start MongoDB manually.${NC}"
            echo "Run: brew services start mongodb-community"
            echo "Or: mongod --config /usr/local/etc/mongod.conf"
            exit 1
        }
    else
        echo -e "${YELLOW}Please start MongoDB manually:${NC}"
        echo "  mongod"
        echo ""
        read -p "Press Enter once MongoDB is running..."
    fi
else
    echo -e "${GREEN}✓ MongoDB is running${NC}"
fi

echo ""

# Check if dependencies are installed
echo -e "${BLUE}Checking dependencies...${NC}"

if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing root dependencies...${NC}"
    bun install
fi

if [ ! -d "server/node_modules" ]; then
    echo -e "${YELLOW}Installing server dependencies...${NC}"
    cd server && bun install && cd ..
fi

echo -e "${GREEN}✓ Dependencies installed${NC}"
echo ""

# Check if .env exists
if [ ! -f "server/.env" ]; then
    echo -e "${YELLOW}Creating server/.env from .env.example...${NC}"
    cp server/.env.example server/.env
    echo -e "${YELLOW}⚠️  Please update server/.env with your configuration${NC}"
fi

echo ""
echo -e "${GREEN}======================================${NC}"
echo -e "${GREEN}  NETRASYS NEXUS - Ready to Launch  ${NC}"
echo -e "${GREEN}======================================${NC}"
echo ""
echo -e "${BLUE}Starting services...${NC}"
echo ""
echo -e "  Frontend: ${GREEN}http://localhost:8080${NC}"
echo -e "  Backend:  ${GREEN}http://localhost:5000${NC}"
echo -e "  API:      ${GREEN}http://localhost:5000/api/v1${NC}"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop all services${NC}"
echo ""

# Start both frontend and backend
npm run dev:all
