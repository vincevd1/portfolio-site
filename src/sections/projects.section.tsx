import ExperienceItem from '../components/experienceItem.component';
import PortfolioSiteImage from '../assets/images/portfolio_site.png';
import MijnDispuutSiteImage from '../assets/images/mijndispuut.png';
import FSCDCADESiteImage from '../assets/images/fscd-cade.png';
import SectionHeading from '../components/sectionHeading.component';

export default function ProjectSection({ className }: { className: string }) {
    return (
        <section id="projects" className={`${className} group/list`}>
            <SectionHeading title="PROJECTS" />
            <ExperienceItem
                title="Portfolio Website"
                description="This site was made with React, Tailwind and Lucide icons.
                It gave me the chance to apply the new skills I learned on a project of my own."
                image={PortfolioSiteImage}
                skills={['React', 'Typescript', 'TailwindCSS']}
                href="https://github.com/vincevd1/portfolio-site"
            />
            <ExperienceItem
                title="MijnDispuut.nl"
                description="MijnDispuut.nl is an easy to learn bookkeeping software for fraternities, sororities, small student associations or organized friend groups. 
                            I created it using react, react query and tanstack start. 
                            I learned a lot about system design, deployment with docker and maintaining a production application."
                image={MijnDispuutSiteImage}
                skills={[
                    'React',
                    'React Query',
                    'Tanstack Start',
                    'TailwindCSS',
                    'System Design',
                    'Docker',
                ]}
                href="https://mijndispuut.nl/"
            />
            <ExperienceItem
                title="Website FSCD-CADE"
                description="At the request of Radboud University I created a website for the FSCD-CADE conference held in August of 2027.
                            I learned how to combine the client's requirements with my own style of development. 
                            Along with that I made content management easy for people who might not be very technically inclined by using Sanity.io as a headless CMS."
                image={FSCDCADESiteImage}
                skills={['React', 'Typescript', 'TailwindCSS', 'Sanity', 'CMS']}
                href="https://fscd-cade.science.ru.nl/"
            />
        </section>
    );
}
