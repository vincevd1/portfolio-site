import ExperienceItem from '../components/experienceItem.component';
import SectionHeading from '../components/sectionHeading.component';

export default function CareerSection({ className }: { className: string }) {
    return (
        <section id="career" className={`${className} group/list`}>
            <SectionHeading title="CAREER" />
            <ExperienceItem
                startString="SEP 2026"
                title="Junior Software Developer · Educational Design & Technology"
                description="I worked on the BreinKleien project which aims to create an interactive and
                            educational way to learn about human anatomy. My tasks were mainly focused on the engine where I
                            designed a pipeline to easily and quickly create levels for new anatomical models."
                skills={['Godot', 'Blender']}
                href="https://nitro.edt.ru.nl/inspire/"
            />
            <ExperienceItem
                startString="SEP 2025"
                title="Commissioner of Internal Affairs · S.V. Thalia"
                description="As part of the job I managed event planning and operations, coordinated committees, represented the board externally, 
                        and served as the main contact for members."
                skills={[
                    'Operational Management',
                    'Strategic Planning',
                    'Administration',
                    'Professionality',
                    'Communication',
                ]}
                href="https://thalia.nu/"
            />
            <ExperienceItem
                startString="DEC 2024"
                title="Junior Software Developer · ConnectedCare"
                description="I worked on some awesome projects like HappyPlant, which is part of the
                        SmartChange research project funded by the European Union, and LizzHealth,
                        which is a digital assistant for seniors."
                skills={['React', 'Typescript', 'React Native', 'Expo', 'Sprint', 'Figma']}
                href="https://connectedcare.nl/"
            />
        </section>
    );
}
