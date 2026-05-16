# Programmer des système distribués

Projet implémentant l'ensemble des concepts liés à la programmation des système distribués.

## Analyse

### Description du contexte

Pour notre projet, nous avons décidé de faire un service de gestion de réservations d'hôtel. 
D'un côté, le client pourra accéder au catalogue des chambres et demander une réservation, en choisissant les dates, le nombre de nuits, etc.   
De l'autre côté, le réceptionniste pourra consulter la disponibilité de la chambre et si elle est valide, on enverra un email contenant un PDF avec la confirmation et la facture pour le client.  
Si la chambre n'est pas disponible, le client reçevra un mail proposant une autre chambre qui serait disponible aux dates demandées.  

### Schéma de principe de l'application

```mermaid
graph TD
    classDef frontend fill:#0F6E56,stroke:#085041,color:#E1F5EE
    classDef backend  fill:#185FA5,stroke:#0C447C,color:#E6F1FB
    classDef data     fill:#444441,stroke:#2C2C2A,color:#F1EFE8
    classDef external fill:#993C1D,stroke:#712B13,color:#FAECE7

    CLIENT([Client])
    RECEP([Réceptionniste])

    subgraph "Interface client"
        FEC[Consultation du catalogue et réservation de chambre]:::frontend
    end

    subgraph "Interface réception"
        FER[Gestion et validation des réservations]:::frontend
    end

    subgraph "Traitement des réservations"
        APIC[Service client]:::backend
        APIR[Service réception]:::backend
    end

    subgraph Données
        direction LR
        DBC[(Réservations client)]:::data
        DBR[(Réservations réception)]:::data
    end

    EMAIL[Envoi d'emails confirmation / proposition alternative]:::external

    CLIENT --> FEC
    RECEP --> FER

    FEC --> APIC
    FER --> APIR

    APIC --> DBC
    APIR --> DBR

    APIC --> APIR
    APIR --> EMAIL
```

L'application se compose de deux grandes parties :
- La **partie client** permet de consulter le catalogue des chambres et de créer une réservation.
- La **partie réception** permet au réceptionniste de consulter les demandes et de les valider ou refuser.

Chaque partie dispose de sa propre interface web et de son propre service backend avec sa base de données.
Lorsqu'une réservation est soumise, le service client transmet la demande au service réception.
Selon la disponibilité, un email de confirmation (avec facture) ou une proposition alternative est envoyé au client.

### Diagramme des cas d'utilisation
![alt text](/documentations/images/useCase.png)
| Rôle | Use case | Description |
| -------- | ----------- | -------------- |
| Visiteur | Créer un compte | Peut créer un compte avec Keycloak pour procéder avec la réservation|
| Visiteur | Se connecter | Si il possède un compte, le visiteur peut se connecter avec Keycloak |
| Visiteur & Utilisateur | Consulter le catalogue | Consulter les chambres de l'hotel |
| Utilisateur | Réserver une chambre | Envoyer une demande de réservation, avec la chambre |
| Utilisateur & Réceptionniste | Se déconnecter | Peuvent se déconnecter pour terminer leur session |
| Réceptionniste | Consulter les réservations | Peut consulter les réservations pour les valider ou les changer | 


### Diagramme d'activité n°1

```mermaid
flowchart TD
    A([Début]) --> F[Rechercher une chambre disponible]
    F --> G[Sélectionner les dates: arrivée / départ]
    G --> H[Choisir une chambre]
    H --> I[Valider la réservation]
    I --> J[Enregistrer dans la DB]
    J --> K[Envoyer un message à RabbitMQ]
    K --> M([Fin])
```
Pour la partie client de l'application, le client commence d'abord par consulter le catalogue des chambres.  
Si il a un compte, il peut directement se connecter pour procéder à la réservation, mais si il n'en a pas, il doit créer un compte d'abord.  
Ensuite il peut rechercher la chambre qu'il veut et sélectionner les dates.  
Puis il peut valider la réservation, ce qui envoie un message à RabbitMQ.
RabbitMQ envoie ensuite le message à l'API, ce qui termine le processus.  

### Diagramme d'activité n°2

```mermaid
flowchart TD
    A([Début]) --> B[Réceptionniste reçoit la réservation]
    B --> C[Analyser la demande]

    C --> D[Vérifier disponibilité]

    D -->|Disponible| E[Valider réservation]
    E --> F[Créer facture]
    F --> G[Envoyer email confirmation]

    D -->|Non disponible| H[Refuser réservation]
    H --> I[Rechercher alternative]
    I --> J[Envoyer proposition]

    G --> K([Fin])
    J --> K
```
Le processus côté réception commence lorsque RabbitMQ envoie le message du client et que l'API le reçoit.  
Le réceptionniste analyse ensuite la demande et vérifie la disponibilité de la chambre aux dates demandées.   
Si la chambre est disponible, il valide la réservation, ce qui crée la facture et l'envoie au client en PDF avec un mail de confirmation.  
Si la chambre n'est pas disponible, le réceptionniste recherche une alternative de chambre et renvoie la proposition par mail au client.

## Conception

### Architecture globale

<!--
    TODO APPRENTI :
    Réalisez un diagramme représentant l’architecture globale de votre application.

    Ce diagramme doit montrer les principaux composants du système et leurs interactions.
    On doit notamment y retrouver les différents microservices, les clients, les bases de données
    ainsi que les services d’infrastructure utilisés (par exemple : Traefik, Keycloak, RabbitMQ,
    Prometheus, Grafana, etc.).

    Les liens entre les différents services doivent être clairement visibles, ainsi que les ports
    utilisés pour les communications.

    Le diagramme doit donner une vision claire de l’organisation générale du système.
    Complétez ensuite ce schéma par des explications détaillées décrivant le rôle des différents
    composants et la manière dont ils interagissent dans l’architecture globale de l’application.
-->

```mermaid
graph TD
    classDef routing  fill:#534AB7,stroke:#3C3489,color:#EEEDFE
    classDef frontend fill:#0F6E56,stroke:#085041,color:#E1F5EE
    classDef backend  fill:#185FA5,stroke:#0C447C,color:#E6F1FB
    classDef data     fill:#444441,stroke:#2C2C2A,color:#F1EFE8
    classDef auth     fill:#BA7517,stroke:#854F0B,color:#FAEEDA
    classDef msg      fill:#993C1D,stroke:#712B13,color:#FAECE7
    classDef mon      fill:#a8365e,stroke:#712B13,color:#FAECE7

    USR([Utilisateur])

    subgraph Routage
        TRK["Traefik
        Reverse proxy
        :80 / :7080 / :8080"]:::routing
    end

    subgraph Frontend
        direction LR
        FER["Front Réception
        Interface web
        :80"]:::frontend
        FEC["Front Customer
        Interface web
        :81"]:::frontend
    end

    subgraph Backend
        direction LR
        APIR["API Réception
        :3001"]:::backend
        APIC["API Customer
        :3000"]:::backend
    end

    subgraph Données
        direction LR
        DBR[("DB Réception
        :3306")]:::data
        DBC[("DB Customer
        :3307")]:::data
        DBK[("DB Keycloak
        :3308")]:::data
    end

    subgraph Extérieurs
        direction TB
        AUTH["Keycloak
        Auth
        :7080 / :7443"]:::auth
        MSG["RabbitMQ
        Message broker
        :5672 / :15672"]:::msg
        MON["Grafana :3000
        Prometheus :9090"]:::mon
    end

    USR -->|":80 / :443"| TRK

    TRK -->|":80"| FER
    TRK -->|":81"| FEC
    TRK -.->|":3001"| APIR
    TRK -.->|":3000"| APIC
    TRK -.->|":7080"| AUTH

    APIR -->|":3306"| DBR
    APIC -->|":3307"| DBC

    APIR -->|":5672"| MSG
    APIC -->|":5672"| MSG

    APIR -.->|":7080"| AUTH
    APIC -.->|":7080"| AUTH

    MON -->|":3001"| APIR
    MON -->|":3000"| APIC

    FER -->|":7080"| AUTH
    FEC -->|":7080"| AUTH

    AUTH -->|":3308"| DBK
```

L'utilisateur accéde à l'application via Traefik, qui redirige ensuite les appels vers les différents services.  
Le frontend communique avec les APIs via RabbitMQ.  
Chaque partie de l'application a une base de données.  
L'authentification se fait avec Keycloak et le système sera monitoré avec Grafana (si on a le temps de l'implémenter).  

### Diagramme de séquence n°1

Ce diagramme représente le processus de réservation d’une chambre côté client : depuis la consultation du catalogue jusqu’à l’envoi du message à RabbitMQ.

```mermaid
sequenceDiagram
    actor Client
    participant TRK as Traefik
    participant FEC as Frontend Client
    participant AUTH as Keycloak
    participant APIC as API Client
    participant DBC as DB Client
    participant MQ as RabbitMQ

    Client->>TRK: Accède à l’application
    TRK->>FEC: Redirige vers le frontend client
    FEC-->>Client: Affiche le catalogue des chambres

    Client->>FEC: Sélectionne une chambre et les dates
    Client->>FEC: Valide la réservation

    alt Non connecté
    FEC->>AUTH: Redirige vers la page de connexion (si non connecté)
    Client->>AUTH: S’authentifie (login / mot de passe)
    AUTH-->>FEC: Token JWT
    end

    FEC->>APIC: POST /reservations (token JWT)
    APIC->>AUTH: Valide le token JWT
    AUTH-->>APIC: Token valide

    APIC->>DBC: Enregistre la réservation
    DBC-->>APIC: Confirmation d’enregistrement

    APIC->>MQ: Publie le message de réservation
    MQ-->>APIC: Message enregistré

    APIC-->>FEC: 201 Réservation créée
    FEC-->>Client: Confirmation de la demande de réservation
```
Le client accède à l'application via Traefik, ensuite Traefik redirgige vers le frontend client, et le frontend affiche le catalogue des chambres. Le client peut choisir une chambre, les dates et il valide sa réservation. Si le  client n'est pas connecté, le frontend le dirige vers Keycloak pour qu'il puisse s'authentifier. Keycloak va lui retourner un token JWT au frontend.  
Le frontend envoie 'POST /reservations' à l'API client avec le JWT. L'API client va vérifier JWT auprès de Keycloak et il va écrire la réservation dans la DB client. La DB confirme l'enregistrement et l'API client publie un message de réservation dans RabbitMQ. RabbitMQ confime la réception du message et l'API client peut renvoyer '201 Réservation créée' au frontend client.


### Diagramme de séquence n°2

Ce diagramme représente le traitement d’une réservation côté réception : depuis la réception du message RabbitMQ jusqu’à l’envoi de l’email de confirmation ou de proposition alternative au client.

```mermaid
sequenceDiagram
    actor Recep as Réceptionniste
    participant MQ as RabbitMQ
    participant APIR as API Réception
    participant DBR as DB Réception
    participant FER as Frontend Réception
    participant EMAIL as Service Email

    MQ->>APIR: Consomme le message de réservation
    APIR->>DBR: Enregistre la demande de réservation
    DBR-->>APIR: Confirmation

    Recep->>FER: Consulte les réservations en attente
    FER->>APIR: GET /reservations
    APIR->>DBR: Récupère les réservations
    DBR-->>APIR: Liste des réservations
    APIR-->>FER: Réservations en attente
    FER-->>Recep: Affiche les réservations

    Recep->>FER: Analyse la demande et vérifie la disponibilité

    alt Chambre disponible
        Recep->>FER: Valide la réservation
        FER->>APIR: PUT /reservations/{id}/valider
        APIR->>DBR: Met à jour le statut de la réservation
        DBR-->>APIR: Statut mis à jour
        APIR->>EMAIL: Envoie email de confirmation + facture PDF
        EMAIL-->>APIR: Email envoyé
        APIR-->>FER: Réservation validée
        FER-->>Recep: Confirmation de validation
    else Chambre non disponible
        Recep->>FER: Refuse et recherche une alternative
        FER->>APIR: PUT /reservations/{id}/refuser
        APIR->>DBR: Recherche chambre alternative disponible
        DBR-->>APIR: Chambre alternative trouvée
        APIR->>EMAIL: Envoie email avec proposition alternative
        EMAIL-->>APIR: Email envoyé
        APIR-->>FER: Proposition envoyée
        FER-->>Recep: Confirmation du refus et proposition
    end
```
RabbitMQ publie le message de réservation, l'API réception consomme ce message et ensuite il stocke la demande dans la DB réception. La DB réception confirme l'enregistrement et le réceptionniste consulte les réservations via le frontend réception.  
Le frontend réception appelle 'GET /reservations' sur l'API réception et l'API lit la DB récepiton et renvoie la liste. Le frontend affiche les réservations en attente au réceptionniste et le réceptionniste analyse et  vérifie la disponibilité.
### Schémas relationnels des bases de données

<!--
    TODO APPRENTI :
    Un schéma relationnel de base de données permet de représenter la structure
    d’une base de données relationnelle. Il montre les différentes tables,
    leurs attributs, les clés primaires ainsi que les relations entre les tables.

    Réalisez ici le schéma relationnel des bases de données utilisées dans votre projet.
    Toutes les bases de données implémentées dans l’application doivent être représentées.

    Les tables, leurs clés primaires, leurs clés étrangères et les relations entre
    les tables doivent apparaître clairement dans le schéma.

    Complétez ce schéma par des explications détaillées permettant de comprendre
    l’organisation des données, le rôle des différentes tables et les relations
    existantes entre elles.
-->
Faire un reverse après la création 
### Conception des tests

<!--
    TODO APPRENTI :
    Dans ce chapitre, vous devez élaborer la conception des tests de votre application.

    L’objectif est de définir de manière structurée les tests qui permettront de vérifier
    le bon fonctionnement de l’ensemble de votre système. Toutes les parties de votre
    application doivent être prises en compte (clients, microservices, API, bases de
    données, etc.).

    Présentez vos tests sous forme de tableau contenant au minimum les éléments suivants :
    - un numéro de test
    - une description claire du test à réaliser
    - le résultat attendu

    Les tests doivent couvrir les différentes fonctionnalités importantes de l’application
    afin de démontrer que le système fonctionne correctement dans les différents cas
    d’utilisation.
-->

1. Partie réservation
   | ID | Nom | Description | Résultat attendu |
   | ---- | --- | ---- | ----- |
   | 1.1 | Inscription | Les utilisateurs peuvent créer un compte | Le compte est correctement créé dans Keycloak |
   | 1.2 | Connexion | Les utilisateurs peuvent se connecter | Le token est correctement envoyé et sauvegardé |
   | 1.3 | Consulter le catalogue | Les utilisateurs peuvent consulter le catalogue des chambres| Le compte est correctement créé dans Keycloak |
   | 1.4 | Réservation de chambre | Les utilisateurs peuvent réserver une chambre avec les  dates et la chambre voulue | Les réservations sont correctement enregistrées dans la db et envoyées à RabbitMQ | 
2. Partie réception
   | ID | Nom | Description | Résultat attendu |
   | ---- | --- | ---- | ----- |
   | 2.1 | Consulter les demandes | Le réceptionniste peut regarder les demandes dans la liste d'attente | Les demandes sont bien envoyées depuis RabbitMQ | 
   | 2.2 | Consulter les réservations prévues | Les réservations prévues sont stockées dans un calendrier consultable par le réceptionniste | Le calendrier regroupe bien les réservations et est accessible | 
   | 2.3 | Accepter la réservation | Le réceptionniste peut accepter la réservation | La réservation est correctement enregistrée et un PDF est généré et envoyé au client par mail |
   | 2.4 | Refuser la réservation | Le réceptionniste peut refuser la réservation et proposer d'autres propositions | La réservation est correctement refusée et un mail proposant de nouvelles propositions est envoyée au client | 

3. Sécurité
   | ID | Nom | Description | Résultat attendu |
   | ---- | --- | ---- | ----- |
   | 3.1 | Routes protégées | Les routes sont protégées avec les token | Les routes sont protégées avec le token et retournent 403 en cas d'accès non autorisé |
   | 3.2 | Routes admin | Les routes admin sont protégées  | Le token est correctement envoyé et sauvegardé |
   | 3.3 | Rate limit | Les rates limiters sur les réservations et la connexion sont implémentées | Les rate limiters sont fonctionnels sur les routes choisies |
4. RabbitMQ
   | ID | Nom | Description | Résultat attendu |
   | ---- | --- | ---- | ----- |
   | 4.1 | Transmission du message | Une réservation coté client est bien reçue par l'API | Le message apparaît dans la queue RabbitMQ et l'API réception le consomme |
   | 4.2 |Format du message | Le message est transmis avec les bonnes données  | Les champs sont présents et corrects |
5. Validation des données
   | ID | Nom | Description | Résultat attendu |
   | ---- | --- | ---- | ----- |
   | 5.1 | Date invalide | Réservation avec une date invalide (dans le passé) | L'API retourne une erreur 400 |
   | 5.2 | Chambre inexistante | Réserver une chambre avec un ID qui n'existe pas | L'API retourne une erreur 404 |
   | 5.3 | Champs manquants | Envoyer une réservation avec des champs manquants | L'API retourne une erreur 400 |
6. Déconnexion
   | ID | Nom | Description | Résultat attendu |
   | ---- | --- | ---- | ----- |
   | 6.1 | Déconnexion client |	Un utilisateur peut se déconnecter |Le token est invalidé, l'accès aux routes protégées est refusé |
   | 6.2 | Déconnexion réceptionniste |Le réceptionniste peut se déconnecter | " |
7. Génération des documents
   | ID | Nom | Description | Résultat attendu |
   | ---- | --- | ---- | ----- |
   | 7.1 | Génération du PDF | Un PDF de facture est généré lors de la validation | Le fichier PDF est bien créé et contient les informations de réservation |
   | 7.2 | Envoi d'email | Un email est envoyé au client après validation ou refus | L'email est recu avec le bon contenu (confirmation ou proposition) |
## Implémentation
### Descente de code n°1

Pour cette descente de code, j'ai choisi la création d'une réservation depuis le client.  
C'est intéressant car ça passe par plusieurs parties : frontend, backend, base de données et RabbitMQ.

#### 1. Envoi depuis la page chambre

Dans `room-controller.js`, le formulaire est géré avec `event.preventDefault()` pour éviter le reload.

```js
form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const session = lireSession();

  if (!session?.user) {
    window.location.href = 'index.html#login';
    return;
  }
});
```

On vérifie juste que l'utilisateur est connecté. Sinon, il est redirigé vers la page de login.

Ensuite on récupère les infos du formulaire et on les envoie :

```js
const response = await envoyerReservationClient({
  roomSlug: room.slug,
  roomName: room.name,
  arrival: form.elements.arrival.value,
  departure: form.elements.departure.value,
  adults: Number(form.elements.adults.value),
  children: Number(form.elements.children.value),
  basePrice: Number(form.dataset.basePrice),
  totalPrice: lirePrixTotal(form)
});
```

Le frontend prépare les données, il ne crée pas la réservation lui-même.

#### 2. Envoi vers l'API

Dans `auth-model.js`, on vérifie encore la session puis on appelle l'API :

```js
export async function envoyerReservationClient(reservation) {
  const session = lireSession();

  if (!session?.user) {
    throw new Error('Vous devez etre connecte pour reserver.');
  }

  const response = await creerReservation(reservation);
  enregistrerReservationLocale(response.reservation);

  return response;
}
```

Puis dans `api.js`, on fait un POST :

```js
export function creerReservation(payload) {
  return request('/api/reservations', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}
```

Le token est ajouté automatiquement pour identifier l'utilisateur.

#### 3. Arrivée dans backend1

Dans `server.js`, les requêtes `/api/reservations` vont vers le routeur :

```js
if (req.url.startsWith('/api/reservations')) {
  return routerReservations(req, res);
}
```

Puis dans `reservationRoutes.js` :

```js
if (req.method === 'POST' && req.url === '/api/reservations') {
  return creerReservationClient(req, res);
}
```

#### 4. Vérification des données

Dans le contrôleur, on authentifie et on lit les données :

```js
const user = await authentifierRequete(req);
const body = await lireJson(req);
const result = creerReservation(body, user);
```

Ensuite on vérifie :
- chambre valide ;
- dates valides ;
- départ après arrivée.

```js
if (!limits || !roomName) {
  return { error: 'Chambre invalide.' };
}

if (!dateValide(arrival) || !dateValide(departure)) {
  return { error: 'Dates invalides.' };
}
```

Si tout est bon, on crée la réservation avec les infos utilisateur :

```js
reservation: {
  id: creerIdReservation(),
  userId: user.id,
  clientFirstName: user.firstName,
  clientLastName: user.lastName,
  clientEmail: user.email,
  roomSlug,
  roomName,
  arrival,
  departure,
  adults,
  children,
  status: 'En attente',
  createdAt: new Date().toISOString()
}
```

#### 5. Sauvegarde en base

La réservation est enregistrée dans PostgreSQL :

```js
const reservation = await enregistrerReservation(result.reservation);
```

```sql
INSERT INTO reservations (...)
VALUES (...)
```

Ça permet de garder les données même si le serveur s'arrête.

#### 6. Envoi dans RabbitMQ

Après ça, on envoie un message :

```js
await publishReservation(reservation);
```

```js
channel.sendToQueue(
  RESERVATION_QUEUE,
  Buffer.from(JSON.stringify(message)),
  { persistent: true, contentType: 'application/json' }
);
```

RabbitMQ sert à envoyer l'info au backend réception.

#### 7. Réponse au client

Le backend renvoie une réponse :

```js
return envoyerJson(res, 201, {
  message: rabbitmq.sent
    ? 'Reservation enregistree et envoyee a RabbitMQ.'
    : 'Reservation enregistree. RabbitMQ est indisponible.',
  reservation,
  rabbitmq
});
```

Le frontend peut afficher la confirmation.

La réservation part du frontend, passe par le backend, est vérifiée, enregistrée en base puis envoyée à RabbitMQ.  
Chaque partie a un rôle clair, ce qui rend le système bien organisé.

### Descente de code n°2

<!--
    TODO APPRENTI :
    Dans ce chapitre, vous devez réaliser une seconde descente de code complète
    pour une autre action ou fonctionnalité de votre application.

    Référez-vous aux explications données dans le chapitre précédent concernant
    la descente de code. L’objectif est de montrer comment une requête traverse
    les différentes parties du système (client, API, microservice, base de
    données, etc.) jusqu’à la production du résultat.

    Présentez les différentes étapes du processus en incluant des extraits de
    code pertinents accompagnés d’explications détaillées. Le rapport doit
    contenir un équilibre entre code et explications afin de bien comprendre
    le fonctionnement technique de l’action analysée.

    Cette seconde descente de code doit impérativement être réalisée par le
    deuxième apprenti.
-->
Connexion réceptionniste:  
Etape 1: le réceptionniste accède au frontend et entre ses information de connexion, email et mot de passe (index.html):
```HTML
    <div id="page-login">
        <form id="login-form">
            <div class="field">
                <label for="login-username">Identifiant</label>
                <input type="text" id="login-username" autocomplete="username" required>
            </div>
            <div class="field">
                <label for="login-password">Mot de passe<label>
                <input type="password" id="login-password"
                    autocomplete="current-password" required>
            </div>
               
        </form>
    </div>
```
Etape 2: après l'envoi du formulaire, app.js appelle la fonction de login du formulaire:
```JS
await login(username, password);
```
Etape 3: le controller vérifie les champs puis appelle la fonction login du model:
```JS
 if (!username || !password) {
        throw new Error('Champs vides');
    }

    const response = await loginRequest({
        username,
        password,
    });
```
Etape 4: le model envoie un message POST au backend avec les informations de connexion
```JS
export async function login(payload) {
  const res = await fetch(`${API_ENDPOINT}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    credentials: "include",
  });
}
```
Etape 5: le backend reçoit les information de connexion via la route de login et appelle le controller
```JS
import { connecter } from "../controller/authController.js";

router.post("/auth/login", connecter);
```
Etape 6: le controller vérifie les données envoyées puis appelle les méthodes du service keycloak afin de s'authentifier. 
```JS
export async function connecter(req, res) {
  try {
    const body = req.body || {};
    const identifier = String(body.username || body.email || body.identifier || "").trim();
    const password = String(body.password || "");

    if (!identifier || !password) {
      return res.status(400).json({
        message: "Identifiant et mot de passe obligatoires.",
      });
    }

    const tokenData = await connecterUtilisateurKeycloak(identifier, password);

}
```

ETape 7: l'util keycloak envoie une requête au service keycloak afin de finaliser l'authentification, puis il retourne un token ou une erreur si l'authentification a échoué.
```JS
export async function connecterUtilisateurKeycloak(email, password) {
  const response = await fetch(
    `${KEYCLOAK_URL}/realms/${KEYCLOAK_REALM}/protocol/openid-connect/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: toFormBody({
        client_id: KEYCLOAK_CLIENT_ID,
        grant_type: "password",
        scope: "openid profile email",
        username: email,
        password,
      }),
    }
  );

  return lireJsonOuErreur(response, "Email ou mot de passe incorrect.");
}
```
Etape 8: le controller reçoit la réponse de l'util Keycloak et renvoie la session à l'utilisateur, ou un code 401 en cas d'erreur.
```JS
const tokenData = await connecterUtilisateurKeycloak(identifier, password);
    const user = await chargerProfilUtilisateur(tokenData.access_token);

    return res.status(200).json({
      message: "Connexion reussie.",
      ...creerSession(tokenData, user),
    });
  } catch (error) {
    const statusCode = /incorrect|invalid|unauthorized|invalid_grant/i.test(error.message)
      ? 401
      : 500;

    return res.status(statusCode).json({
      message:
        statusCode === 401
          ? "Email ou mot de passe incorrect."
          : `Erreur serveur: ${error.message}`,
    });
  }
```
Etape 9: le client recoit la réponse du backend et si la réponse est ok, il met le token de la session
```JS
const json = await res.json();

  if (res.ok && json?.token) {
    setAuthToken(json.token);
    setRefreshToken(json.refreshToken);
  }

  return { status: res.ok, data: json };
```
n
Etape 10: Le frontend réception reçoit la réponse et stocke le token dans le localStorage:
```JS
function setAuthToken(token) {
  localStorage.setItem('authToken', token);
}

function setRefreshToken(token) {
  localStorage.setItem('refreshToken', token);
}
```

Etape 11: Une fois connecté, le frontend redirige vers la page principale du réceptionniste et charge les réservations en attente:
```JS
if (response.status) {
    window.location.href = 'index.html';
}
```

### Problèmes rencontrés

| Problème | Description | Solutions | 
| ------ | ------- | ------|
| Envoi d'email |  Au début, le serveur SMTP n'était pas le bon, donc l'envoi des mails échouait, ce qui bloquait les confirmations en entier. | Faire en sorte que la validation arrive même si le mail échoue, correction de l'adresse SMTP |  
|API endpoints avec traefik  | Lors de l'implémentation de traefik, les endpoints ont été changés, ce qui a créé de nombreux bugs | Correction des endpoints |
|Création automatique du realm | Lors d'une nouvelle création de l'application, les comptes et realm nécéssaires n'étaient pas créés | Utilisation d'un realm-export pour la création automatique | 

### Améliorations

<!--
    TODO APPRENTI :
    Dans ce chapitre, vous devez proposer les améliorations qui pourraient être
    apportées à votre application.

    Identifiez les évolutions ou corrections qui permettraient d’améliorer
    la qualité du système, son fonctionnement, ses performances ou son
    expérience utilisateur.

    Présentez ces améliorations sous forme de liste ou de tableau.
    Pour chaque amélioration, expliquez brièvement :
    - ce qui pourrait être amélioré
    - pourquoi cette amélioration serait pertinente
    - ce qu’elle apporterait à l’application

    L’objectif est de montrer votre capacité à prendre du recul sur votre
    projet et à identifier des pistes d’amélioration réalistes.
-->
- Amélioration N*1: format des mails et PDF  
  Il faudrait implémenter un format plus professionnel pour les mails, avec des infos plus pertinentes (notamment pour le refus),  
- Amélioration N*2: implémenter un refus plus agréable pour le client  
    Actuellement, quand on refuse une réservation, le client doit retourner sur le site afin de recréer une réservation, ce qui rend la chose peu agréable. Il serait intéressant de permettre un refus ou acceptation de l'offre plus facile pour eux.  
- Amélioration N*3: Automatiser la vérification des disponibilités  
  Il serait intéressant de permettre une vérification automatique pour la réception afin d'accélérer le processus.
## Tests

### Résultats des tests
#### 1. Partie réservation

| ID | Nom | Description | Résultat attendu | Résultat obtenu | Personne | Date |
|----|-----|-------------|------------------|-----------------|----------|------|
| 1.1 | Inscription | Les utilisateurs peuvent créer un compte | Le compte est correctement créé dans Keycloak | OK  | Emma | 27.04.2026 |
| 1.2 | Connexion | Les utilisateurs peuvent se connecter | Le token est correctement envoyé et sauvegardé | OK | Emma | 27.04.2026 |
| 1.3 | Consulter le catalogue | Les utilisateurs peuvent consulter le catalogue des chambres | Le catalogue est correctement affiché | OK | Emma |  27.04.2026 |
| 1.4 | Réservation de chambre | Les utilisateurs peuvent réserver une chambre avec les dates et la chambre voulue | Les réservations sont correctement enregistrées dans la db et envoyées à RabbitMQ | OK | Emma | 27.04.2026 |

#### 2. Partie réception

| ID | Nom | Description | Résultat attendu | Résultat obtenu | Personne | Date |
|----|-----|-------------|------------------|-----------------|----------|------|
| 2.1 | Consulter les demandes | Le réceptionniste peut regarder les demandes dans la liste d'attente | Les demandes sont bien envoyées depuis RabbitMQ | OK | Emma | 28.04.2026 |
| 2.2 | Consulter les réservations prévues | Les réservations prévues sont stockées dans un calendrier consultable par le réceptionniste | Le calendrier regroupe bien les réservations et est accessible | OK | Emma | 28.04.2026 |
| 2.3 | Accepter la réservation | Le réceptionniste peut accepter la réservation | La réservation est correctement enregistrée et un PDF est généré et envoyé au client par mail | OK | Emma | 28.04.2026 |
| 2.4 | Refuser la réservation | Le réceptionniste peut refuser la réservation et proposer d'autres propositions | La réservation est correctement refusée et un mail proposant de nouvelles propositions est envoyé au client | OK | Emma | 28.04.2026 |

#### 3. Sécurité

| ID | Nom | Description | Résultat attendu | Résultat obtenu | Personne | Date |
|----|-----|-------------|------------------|-----------------|----------|------|
| 3.1 | Routes protégées | Les routes sont protégées avec les token | Les routes retournent 403 en cas d'accès non autorisé | OK | Emma | 28.04.2026 |
| 3.2 | Routes admin | Les routes admin sont protégées | Le token est correctement envoyé et vérifié |OK  | Emma | 28.04.2026 |
| 3.3 | Rate limit | Les rate limiters sont implémentés | Les rate limiters sont fonctionnels sur les routes choisies | OK | Emma | 28.04.2026 |

#### 4. RabbitMQ

| ID | Nom | Description | Résultat attendu | Résultat obtenu | Personne | Date |
|----|-----|-------------|------------------|-----------------|----------|------|
| 4.1 | Transmission du message | Une réservation côté client est bien reçue par l'API | Le message apparaît dans la queue RabbitMQ et est consommé | OK | Emma | 28.04.2026 |
| 4.2 | Format du message | Le message est transmis avec les bonnes données | Les champs sont présents et corrects | OK | Emma | 28.04.2026 |

#### 5. Validation des données

| ID | Nom | Description | Résultat attendu | Résultat obtenu | Personne | Date |
|----|-----|-------------|------------------|-----------------|----------|------|
| 5.1 | Date invalide | Réservation avec une date invalide | L'API retourne une erreur 400 | OK | Emma | 28.04.2026 |
| 5.2 | Chambre inexistante | Réserver une chambre avec un ID invalide | L'API retourne une erreur 404 | OK | Emma | 28.04.2026 |
| 5.3 | Champs manquants | Envoyer une réservation incomplète | L'API retourne une erreur 400 | OK | Emma | 28.04.2026 |

#### 6. Déconnexion
| ID | Nom | Description | Résultat attendu | Résultat obtenu | Personne | Date |
|----|-----|-------------|------------------|-----------------|----------|------|
| 6.1 | Déconnexion client | Un utilisateur peut se déconnecter | Le token est invalidé et l'accès est refusé | OK | Emma | 28.04.2026 |
| 6.2 | Déconnexion réceptionniste | Le réceptionniste peut se déconnecter | Le token est invalidé et l'accès est refusé | OK | Emma | 28.04.2026 |

#### 7. Génération des documents
| ID | Nom | Description | Résultat attendu | Résultat obtenu | Personne | Date |
|----|-----|-------------|------------------|-----------------|----------|------|
| 7.1 | Génération du PDF | Un PDF est généré lors de la validation | Le fichier PDF est créé avec les bonnes informations | OK | Emma | 28.04.2026 |
| 7.2 | Envoi d'email | Un email est envoyé après validation ou refus | L'email est reçu avec le bon contenu | OK | Emma | 28.04.2026 |

Les tests sont OK. Les fonctionnalités principales marchent, les tests finaux n'ont pas rencontré de problèmes. L'application marche complétement, même si on pourrait améliorer quelques aspects.


### Requêtes POSTMAN

| ID | Service | Méthode | URL | Body / Paramètres | Résultat attendu | Résultat obtenu |
|----|---------|---------|-----|-------------------|------------------|-----------------|
| 1 | Backend1 | GET | `http://localhost/api/health` | Aucun | L'API retourne son état | ![alt text](/documentations/images/test1.png) |
| 2 | Backend1 | POST | `http://localhost/api/auth/register` | JSON utilisateur | Le compte est créé dans Keycloak | ![alt text](/documentations/images/test2.png) |
| 3 | Backend1 | POST | `http://localhost/api/auth/login` | JSON email + mot de passe | Un token est retourné | ![alt text](/documentations/images/test3.png)|
| 4 | Backend1 | GET | `http://localhost/api/auth/me` | Bearer token | Les infos de l'utilisateur connecté sont retournées | ![alt text](/documentations/images/test4.png) |
| 5 | Backend1 | POST | `http://localhost/api/reservations` | Bearer token + JSON réservation | La réservation est créée, enregistrée en DB et envoyée à RabbitMQ | ![alt text](/documentations/images/test5.png) |
| 6 | Backend1 | GET | `http://localhost/api/reservations` | Bearer token | Les réservations du client connecté sont retournées | ![alt text](/documentations/images/test6.png) |
| 7 | Backend2 | GET | `http://reception.localhost/api/health` | Aucun | L'API réception retourne son état | ![alt text](/documentations/images/test7.png) |
| 8 | Backend2 | POST | `http://reception.localhost/api/auth/login` | JSON réceptionniste | Un token réceptionniste est retourné | ![alt text](/documentations/images/test8.png) |
| 9 | Backend2 | GET | `http://reception.localhost/api/auth/me` | Bearer token | Les infos du réceptionniste connecté sont retournées |  ![alt text](/documentations/images/test9.png) |
| 10 | Backend2 | GET | `http://reception.localhost/api/reservations/pending/count` | Bearer token | Le nombre de réservations en attente dans RabbitMQ est retourné | ![alt text](/documentations/images/test10.png) |
| 11 | Backend2 | POST | `http://reception.localhost/api/reservations/consume` | Bearer token | Une réservation est consommée depuis RabbitMQ | ![alt text](/documentations/images/test11.png) |
| 12 | Backend2 | GET | `http://reception.localhost/api/reservations` | Bearer token | Les réservations côté réception sont retournées | ![alt text](/documentations/images/test12.png) |
| 13 | Backend2 | PUT | `http://reception.localhost/api/reservations/1/valider` | Bearer token | La réservation est validée, le PDF est généré et l'email est envoyé | ![alt text](/documentations/images/test13.png) |
| 14 | Backend2 | PUT | `http://reception.localhost/api/reservations/1/refuser` | Bearer token + message JSON | La réservation est refusée et un email est envoyé | ![alt text](/documentations/images/test14.png) |


## Conclusion

<!--
    TODO APPRENTI :
    Dans ce chapitre, vous devez rédiger la conclusion de votre projet.

    Dans un premier temps, expliquez si les objectifs du projet ont été atteints
    et dans quelle mesure les fonctionnalités principales de l’application ont
    pu être réalisées.

    Présentez ensuite les compétences techniques que vous avez développées ou
    améliorées durant la réalisation du projet, ainsi que les principaux
    apprentissages que vous en retirez.

    Donnez également une vision globale du projet en prenant du recul sur le
    travail réalisé et sur le résultat final obtenu.

    Enfin, chacun des deux apprentis doit rédiger un court bilan personnel
    expliquant ce qu’il retient de cette expérience, ce qu’il a appris et
    ce que ce projet lui a apporté dans sa formation.
-->
### Conclusion du projet
Notre projet, qui était un système de gestion de chambres d'hôtel, a pu être implémenté dans sa totalité.
Nous possédons un catalogue de chambres qui peuvent être empruntées par les utilisateurs, eux gérés par Keycloak.
Nos 2 services sont fonctionnels et communiquent grâce à Traefik et RabbitMQ pour stocker les messages.


### Conclusion du module
Dans ce module, nous avons pu expérimenter les architectures micro-services. Nous avons vu plusieurs nouveaux outils, comme Keycloak, RabbitMQ, ou encore Traefik. 
Ce type d'architecture était encore inconnu, donc nous avons vraiment pu découvrir de nouvelles choses et approfondir les connaissances que nous avons déjà pu expérimenter dans les autres modules comme le 295 ou le 183 avec la sécurité.
Ces nouvelles compétences seront aussi très utiles car les infrastructures microservices sont très utilisées dans l'industrie.

### Conclusion personnelle - Julie Lefort
Ce module était vraiment intéressant, car nous avons pu expérimenter beaucoup de nouvelles choses. Le fait de travailler en groupe était aussi très intéressant car nous avons pu encore s'améliorer dans la collaboration et c'est toujours agréable de collaborer avec Emma. 
Je trouve que j'ai bien pu respecter ce qu'on nous a demandé et m'améliorer pendant ce module, notamment grâce aux exercices et au projet.

### Conclusion personnelle - Emma Morales