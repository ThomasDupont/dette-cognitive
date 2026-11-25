---
clicks: 6
---

## <span class="accent">Dette cognitive => dette technique</span>

Exemple de ticket de bug :<br>
Des clients se plaignent de latence dans l'appel XXX pour récupérer YYY.

<p v-click="1" class="conversation-line agent-prompt">
  <strong>Prompt CODEX / Claude :</strong>
  <i class="typing">Trouve les causes de ce problème de performance dans le code</i>
</p>

<p v-click="2" class="conversation-line agent-prompt">
  <strong>Réponse : </strong>
  <span class="typing">Dans le fichier <code>my-awesome-utils.ts:80</code>, il y a une complexité de O(n × m).</span>
</p>

````md magic-move {at:1}
```ts {hide|hide|hide|all|all}
const hasBlockedItem = (items: CartItem[], blockedIds: string[]) =>
  items.some(item => blockedIds.includes(item.id));
```

```ts
const blockedIds = new Set(blockedItemIds);
const hasBlockedItem = cartItems.some(item =>
  blockedIds.has(item.id)
);
```
````

<p v-click="4" class="conversation-line agent-prompt">
  <strong>Prompt : </strong>
  <i class="typing">Résous ce problème pour baisser la complexité.</i>
</p>

<p v-click="6" class="conversation-line commit-line">Puis <code>git commit</code> && <code>git push</code></p>

<style>
.conversation-line {
  margin: 0.75rem 0;
}

.agent-prompt .typing {
  display: inline-block;
  overflow: hidden;
  vertical-align: bottom;
  white-space: nowrap;
  width: 0;
}

.agent-prompt.slidev-vclick-current .typing,
.agent-prompt.slidev-vclick-prior .typing {
  animation: expression-typing 1.6s steps(58, end) forwards;
}

@keyframes expression-typing {
  from { width: 0; }
  to { width: 58ch; }
}

.commit-line {
  color: var(--muted);
  font-size: 0.9rem;
}

/* Les plages « hide » de Magic Move rendent les tokens inactifs ;
   elles ne cachent pas le composant. */
:deep(.slidev-code-magic-move:has(.slidev-code-dishonored)) {
  opacity: 0;
  pointer-events: none;
}
</style>

<!--
Intention — Illustrer une conversation plausible qui résout le coût local mais peut s’arrêter avant de récupérer l’intention.

[click:1] Afficher le prompt à l’agent. Le texte se révèle progressivement.

[click:2] Afficher sa réponse et la localisation de la complexité.

[click:3] Afficher l’expression initiale. Elle est volontairement masquée avant cette étape.

[click:4] Afficher le second prompt, sans encore modifier le code.

[click:5] Déclencher Magic Move : l’expression devient une recherche via Set.

[click:6] Afficher « Puis git commit && git push » et marquer le risque d’une validation trop locale.

Transition — Revenir sur ce que l’optimisation a réellement résolu.
-->
