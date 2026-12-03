const bandcampReleases = document.querySelector('.bandcamp-releases');
const bundledPlayers = new Map(Array.from(bandcampReleases.querySelectorAll('li'), item => [
    new URL(item.querySelector('a').href).pathname,
    item.querySelector('iframe')?.src
]));

async function loadBandcampReleases() {
    // Read the refreshed data independently of the GitHub Pages deployment.
    const catalogUrl = 'https://raw.githubusercontent.com/justin-krecker/kcsc.github.io/main/data/bandcamp-releases.json';
    try {
        const response = await fetch(catalogUrl);
        if (!response.ok) return;
        const releases = await response.json();
        if (!Array.isArray(releases) || !releases.length) return;

        const items = document.createDocumentFragment();
        for (const release of releases) {
            if (typeof release?.title !== 'string' || !release.title.trim()
                || typeof release.path !== 'string' || !/^\/(album|track)\/[a-zA-Z0-9-]+$/.test(release.path)
                || (release.artwork !== null && !/^https:\/\/f[0-9]+\.bcbits\.com\/img\/a[0-9]+_[0-9]+\.(jpg|png)$/.test(release.artwork))) return;
            const item = document.createElement('li');
            const link = document.createElement('a');
            link.href = `https://kcsynthesizercollective.bandcamp.com${release.path}`;
            if (release.artwork) {
                const artwork = document.createElement('img');
                artwork.src = release.artwork;
                artwork.alt = '';
                artwork.width = 80;
                artwork.height = 80;
                artwork.loading = 'lazy';
                link.append(artwork);
            }
            link.append(release.title);
            item.append(link);
            const type = release.path.split('/')[1];
            const playerUrl = typeof release.bandcampId === 'string' && /^[0-9]+$/.test(release.bandcampId)
                ? `https://bandcamp.com/EmbeddedPlayer/${type}=${release.bandcampId}/size=small/bgcol=333333/linkcol=ffdc24/transparent=true/`
                : bundledPlayers.get(release.path);
            if (playerUrl) {
                const player = document.createElement('iframe');
                player.src = playerUrl;
                player.title = `Play ${release.title} on Bandcamp`;
                player.loading = 'lazy';
                item.append(player);
            }
            items.append(item);
        }
        bandcampReleases.replaceChildren(items);
    } catch {
        // Keep the release links already in the page if the catalog is unavailable.
    }
}

loadBandcampReleases();
