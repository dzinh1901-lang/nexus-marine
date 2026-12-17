#!/usr/bin/env bash
# Run on an authenticated machine with GitHub access. Read-only upstream clone.
set -euo pipefail
repo=https://github.com/dzinh1901-lang/meridian-yacht-atelier.git
expected=cf0d581764d327009ba9d958eca93b75c4a08ac0
dest=${1:?Supply a new empty/nonexistent upstream workspace path}
[[ ! -e "$dest" ]] || { echo 'Choose a new path; refusing to alter existing files.' >&2; exit 1; }
git clone --single-branch "$repo" "$dest"
git -C "$dest" remote set-url --push origin DISABLED_READ_ONLY_UPSTREAM
branch=$(git -C "$dest" symbolic-ref --short HEAD)
head=$(git -C "$dest" rev-parse HEAD)
printf 'Actual cloned default branch: %s\nActual cloned HEAD: %s\n' "$branch" "$head"
[[ "$branch" == main && "$head" == "$expected" ]] || { echo 'Upstream has changed; re-inspect and remap before advancing the candidate.' >&2; exit 2; }
while read -r sha path; do
  got=$(git -C "$dest" rev-parse "HEAD:client/src/$path")
  [[ "$got" == "$sha" ]] || { printf 'Blob mismatch: %s\n' "$path" >&2; exit 3; }
done <<'BLOBS'
032e3e6166e518bc3c34db098510e98ee1456193 pages/Home.tsx
5a5550719f5e437f4cca579076277a7d413071b8 components/Navigation.tsx
4c366c44c2ca38b456af3f83a9252533b0d3ece4 lib/dialogFocus.ts
df1e78adf7266ab30d04182449ee8ac40bf6c4ec components/sections/HeroSection.tsx
5c3fc5a08d661e96f9e960546d708184bd0a34a4 components/sections/ProjectsSection.tsx
84467681fff863c37ebf42c21deaf9c0d1fc358a components/sections/StudioSection.tsx
1c25c4d12ad24e660172d7a40c4babdc6b946228 components/sections/PhilosophySection.tsx
87c6595a2249a478498a2c237f93ce8f305e14c0 components/sections/ProcessSection.tsx
7812bf903a7cdceb14b22f4abe91eee60d06c700 components/sections/DeferredContactSection.tsx
e257fa898ff93e22576020fed250c2785ac84271 components/Footer.tsx
9339e9ae605fd67bca218b6ca2893161490255f0 styles/app-design.css
d117ebd8a2432f527fd01f68c593a039ea5bd736 components/public/public-pages.css
95655ff4a79d82add64207d0651be7922ebb1d44 index.css
BLOBS
printf 'Verified all mapped public-source blobs. Upstream push URL disabled locally.\n'
