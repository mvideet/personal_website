import React from 'react';
import { Link, useStaticQuery, graphql } from 'gatsby';
import { Section } from '../list';
import PostPreview from '../post-preview';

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

  return (
    <Section id="writing">
      <h2>Research &amp; writing</h2>
      {data.posts.edges.map(({ node: { frontmatter } }, index) => (
        <PostPreview key={frontmatter.slug} post={frontmatter} latest={index === 0} />
      ))}
      <Link className="more" to="/blog">
        Browse by topic →
      </Link>
    </Section>
  );
};

export default Blog;
