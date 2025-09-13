export type CareerInfo = {
    id: string;
    title: string;
    benefits: string[];
    exampleCareers: string[];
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
        exampleCareers: ['Software Engineer', 'Data Scientist', 'UX/UI Designer', 'Cybersecurity Analyst']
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
        exampleCareers: ['Marketing Manager', 'Financial Analyst', 'Management Consultant', 'Human Resources']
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
        exampleCareers: ['Doctor', 'Nurse', 'Pharmacist', 'Physical Therapist']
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
        exampleCareers: ['Graphic Designer', 'Musician', 'Writer', 'Animator']
    },
    {
        id: 'farming',
        title: 'Farming',
        benefits: [
            'Work outdoors and connect with nature.',
            'Contribute to food security and sustainable agriculture.',
            'Opportunities for innovation in agricultural technology (AgriTech).',
            'Be your own boss and manage your own land.'
        ],
        exampleCareers: ['Farm Manager', 'Agricultural Scientist', 'Crop Consultant', 'Organic Farmer']
    }
];
