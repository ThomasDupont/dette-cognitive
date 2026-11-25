---
clicks: 1
---

## <span class="accent">Dette cognitive</span>
Accumulation de complexité qui augmente l’effort nécessaire pour comprendre, modifier ou faire évoluer un système.

<img src="../images/example-dette-cognitive.png" alt="Illustration de la dette cognitive" style="width: auto; max-height: 90px; margin-top: 1rem;" />

<br>
<div v-click="1">

## <span class="accent">Dette d’intention</span>
Perte progressive du pourquoi derrière le code : les choix restent visibles, mais leur intention, leurs contraintes et leurs arbitrages disparaissent.

<div class="definition-code">

```ts
Promise.race([
    promise,
    new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('timeout reached')), 1000)
    ),
]);
```

</div>

</div>

<style>
.definition-code pre,
.definition-code pre code {
  font-size: 0.75rem !important;
  line-height: 1.35 !important;
}
</style>
