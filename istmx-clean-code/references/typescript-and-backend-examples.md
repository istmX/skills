# Clean Backend Code Examples (`@istmx/skills`)

## 1. Thin Controller + Validated Boundary + Pure Use Case

### Bad (Spaghetti: validation, ORM, business rules, and HTTP mixed together)
```ts
export async function createOrder(req: any, res: any) {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.body.userId } });
    if (!user) return res.status(404).json({ error: 'Not found' });
    let total = 0;
    for (const item of req.body.items) {
      total += item.price * item.qty;
    }
    if (total <= 0) return res.status(400).json({ error: 'Invalid' });
    const order = await prisma.order.create({ data: { userId: user.id, total } });
    return res.json(order);
  } catch (e) {
    return res.status(500).json({ error: 'Failed' });
  }
}
```

### Good (Boundary schema, thin handler, pure domain calculation, port interface)
```ts
import { z } from 'zod';

const CreateOrderSchema = z.object({
  userId: z.string().uuid(),
  items: z.array(z.object({
    sku: z.string().min(1),
    unitPriceCents: z.number().int().positive(),
    qty: z.number().int().positive(),
  })).min(1),
});

export interface OrderRepo {
  create(input: { userId: string; totalCents: number }): Promise<{ id: string }>;
}

export function calculateOrderTotalCents(
  items: ReadonlyArray<{ unitPriceCents: number; qty: number }>
): number {
  return items.reduce((sum, item) => sum + item.unitPriceCents * item.qty, 0);
}

export async function placeOrder(
  repo: OrderRepo,
  input: z.infer<typeof CreateOrderSchema>
): Promise<{ ok: true; orderId: string } | { ok: false; code: 'EMPTY_ORDER' }> {
  const totalCents = calculateOrderTotalCents(input.items);
  if (totalCents <= 0) return { ok: false, code: 'EMPTY_ORDER' };
  const { id } = await repo.create({ userId: input.userId, totalCents });
  return { ok: true, orderId: id };
}
```

## 2. Guard Clauses Over Deep Nesting

### Bad
```ts
function processRefund(payment: Payment | null) {
  if (payment) {
    if (payment.status === 'CAPTURED') {
      if (payment.amountCents > 0) {
        return issueRefund(payment);
      }
    }
  }
  throw new Error('Cannot refund');
}
```

### Good
```ts
function processRefund(payment: Payment | null): RefundResult {
  if (!payment) throw new DomainError('PAYMENT_NOT_FOUND');
  if (payment.status !== 'CAPTURED') throw new DomainError('PAYMENT_NOT_CAPTURED');
  if (payment.amountCents <= 0) throw new DomainError('INVALID_AMOUNT');
  return issueRefund(payment);
}
```
