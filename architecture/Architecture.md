# Projet AL(2024)

## Introduction

L'objet de ce projet d'architecture est la conteneurisation de notre projet de WebMobile, ainsi que l'ajout de services supplémentaires, eux aussi conteneurisés. 

## Schéma récapitulatif de l'architecture

Le diagramme de déploiement ci-dessous illustre les différents μ-services qui composent notre architecture, ainsi que leurs connections.

|![Alt text](./documentation/diagramme_de_deploiement.png?raw=true "Diagramme de déploiement")|
|:--:| 
|*Diagramme de déploiement*|


## Description de l'architecture

### architecture globale
L'architecture de notre logicielle est axée autours de deux aspects majeurs :
- L'application (projet de WebMobile + BDD MySQL)
- Le système de notifications (partant de l'envoi de messages à RabbitMQ et allant jusqu'à leur transmition par e-mail à MailDev)

Dans un conteneur front, le front-end (compilé par Angular) tourne sur NginX qui est un serveur web  disposant de toutes le protection necessaire à sont exposition "au monde extérieur" comme la gestion d'erreurs ou la mise en place de proxy.

Le front discute avec un conteneur contenant le back-end via le port 3000. Le back-end (NestJS) est contenu dans un unique micro-service, car l'ensemble de ses services sont liés et que leur séparation ne ferait que complexifier l'architecture.

Le back-end discute avec la BDD qui se trouve dans le conteneur MySQL déjà existant. Nous avons opté pour une base de donnée MySQL car elle respecte le modèle BCNF (plutôt que MariaDB qui contredit le standard SQL) et car notre projet utilisait à l'origine SQLite.

Le back-end envoie des messages à notre MOM (Message Oriented Middleware) qui est RabbitMQ. Nous avons opté pour RabbitMQ, plutôt que pour Kafka car il est davantage adapté à l'envoi de messages de bout en bout, contrairement à Kafka qui est plus adapté à l'échange de données complexes en temps réel.

Le NotifSystem consomme les messages du MOM et envoie des mail à mailDev. Il est compilé nativement grace à Quarkus et GraalVM.

Enfin nous avons utilisé l'image de MailDev en tant que serveur de mails test pour les notifications par e-mail.

### Les réseaux

Pour sécuriser l'architecture, il y a trois réseaux :
- front-end composé du front-end (le microservice) et du back-end (le microservice)
- back-end composé du back-end et de la base de données
- notify composé du back-end, de RabbitMQ, du notify-system et de MailDev

Cela permet de regrouper les microservices entre eux et de les sécuriser en empêchant le front-end de communiquer directement avec la base de données, par exemple.
On remarque que le back-end est au centre de l'architecture car c'est le microservice qui fait le lien entre tous les autres.
## Liste des micro-services
### NginX
- Status : Implémenté

Serveur web, héberge le front-end.
### Le front-end
- Status : Implémenté

Interface de l'application, permet aux l'utilisateurs d'intéragir avec l'application.
### Le back-end
- Status : Implémenté

Propose une API REST, consomée par le front-end.
### BDD
- Status : Implémenté

Les données de l'application y sont stockées par l'utilisation d'un Mapping Objet-Relationnel (par le back-end).
### RabbitMQ
- Status : Implémenté

Queue de messages, alimentée par le back-end et consomée par NotifSystem.
### NotifSystem
- Status : Implémenté

Récupération des messages de RabbitMQ pour la rédaction de mail et leur envoi au serveur mail. 
### Mail server
- Status : Implémenté

Serveur SMTP, sert à tester le system de notification par e-mail.
## Protection du mode production
En mode production, les ports servant à la gestion d'un service (comme le port 15672 de RabbitMQ) sont bloqués.
De plus, notre back-end utilise le mécanisme CORS, qui ne lui permet d'accepter que les requêtes venant du front-end.

Les services sont protégés par les différents réseaux expliqués précédemment.

## Utilisation

Pour lancer l'application en utilisant Docker, assurez-vous d'être sur la **branche Architecture** du projet ou de configurer les fichiers comme décrit dans la partie `Installation et lancement` du fichier `README.md`` à la racine du projet.

### Mode développement
Pour lancer le mode développement, veuillez exécuter la commande suivante à la racine du projet :
`docker-compose -f dev.yaml up --build`

Le mode dev. ne buildera pas les conteneurs mais lancera simplement les commandes necessaires au mode développement du front-end, du back-end et de quarkus pour le notify-system.
En mode dev., les volumes sont liés (par binding) avec les dossiers contenant le front-end, le back-end et le notify-system. Cela a pour effet de mettre à jour l'exécution des conteneurs lors de la modification des éléments dans les volumes.

Une fois les conteneurs lancés vous pourrez vous connecter à la page web de notre application via le port `4200`.

### Mode production
Pour lancer le mode production, veuillez exécuter la commande suivante à la racine du projet :
`docker-compose -f prod.yaml up --build`

En mode prod., le front-end est compilé et deployé dans NginX. NginX et le front-end sont ensuite build dans un conteneur. Le back-end est compilé puis lancé dans un conteneur. RabbitMQ et MailDev sont déployés. Enfin le notify-system est compilé avec quarkus et GraalVM puis build dans un conteneur.

La page web de notre application sera accessible via le port `8080`.

### Précisions
Pour tester l'envoi d'un mail depuis l'application, vous pouvez suivre les étapes suivantes :


1. Rendez-vous sur l'interface de l'application, en mode production ou développement.
2. Créez un utilisateur en ajoutant `/add-user`` à l'URL (cette page n'existe que pour la création du premier utilisateur et doit être désactivée par la suite).
3. Connectez-vous en tant qu'utilisateur. Le premier utilisateur créé aura l'id 1 et le mot de passe que vous lui aurez attribué.
4. Rendez vous sur la page `Users`, puis sur la page d'un utilisateur en cliquant sur `...` pour un des utilisateurs de la liste.
5. Vous pouvez maintenant lui écrire un mail et le lui envoyer !


Dans le cas où vous n'arriveriez pas à vous connecter, vous pouvez également temporaitement commenter les lignes du fichier `/app-routing.module.ts` mentionnant `AuthGuard` pour désactiver la nécessité de connexion.

Pour arreter et supprimer les conteneurs faire :
`docker-compose -f dev.yaml down`
`docker-compose -f prod.yaml up`

## Retours
Si nous n'avions pas été pris par le temps, il aurait été pertinent de pouvoir envoyer de véritables e-mails en se connectant à un serveur SMTP externe au lieu d'utiliser MailDev.


## Conclusion

Au cours de ce projet, nous avons manipulé plusieurs outils liés au déploiment d'une architecture logicielle sous forme de micro-services.
Nous avons appris à conteneuriser une application par le biais de Docker, la gestion de plusieurs conteneurs via docker-compose, le découplage de services par l'utilisation d'un MOM (Message Oriented Middleware), le déploiement d'une application Java minimaliste via Quarkus et GraalVM. Tout cela nous à permis d'appréhender l'importance du découplage des services et de la mise à l'échelle d'une architecture logicielle.