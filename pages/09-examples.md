---
clicks: 2
---

## <span class="accent">Exemples</span>

<br><br>
```ts
const hasBlockedItem = (items: CartItem[], blockedIds: string[]) =>
  items.some(item => blockedIds.includes(item.id));
```

<div v-click="1">

MAIS

```sql
SELECT item_id
FROM blocked_items
WHERE deleted_at IS NULL
ORDER BY created_at DESC;
```

</div>

<p v-click="2">Pourquoi ?</p>
