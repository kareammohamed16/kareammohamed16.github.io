# media/

The six source videos are **not** stored on this branch (they are ~90 MB).
They live on the `main` branch under `media/` and are the exact files this site
was built from. Copy them here before building:

| file | bytes | md5 |
|---|---|---|
| gym.mp4 | 19011453 | aeebcb594b601f396657e5319a3750e2 |
| bakery-front.mp4 | 19236417 | 075f0fb12163c2d0743720774cc959bb |
| bakery-shop.mp4 | 13984938 | 6e8c39479e9a7947acd63cd2b04452cd |
| sweets-shop.mp4 | 9204924 | dc691a51ada8cf2ff1ab592161d6f009 |
| sweets-counter.mp4 | 13382969 | 235da4f7c3e764a8f8f3f7b7791d0095 |
| bakery-counter.mp4 | 17866317 | a73e56fc75eec5ffd2833812e2ab2a6a |

One-liner from the repo root (main checked out):

    git checkout main -- media && cp media/*.mp4 public/media/
