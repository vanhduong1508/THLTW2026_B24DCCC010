declare namespace TH07 {
	export interface Post {
		id: string;
		title: string;
		slug: string;
		summary: string;
		content: string;
		thumbnail: string;
		tags: string[];
		status: 'Draft' | 'Published';
		author: string;
		viewCount: number;
		createdAt: string;
	}

	export interface Tag {
		id: string;
		name: string;
	}

	export interface Author {
		name: string;
		avatar: string;
		bio: string;
		skills: string[];
		socialLinks: {
			facebook?: string;
			github?: string;
			linkedin?: string;
			twitter?: string;
		};
	}
}

export type { TH07 };
