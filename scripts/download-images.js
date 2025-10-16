const fs = require('fs');
const path = require('path');
const https = require('https');

const files = [
	{ url: 'https://imgmedia.lbb.in/media/2024/01/65b74d6eb2505e5a932a72d7_1706511726792.jpg', path: 'public/images/wines/red/sula_rasa.jpg' },
	{ url: 'https://thewinecellar.in/wp-content/uploads/2021/05/INW8-Grover-La-Reseve-Red-1.jpg', path: 'public/images/wines/red/grover_la_reserve.jpg' },
	{ url: 'https://www.liquorprice.info/wp-content/uploads/2020/05/FRATELLI-WINES-SETTE.jpg', path: 'public/images/wines/red/fratelli_sette.jpg' },
	{ url: 'https://www.winepalacegoa.com/wp-content/uploads/2023/04/Sula_sauvignon-blanc-1.png', path: 'public/images/wines/white/sula_sauvignon_blanc.jpg' },
	{ url: 'https://www.thehappyhigh.com/uploads/3/9/0/4/39046133/436673.jpg?187', path: 'public/images/wines/white/grover_sauvignon.jpg' },
	{ url: 'https://www.livcheers.com/static/content/images/liquor/LCIN03171.webp', path: 'public/images/wines/white/fratelli_chenin.jpg' },
	{ url: 'https://tse4.mm.bing.net/th/id/OIP.D1rDoxG0QVgamq44VlDMEAHaHa?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3', path: 'public/images/wines/rose/sula_brut.jpg' },
	{ url: 'https://thewinelist.shop/1565-thickbox_default/chandon-brut.jpg', path: 'public/images/wines/rose/chandon_brut.jpg' },
	{ url: 'https://static.livcheers.com/static/content/images/liquor/LCIN04581.webp', path: 'public/images/wines/rose/sula_zinfandel_rose.jpg' },
	{ url: 'https://gooddropwine.com/wp-content/uploads/2021/07/Rio-Strong-Extra-Dry-1000-x-1000-bottle-shot.png', path: 'public/images/wines/red/rio_strong.jpg' },
];

async function download(url, destPath) {
	await fs.promises.mkdir(path.dirname(destPath), { recursive: true });
	return new Promise((resolve, reject) => {
		const file = fs.createWriteStream(destPath);
        https.get(url, (response) => {
            if (response.statusCode !== 200) {
                file.close();
                fs.unlink(destPath, () => {});
                return reject(new Error(`Failed ${url} -> ${response.statusCode}`));
            }
			response.pipe(file);
			file.on('finish', () => file.close(resolve));
		}).on('error', (err) => {
			file.close();
			fs.unlink(destPath, () => {});
			reject(err);
		});
	});
}

(async function run(){
	for (const f of files) {
		try {
			await download(f.url, path.join(process.cwd(), f.path));
			console.log('Downloaded', f.path);
		} catch (e) {
            console.error('Failed', f.path, e.message);
            try {
                const placeholder = path.join(process.cwd(), 'public', 'images', 'placeholder.svg');
                await fs.promises.mkdir(path.dirname(path.join(process.cwd(), f.path)), { recursive: true });
                await fs.promises.copyFile(placeholder, path.join(process.cwd(), f.path));
                console.log('Fallback placeholder copied to', f.path);
            } catch (copyErr) {
                console.error('Failed to copy placeholder for', f.path, copyErr.message);
            }
		}
	}
	console.log('Done.');
})();


