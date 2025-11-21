const { faker } = require('@faker-js/faker');
const mongoose = require('mongoose');
const Company = require('./models/Company');
require('dotenv').config();

// Company data enums
const industries = ['SaaS', 'Fintech', 'HealthTech'];
const companySizes = ['1-10', '11-50', '51-200', '201-500', '500+'];
const fundingStages = ['Pre-seed', 'Seed', 'Series A', 'Series B', 'Series C+', 'Acquired'];
const companyTypes = ['Startup', 'Scale-up', 'Enterprise', 'Agency', 'Non-profit'];

// Locations matching the frontend
const locations = [
  { id: 'san-francisco', label: 'San Francisco, US' },
  { id: 'new-york', label: 'New York, US' },
  { id: 'london', label: 'London, UK' },
  { id: 'berlin', label: 'Berlin, DE' },
  { id: 'bangalore', label: 'Bangalore, IN' },
  { id: 'singapore', label: 'Singapore, SG' },
  { id: 'toronto', label: 'Toronto, CA' },
  { id: 'sydney', label: 'Sydney, AU' }
];

const tagVariants = [
  'badge-blue', 'badge-purple', 'badge-green', 'badge-yellow', 
  'badge-red', 'badge-indigo', 'badge-pink', 'badge-teal'
];

// Generate a random company
const generateCompany = () => {
  const companyName = faker.company.name();
  const industry = faker.helpers.arrayElement(industries);
  const foundedYear = faker.date.past(15).getFullYear();
  const companySize = faker.helpers.arrayElement(companySizes);
  const fundingStage = faker.helpers.arrayElement(fundingStages);
  const companyType = faker.helpers.arrayElement(companyTypes);
  const location = faker.helpers.arrayElement(locations);
  
  // Generate employee count based on company size
  let employeeCount, fundingAmount;
  
  switch(companySize) {
    case '1-10':
      employeeCount = faker.number.int({ min: 1, max: 10 });
      break;
    case '11-50':
      employeeCount = faker.number.int({ min: 11, max: 50 });
      break;
    case '51-200':
      employeeCount = faker.number.int({ min: 51, max: 200 });
      break;
    case '201-500':
      employeeCount = faker.number.int({ min: 201, max: 500 });
      break;
    case '500+':
      employeeCount = faker.number.int({ min: 501, max: 10000 });
      break;
  }
  
  // Generate funding amount based on funding stage
  switch(fundingStage) {
    case 'Pre-seed':
      fundingAmount = faker.number.float({ min: 0.1, max: 1, multipleOf: 0.1 }) * 1000000; // $100K - $1M
      break;
    case 'Seed':
      fundingAmount = faker.number.float({ min: 1, max: 5, multipleOf: 0.1 }) * 1000000; // $1M - $5M
      break;
    case 'Series A':
      fundingAmount = faker.number.float({ min: 5, max: 15, multipleOf: 0.1 }) * 1000000; // $5M - $15M
      break;
    case 'Series B':
      fundingAmount = faker.number.float({ min: 15, max: 50, multipleOf: 0.1 }) * 1000000; // $15M - $50M
      break;
    case 'Series C+':
      fundingAmount = faker.number.float({ min: 50, max: 500, multipleOf: 0.1 }) * 1000000; // $50M - $500M
      break;
    case 'Acquired':
      fundingAmount = faker.number.float({ min: 10, max: 1000, multipleOf: 0.1 }) * 1000000; // $10M - $1B
      break;
  }
  
  // Generate relevant tags based on company data
  const tags = [
    {
      label: `${employeeCount}+ Employees`,
      variant: 'badge-gray'
    },
    {
      label: `$${(fundingAmount / 1000000).toFixed(1)}M ${fundingStage}`,
      variant: 'badge-green'
    }
  ];
  
  // Add industry-specific tags
  const industryTags = {
    'SaaS': ['Cloud', 'B2B', 'Enterprise', 'AI', 'API', 'Analytics'],
    'Fintech': ['Payments', 'Blockchain', 'Banking', 'Investing', 'Crypto', 'Lending'],
    'HealthTech': ['Healthcare', 'MedTech', 'Biotech', 'Telemedicine', 'Wearables']
  };
  
  // Add 1-2 industry-specific tags
  const industryTagCount = faker.number.int({ min: 1, max: 2 });
  const usedTags = new Set();
  
  for (let i = 0; i < industryTagCount; i++) {
    let tagType;
    do {
      tagType = faker.helpers.arrayElement(industryTags[industry]);
    } while (usedTags.has(tagType));
    
    usedTags.add(tagType);
    tags.push({
      label: tagType,
      variant: faker.helpers.arrayElement(tagVariants.filter(v => !v.includes('gray') && !v.includes('green')))
    });
  }

  return {
    name: companyName,
    description: faker.company.catchPhrase() + ' ' + faker.company.buzzPhrase(),
    location: location.label,
    locationId: location.id,
    locationIcon: 'location_on',
    logo: `https://picsum.photos/200/200?random=${faker.string.uuid()}`,
    website: `https://${faker.internet.domainName({ prefix: true })}`,
    foundedYear: foundedYear,
    industry: industry,
    companySize: companySize,
    fundingStage: fundingStage,
    companyType: companyType,
    fundingAmount: Math.round(fundingAmount),
    employeeCount: employeeCount,
    tags: tags
  };
};

// Connect to MongoDB
const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB');

    // Clear existing data
    await Company.deleteMany({});
    console.log('Cleared existing companies');

    // Generate and insert companies
    const companies = [];
    for (let i = 0; i < 1000; i++) {
      companies.push(generateCompany());
    }

    await Company.insertMany(companies);
    console.log(`Successfully inserted ${companies.length} companies`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
