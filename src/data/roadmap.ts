// The roadmap: topics (nodes), arranged in rows, top to bottom.
// Each topic lists lesson slugs (paths under src/content/docs, without .md).
// A lesson that doesn't exist yet is shown as "coming soon" using `title`.

export interface PlannedLesson {
	slug: string;
	title: string;
}

export interface RoadmapNode {
	id: string;
	title: string;
	lessons: PlannedLesson[];
}

export interface Track {
	id: string;
	title: string;
	blurb: string;
	icon: string;
	rows: RoadmapNode[][];
}

const ml = (slug: string, title: string): PlannedLesson => ({ slug: `ml-fundamentals/${slug}`, title });

export const tracks: Track[] = [
	{
		id: 'ml-fundamentals',
		title: 'ML Fundamentals',
		blurb: 'How machines learn from data, from linear regression to neural networks.',
		icon: '🧠',
		rows: [
			[
				{
					id: 'foundations',
					title: 'Foundations',
					lessons: [
						ml('what-is-machine-learning', 'What is machine learning?'),
						ml('data-features-labels', 'Data, features and labels'),
					],
				},
			],
			[{ id: 'linear-regression', title: 'Linear Regression', lessons: [ml('linear-regression', 'Linear regression')] }],
			[
				{ id: 'loss', title: 'Loss Functions', lessons: [ml('loss-functions', 'Loss functions')] },
				{ id: 'splits', title: 'Train / Test Splits', lessons: [ml('train-validation-test', 'Train, validation and test sets')] },
			],
			[
				{ id: 'gradient-descent', title: 'Gradient Descent', lessons: [ml('gradient-descent', 'Gradient descent')] },
				{ id: 'overfitting', title: 'Overfitting', lessons: [ml('overfitting-and-regularization', 'Overfitting and regularization')] },
			],
			[{ id: 'classification', title: 'Classification', lessons: [ml('logistic-regression', 'Logistic regression')] }],
			[
				{ id: 'evaluation', title: 'Evaluation Metrics', lessons: [ml('evaluating-classifiers', 'Precision, recall and ROC')] },
				{ id: 'trees', title: 'Decision Trees', lessons: [ml('decision-trees', 'Decision trees')] },
			],
			[
				{
					id: 'neural-networks',
					title: 'Neural Networks',
					lessons: [ml('neural-network-basics', 'Neural network basics'), ml('backpropagation', 'Backpropagation')],
				},
				{
					id: 'ensembles',
					title: 'Ensembles',
					lessons: [ml('random-forests', 'Random forests'), ml('gradient-boosting', 'Gradient boosting')],
				},
			],
		],
	},
];

export const comingSoon = [
	{ title: 'Software Engineering', blurb: 'Git, testing, APIs, databases and how real teams ship code.', icon: '🛠️' },
	{ title: 'System Design', blurb: 'Scaling, caching, queues and designing systems that hold up.', icon: '🏗️' },
];
