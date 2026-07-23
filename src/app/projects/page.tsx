import type { Metadata } from 'next';
import { getProjects } from '@/lib/markdown';
import Card from '@/components/Card';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: '项目',
  description: '我参与和开发的项目展示。',
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-text mb-8">项目展示</h1>

      {projects.length === 0 ? (
        <p className="text-text-muted text-center py-20">还没有项目。</p>
      ) : (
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
              <div className="flex gap-3 mt-3">
                {project.url && (
                  <a href={project.url} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline font-medium">
                    🔗 访问网站
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-text-muted hover:underline">
                    📦 源代码
                  </a>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
