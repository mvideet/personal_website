import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import PostLink from './post-link';

const Feature = styled.article`
  position: relative;
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 20px 0;
  margin-bottom: 12px;
  border-block: 1px solid var(--border);
  --accent: #087466;

  @media (prefers-color-scheme: dark) {
    --accent: #6bddc9;
  }

  .label {
    color: var(--accent);
    font-size: var(--fz-xs);
    font-weight: 500;
  }

  h3 {
    margin: 6px 0;
    font-size: var(--fz-xxl);
    letter-spacing: -0.025em;
    text-wrap: balance;
  }

  a {
    text-decoration: none;
    &::after {
      content: '';
      position: absolute;
      inset: 0;
    }
  }

  &:hover a {
    text-decoration: underline;
  }

  p {
    margin: 0;
    color: var(--muted);
    font-size: var(--fz-sm);
  }

  svg {
    color: var(--accent);
    flex: 0 0 30%;
    width: 30%;
    font: 12px var(--font-mono);
    @media (max-width: 520px) {
      display: none;
    }
  }
`;

const LatestPost = ({ post }) => (
  <Feature>
    <div>
      <span className="label">Latest · {post.date}</span>
      <h3>
        <PostLink {...post} />
      </h3>
      <p>{post.description}</p>
    </div>
    {post.slug === '/blog/sparse-loops/' && (
      <svg
        viewBox="0 0 192 110"
        role="img"
        aria-label="Decode speedup rises from 1.09× at 512 tokens to 1.50× at 32K.">
        <path d="M6 23H186 M6 54H186 M6 85H186" stroke="currentColor" opacity=".18" />
        <polyline
          points="6,85 36,77.5 66,73 96,55 126,38.5 156,25 186,23.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="6" cy="85" r="3.5" />
        <circle cx="186" cy="23.5" r="3.5" />
        <text x="4" y="68">
          1.09×
        </text>
        <text x="188" y="13" textAnchor="end">
          1.50×
        </text>
        <text x="4" y="105" fill="var(--muted)">
          512
        </text>
        <text x="188" y="105" textAnchor="end" fill="var(--muted)">
          32K tokens
        </text>
      </svg>
    )}
  </Feature>
);

LatestPost.propTypes = {
  post: PropTypes.object.isRequired,
};

export default LatestPost;
