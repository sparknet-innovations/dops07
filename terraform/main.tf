terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~>3.0"
    }
  }
}

provider "azurerm" {
  features {}
}

# ----------------------------
# 1. Resource Group
# ----------------------------
resource "azurerm_resource_group" "rg" {
  name     = var.rg_name
  location = var.location
}

# ----------------------------
# 2. Azure Container Registry (ACR)
# ----------------------------
resource "azurerm_container_registry" "acr" {
  name                = var.acr_name
  resource_group_name = azurerm_resource_group.rg.name
  location            = azurerm_resource_group.rg.location
  sku                 = "Basic"
  admin_enabled       = true  # OK for demo
}

# ----------------------------
# 3. Log Analytics + Container App Environment
# ----------------------------
resource "azurerm_log_analytics_workspace" "log_analytics" {
  name                = "${var.name_prefix}-log"
  location            = azurerm_resource_group.rg.location
  resource_group_name = azurerm_resource_group.rg.name
  sku                 = "PerGB2018"
}

resource "azurerm_container_app_environment" "cae" {
  name                       = "${var.name_prefix}-env"
  location                   = azurerm_resource_group.rg.location
  resource_group_name         = azurerm_resource_group.rg.name
  log_analytics_workspace_id = azurerm_log_analytics_workspace.log_analytics.id
}

# ----------------------------
# 4. Backend Container App
# ----------------------------
resource "azurerm_container_app" "backend" {
  name                         = "${var.name_prefix}-backend"
  resource_group_name           = azurerm_resource_group.rg.name
  container_app_environment_id  = azurerm_container_app_environment.cae.id
  revision_mode                 = "Single"

  template {
    container {
      name   = "backend"
      image  = "${azurerm_container_registry.acr.login_server}/makeup-artist-backend:latest"
      cpu    = 0.25
      memory = "0.5Gi"
      env {
        name  = "NODE_ENV"
        value = "production"
      }
      env {
        name  = "MONGO_URI"
        value = "mongodb+srv://trickludo5271_db_user:<password>@electromart.qp39tvs.mongodb.net/?appName=electromart"

      }
      env {
        name  = "PORT"
        value = "5000"
      }
       env {
        name  = "CORS_ORIGIN"
        value = "https://makeupartist-frontend--9egqbsh.agreeabledune-76770a57.eastus.azurecontainerapps.io"
      }

    }
  }

  ingress {
    external_enabled = true
    target_port      = 5000
    traffic_weight {
      latest_revision = true
      percentage      = 100
    }
  }

registry {
    server                = azurerm_container_registry.acr.login_server
    username              = azurerm_container_registry.acr.admin_username
    password_secret_name  = "acr-password"
  }

  secret {
    name  = "acr-password"
    value = azurerm_container_registry.acr.admin_password
  }
  

  
}

# ----------------------------
# 5. Frontend Container App
# ----------------------------
resource "azurerm_container_app" "frontend" {
  name                         = "${var.name_prefix}-frontend"
  resource_group_name           = azurerm_resource_group.rg.name
  container_app_environment_id  = azurerm_container_app_environment.cae.id
  revision_mode                 = "Single"

  template {
    container {
      name   = "frontend"
      image  = "${azurerm_container_registry.acr.login_server}/makeup-artist-frontend:latest"
      cpu    = 0.25
      memory = "0.5Gi"
      env {
        name  = "REACT_APP_API_URL"
        value = "https://makeupartist-backend--c8hbf87.agreeabledune-76770a57.eastus.azurecontainerapps.io"
      }
    }
  }

  ingress {
    external_enabled = true
    target_port      = 3000
    traffic_weight {
      latest_revision = true
      percentage      = 100
    }
  }

  registry {
    server   = azurerm_container_registry.acr.login_server
    username = azurerm_container_registry.acr.admin_username
    password_secret_name  = "acr-password"
  }

  secret {
    name  = "acr-password"
    value = azurerm_container_registry.acr.admin_password
  }

}

# ----------------------------
# 6. Outputs
# ----------------------------
output "acr_login_server" {
  value = azurerm_container_registry.acr.login_server
}

output "backend_url" {
  value = azurerm_container_app.backend.latest_revision_fqdn
}

output "frontend_url" {
  value = azurerm_container_app.frontend.latest_revision_fqdn
}
