# Website khud update karne ki guide

GitHub par jo bhi save hota hai, Vercel usay khud 2-3 minute me live kar deta hai.

GitHub: https://github.com/srstudio420-byte/Sohaib-Website

## 1. Nayi image lagani ho

1. GitHub par `public` > `my-work` kholo, phir apna section:

| Folder | Website par kahan |
|---|---|
| `designing` | Designing |
| `videography` | Videography |
| `photography` | Photography |
| `motion-graphics` | Motion Graphics |
| `talking-head` | Talking Head |
| `ai-videos` | AI Videos |
| `fashion` | Fashion Designs |

2. Andar do folder hain (fashion me nahi):
   - `main` = front wala bara section, sab se achi work
   - `more` = neechy "Beyond the Visuals" ke tab
3. **Add file > Upload files**, images drag karo, phir **Commit changes**.

- Tarteeb naam se banti hai: `01.jpg`, `02.jpg`, `03.jpg`.
- Main me 16 cheezen aati hain. Nayi dalo gy to aakhri wali khud neechy tab me chali jaye gi.
- JPG, PNG ya WEBP dalo. Ek file 25 MB se choti ho (GitHub ki limit).

## 2. Nayi video lagani ho

Do files ek hi naam se dalo, warna video nahi aaye gi:

- `zain-jee-1.mp4`
- `zain-jee-1.jpg` (cover image, video ke hi size ki)

Video 10 MB se choti rakho to site tez rahe gi. File ka naam hi video ka label banta hai: `zain-jee-1` = "Zain Jee".

## 3. Kuch hatana ho

- `my-work` wali cheez: file kholo > upar **...** > **Delete file** > **Commit changes**.
- Purani cheez: neechy wali list me us ki poori line delete karo.
  - Designs: `src/data/designs.ts`
  - Photos: `src/data/photos.ts`
  - Videos: `src/data/videos.ts`
  - Fashion: `src/data/personal.ts` me `fashionDesigns`

## 4. Text badalna ho

File kholo > pencil icon > sirf `" "` ke andar ka text badlo > **Commit changes**.

| Kya | File |
|---|---|
| Naam, intro, WhatsApp, Instagram | `src/data/personal.ts` |
| Clients ke naam | `src/data/clients.ts` |
| Services | `src/data/offers.ts` |
| Journey (jobs) | `src/data/experience.ts` |

Naya client: `"Client Name",` ki nayi line. Quotes aur comma zaroori hain.

## 5. Kuch kharab ho jaye

Darna nahi: agar change me ghalti ho to Vercel usay live nahi karta, purani site chalti rehti hai.

Wapas jana ho to Vercel > project > **Deployments** > pehle wali sahi deployment > **...** > **Promote to Production** (ya **Instant Rollback**).
