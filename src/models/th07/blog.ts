import { useEffect, useState } from 'react';
import type { TH07 } from './typing';

const defaultTags: TH07.Tag[] = [
	{ id: '1', name: 'React' },
	{ id: '2', name: 'TypeScript' },
	{ id: '3', name: 'Frontend' },
	{ id: '4', name: 'Tips' },
];

const defaultAuthor: TH07.Author = {
	name: 'Dương Việt Anh',
	avatar: 'https://ui-avatars.com/api/?name=Duong+Viet+Anh&background=0D8ABC&color=fff&size=128',
	bio: 'Một kỹ sư phần mềm đam mê công nghệ và chia sẻ kiến thức cộng đồng.',
	skills: ['React', 'TypeScript', 'Node.js', 'UI/UX Design', 'System Architecture'],
	socialLinks: {
		facebook: 'https://www.facebook.com/duong.vietanht.1508',
		github: 'https://github.com/vanhduong1508',
		linkedin: 'https://linkedin.comwww.linkedin.com/in/dương-việt-anh-ba0877353',
		twitter: 'https://twitter.com',
	},
};

const defaultPosts: TH07.Post[] = [
	{
		id: '1',
		title: 'Làm chủ React Hooks trong 15 phút',
		slug: 'mastering-react-hooks',
		summary: 'Tìm hiểu cách sử dụng useEffect, useMemo và useCallback một cách hiệu quả nhất.',
		content:
			'# React Hooks\n\nReact Hooks đã thay đổi hoàn toàn cách chúng ta viết component...\n\n### 1. useEffect\nDùng để xử lý side effects.\n\n### 2. useMemo\nGiúp tối ưu hóa hiệu năng bằng cách ghi nhớ kết quả tính toán.',
		thumbnail: 'https://picsum.photos/seed/react/800/450',
		tags: ['React', 'Frontend'],
		status: 'Published',
		author: 'Dương Việt Anh',
		viewCount: 154,
		createdAt: '2026-04-10T10:00:00Z',
	},
	{
		id: '2',
		title: 'TypeScript Tip: Sử dụng Utility Types',
		slug: 'typescript-utility-types',
		summary: 'Tiết kiệm thời gian và viết code sạch hơn với Pick, Omit và Partial.',
		content:
			'# TypeScript Utilities\n\nTypeScript cung cấp nhiều utility types cực kỳ mạnh mẽ...\n\n- `Partial<T>`: Làm cho mọi property thành optional.\n- `Omit<T, K>`: Xóa bỏ một vài property khỏi type.',
		thumbnail: 'https://picsum.photos/seed/ts/800/450',
		tags: ['TypeScript', 'Tips'],
		status: 'Published',
		author: 'Dương Việt Anh',
		viewCount: 92,
		createdAt: '2026-04-12T09:30:00Z',
	},
	{
		id: '3',
		title: 'Tối ưu hiệu suất cho ứng dụng Web',
		slug: 'web-performance-optimization',
		summary: 'Làm thế đạt điểm 100 Lighthouse? Hãy cùng tìm hiểu các kỹ thuật tối ưu ảnh và bundle.',
		content:
			'# Web Performance\n\nTốc độ trang web là yếu tố sống còn của trải nghiệm người dùng.\n\n1. Lazy loading ảnh\n2. Code splitting\n3. Caching chiến lược',
		thumbnail: 'https://picsum.photos/seed/perf/800/450',
		tags: ['Frontend', 'Tips'],
		status: 'Published',
		author: 'Dương Việt Anh',
		viewCount: 205,
		createdAt: '2026-04-15T14:20:00Z',
	},
	{
		id: '4',
		title: 'Xây dựng Design System đơn giản',
		slug: 'simple-design-system',
		summary: 'Cách tạo ra một bộ UI kit nhất quán cho team của bạn mà không tốn quá nhiều công sức.',
		content:
			'# Design System\n\nTính nhất quán là chìa khóa của một sản phẩm chất lượng...\n\nSử dụng các biến CSS (Custom Properties) để quản lý màu sắc và spacing.',
		thumbnail: 'https://picsum.photos/seed/design/800/450',
		tags: ['Frontend'],
		status: 'Published',
		author: 'Dương Việt Anh',
		viewCount: 45,
		createdAt: '2026-04-18T08:00:00Z',
	},
	{
		id: '5',
		title: 'Lộ trình trở thành Frontend Developer 2026',
		slug: 'frontend-roadmap-2026',
		summary: 'Những công nghệ nào đáng học nhất trong năm nay? AI đã thay đổi cuộc chơi như thế nào?',
		content:
			'# Roadmap 2026\n\nNgành lập trình frontend đang thay đổi nhanh hơn bao giờ hết...\n\n- Next.js & Server Components\n- Tailwind CSS (vẫn cực hot)\n- AI-driven development tools',
		thumbnail: 'https://picsum.photos/seed/roadmap/800/450',
		tags: ['Frontend', 'Tips'],
		status: 'Published',
		author: 'Dương Việt Anh',
		viewCount: 312,
		createdAt: '2026-04-20T16:45:00Z',
	},
];

export default function useBlogModel() {
	const [posts, setPosts] = useState<TH07.Post[]>(() => {
		const stored = localStorage.getItem('th07_posts_v3');
		return stored ? JSON.parse(stored) : defaultPosts;
	});

	const [tags, setTags] = useState<TH07.Tag[]>(() => {
		const stored = localStorage.getItem('th07_tags_v3');
		return stored ? JSON.parse(stored) : defaultTags;
	});

	const [author] = useState<TH07.Author>(defaultAuthor);

	useEffect(() => {
		localStorage.setItem('th07_posts_v3', JSON.stringify(posts));
	}, [posts]);

	useEffect(() => {
		localStorage.setItem('th07_tags_v3', JSON.stringify(tags));
	}, [tags]);

	const addPost = (post: Omit<TH07.Post, 'id' | 'viewCount' | 'createdAt'>) => {
		const newPost: TH07.Post = {
			...post,
			id: Date.now().toString(),
			viewCount: 0,
			createdAt: new Date().toISOString(),
		};
		setPosts([newPost, ...posts]);
	};

	const updatePost = (id: string, payload: Partial<TH07.Post>) => {
		setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...payload } : p)));
	};

	const deletePost = (id: string) => {
		setPosts((prev) => prev.filter((p) => p.id !== id));
	};

	const incrementViewCount = (id: string) => {
		setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, viewCount: p.viewCount + 1 } : p)));
	};

	const addTag = (name: string) => {
		const newTag: TH07.Tag = { id: Date.now().toString(), name };
		setTags([...tags, newTag]);
	};

	const updateTag = (id: string, name: string) => {
		setTags((prev) => prev.map((t) => (t.id === id ? { ...t, name } : t)));
	};

	const deleteTag = (id: string) => {
		setTags((prev) => prev.filter((t) => t.id !== id));
	};

	return {
		posts,
		tags,
		author,
		addPost,
		updatePost,
		deletePost,
		incrementViewCount,
		addTag,
		updateTag,
		deleteTag,
	};
}
