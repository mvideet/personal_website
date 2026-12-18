import React from 'react';
import { Link, useStaticQuery, graphql } from 'gatsby';
import { Section, RowList } from '../list';
import CategoryTag from '../category-tag';
import PostLink from '../post-link';
import LatestPost from '../latest-post';

const Blog = () => {
  const data = useStaticQuery(graphql`
    query HomeWritingQuery {
      posts: allMdx(
        filter: { fileAbsolutePath: { regex: "/content/blog/" } }
        sort: { fields: [frontmatter___date], order: DESC }
        limit: 3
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
            }
          }
        }
      }
    }
  `);

  const [latest, ...others] = data.posts.edges.map(({ node }) => node.frontmatter);

  return (
    <Section id="writing">
      <h2>Research &amp; writing</h2>
      {latest && <LatestPost post={latest} />}
      <RowList>
        {others.map(frontmatter => (
          <li key={frontmatter.slug}>
            <span className="primary">
              <PostLink {...frontmatter} />
            </span>
            <span className="meta">
              <CategoryTag category={frontmatter.category} />
              <span className="date">{frontmatter.date}</span>
            </span>
          </li>
        ))}
      </RowList>
      <Link className="more" to="/blog">
        Browse by topic →
      </Link>
    </Section>
  );
};

export default Blog;
