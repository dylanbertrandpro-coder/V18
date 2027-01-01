# PafStat V18 · Événements et administration

## Lancer le mois

Ouvre les trois points, puis Administration → Réglages → Événements. La soirée Minuit est prévue du 1er au 31 janvier 2027 inclus, heure de Paris. Tu peux modifier ou supprimer cette fiche.

1. Clique sur Créer un événement. Indique un titre, un texte et les dates.
2. Choisis éventuellement une tenue existante. Elle devient disponible pendant la période si la collection EXTRA et cette tenue sont activées. Les tenues qui étaient déjà accessibles le restent après la fin.
3. Coche Publier aux dates choisies et enregistre. Sans cette coche, l’événement reste en brouillon. Une fois enregistré, le changement arrive à la prochaine actualisation en ligne, sans nouveau déploiement.
4. Côté joueur, ouvre Événements sous Ligue des Paf. Essayer ouvre l’éditeur sans remplacer automatiquement la tenue. Il faut enregistrer pour la porter.

Les événements publiés sont visibles même sans compte. N’y mets aucune information privée. Les modifications d’événements et les autres réglages ont des boutons d’enregistrement distincts.

## Profils et réglages

Seuls le pseudo et le consentement 18+ sont requis pour créer un profil. Les champs prénom, nom, ville d’activité, e-mail et téléphone sont facultatifs. Ils restent dans le navigateur, hors du code de récupération. Les réglages d’avatar et d’accueil modifient l’interface des appareils connectés. Les actions sociales désactivées sont également contrôlées par le serveur. Le catalogue permet d’activer ou de retirer les modèles fournis.

Pour retirer les tests du 1er janvier, ouvre Réglages → Données en ligne → Effacer des statistiques. Choisis le profil ou tous les profils, les scores, les mesures d’activité ou les deux. Sélectionne le 1er janvier 2027 et laisse Tout l’historique décoché. Relis le récapitulatif avant de taper EFFACER. Une nouvelle visite peut créer de nouvelles mesures.

Attention, les bambous effacés en ligne sont retirés des journaux synchronisés à la reconnexion, y compris les détails rattachés. Les anciennes modifications non synchronisées sur les dates réinitialisées seront ignorées. Les couettes restent locales. Chaque joueur peut aussi effacer une journée ou son journal dans ses réglages. Pour supprimer définitivement un profil social, ouvre Joueurs, choisis le profil, suspends-le puis confirme la suppression avec le pseudo. Cette action ne supprime pas les copies locales.

## Mise à jour depuis la V17.1

Déploie uniquement le contenu de cette archive sur le même projet Netlify, sans changer l’adresse ni le stockage. Le code privé est fourni séparément et doit rester hors du dépôt. La connexion admin par code remplace la connexion par mot de passe et double authentification. Les variables de connexion Supabase ne sont plus nécessaires pour ouvrir le tableau. Garde tes paramètres de stockage existants.

### Déploie sur le projet existant

Utilise un dépôt privé. Fais une sauvegarde protégée avant de modifier la production.

- Dépôt avec fichiers décompressés — mets le contenu du ZIP à la racine en gardant public, lib, netlify, tests et les fichiers de configuration ensemble. Vérifie que le fichier netlify.toml est à la racine. Commande de construction « npm test », dossier publié « public », fonctions « netlify/functions ». Netlify doit installer les dépendances avant les tests. Utilise Node 22 ou 24.
- Dépôt contenant uniquement PafStat.zip — si ton projet utilise déjà la commande unzip, renomme cette archive PafStat.zip et remplace celle du dépôt. Commande « unzip -o PafStat.zip && npm ci && npm test ». Règle manuellement les mêmes dossiers de publication et de fonctions, le fichier netlify.toml extrait pendant la construction arrive trop tard pour configurer cette étape.
- Un simple glisser-déposer de fichiers statiques ne déploie pas le serveur.

Après déploiement, vérifie la présence des fonctions social, admin et cleanup. Ferme les anciens onglets, rouvre l’adresse habituelle sans effacer les données du navigateur. Les joueurs utilisent la racine du site. Pour toi, ajoute /admin/ à l’adresse dans Safari.


### Première connexion

Sur https://jolly-stroopwafel-e3fd52.netlify.app/ ouvre les trois points, puis Administration. Tu peux aussi passer par Sauvegarde et récupération puis Administration. Le bouton est visible pour tous. Seul le code autorise la lecture et les modifications. L’accès serveur est limité à ce domaine et la vérification du code se fait dans la fonction admin. Le profil propriétaire est initialisé dans le stockage Netlify pafstat-admin à la première connexion réussie. Il est indépendant des joueurs.

Le code donne les pleins pouvoirs. Stocke-le dans un gestionnaire de mots de passe. Renouvelle-le depuis Réglages du tableau de bord, en conservant le nouveau code avant validation. Dès le renouvellement, le code du fichier devient inutilisable. Une seule session de 30 minutes est autorisée. Quitter la page ferme la session locale. Utilise le bouton Déconnexion pour terminer. Si la connexion réseau est coupée, le jeton serveur expire après 30 minutes au plus tard. Le code joueur conserve sa fonction de récupération du journal synchronisé et ne peut pas ouvrir l’administration.

Si tu perds le code, la récupération exige une intervention par le propriétaire de l’hébergement et la mise en place d’une nouvelle empreinte. Ne supprime pas le stockage. Évite de réactiver les anciens déploiements utilisant la connexion V17. Si le domaine change, mettre à jour l’origine autorisée dans netlify/functions/admin.mjs.

## Ce que les chiffres représentent

- Inscrits et inscriptions concernent les profils synchronisés encore présents. Un joueur peut avoir plusieurs profils. La date d’inscription antérieure est conservée si disponible. Les visites passées ne sont pas reconstituées.
- Le suivi est facultatif et désactivé par défaut. Les heures et temps sont estimés côté serveur. Un signal est envoyé environ toutes les 30 secondes si le joueur interagit. La mise en arrière-plan ou une minute sans interaction déclenche une pause. Une perte réseau, plusieurs onglets ou une fermeture brutale peuvent affecter l’estimation. « En ligne » signifie un signal récent de moins de 90 secondes sans pause. Les sessions sont séparées à minuit à Paris, après une pause ou après 90 secondes sans signal.
- La vue d’ensemble est actualisée chaque minute quand elle est visible. Le bouton de rafraîchissement fonctionne aussi à la demande. Les filtres portent sur 7, 30 ou 90 jours, aujourd’hui inclus. Pour le retour à J+30, choisis 90 jours. Les taux portent sur les participants ayant accepté dès leur inscription et ayant atteint la date mesurée.
- Les mesures sont limitées à 90 jours et purgées chaque jour hors maintenance, ainsi qu’au prochain usage. Un retrait supprime les mesures en ligne. L’historique des actions administratives est limité à 100 entrées sur 90 jours. Les totaux d’actions sociales nécessitent 10 participants actifs. Aucun message, score intime, détail du journal, portrait ou code de récupération n’est renvoyé par la fonction admin.
- Une annonce est visible à la prochaine synchronisation et dans les notifications. Fermer les inscriptions laisse les profils existants fonctionner. La suspension bloque les opérations sociales du profil, sauf suppression et retrait du suivi. Elle ne bloque pas l’usage local ou la création d’un autre profil. La suppression nécessite une suspension et la saisie du pseudo. Elle supprime le profil serveur, ses relations et ses conversations, pas les copies locales.
- Le journal local, les photos originales, les heures des événements intimes et le sport restent sur l’appareil. Comme dans la V16.1, le mode social synchronise les totaux de pafs par jour, les messages et, si activé, le portrait. Les amis et les membres d’une même ligue ont accès au calendrier de pafs. Les messages ne sont pas chiffrés de bout en bout. L’accès direct à l’hébergement et à la base reste privilégié. Avant ouverture au public, prévoir une revue de confidentialité, des mentions adaptées, un contact pour les droits des personnes et une revue de sécurité.

## Facultatif · Transférer les profils vers PostgreSQL

Cette étape est indépendante de la connexion admin. Reste sur Netlify si tu souhaites seulement activer ton tableau de bord. Pour une migration, conserve une sauvegarde protégée et préviens les joueurs de l’interruption.

1. Vérifie le nombre de profils dans l’admin. Le transfert exige au moins un profil existant. Dans le projet Supabase dédié, exécute installation.sql depuis SQL Editor. La table doit être vide. Elle est réservée au serveur.
2. Sur Netlify, ajoute SUPABASE_SECRET_KEY avec la clé serveur sb_secret_… dans les secrets des fonctions de production uniquement. Ajoute PAF_STORAGE avec la valeur migration. Redéploie et attends la fin des écritures précédentes. Les sauvegardes et changements en ligne seront suspendus. Évite les anciens déploiements accessibles en parallèle.
3. Connecte-toi sur /admin/ et choisis « Copier les profils vers Supabase ». L’action vérifie le nombre de profils, insère sans écraser et compare la copie au document source. Attends la confirmation de vérification. Si la copie échoue, ne bascule pas. Rétablis PAF_STORAGE à netlify et redéploie, puis diagnostique la copie avant toute nouvelle tentative.
4. Après vérification seulement, fixe PAF_STORAGE à supabase et redéploie. Vérifie l’accès avec un profil test, les comptes et les ligues. Une fois de nouvelles données écrites, ne rebascule jamais simplement sur l’ancienne copie. Elle ne reçoit plus les écritures. Protège-la et prévois sa suppression conformément à ta durée de sauvegarde. Les retraits et suppressions ne se propagent pas automatiquement à une ancienne copie.
5. Les deux modes conservent un document commun avec contrôle de révision. La limite applicative est de 500 profils, sans garantie de capacité. Pour une utilisation intensive, normaliser les tables et tester la charge avant d’augmenter cette limite.

## Vérification locale

Node 22 ou 24. Exécuter npm ci puis npm test. npm run dev démarre une simulation sur http://127.0.0.1:8053 avec stockage en mémoire, distinct de la production. Ne publie jamais le serveur de test.
