import { getAbout, getLatestPosts, getAllNotes, getProjects } from '@/lib/markdown';
import Banner from '@/components/Banner';
import Card from '@/components/Card';
import HomeSection from '@/components/HomeSection';

export const revalidate = 3600;

export default function HomePage() {
  const about = getAbout();
  const latestPosts = getLatestPosts(3);
  const latestNotes = getAllNotes().slice(0, 4);
  const projects = getProjects().slice(0, 3);
  const latestNote = latestNotes[0]?.content;

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8">
      <Banner about={about} latestNote={latestNote} />

      {/* Blog posts */}
      <HomeSection title="最新博客" moreHref="/blog" moreLabel="全部文章">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestPosts.map(post => (
            <Card
              key={post.slug}
              title={post.title}
              date={post.date}
              excerpt={post.excerpt}
              cover={post.cover}
              tags={post.tags}
              href={`/blog/${post.slug}`}
              variant="post"
            />
          ))}
          {latestPosts.length === 0 && (
            <p className="text-text-muted col-span-full">还没有博客文章。</p>
          )}
        </div>
      </HomeSection>

      {/* Notes */}
      <HomeSection title="最新说说" moreHref="/notes" moreLabel="全部说说">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {latestNotes.map(note => (
            <Card key={note.slug} date={note.date} variant="note">
              {note.content}
            </Card>
          ))}
          {latestNotes.length === 0 && (
            <p className="text-text-muted">还没有说说。</p>
          )}
        </div>
      </HomeSection>

      {/* Projects */}
      <HomeSection title="项目展示" moreHref="/projects" moreLabel="全部项目">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <Card
              key={project.title}
              title={project.title}
              excerpt={project.description}
              cover={project.image}
              tags={project.tags}
              variant="project"
            >
              <div className="flex gap-3 mt-2">
                {project.url && (
                  <a href={project.url} target="_blank" rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline">🔗 访问</a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="text-xs text-text-muted hover:underline">📦 GitHub</a>
                )}
              </div>
            </Card>
          ))}
        </div>
      </HomeSection>
    </div>
  );
}
