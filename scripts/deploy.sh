#!/usr/bin/env bash
set -e

RG="makeup-rg"
BACKEND="makeup-backend"
FRONTEND="makeup-frontend"

az containerapp update \
  --name $BACKEND \
  --resource-group $RG \
  --image <dockerhub_username>/makeup-artist-backend:latest

az containerapp update \
  --name $FRONTEND \
  --resource-group $RG \
  --image <dockerhub_username>/makeup-artist-frontend:latest
