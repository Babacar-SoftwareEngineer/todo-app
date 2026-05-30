# 📝 Application Todo List (Vanilla JS)

Une application de gestion de tâches (Todo List) moderne, rapide et responsive, conçue avec du code **JavaScript pur (Vanilla JS)**, du **HTML5** sémantique et du **CSS3** personnalisé.

Ce projet met en pratique des concepts clés de développement web tels que la manipulation dynamique du DOM, la gestion de l'état (State Management) et la persistance des données côté client.

---

## ✨ Fonctionnalités

* **Ajout de tâches** : Saisissez une tâche et ajoutez-la en cliquant sur le bouton ou simplement en appuyant sur la touche `Entrée` de votre clavier.
* **Gestion du statut** : Cliquez sur une tâche pour basculer son état entre *En cours* et *Terminée* (effet visuel barré et changement de couleur).
* **Suppression de tâches** : Supprimez une tâche instantanément en cliquant sur la croix rouge `×` (avec gestion de la propagation d'événements).
* **Persistance des données** : Grâce à l'intégration du `LocalStorage`, vos tâches sont sauvegardées automatiquement et conservées même si vous fermez l'onglet ou rechargez la page.
* **Interface premium & responsive** : Un design moderne avec des dégradés harmonieux, des ombres douces, des micro-animations au survol et une mise en page fluide adaptée aux mobiles.

---

## 🛠️ Stack Technique

* **HTML5** : Structure sémantique de la page.
* **CSS3** : Styles personnalisés (flexbox, transitions douces, dégradés linéaires, positionnement absolu/relatif).
* **JavaScript (ES6+)** : Logique applicative, gestion dynamique du DOM, événements et stockage local.

---

## 📂 Structure des Fichiers

```text
TODO app/
├── index.html   # Structure et éléments de l'interface utilisateur
├── styles.css   # Styles, animations et responsive design
├── script.js    # Logique JavaScript (Modèle de données, LocalStorage, Événements)
└── README.md    # Documentation du projet
```

---

## 🧠 Concepts JavaScript mis en œuvre

Ce projet a servi de support d'apprentissage pour maîtriser plusieurs notions indispensables en JavaScript :

1. **Approche orientée données (Data-Driven)** : L'interface utilisateur (le DOM) est synchronisée automatiquement en fonction d'une unique source de vérité : le tableau d'objets `taches`.
2. **Gestion du LocalStorage** : Utilisation de `localStorage.setItem` et `localStorage.getItem` combinés à `JSON.stringify` et `JSON.parse` pour sérialiser/désérialiser les objets complexes.
3. **Événements et Event Bubbling** : Utilisation de `event.stopPropagation()` pour éviter que le clic de suppression (sur le bouton enfant) ne déclenche l'événement d'activation de la tâche (sur l'élément parent `<li>`).
4. **Méthodes de tableaux modernes** : Utilisation de `.forEach()` pour le parcours des données et de `.filter()` pour l'exclusion propre d'éléments lors de la suppression.

---

## 🚀 Installation et Utilisation

Aucun outil de build ou serveur complexe n'est requis. Pour lancer l'application :

1. Clonez ou téléchargez ce dossier sur votre machine.
2. Double-cliquez sur le fichier `index.html` pour l'ouvrir directement dans votre navigateur web préféré.
3. Commencez à organiser votre journée !
