# esncard

_API wrapper for Erasmus Student Network's ESNcard verification service_

## Usage

```ts
import { esncard } from "esncard";

const carddata = await esncard("21914xxxxx");
console.log(carddata);

// {
//  code: '21914xxxxx,
//  expirationDate: 2025-12-01T00:00:00.000Z,
//  status: 'active',
//  sectionCode: 'GR-KOZA-TEI',
//  activationDate: 2024-12-01T00:00:00.000Z
// }
```
