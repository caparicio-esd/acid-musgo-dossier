// @ts-check
import { defineConfig } from 'astro/config';

const githubRepo = process.env.GITHUB_REPOSITORY ?? '';
const [owner = '', repo = ''] = githubRepo.split('/');
const isUserSite = Boolean(owner && repo && repo.toLowerCase() === `${owner.toLowerCase()}.github.io`);

const site =
	process.env.SITE_URL ||
	(owner ? `https://${owner}.github.io` : undefined);

const rawBase =
	process.env.BASE_PATH !== undefined
		? process.env.BASE_PATH
		: repo && !isUserSite
			? `/${repo}`
			: '/';

const base = rawBase === '' ? '/' : rawBase;

// https://astro.build/config
export default defineConfig({
	output: 'static',
	site,
	base,
});
