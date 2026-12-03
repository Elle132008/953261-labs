# 953261 Lab 3 — Kad Café Online Menu (fetch + DOM)

| | |
|---|---|
| **Name** | Naw Eh Blute Phaw Tal Nal |
| **Nickname** | Elle |
| **Student ID** | 692115510 |
| **Section** | 701 |

## How to run

```bash
cd lab03
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # Part D — open http://localhost:3000   (stop with Ctrl + C)
npm run slow     # the API waits 2 s → you should see "Loading menu…"
npm run broken   # the API returns 500 → you should see your error message
```

## Screenshot

_Add a screenshot of your page with the weather line: save it as `screenshot.png` in lab03 and it shows here._

![My Kad Café page](Screenshot.png)

## What I learned today

I learned that fetch() needs await twice because the first await waits for the server response, and the second await waits for the response body to be converted into JSON. While the page is waiting for the menu, it displays a loading message. If the request fails, the catch block handles the error and displays an error message instead of crashing the page.



## AI-use statement

I used ChatGPT as an AI tool to help me understand the lab concepts, explain the code step by step, identify and fix errors, and test my implementation. I reviewed and ran the code to check that it worked.