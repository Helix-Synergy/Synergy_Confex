import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-textPrimary mb-8 text-center">About Synergy Confex</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-lg text-textSecondary mb-4">
              Synergy Confex is a leading organizer of global conferences focused on health, wellness, and medical innovation.
              We bring together experts, researchers, and professionals from around the world to share knowledge and drive progress.
            </p>
            <p className="text-lg text-textSecondary">
              Our events cover a wide range of topics including medical research, public health, biotechnology, and digital health solutions.
            </p>
          </div>
          <div>
            <img src="https://picsum.photos/600/400?random=1" alt="Conference" className="rounded-lg shadow-md" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
