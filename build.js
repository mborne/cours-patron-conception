const fs = require('fs');
const path = require('path');
const { marpCli } = require('@marp-team/marp-cli');

/*
 * Le thème Marp "geodata-paris" est fourni par la dépendance @mborne/marp-themes
 * (voir marp.config.js).
 */

const SRC_DIR = path.resolve(__dirname, 'src/slides');
const PUBLIC_DIR = path.resolve(__dirname, 'public');

async function build() {
    console.log('rm -rf public...');
    fs.rmSync(PUBLIC_DIR, { recursive: true, force: true });

    console.log('src/slides/*.md -> public/*.html (marp)...');
    const status = await marpCli(['--config-file', path.resolve(__dirname, 'marp.config.js')]);
    if (status !== 0) {
        throw new Error(`marp a échoué (code ${status})`);
    }

    console.log('copie des ressources statiques (img, annexe)...');
    for (const dir of ['img', 'annexe']) {
        fs.cpSync(path.join(SRC_DIR, dir), path.join(PUBLIC_DIR, dir), { recursive: true });
    }

    console.log('copie des redirections (redirections/*.html -> public/*.html)...');
    fs.cpSync(path.join(SRC_DIR, 'redirections'), PUBLIC_DIR, { recursive: true });
}

build().catch((err) => {
    console.error(err);
    process.exit(1);
});
