---
clicks: 4
---

## <span class="accent">Dette cognitive</span>

<br>
<span v-click="1">Explosion du nombre de merge requests et de leur taille</span>

<br><br>
<span v-click="2">Augmentation des corrections rapides sans recherche de causes racines</span>

<br><br>
<span v-click="3">Ajout de morceaux de code illisibles</span>

<div v-click="4" class="definition-code">

```ts
const d = (await Promise.all(
  xs.map(async x =>
    ((await api.get(x.id))?.data?.enabled &&
      (await db.find(x.ref))?.status === "ACTIVE")
      ? x
      : null
  )
)).filter(Boolean);
```

</div>

<style>
.definition-code pre,
.definition-code pre code {
  font-size: 0.75rem !important;
  line-height: 1.35 !important;
}
</style>
