import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import PostLink from './post-link';
import PostFigure from './post-figure';

const Preview = styled.article`
  --accent: #087466;
  position: relative;
  display: grid;
  grid-template-columns: 1fr 30%;
  column-gap: 24px;
  align-content: center;
  padding: 18px 0;
  border-bottom: 1px solid var(--border);

  @media (prefers-color-scheme: dark) {
    --accent: #6bddc9;
  }

  .byline {
    display: flex;
    gap: 4px 10px;
    align-items: baseline;
    flex-wrap: wrap;
    align-self: end;
    color: var(--muted);
    font-size: var(--fz-xs);
    line-height: 1.5;
    margin-bottom: 5px;
    text-transform: capitalize;
  }

  .byline a {
    position: relative;
    z-index: 1;
  }

  h3 {
    margin: 0;
    font-size: var(--fz-lg);
    font-weight: 500;
    line-height: 1.4;
    text-wrap: pretty;

    a {
      text-decoration: none;
      &::after {
        content: '';
        position: absolute;
        inset: 0;
      }
    }
  }

  &:hover h3 a {
    text-decoration: underline;
  }

  p {
    color: var(--muted);
    margin: 6px 0 0;
    font-size: var(--fz-sm);
  }

  svg {
    grid-area: 1 / 2 / 3 / 3;
    color: var(--accent);
    font: 14px var(--font-mono);
    align-self: center;
    width: 100%;
    pointer-events: none;
  }

  &.latest {
    border-top: 1px solid var(--border);
    padding: 20px 0;
    svg {
      grid-row-end: 4;
    }
    .byline {
      color: var(--accent);
      font-weight: 500;
    }
    h3 {
      font-size: var(--fz-xxl);
      font-weight: 600;
      letter-spacing: -0.025em;
      line-height: 1.3;
      text-wrap: balance;
    }
  }

  &.compact {
    grid-template-columns: 1fr 24%;
    padding: 14px 0;
    h3 {
      font-size: var(--fz-md);
    }
    svg {
      font-size: 15px;
    }
  }

  @media (max-width: 540px) {
    &,
    &.compact {
      grid-template-columns: minmax(0, 1fr) 37%;
      column-gap: 14px;
      h3 {
        font-size: var(--fz-md);
      }
      svg {
        font-size: 15px;
      }
    }

    &.latest {
      h3 {
        font-size: var(--fz-xl);
        grid-column: 1 / -1;
      }
      svg {
        grid-row: 3;
      }
    }
  }
`;

const PostPreview = ({ post, latest, compact }) => (
  <Preview className={latest ? 'latest' : compact ? 'compact' : undefined}>
    <div className="byline">
      <span>
        {latest ? 'Latest' : post.category === 'paper' ? 'Paper ↗' : post.category} · {post.date}
      </span>
      {post.paperUrl && <a href={post.paperUrl}>Paper (PDF)</a>}
    </div>
    <h3>
      <PostLink {...post} />
    </h3>
    {latest && <p>{post.description}</p>}
    <PostFigure slug={post.slug} />
  </Preview>
);

PostPreview.propTypes = {
  post: PropTypes.object.isRequired,
  latest: PropTypes.bool,
  compact: PropTypes.bool,
};

export default PostPreview;
