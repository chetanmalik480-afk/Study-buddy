export type CareerExample = {
    title: string;
    description: string;
    demand: 'Low' | 'Medium' | 'High';
    fit: 'low' | 'medium' | 'high';
};

export type CareerInfo = {
    id: string;
    title: string;
    benefits: string[];
    exampleCareers: CareerExample[];
};

export const careerData: CareerInfo[] = [
    {
        id: 'tech',
        title: 'Technology',
        benefits: [
            'High demand for skilled professionals across various industries.',
            'Opportunities for innovation and creating impactful products.',
            'Competitive salaries and strong career growth potential.',
            'Flexible work environments, including remote options.'
        ],
        exampleCareers: [
            { title: 'Software Engineer', description: 'Designs, develops, and maintains software applications. A creative and problem-solving role at the heart of the tech industry.', demand: 'High', fit: 'high' },
            { title: 'Data Scientist', description: 'Analyzes large, complex data sets to extract valuable insights and inform business decisions. A highly sought-after role in the age of big data.', demand: 'High', fit: 'medium' },
            { title: 'UX/UI Designer', description: 'Focuses on creating intuitive, accessible, and enjoyable user experiences for websites and applications. Blends creativity with user-centric research.', demand: 'Medium', fit: 'medium' },
            { title: 'Cybersecurity Analyst', description: 'Protects an organization\'s computer systems and networks from security breaches and cyber threats. A critical role in today\'s digital world.', demand: 'High', fit: 'low' }
        ]
    },
    {
        id: 'business',
        title: 'Business',
        benefits: [
            'Develop versatile skills applicable to any industry.',
            'Opportunities for leadership and management roles.',
            'Potential for entrepreneurship and starting your own venture.',
            'Strong networking opportunities to build professional relationships.'
        ],
        exampleCareers: [
            { title: 'Financial Analyst', description: 'Provides guidance to businesses and individuals making investment decisions. Involves analyzing financial data and market trends.', demand: 'High', fit: 'high' },
            { title: 'Management Consultant', description: 'Helps organizations solve problems, improve performance, and maximize growth. A challenging, fast-paced career.', demand: 'Medium', fit: 'medium' },
            { title: 'Human Resources', description: 'Manages an organization\'s workforce, from recruitment and training to employee relations and benefits. A people-focused role.', demand: 'Medium', fit: 'low' },
            { title: 'Operations Manager', description: 'Ensures that an organization is running as well as it possibly can, with a smooth, efficient service that meets customer expectations.', demand: 'High', fit: 'medium' }
        ]
    },
    {
        id: 'medicine',
        title: 'Medicine',
        benefits: [
            'Make a direct, positive impact on people\'s lives and well-being.',
            'High job security and stable career paths.',
            'Continuous learning and specialization opportunities.',
            'Respected and trusted profession in the community.'
        ],
        exampleCareers: [
            { title: 'Doctor (Physician)', description: 'Diagnoses and treats illnesses and injuries. Requires extensive education and training but offers a deeply rewarding career.', demand: 'High', fit: 'high' },
            { title: 'Registered Nurse', description: 'Provides and coordinates patient care, educates patients and the public about various health conditions, and provides emotional support.', demand: 'High', fit: 'medium' },
            { title: 'Pharmacist', description: 'Dispenses prescription medications and advises patients on their safe use. Requires expertise in chemistry and pharmacology.', demand: 'Medium', fit: 'medium' },
            { title: 'Physical Therapist', description: 'Helps injured or ill people improve their movement and manage their pain. A key role in rehabilitation and recovery.', demand: 'High', fit: 'low' }
        ]
    },
    {
        id: 'arts',
        title: 'Arts',
        benefits: [
            'Express your creativity and passion through your work.',
            'Contribute to culture and inspire others.',
            'Diverse career paths from performance to design.',
            'Opportunity to work on unique and varied projects.'
        ],
        exampleCareers: [
            { title: 'Graphic Designer', description: 'Creates visual concepts, using computer software or by hand, to communicate ideas that inspire, inform, and captivate consumers.', demand: 'Medium', fit: 'high' },
            { title: 'Musician', description: 'Creates, performs, and records music. Can work as a solo artist, in a band, or as a session musician.', demand: 'Low', fit: 'medium' },
            { title: 'Writer / Author', description: 'Develops written content for various media, including books, articles, and scripts. A career for storytellers and communicators.', demand: 'Low', fit: 'medium' },
            { title: 'Animator', description: 'Creates animation and visual effects for everything from films and video games to mobile apps and websites.', demand: 'Medium', fit: 'low' }
        ]
    },
    {
        id: 'agriculture',
        title: 'Agriculture',
        benefits: [
            'Work outdoors and connect with nature.',
            'Contribute to food security and sustainable agriculture.',
            'Opportunities for innovation in agricultural technology (AgriTech).',
            'Be your own boss and manage your own land.'
        ],
        exampleCareers: [
            { title: 'Farm Manager', description: 'Oversees the day-to-day operations of a farm, from planting and harvesting to managing staff and finances.', demand: 'Medium', fit: 'high' },
            { title: 'Agricultural Scientist', description: 'Researches ways to improve the efficiency and sustainability of farms and agricultural products.', demand: 'High', fit: 'medium' },
            { title: 'Crop Consultant', description: 'Advises farmers on how to improve their crop yields and profitability through better management practices.', demand: 'Medium', fit: 'low' },
            { title: 'Organic Farmer', description: 'Cultivates crops or raises livestock without the use of synthetic pesticides, fertilizers, or GMOs.', demand: 'Medium', fit: 'medium' }
        ]
    },
    {
        id: 'marketing',
        title: 'Marketing',
        benefits: [
            'Blend creativity with data to drive business growth.',
            'Fast-paced environment with constantly evolving trends.',
            'Wide range of specializations like digital, content, and brand marketing.',
            'Directly influence customer perception and business success.'
        ],
        exampleCareers: [
            { title: 'Digital Marketing Specialist', description: 'Develops and implements marketing campaigns that promote a company or its products online, using social media, SEO, and more.', demand: 'High', fit: 'high' },
            { title: 'Brand Manager', description: 'Acts as the guardian of a brand, ensuring that all aspects of the brand\'s marketing and messaging are consistent.', demand: 'Medium', fit: 'medium' },
            { title: 'SEO Strategist', description: 'Analyzes, reviews, and implements changes to websites so they are optimized for search engines like Google.', demand: 'High', fit: 'medium' },
            { title: 'Social Media Manager', description: 'Manages a company\'s social media presence, creating engaging content and building a community around the brand.', demand: 'High', fit: 'low' }
        ]
    },
    {
        id: 'management',
        title: 'Management',
        benefits: [
            'Lead teams and shape organizational strategy.',
            'Develop strong decision-making and interpersonal skills.',
            'High-impact roles with significant responsibility.',
            'Clear pathways for career advancement into executive positions.'
        ],
        exampleCareers: [
            { title: 'Project Manager', description: 'Responsible for the planning, procurement, and execution of a project, in any undertaking that has a defined scope, defined start and a defined finish.', demand: 'High', fit: 'high' },
            { title: 'Product Manager', description: 'Drives the strategy and roadmap for a product, working with cross-functional teams from design and engineering to marketing and sales.', demand: 'High', fit: 'medium' },
            { title: 'General Manager', description: 'Oversees a company\'s day-to-day business operations, including revenue and sales growth, expense, cost and margin control.', demand: 'Medium', fit: 'medium' },
            { title: 'IT Manager', description: 'Responsible for the secure and effective operation of all computer systems, related applications, hardware, and software used within a company.', demand: 'High', fit: 'low' }
        ]
    }
];
