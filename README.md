## Description
Ce projet a été réalisé dans le cadre des cours de Web-Mobile et architecture de deuxième année de cycle ingénieur à l'ESIR spécialité Informatique (SI).

![Diagramme de déploiement du projet](architecture/documentation/diagramme_de_deploiement.png)

Il consiste en un site web de gestion d'utilisateurs, d'associations et de procès verbaux pour sa version minimale. La version plus avancée vient ajouter divers services (notamment de mail).

Les différentes pages du site sont les suivantes :
- Page d'accueil / connexion
- Liste des utilisateurs (pour utilisateur connecté)
- Liste des associations (pour utilisateur connecté)
- Page d'un utilisateur (pour utilisateur connecté)
- Page d'une association (pour utilisateur connecté)

Vous pourrez réaliser la gestion CRUD des utilisateurs et des associations, ainsi que la gestion des procès verbaux (CRD).

Un utilisateur ne peut modifier que son propre profil.
Seul le membre d'une organisation peut en changer le nom.

La liste des utilisateurs peut être filtrée et celle des procès d'une association peut être triée.

## Installation et lancement
Ce projet peut être lancé de deux manières différentes : en local ou avec docker.

###  Pour l'installation locale : 
- dans les dossiers fr-administration-front et fr-administration-back : `npm install`

Pour lancer le projet en local :
- dans le dossier fr-administration-front : `ng serve`
- dans le dossier fr-administration-back : `npm run start`

Vous pouvez ensuite accéder au site à l'adresse http://localhost:4200 pour la partie front et http://localhost:3000/api pour l'accès à l'API du back.

Pour se connecter en tant qu'utilisateur (SQLite seulement) vous pouvez utiliser les identifiants suivants :
- id : `11`
- mot de passe : `admin`

###  Pour l'installation avec docker :

À la racine du projet : `docker-compose -f prod.yaml up --build`.

Vous pouvez ensuite accéder au site à l'adresse http://localhost:8080 pour la partie front.

Un mode développement existe également (lancé avec la commande `docker-compose -f dev.yaml up --build` et disponible sur le port 4200).


&#x26a0;&#xfe0f; En fonction de votre branche actuelle, quelques changements peuvent être nécessaires (commentaires à décommenter/recommenter) :
- La base de données utilisée est définie dans le fichier fr-administration-back/src/app.module.ts. Pour docker, utilisez l'option "mysql" et pour le local utilisez l'option "sqlite".
- Une autorisation de port est défini dans le fichier fr-administration-back/src/main.ts. Pour docker, utilisez le port défini dans la variable d'environnement et pour le local utilisez le port 4200 (port du front).

Pour tout ce qui est en rapport avec le projet d'architecture, rendez-vous dans le dossier `architecture/` et son fichier `Architecture.md` .

## Auteurs
Ce projet a été réalisé par :
- Baptiste AMICE
- Ulysse-Néo LARTIGAUD
