# Stock Hold

Variant inventory is reserved at PaymentIntent creation inside a serializable transaction. Without this guard, two simultaneous checkouts for the last unit of a configuration could both succeed — each read would see available stock before either write commits.

The transaction performs:
1. `SELECT stock FROM ProductVariant WHERE id = ? FOR UPDATE`
2. Verify `stock >= quantity`, return 409 if not
3. `UPDATE ProductVariant SET stock = stock - quantity WHERE id = ?`
4. Create the `Order` and `OrderItem` records

All four steps commit atomically or roll back entirely.
