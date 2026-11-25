## <span class="accent">Exemples</span>

<br><br>
````md magic-move
```ts
Promise.race([
    promise,
    new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('timeout reached')), 1000)
    ),
]);
```

```ts
const TIME_TO_AVOID_HTTP_TIMEOUT_FOR_XXX_CALL = 1000
Promise.race([
    promise,
    new Promise<never>((_, reject) =>
        setTimeout(() => reject(new TimeoutError('some xxx call timeout reached')),
        TIME_TO_AVOID_HTTP_TIMEOUT_FOR_XXX_CALL)
    ),
]);
```
````
