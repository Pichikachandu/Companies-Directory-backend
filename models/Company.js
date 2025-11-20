const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  locationIcon: {
    type: String,
    default: 'location_on'
  },
  logo: {
    type: String,
    required: true
  },
  website: {
    type: String,
    trim: true
  },
  foundedYear: {
    type: Number
  },
  industry: {
    type: String,
    enum: ['SaaS', 'Fintech', 'HealthTech'],
    required: true
  },
  companySize: {
    type: String,
    enum: ['1-10', '11-50', '51-200', '201-500', '500+'],
    required: true
  },
  fundingStage: {
    type: String,
    enum: ['Pre-seed', 'Seed', 'Series A', 'Series B', 'Series C+', 'Acquired'],
    required: true
  },
  companyType: {
    type: String,
    enum: ['Startup', 'Scale-up', 'Enterprise', 'Agency', 'Non-profit'],
    required: true
  },
  fundingAmount: {
    type: Number,
    required: true
  },
  employeeCount: {
    type: Number,
    required: true
  },
  tags: [{
    label: {
      type: String,
      required: true
    },
    variant: {
      type: String,
      required: true
    }
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Company', companySchema);
