# VDM-Escape-Game
Projet de conception d'une base de donnees pour un escape game, avec un
seeder TypeScript pour creer le schema MySQL, inserer des donnees et generer
quelques statistiques.

## Objectif
Mettre en place une architecture de base de donnees pour VDM Escape Game afin
de gerer les reservations, salles, themes, employes, promotions, paiements,
et retours clients. Le document d'architecture couvre les besoins
fonctionnels, les entites, la normalisation, les index et la strategie de
production.

## Contenu du depot
- `Proposition_d_Architecture_de_Base_de_Donnees_pour_VDM_Escape_Game.pdf`
  (architecture et justification de la base)
- `vdmescapegameseeder/` (seeder TypeScript)
  - creation du schema MySQL (tables + contraintes)
  - insertion de reservations de test
  - requetes de statistiques

## Schema base de donnees (extrait)
Le seeder cree notamment les tables suivantes:
`feedback`, `room_statistics`, `statistics`, `theme`, `employeeAvailability`,
`establishment`, `employee`, `promotion_code`, `payment`, `promotion`, `room`,
`booking`, `player`, `schedule`, `room_pricing`.

## Execution du seeder
Prerequis: Node.js, npm, MySQL.

1) Configurer MySQL dans `vdmescapegameseeder/main.ts`:
   - host, user, password, database
   - attention: la base est supprimee et recreatee.
2) Lancer:

```bash
cd vdmescapegameseeder
npm install
npm start
```

Le script genere le schema, insere les donnees et execute des requetes de
statistiques.
