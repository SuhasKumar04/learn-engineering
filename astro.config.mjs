// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Project site on GitHub Pages: https://suhaskumar04.github.io/learn-engineering/
// If you move to a custom domain, change `site` and delete `base`.
export default defineConfig({
	site: 'https://suhaskumar04.github.io',
	base: '/learn-engineering',
	markdown: {
		remarkPlugins: [remarkMath],
		rehypePlugins: [rehypeKatex],
	},
	integrations: [
		starlight({
			title: 'Learn Engineering',
			description: 'Free, practical lessons on software engineering and machine learning.',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/SuhasKumar04/learn-engineering' },
			],
			editLink: {
				baseUrl: 'https://github.com/SuhasKumar04/learn-engineering/edit/main/',
			},
			lastUpdated: true,
			customCss: ['katex/dist/katex.min.css', './src/styles/custom.css'],
			components: {
				PageTitle: './src/components/PageTitle.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				ThemeSelect: './src/components/Empty.astro',
			},
			sidebar: [
				{
					label: 'Start here',
					items: [
						{ label: 'Roadmap', link: '/roadmap/' },
						{ label: 'All lessons', link: '/lessons/' },
						{ label: 'About', slug: 'about' },
					],
				},
				{
					label: 'ML Fundamentals',
					items: [{ autogenerate: { directory: 'ml-fundamentals' } }],
				},
			],
		}),
	],
});
