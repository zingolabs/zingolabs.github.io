---
question: "Is a swap private?"
---

Partly. The ZEC you send travels over the Nym network, like any Zingo payment. But the swap requests, such as getting quotes and following the swap, go straight to SwapKit and the provider over the normal internet. So they see your IP address, the amounts and the addresses, and could link swaps made from the same connection, even though Zingo uses a new address for every swap. The other coin's network may be public too: Bitcoin and Maya, for example, keep public records.

Depending on the route, ZEC you buy lands on a new shielded address, or on a new transparent address that you then shield with one tap.
