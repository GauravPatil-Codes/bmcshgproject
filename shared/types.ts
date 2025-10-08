// shared/types.ts

// Enums
export enum UserRole {
  ADMIN = "ADMIN",
  CITY_NODAL_OFFICER = "CITY_NODAL_OFFICER",
  PROJECT_MANAGER = "PROJECT_MANAGER",
  WARD_COORDINATOR = "WARD_COORDINATOR",
  CRP = "CRP",
  ALF_PRESIDENT = "ALF_PRESIDENT",
  SHG_PRESIDENT = "SHG_PRESIDENT",
  PUBLIC = "PUBLIC"
}

export enum SHGStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  DORMANT = "DORMANT",
  REVIVED = "REVIVED"
}

export enum MemberRole {
  PRESIDENT = "PRESIDENT",
  SECRETARY = "SECRETARY",
  TREASURER = "TREASURER",
  MEMBER = "MEMBER"
}

export enum TrainingType {
  FINANCIAL_LITERACY = "FINANCIAL_LITERACY",
  DIGITAL_LITERACY = "DIGITAL_LITERACY",
  ENTREPRENEURSHIP = "ENTREPRENEURSHIP",
  SKILL_DEVELOPMENT = "SKILL_DEVELOPMENT",
  LEADERSHIP = "LEADERSHIP"
}

export enum ProgramPhase {
  MOBILIZATION = "MOBILIZATION",
  ROLLOUT = "ROLLOUT",
  SCALE = "SCALE",
  SUSTAINABILITY = "SUSTAINABILITY"
}

// Interfaces
export interface User {
  id: string;
  username: string;
  password: string;
  fullName: string;
  email?: string;
  phone?: string;
  role: UserRole;
  ward?: string;
  zone?: string;
  active: boolean;
  createdAt: string;
}

export interface CLF {
  id: string;
  clfName: string;
  registrationNumber?: string;
  formationDate?: string;
  registrationDate?: string;
  cityWideScope?: string;
  presidentName?: string;
  presidentContact?: string;
  secretaryName?: string;
  treasurerName?: string;
  bankAccountNumber?: string;
  bankName?: string;
  bankBranch?: string;
  ifscCode?: string;
  federationFund?: string;
  performanceScore?: number;
  active: boolean;
  createdAt: string;
}

export interface ALF {
  id: string;
  alfName: string;
  alfCode: string;
  formationDate?: string;
  registrationDate?: string;
  registrationNumber?: string;
  zone: string;
  coverage?: string;
  presidentName?: string;
  presidentContact?: string;
  secretaryName?: string;
  treasurerName?: string;
  bankAccountNumber?: string;
  bankName?: string;
  bankBranch?: string;
  ifscCode?: string;
  currentBalance?: string;
  meetingFrequency?: string;
  lastMeetingDate?: string;
  performanceScore?: number;
  gradingStatus?: string;
  clfId?: string;
  active: boolean;
  createdAt: string;
}

export interface SHG {
  id: string;
  shgName: string;
  shgCode: string;
  formationDate?: string;
  registrationDate?: string;
  registrationNumber?: string;
  status: SHGStatus;
  zone: string;
  ward: string;
  address?: string;
  pincode?: string;
  geoCoordinates?: string;
  
  // Contact & Leadership
  contactPhone?: string;
  contactEmail?: string;
  presidentName?: string;
  presidentContact?: string;
  presidentAddress?: string;
  secretaryName?: string;
  treasurerName?: string;
  currentLeadershipTenure?: number;
  lastElectionDate?: string;
  
  // Financial Information
  bankAccountNumber?: string;
  bankName?: string;
  bankBranch?: string;
  ifscCode?: string;
  currentSavingsAmount?: string;
  lastSavingsDeposit?: string;
  monthlyMeetingFrequency?: string;
  internalLendingStatus?: boolean;
  bankLoanAmount?: string;
  loanPurpose?: string;
  loanStatus?: string;
  revolvingFundStatus?: string;
  rfAmount?: string;
  rfUtilization?: string;
  
  // Panchasutra Compliance
  regularMeetings?: boolean;
  savingsConsistency?: boolean;
  internalLending?: boolean;
  timelyRepayments?: boolean;
  bookkeeping?: boolean;
  meetingAttendance?: number;
  loanRepaymentRate?: number;
  bookkeepingQuality?: string;
  grading?: string;
  lastGradingDate?: string;
  gradingScore?: number;
  
  // Program Integration
  trainingFinancial?: boolean;
  trainingDigital?: boolean;
  trainingEntrepreneurship?: boolean;
  businessActivities?: string;
  products?: string;
  services?: string;
  
  // Market Access & Enterprise
  eCommerceOnboarded?: boolean;
  productsListed?: number;
  certifications?: string;
  brandName?: string;
  packagingStatus?: string;
  marketReach?: string;
  revenueGenerated?: string;
  employmentCreated?: number;
  
  // Relationships
  alfId?: string;
  clfId?: string;
  
  createdAt: string;
  updatedAt: string;
}

export interface Member {
  id: string;
  
  // Personal Information
  memberName: string;
  fatherHusbandName?: string;
  dateOfBirth?: string;
  age?: number;
  aadhaarNumber?: string;
  mobileNumber?: string;
  emailId?: string;
  address?: string;
  pincode?: string;
  caste?: string;
  religion?: string;
  educationLevel?: string;
  occupation?: string;
  maritalStatus?: string;
  familySize?: number;
  
  // Socio-Economic Profile
  familyIncome?: string;
  incomeSource?: string;
  povertyLineStatus?: string;
  bankAccountDetails?: string;
  insuranceStatus?: string;
  disabilityStatus?: boolean;
  androidPhoneAvailable?: boolean;
  digitalLiteracyLevel?: string;
  financialLiteracyLevel?: string;
  
  // SHG Participation
  role: MemberRole;
  joinDate?: string;
  activeStatus: boolean;
  attendanceRate?: number;
  savingsAmount?: string;
  loansReceived?: string;
  loansRepaid?: string;
  trainingParticipation?: number;
  skillsCertified?: string;
  
  // Enterprise & Livelihood
  individualBusiness?: boolean;
  businessType?: string;
  businessRevenue?: string;
  familyBusinessParticipation?: boolean;
  skillSet?: string;
  vocationalCourses?: string;
  certificationStatus?: string;
  employmentStatus?: string;
  incomeGeneration?: string;
  
  // Surveys & Assessments
  baselineSurveyCompleted?: boolean;
  lastSurveyDate?: string;
  financialLiteracyScore?: number;
  digitalSkillScore?: number;
  trainingRequirements?: string;
  futureGoals?: string;
  
  // Relationship
  shgId: string;
  
  createdAt: string;
  updatedAt: string;
}

export interface TrainingSession {
  id: string;
  trainingType: TrainingType;
  trainingName: string;
  batchNumber?: string;
  startDate?: string;
  endDate?: string;
  trainerId?: string;
  venue?: string;
  capacity?: number;
  participantsEnrolled?: number;
  participantsCompleted?: number;
  certificationIssued?: number;
  feedbackScore?: string;
  curriculum?: string;
  materials?: string;
  cost?: string;
  status?: string;
  createdAt: string;
}

export interface Program {
  id: string;
  programName: string;
  startDate?: string;
  endDate?: string;
  budget?: string;
  expenditure?: string;
  utilizationRate?: string;
  targetsSet?: number;
  targetsAchieved?: number;
  performanceRate?: string;
  phase?: ProgramPhase;
  status?: string;
  completionPercentage?: number;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Enterprise {
  id: string;
  enterpriseName: string;
  enterpriseType: string;
  shgId?: string;
  membersInvolved?: number;
  investmentAmount?: string;
  businessPlan?: string;
  licenses?: string;
  certifications?: string;
  productionCapacity?: number;
  currentProduction?: number;
  marketChannels?: string;
  revenueGenerated?: string;
  employmentCreated?: number;
  sustainability?: string;
  createdAt: string;
  updatedAt: string;
}