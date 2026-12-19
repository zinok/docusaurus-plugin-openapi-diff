import React from 'react';
import clsx from 'clsx';
import { MDXProvider } from '@mdx-js/react';
import MDXComponents from '@theme/MDXComponents';
import ReactMarkdown from 'react-markdown';
import styles from './styles.module.css';

type MarkdownRendererProps = {
  readonly content: string;
};

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
}) => {
  if (!content) {
    return null;
  }

  const processedContent = preprocessAdmonitions(content);

  return (
    <div className={clsx(styles.wrapper, 'markdown')}>
      <MDXProvider components={MDXComponents}>
        <ReactMarkdown>{processedContent}</ReactMarkdown>
      </MDXProvider>
    </div>
  );
};

// Normalize indentation to prevent code block rendering
// Removes 4-space indentation from lines that would otherwise render as code blocks
function normalizeIndentation(text: string): string {
  return text
    .split('\n')
    .map((line) => {
      // If line has 4+ spaces of indentation, remove exactly 4 spaces
      // This prevents markdown from treating indented content as code blocks
      if (line.match(/^(\s{4,})/)) {
        return line.replace(/^(\s{4})/, '');
      }
      return line;
    })
    .join('\n')
    .trim();
}

// Transform admonitions (:::type content :::) into blockquotes
function preprocessAdmonitions(content: string): string {
  return content.replace(
    /:::(\w+)(?:[ \t]+([^\n]+))?\n([\s\S]*?):::/g,
    (_, type, title, admonitionContent) => {
      const capitalizedType = type.toUpperCase();
      const headerText = title
        ? `##### ${capitalizedType}: ${title.trim()}`
        : `##### ${capitalizedType}`;

      const normalizedContent = normalizeIndentation(admonitionContent);

      // Convert to blockquote: prefix each line with >
      const blockquoteContent = normalizedContent
        .split('\n')
        .map((line) => `> ${line}`)
        .join('\n');

      return `${headerText}\n\n${blockquoteContent}\n`;
    },
  );
}
