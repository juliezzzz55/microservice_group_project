import "../../config/env.js";
import { getEnv } from "../../config/env.js";

const PUBLIC_BASE_URL = getEnv("PUBLIC_BASE_URL", "http://localhost");
const BACKEND1_PUBLIC_URL = getEnv("BACKEND1_PUBLIC_URL", "http://localhost:3002");

export const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Julemma Hotel API',
    version: '1.0.0',
    description: 'API du frontend client: authentification Keycloak et reservations.'
  },
  servers: [
    {
      url: PUBLIC_BASE_URL,
      description: 'Docker avec Traefik'
    },
    {
      url: BACKEND1_PUBLIC_URL,
      description: 'Backend1 direct'
    }
  ],
  tags: [
    { name: 'Health' },
    { name: 'Auth' },
    { name: 'Reservations' }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    },
    schemas: {
      ErrorResponse: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'Erreur serveur' }
        }
      },
      User: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          firstName: { type: 'string' },
          lastName: { type: 'string' },
          email: { type: 'string', format: 'email' },
          phone: { type: 'string' },
          username: { type: 'string' },
          roles: {
            type: 'array',
            items: { type: 'string' }
          }
        }
      },
      AuthSession: {
        type: 'object',
        properties: {
          message: { type: 'string' },
          token: { type: 'string' },
          refreshToken: { type: 'string' },
          expiresIn: { type: 'integer' },
          user: { $ref: '#/components/schemas/User' }
        }
      },
      RegisterRequest: {
        type: 'object',
        required: ['firstName', 'lastName', 'email', 'password', 'confirmPassword'],
        properties: {
          firstName: { type: 'string', example: 'Emma' },
          lastName: { type: 'string', example: 'Martin' },
          email: { type: 'string', format: 'email', example: 'emma@example.com' },
          phone: { type: 'string', example: '+41790000000' },
          password: { type: 'string', format: 'password', minLength: 6, example: 'Password123' },
          confirmPassword: { type: 'string', format: 'password', example: 'Password123' }
        }
      },
      LoginRequest: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email', example: 'emma@example.com' },
          password: { type: 'string', format: 'password', example: 'Password123' }
        }
      },
      ReservationRequest: {
        type: 'object',
        required: ['roomSlug', 'roomName', 'arrival', 'departure', 'adults'],
        properties: {
          roomSlug: { type: 'string', example: 'chambre-deluxe' },
          roomName: { type: 'string', example: 'Chambre Deluxe' },
          arrival: { type: 'string', format: 'date', example: '2026-05-10' },
          departure: { type: 'string', format: 'date', example: '2026-05-12' },
          adults: { type: 'integer', minimum: 1, example: 2 },
          children: { type: 'integer', minimum: 0, example: 0 },
          basePrice: { type: 'integer', minimum: 0, example: 240 },
          totalPrice: { type: 'integer', minimum: 0, example: 480 }
        }
      },
      Reservation: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          userId: { type: 'string' },
          clientFirstName: { type: 'string' },
          clientLastName: { type: 'string' },
          clientEmail: { type: 'string', format: 'email' },
          clientPhone: { type: 'string' },
          roomSlug: { type: 'string' },
          roomName: { type: 'string' },
          arrival: { type: 'string', format: 'date' },
          departure: { type: 'string', format: 'date' },
          adults: { type: 'integer' },
          children: { type: 'integer' },
          travelers: { type: 'string' },
          nights: { type: 'integer' },
          basePrice: { type: 'integer' },
          totalPrice: { type: 'integer' },
          status: { type: 'string', example: 'En attente' },
          createdAt: { type: 'string', format: 'date-time' }
        }
      }
    }
  },
  paths: {
    '/api/health': {
      get: {
        tags: ['Health'],
        summary: 'Verifier que backend1 repond',
        responses: {
          200: {
            description: 'Backend disponible',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'ok' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Creer un compte client',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/RegisterRequest' }
            }
          }
        },
        responses: {
          201: {
            description: 'Compte cree',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AuthSession' }
              }
            }
          },
          400: {
            description: 'Donnees invalides',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } }
          },
          409: {
            description: 'Email deja utilise',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } }
          },
          500: {
            description: 'Erreur serveur',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } }
          }
        }
      }
    },
    '/api/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Connecter un client',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/LoginRequest' }
            }
          }
        },
        responses: {
          200: {
            description: 'Connexion reussie',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AuthSession' }
              }
            }
          },
          401: {
            description: 'Identifiants invalides',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } }
          }
        }
      }
    },
    '/api/auth/me': {
      get: {
        tags: ['Auth'],
        summary: 'Lire le profil du client connecte',
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: 'Profil utilisateur',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    user: { $ref: '#/components/schemas/User' }
                  }
                }
              }
            }
          },
          401: {
            description: 'Token absent ou invalide',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } }
          }
        }
      }
    },
    '/api/reservations': {
      get: {
        tags: ['Reservations'],
        summary: 'Lister les reservations du client connecte',
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: 'Reservations du client',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    reservations: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Reservation' }
                    }
                  }
                }
              }
            }
          },
          401: {
            description: 'Token absent ou invalide',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } }
          }
        }
      },
      post: {
        tags: ['Reservations'],
        summary: 'Creer une reservation',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ReservationRequest' }
            }
          }
        },
        responses: {
          201: {
            description: 'Reservation creee',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string' },
                    reservation: { $ref: '#/components/schemas/Reservation' },
                    rabbitmq: {
                      type: 'object',
                      properties: {
                        sent: { type: 'boolean' },
                        error: { type: 'string' }
                      }
                    }
                  }
                }
              }
            }
          },
          400: {
            description: 'Reservation invalide',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } }
          },
          401: {
            description: 'Token absent ou invalide',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } }
          }
        }
      }
    }
  }
};

export function renderSwaggerHtml() {
  return `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Julemma Hotel API - Swagger</title>
    <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css">
    <style>
      body { margin: 0; background: #f7f7f7; }
      .swagger-ui .topbar { display: none; }
    </style>
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
    <script>
      window.ui = SwaggerUIBundle({
        url: '/api/docs/openapi.json',
        dom_id: '#swagger-ui',
        deepLinking: true,
        persistAuthorization: true
      });
    </script>
  </body>
</html>`;
}
