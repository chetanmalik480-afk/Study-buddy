
export type CareerExample = {
    title: string;
    description: string;
    demand: 'Low' | 'Medium' | 'High';
    fit: 'low' | 'medium' | 'high';
    imageUrl: string;
    imageHint: string;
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
            { title: 'Software Engineer', description: 'Designs, develops, and maintains software applications. A creative and problem-solving role at the heart of the tech industry.', demand: 'High', fit: 'high', imageUrl: 'https://picsum.photos/seed/software/400/300', imageHint: 'code screen' },
            { title: 'Data Scientist', description: 'Analyzes large, complex data sets to extract valuable insights and inform business decisions. A highly sought-after role in the age of big data.', demand: 'High', fit: 'medium', imageUrl: 'https://picsum.photos/seed/datascience/400/300', imageHint: 'data chart' },
            { title: 'AI/Machine Learning Engineer', description: 'Builds and trains complex algorithms that enable machines to learn and make predictions. A cutting-edge field with huge growth.', demand: 'High', fit: 'medium', imageUrl: 'https://picsum.photos/seed/ai/400/300', imageHint: 'robot brain' },
            { title: 'Cloud Solutions Architect', description: 'Designs and manages an organization\'s cloud computing strategy, including cloud adoption plans, cloud application design, and cloud management.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/cloud/400/300', imageHint: 'server cloud' },
            { title: 'UX/UI Designer', description: 'Focuses on creating intuitive, accessible, and enjoyable user experiences for websites and applications. Blends creativity with user-centric research.', demand: 'Medium', fit: 'medium', imageUrl: 'https://picsum.photos/seed/uxui/400/300', imageHint: 'wireframe design' },
            { title: 'Cybersecurity Analyst', description: 'Protects an organization\'s computer systems and networks from security breaches and cyber threats. A critical role in today\'s digital world.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/cybersecurity/400/300', imageHint: 'security lock' },
            { title: 'DevOps Engineer', description: 'Works with developers and IT staff to oversee the code releases, combining understanding of both development and operations.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/devops/400/300', imageHint: 'automation pipeline' },
            { title: 'Blockchain Developer', description: 'Develops and implements solutions using blockchain technology, creating decentralized applications and systems.', demand: 'Medium', fit: 'low', imageUrl: 'https://picsum.photos/seed/blockchain/400/300', imageHint: 'crypto chain' },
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
            { title: 'Financial Analyst', description: 'Provides guidance to businesses and individuals making investment decisions. Involves analyzing financial data and market trends.', demand: 'High', fit: 'high', imageUrl: 'https://picsum.photos/seed/finance/400/300', imageHint: 'stock chart' },
            { title: 'Management Consultant', description: 'Helps organizations solve problems, improve performance, and maximize growth. A challenging, fast-paced career.', demand: 'Medium', fit: 'medium', imageUrl: 'https://picsum.photos/seed/consultant/400/300', imageHint: 'business meeting' },
            { title: 'Supply Chain Manager', description: 'Manages the flow of goods and services, from raw materials to final products. A key role in global commerce.', demand: 'High', fit: 'medium', imageUrl: 'https://picsum.photos/seed/supplychain/400/300', imageHint: 'cargo ship' },
            { title: 'Business Development Manager', description: 'Identifies new business opportunities, builds client relationships, and helps increase company revenue.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/businessdev/400/300', imageHint: 'handshake deal' },
            { title: 'Human Resources', description: 'Manages an organization\'s workforce, from recruitment and training to employee relations and benefits. A people-focused role.', demand: 'Medium', fit: 'low', imageUrl: 'https://picsum.photos/seed/hr/400/300', imageHint: 'team people' },
            { title: 'Operations Manager', description: 'Ensures that an organization is running as well as it possibly can, with a smooth, efficient service that meets customer expectations.', demand: 'High', fit: 'medium', imageUrl: 'https://picsum.photos/seed/operations/400/300', imageHint: 'factory gears' },
            { title: 'Market Research Analyst', description: 'Studies market conditions to examine potential sales of a product or service. Helps companies understand what products people want.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/marketresearch/400/300', imageHint: 'data analysis' },
            { title: 'Entrepreneur', description: 'Starts and runs their own business, taking on financial risk in the hope of profit. A path for innovators and leaders.', demand: 'Medium', fit: 'high', imageUrl: 'https://picsum.photos/seed/entrepreneur/400/300', imageHint: 'startup office' },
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
            { title: 'Doctor (Physician)', description: 'Diagnoses and treats illnesses and injuries. Requires extensive education and training but offers a deeply rewarding career.', demand: 'High', fit: 'high', imageUrl: 'https://picsum.photos/seed/doctor/400/300', imageHint: 'stethoscope doctor' },
            { title: 'Registered Nurse', description: 'Provides and coordinates patient care, educates patients and the public about various health conditions, and provides emotional support.', demand: 'High', fit: 'medium', imageUrl: 'https://picsum.photos/seed/nurse/400/300', imageHint: 'nurse patient' },
            { title: 'Biomedical Researcher', description: 'Conducts studies and experiments to increase our understanding of diseases and develop new treatments.', demand: 'High', fit: 'medium', imageUrl: 'https://picsum.photos/seed/bioresearch/400/300', imageHint: 'microscope lab' },
            { title: 'Health Informatics Specialist', description: 'Manages and analyzes healthcare data to improve patient care and operational efficiency. A blend of healthcare and IT.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/healthinfo/400/300', imageHint: 'medical data' },
            { title: 'Pharmacist', description: 'Dispenses prescription medications and advises patients on their safe use. Requires expertise in chemistry and pharmacology.', demand: 'Medium', fit: 'medium', imageUrl: 'https://picsum.photos/seed/pharmacist/400/300', imageHint: 'pills pharmacy' },
            { title: 'Physical Therapist', description: 'Helps injured or ill people improve their movement and manage their pain. A key role in rehabilitation and recovery.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/physicaltherapy/400/300', imageHint: 'rehab exercise' },
            { title: 'Veterinarian', description: 'Cares for the health of animals. Diagnoses, treats, and researches medical conditions and diseases of pets, livestock, and other animals.', demand: 'High', fit: 'medium', imageUrl: 'https://picsum.photos/seed/vet/400/300', imageHint: 'puppy dog' },
            { title: 'Dentist', description: 'Diagnoses and treats problems with patients\' teeth, gums, and related parts of the mouth.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/dentist/400/300', imageHint: 'teeth smile' },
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
            { title: 'Graphic Designer', description: 'Creates visual concepts, using computer software or by hand, to communicate ideas that inspire, inform, and captivate consumers.', demand: 'Medium', fit: 'high', imageUrl: 'https://picsum.photos/seed/graphicdesign/400/300', imageHint: 'design palette' },
            { title: 'Art Director', description: 'Responsible for the visual style and images in magazines, newspapers, product packaging, and movie and television productions.', demand: 'Medium', fit: 'medium', imageUrl: 'https://picsum.photos/seed/artdirector/400/300', imageHint: 'art gallery' },
            { title: 'Industrial Designer', description: 'Develops the concepts for manufactured products, such as cars, home appliances, and toys. They combine art, business, and engineering.', demand: 'Medium', fit: 'low', imageUrl: 'https://picsum.photos/seed/industrialdesign/400/300', imageHint: 'product sketch' },
            { title: 'Curator', description: 'Manages collections of artworks and artifacts for museums or galleries. Involves research, care, and presentation.', demand: 'Low', fit: 'low', imageUrl: 'https://picsum.photos/seed/curator/400/300', imageHint: 'museum exhibit' },
            { title: 'Writer / Author', description: 'Develops written content for various media, including books, articles, and scripts. A career for storytellers and communicators.', demand: 'Low', fit: 'medium', imageUrl: 'https://picsum.photos/seed/writer/400/300', imageHint: 'book typewriter' },
            { title: 'Animator', description: 'Creates animation and visual effects for everything from films and video games to mobile apps and websites.', demand: 'Medium', fit: 'low', imageUrl: 'https://picsum.photos/seed/animator/400/300', imageHint: 'animation character' },
            { title: 'Fashion Designer', description: 'Designs and creates clothing, accessories, and footwear. They sketch designs, select fabrics and patterns, and give instructions on how to make the products.', demand: 'Medium', fit: 'high', imageUrl: 'https://picsum.photos/seed/fashion/400/300', imageHint: 'sewing machine' },
            { title: 'Photographer', description: 'Captures and edits visual images for a wide range of creative, technical, and documentary purposes.', demand: 'Medium', fit: 'medium', imageUrl: 'https://picsum.photos/seed/photographer/400/300', imageHint: 'camera lens' },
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
            { title: 'Farm Manager', description: 'Oversees the day-to-day operations of a farm, from planting and harvesting to managing staff and finances.', demand: 'Medium', fit: 'high', imageUrl: 'https://picsum.photos/seed/farmmanager/400/300', imageHint: 'tractor field' },
            { title: 'Agricultural Scientist', description: 'Researches ways to improve the efficiency and sustainability of farms and agricultural products.', demand: 'High', fit: 'medium', imageUrl: 'https://picsum.photos/seed/agriscientist/400/300', imageHint: 'plant lab' },
            { title: 'Food Scientist', description: 'Studies the physical, chemical, and biological makeup of food to ensure it is safe and to improve its quality.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/foodscientist/400/300', imageHint: 'food laboratory' },
            { title: 'Environmental Consultant', description: 'Advises on environmental policies and the management of natural resources, often in an agricultural context.', demand: 'Medium', fit: 'medium', imageUrl: 'https://picsum.photos/seed/enviroconsultant/400/300', imageHint: 'forest river' },
            { title: 'Agri-Tech Innovator', description: 'Develops and implements new technologies like drones, sensors, and data analytics to optimize farming practices.', demand: 'High', fit: 'medium', imageUrl: 'https://picsum.photos/seed/agritech/400/300', imageHint: 'drone farm' },
            { title: 'Organic Farmer', description: 'Cultivates crops or raises livestock without the use of synthetic pesticides, fertilizers, or GMOs.', demand: 'Medium', fit: 'medium', imageUrl: 'https://picsum.photos/seed/organicfarm/400/300', imageHint: 'fresh vegetables' },
            { title: 'Horticulturist', description: 'Applies knowledge of plant science to cultivate and manage everything from garden plants to entire orchards.', demand: 'Medium', fit: 'low', imageUrl: 'https://picsum.photos/seed/horticulture/400/300', imageHint: 'greenhouse plants' },
            { title: 'Aquaculture Manager', description: 'Manages the farming of fish, shellfish, and other aquatic life in controlled environments.', demand: 'Medium', fit: 'low', imageUrl: 'https://picsum.photos/seed/aquaculture/400/300', imageHint: 'fish farm' },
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
            { title: 'Digital Marketing Specialist', description: 'Develops and implements marketing campaigns that promote a company or its products online, using social media, SEO, and more.', demand: 'High', fit: 'high', imageUrl: 'https://picsum.photos/seed/digitalmarketing/400/300', imageHint: 'social media' },
            { title: 'Brand Manager', description: 'Acts as the guardian of a brand, ensuring that all aspects of the brand\'s marketing and messaging are consistent.', demand: 'Medium', fit: 'medium', imageUrl: 'https://picsum.photos/seed/brandmanager/400/300', imageHint: 'brand logo' },
            { title: 'Content Strategist', description: 'Plans, creates, and manages content to achieve business goals, ensuring it reaches the right audience at the right time.', demand: 'High', fit: 'medium', imageUrl: 'https://picsum.photos/seed/content/400/300', imageHint: 'writing blog' },
            { title: 'Market Research Analyst', description: 'Studies market conditions to examine potential sales of a product or service. They help companies understand what products people want, who will buy them, and at what price.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/marketanalyst/400/300', imageHint: 'survey chart' },
            { title: 'SEO Strategist', description: 'Analyzes, reviews, and implements changes to websites so they are optimized for search engines like Google.', demand: 'High', fit: 'medium', imageUrl: 'https://picsum.photos/seed/seo/400/300', imageHint: 'search results' },
            { title: 'Social Media Manager', description: 'Manages a company\'s social media presence, creating engaging content and building a community around the brand.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/socialmedia/400/300', imageHint: 'phone feed' },
            { title: 'Public Relations Specialist', description: 'Manages the public image of a company or individual, building relationships with media and stakeholders.', demand: 'Medium', fit: 'medium', imageUrl: 'https://picsum.photos/seed/pr/400/300', imageHint: 'press conference' },
            { title: 'E-commerce Manager', description: 'Oversees a company\'s online sales strategy, managing the website, product listings, and digital advertising.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/ecommerce/400/300', imageHint: 'online shopping' },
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
            { title: 'Project Manager', description: 'Responsible for the planning, procurement, and execution of a project, in any undertaking that has a defined scope, defined start and a defined finish.', demand: 'High', fit: 'high', imageUrl: 'https://picsum.photos/seed/projectmanager/400/300', imageHint: 'gantt chart' },
            { title: 'Product Manager', description: 'Drives the strategy and roadmap for a product, working with cross-functional teams from design and engineering to marketing and sales.', demand: 'High', fit: 'medium', imageUrl: 'https://picsum.photos/seed/productmanager/400/300', imageHint: 'product roadmap' },
            { title: 'IT Manager', description: 'Responsible for the secure and effective operation of all computer systems, related applications, hardware, and software used within a company.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/itmanager/400/300', imageHint: 'server room' },
            { title: 'Non-Profit Manager', description: 'Leads a non-profit organization, focusing on mission-driven goals, fundraising, and community impact rather than profit.', demand: 'Medium', fit: 'medium', imageUrl: 'https://picsum.photos/seed/nonprofit/400/300', imageHint: 'community volunteer' },
            { title: 'Healthcare Administrator', description: 'Plans, directs, and coordinates medical and health services in hospitals, clinics, or other healthcare facilities.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/healthcareadmin/400/300', imageHint: 'hospital hallway' },
            { title: 'General Manager', description: 'Oversees a company\'s day-to-day business operations, including revenue and sales growth, expense, cost and margin control.', demand: 'Medium', fit: 'medium', imageUrl: 'https://picsum.photos/seed/generalmanager/400/300', imageHint: 'office building' },
            { title: 'Logistics Manager', description: 'Coordinates the storage, transportation, and delivery of goods. A critical role in ensuring products reach customers efficiently.', demand: 'High', fit: 'medium', imageUrl: 'https://picsum.photos/seed/logistics/400/300', imageHint: 'warehouse trucks' },
            { title: 'Construction Manager', description: 'Plans, coordinates, budgets, and supervises construction projects from start to finish.', demand: 'High', fit: 'low', imageUrl: 'https://picsum.photos/seed/construction/400/300', imageHint: 'building site' },
        ]
    }
];
