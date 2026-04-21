/**
 * A very simple Markdown to HTML converter.
 * In a real-world app, you should use a library like 'marked' or 'react-markdown'.
 */
export function parseMarkdown(markdown: string): string {
	if (!markdown) return '';

	const html = markdown
		// Headings
		.replace(/^### (.*)$/gm, '<h3>$1</h3>')
		.replace(/^## (.*)$/gm, '<h2>$1</h2>')
		.replace(/^# (.*)$/gm, '<h1>$1</h1>')
		// Bold
		.replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>')
		// Italic
		.replace(/\*(.*)\*/g, '<em>$1</em>')
		// Links
		.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
		// Inline Code
		.replace(/`([^`]+)`/g, '<code>$1</code>')
		// Lists
		.replace(/^\s*-\s+(.*)$/gm, '<ul><li>$1</li></ul>')
		.replace(/<\/ul>\n<ul>/g, '\n') // Merge lists
		// Code blocks
		.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
		// Paragraphs (naive)
		.split('\n\n')
		.map((p) => {
			if (p.trim().startsWith('<h') || p.trim().startsWith('<ul') || p.trim().startsWith('<pre')) return p;
			return `<p>${p.replace(/\n/g, '<br/>')}</p>`;
		})
		.join('\n');

	return html;
}
