import React, { useState } from 'react';
import { graphql } from 'gatsby';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import styled from 'styled-components';
import { Layout } from '@components';
import LatestPost from '../components/latest-post';
import PostLink from '../components/post-link';

const Archive = styled.div`
  h1 {
    font-size: var(--fz-heading);
    letter-spacing: -0.025em;
    margin-bottom: 24px;
  }

  .tools {
    display: flex;
    gap: 16px;
    align-items: center;
    justify-content: space-between;
    margin: 28px 0 20px;
    flex-wrap: wrap;
  }

  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }

  button,
  input {
    background: var(--bg);
    color: var(--fg);
    font: inherit;
    font-size: var(--fz-sm);
    padding: 6px 11px;
    border: 0;
    border-radius: var(--border-radius);
  }

  input {
    flex: 1 1 175px;
    min-width: 0;
    border: 1px solid var(--border);
  }

  button:hover {
    background: var(--surface);
  }

  button[aria-pressed='true'] {
    color: var(--bg);
    background: var(--fg);
  }

  details {
    border-top: 1px solid var(--border);
  }

  details:last-child {
    border-bottom: 1px solid var(--border);
  }

  summary {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 17px 0;
    cursor: pointer;
    font-weight: 600;
    list-style: none;

    &::-webkit-details-marker {
      display: none;
    }

    &::after {
      content: '+';
      margin-left: auto;
      font-size: var(--fz-lg);
      font-weight: 400;
      color: var(--muted);
    }

    span {
      color: var(--muted);
      font: var(--fz-xs) var(--font-mono);
    }
  }

  details[open] summary::after {
    content: '−';
  }

  ul {
    list-style: none;
    margin: 0 0 20px;
    padding: 0;
  }

  li {
    border-left: 2px solid var(--border);
    padding: 8px 0 8px 18px;

    &:hover {
      border-color: var(--fg);
    }
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    color: var(--muted);
    font-size: var(--fz-xs);
  }

  li > a {
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
  }

  @media (max-width: 480px) {
    .tools {
      gap: 10px;
    }
    button {
      padding-inline: 8px;
    }
    input {
      font-size: var(--fz-md);
    }
  }
`;

const topics = [
  ['Language models & systems', ['llm', 'llms', 'transformers', 'kernels', 'audio']],
  ['Reinforcement learning', ['rl']],
  ['Generative models & robotics', ['diffusion', 'robotics']],
  ['Math & fundamentals', ['mathematics']],
];

const topicOf = tags => {
  const normalized = tags.map(tag => tag.toLowerCase());
  if (normalized.includes('rl')) {
    return 'Reinforcement learning';
  }
  const match = topics.find(([, keywords]) => keywords.some(word => normalized.includes(word)));
  return match ? match[0] : 'Other';
};

const filters = {
  All: () => true,
  Research: post => ['research', 'paper'].includes(post.category),
  Tutorials: post => post.category === 'tutorial',
  Papers: post => post.category === 'paper' || post.paperUrl,
};

const BlogPage = ({ location, data }) => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();
  const posts = data.allMdx.edges.map(({ node }) => node.frontmatter);
  const browsing = !query && filter === 'All';
  const groups = new Map();

  posts.slice(browsing ? 1 : 0).forEach(post => {
    const topic = topicOf(post.tags || []);
    const text = [topic, post.title, post.description, ...(post.tags || [])]
      .join(' ')
      .toLowerCase();
    if (filters[filter](post) && text.includes(query)) {
      if (!groups.has(topic)) {
        groups.set(topic, []);
      }
      groups.get(topic).push(post);
    }
  });

  return (
    <Layout location={location}>
      <Helmet title="Writing" />
      <Archive>
        <h1>Writing</h1>
        {browsing && posts.length > 0 && <LatestPost post={posts[0]} />}
        <div className="tools">
          <div className="filters" role="group" aria-label="Filter writing">
            {Object.keys(filters).map(name => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}>
                {name}
              </button>
            ))}
          </div>
          <input
            type="search"
            aria-label="Search writing"
            placeholder="Search writing…"
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </div>
        {groups.size === 0 && <p role="status">No matches. Try another topic or filter.</p>}
        {Array.from(groups, ([topic, entries], index) => (
          <details key={topic + filter + query} open={!browsing || index === 0}>
            <summary>
              {topic} <span>{entries.length}</span>
            </summary>
            <ul>
              {entries.map(post => (
                <li key={post.slug}>
                  <PostLink {...post} />
                  <div className="meta">
                    <span>{post.date}</span>
                    <span>{post.category === 'paper' ? 'Paper · arXiv ↗' : post.category}</span>
                    {post.paperUrl && <a href={post.paperUrl}>Paper (PDF)</a>}
                  </div>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </Archive>
    </Layout>
  );
};

BlogPage.propTypes = {
  location: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
};

export default BlogPage;

export const pageQuery = graphql`
  query {
    allMdx(
      filter: { fileAbsolutePath: { regex: "/content/blog/" } }
      sort: { fields: [frontmatter___date], order: DESC }
    ) {
      edges {
        node {
          frontmatter {
            title
            description
            date(formatString: "MMM YYYY")
            slug
            external
            category
            tags
            paperUrl
          }
        }
      }
    }
  }
`;
