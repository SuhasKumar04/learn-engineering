import { getCollection } from 'astro:content';
import { tracks, type RoadmapNode } from './roadmap';

export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

export type Level = 'beginner' | 'intermediate' | 'advanced';

export interface LessonInfo {
	slug: string;
	title: string;
	description?: string;
	level?: Level;
	published: boolean;
	href?: string;
}

/** Published lessons keyed by slug (drafts hidden in production). */
export async function publishedLessons() {
	const docs = await getCollection('docs', (e) => e.data.topic && (import.meta.env.DEV || !e.data.draft));
	return new Map(docs.map((d) => [d.id, d]));
}

export async function resolveNode(node: RoadmapNode, published?: Awaited<ReturnType<typeof publishedLessons>>) {
	const map = published ?? (await publishedLessons());
	const lessons: LessonInfo[] = node.lessons.map((p) => {
		const doc = map.get(p.slug);
		return doc
			? { slug: p.slug, title: doc.data.title, description: doc.data.description, level: doc.data.level, published: true, href: url(`${p.slug}/`) }
			: { slug: p.slug, title: p.title, published: false };
	});
	return { ...node, lessons };
}

export async function resolveTracks() {
	const map = await publishedLessons();
	return Promise.all(
		tracks.map(async (t) => {
			const rows = await Promise.all(t.rows.map((r) => Promise.all(r.map((n) => resolveNode(n, map)))));
			const all = rows.flat().flatMap((n) => n.lessons);
			return { ...t, rows, all, publishedCount: all.filter((l) => l.published).length };
		}),
	);
}
