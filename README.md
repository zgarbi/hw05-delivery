# hw05-delivery

Delivery fee calculator written in JavaScript (`delivery.js`).

**Rules:** Free delivery for members or orders of 100 GEL and above; otherwise 4 GEL base fee + 0.7 GEL per km.

## Terminal Output

```
student@students-MacBook-Pro hw05-delivery % node delivery.js
For a 97 GEL order over 24 km (member: false), delivery fee is 20.799999999999997 GEL, making the final total 117.8 GEL.
student@students-MacBook-Pro hw05-delivery % node delivery.js
For a 42 GEL order over 6 km (member: false), delivery fee is 8.2 GEL, making the final total 50.2 GEL.
student@students-MacBook-Pro hw05-delivery % node delivery.js
For a 102 GEL order over 6 km (member: true), free delivery applied, making the final total 102 GEL.
student@students-MacBook-Pro hw05-delivery % node delivery.js
For a 102 GEL order over 6 km (member: false), free delivery applied, making the final total 102 GEL.
```

## Test Cases

| Case | Input (`orderTotal`, `distanceKm`, `isMember`) | Output |
| :--- | :--- | :--- |
| **1. Under-threshold order far away** | `97`, `24`, `false` | `For a 97 GEL order over 24 km (member: false), delivery fee is 20.799999999999997 GEL, making the final total 117.8 GEL.` |
| **2. Small order (non-member)** | `42`, `6`, `false` | `For a 42 GEL order over 6 km (member: false), delivery fee is 8.2 GEL, making the final total 50.2 GEL.` |
| **3. Member** | `102`, `6`, `true` | `For a 102 GEL order over 6 km (member: true), free delivery applied, making the final total 102 GEL.` |
| **4. Large order (non-member)** | `102`, `6`, `false` | `For a 102 GEL order over 6 km (member: false), free delivery applied, making the final total 102 GEL.` |

## Error Encountered & Fix

* **Error type:** `TypeError: Assignment to constant variable.` (ასევე შეგხვდა JavaScript-ის floating-point უზუსტობა: `4 + 24 * 0.7` გამოვიდა `20.799999999999997`).
* **Cause:** `deliveryFee` თავიდან `const`-ით იყო გამოცხადებული და `if / else` ბლოკში მისი შეცვლა შეუძლებელი იყო.
* **Fix:** `const deliveryFee` შევცვალე `let deliveryFee`-ით.
