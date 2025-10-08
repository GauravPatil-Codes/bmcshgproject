// Reference: javascript_database blueprint for database integration
import { sql, relations } from "drizzle-orm";
import { 
  pgTable, 
  text, 
  varchar, 
  integer, 
  boolean, 
  timestamp, 
  decimal, 
  date,
  pgEnum
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const userRoleEnum = pgEnum("user_role", [
  "ADMIN",
  "CITY_NODAL_OFFICER",
  "PROJECT_MANAGER",
  "WARD_COORDINATOR",
  "CRP",
  "ALF_PRESIDENT",
  "SHG_PRESIDENT",
  "PUBLIC"
]);

export const shgStatusEnum = pgEnum("shg_status", [
  "ACTIVE",
  "INACTIVE",
  "DORMANT",
  "REVIVED"
]);

export const memberRoleEnum = pgEnum("member_role", [
  "PRESIDENT",
  "SECRETARY",
  "TREASURER",
  "MEMBER"
]);

export const trainingTypeEnum = pgEnum("training_type", [
  "FINANCIAL_LITERACY",
  "DIGITAL_LITERACY",
  "ENTREPRENEURSHIP",
  "SKILL_DEVELOPMENT",
  "LEADERSHIP"
]);

export const programPhaseEnum = pgEnum("program_phase", [
  "MOBILIZATION",
  "ROLLOUT",
  "SCALE",
  "SUSTAINABILITY"
]);

// Users Table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull(),
  email: text("email"),
  phone: text("phone"),
  role: userRoleEnum("role").notNull().default("PUBLIC"),
  ward: text("ward"),
  zone: text("zone"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// CLF (City Level Federation) Table
export const clf = pgTable("clf", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clfName: text("clf_name").notNull(),
  registrationNumber: text("registration_number"),
  formationDate: date("formation_date"),
  registrationDate: date("registration_date"),
  cityWideScope: text("city_wide_scope"),
  presidentName: text("president_name"),
  presidentContact: text("president_contact"),
  secretaryName: text("secretary_name"),
  treasurerName: text("treasurer_name"),
  bankAccountNumber: text("bank_account_number"),
  bankName: text("bank_name"),
  bankBranch: text("bank_branch"),
  ifscCode: text("ifsc_code"),
  federationFund: decimal("federation_fund", { precision: 12, scale: 2 }).default("0"),
  performanceScore: integer("performance_score").default(0),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ALF (Area Level Federation) Table
export const alf = pgTable("alf", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  alfName: text("alf_name").notNull(),
  alfCode: text("alf_code").notNull().unique(),
  formationDate: date("formation_date"),
  registrationDate: date("registration_date"),
  registrationNumber: text("registration_number"),
  zone: text("zone").notNull(),
  coverage: text("coverage"),
  presidentName: text("president_name"),
  presidentContact: text("president_contact"),
  secretaryName: text("secretary_name"),
  treasurerName: text("treasurer_name"),
  bankAccountNumber: text("bank_account_number"),
  bankName: text("bank_name"),
  bankBranch: text("bank_branch"),
  ifscCode: text("ifsc_code"),
  currentBalance: decimal("current_balance", { precision: 12, scale: 2 }).default("0"),
  meetingFrequency: text("meeting_frequency"),
  lastMeetingDate: date("last_meeting_date"),
  performanceScore: integer("performance_score").default(0),
  gradingStatus: text("grading_status"),
  clfId: varchar("clf_id").references(() => clf.id),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// SHG (Self Help Group) Table
export const shgs = pgTable("shgs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  shgName: text("shg_name").notNull(),
  shgCode: text("shg_code").notNull().unique(),
  formationDate: date("formation_date"),
  registrationDate: date("registration_date"),
  registrationNumber: text("registration_number"),
  status: shgStatusEnum("status").notNull().default("ACTIVE"),
  zone: text("zone").notNull(),
  ward: text("ward").notNull(),
  address: text("address"),
  pincode: text("pincode"),
  geoCoordinates: text("geo_coordinates"),
  
  // Contact & Leadership
  contactPhone: text("contact_phone"),
  contactEmail: text("contact_email"),
  presidentName: text("president_name"),
  presidentContact: text("president_contact"),
  presidentAddress: text("president_address"),
  secretaryName: text("secretary_name"),
  treasurerName: text("treasurer_name"),
  currentLeadershipTenure: integer("current_leadership_tenure"),
  lastElectionDate: date("last_election_date"),
  
  // Financial Information
  bankAccountNumber: text("bank_account_number"),
  bankName: text("bank_name"),
  bankBranch: text("bank_branch"),
  ifscCode: text("ifsc_code"),
  currentSavingsAmount: decimal("current_savings_amount", { precision: 12, scale: 2 }).default("0"),
  lastSavingsDeposit: date("last_savings_deposit"),
  monthlyMeetingFrequency: text("monthly_meeting_frequency"),
  internalLendingStatus: boolean("internal_lending_status").default(false),
  bankLoanAmount: decimal("bank_loan_amount", { precision: 12, scale: 2 }).default("0"),
  loanPurpose: text("loan_purpose"),
  loanStatus: text("loan_status"),
  revolvingFundStatus: text("revolving_fund_status"),
  rfAmount: decimal("rf_amount", { precision: 12, scale: 2 }).default("0"),
  rfUtilization: decimal("rf_utilization", { precision: 12, scale: 2 }).default("0"),
  
  // Panchasutra Compliance
  regularMeetings: boolean("regular_meetings").default(false),
  savingsConsistency: boolean("savings_consistency").default(false),
  internalLending: boolean("internal_lending").default(false),
  timelyRepayments: boolean("timely_repayments").default(false),
  bookkeeping: boolean("bookkeeping").default(false),
  meetingAttendance: integer("meeting_attendance").default(0),
  loanRepaymentRate: integer("loan_repayment_rate").default(0),
  bookkeepingQuality: text("bookkeeping_quality"),
  grading: text("grading"),
  lastGradingDate: date("last_grading_date"),
  gradingScore: integer("grading_score").default(0),
  
  // Program Integration
  trainingFinancial: boolean("training_financial").default(false),
  trainingDigital: boolean("training_digital").default(false),
  trainingEntrepreneurship: boolean("training_entrepreneurship").default(false),
  businessActivities: text("business_activities"),
  products: text("products"),
  services: text("services"),
  
  // Market Access & Enterprise
  eCommerceOnboarded: boolean("e_commerce_onboarded").default(false),
  productsListed: integer("products_listed").default(0),
  certifications: text("certifications"),
  brandName: text("brand_name"),
  packagingStatus: text("packaging_status"),
  marketReach: text("market_reach"),
  revenueGenerated: decimal("revenue_generated", { precision: 12, scale: 2 }).default("0"),
  employmentCreated: integer("employment_created").default(0),
  
  // Relationships
  alfId: varchar("alf_id").references(() => alf.id),
  clfId: varchar("clf_id").references(() => clf.id),
  
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Members Table
export const members = pgTable("members", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  
  // Personal Information
  memberName: text("member_name").notNull(),
  fatherHusbandName: text("father_husband_name"),
  dateOfBirth: date("date_of_birth"),
  age: integer("age"),
  aadhaarNumber: text("aadhaar_number"),
  mobileNumber: text("mobile_number"),
  emailId: text("email_id"),
  address: text("address"),
  pincode: text("pincode"),
  caste: text("caste"),
  religion: text("religion"),
  educationLevel: text("education_level"),
  occupation: text("occupation"),
  maritalStatus: text("marital_status"),
  familySize: integer("family_size"),
  
  // Socio-Economic Profile
  familyIncome: decimal("family_income", { precision: 10, scale: 2 }),
  incomeSource: text("income_source"),
  povertyLineStatus: text("poverty_line_status"),
  bankAccountDetails: text("bank_account_details"),
  insuranceStatus: text("insurance_status"),
  disabilityStatus: boolean("disability_status").default(false),
  androidPhoneAvailable: boolean("android_phone_available").default(false),
  digitalLiteracyLevel: text("digital_literacy_level"),
  financialLiteracyLevel: text("financial_literacy_level"),
  
  // SHG Participation
  role: memberRoleEnum("role").notNull().default("MEMBER"),
  joinDate: date("join_date"),
  activeStatus: boolean("active_status").notNull().default(true),
  attendanceRate: integer("attendance_rate").default(0),
  savingsAmount: decimal("savings_amount", { precision: 10, scale: 2 }).default("0"),
  loansReceived: decimal("loans_received", { precision: 10, scale: 2 }).default("0"),
  loansRepaid: decimal("loans_repaid", { precision: 10, scale: 2 }).default("0"),
  trainingParticipation: integer("training_participation").default(0),
  skillsCertified: text("skills_certified"),
  
  // Enterprise & Livelihood
  individualBusiness: boolean("individual_business").default(false),
  businessType: text("business_type"),
  businessRevenue: decimal("business_revenue", { precision: 10, scale: 2 }).default("0"),
  familyBusinessParticipation: boolean("family_business_participation").default(false),
  skillSet: text("skill_set"),
  vocationalCourses: text("vocational_courses"),
  certificationStatus: text("certification_status"),
  employmentStatus: text("employment_status"),
  incomeGeneration: decimal("income_generation", { precision: 10, scale: 2 }).default("0"),
  
  // Surveys & Assessments
  baselineSurveyCompleted: boolean("baseline_survey_completed").default(false),
  lastSurveyDate: date("last_survey_date"),
  financialLiteracyScore: integer("financial_literacy_score").default(0),
  digitalSkillScore: integer("digital_skill_score").default(0),
  trainingRequirements: text("training_requirements"),
  futureGoals: text("future_goals"),
  
  // Relationship
  shgId: varchar("shg_id").notNull().references(() => shgs.id),
  
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Training Sessions Table
export const trainingSessions = pgTable("training_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  trainingType: trainingTypeEnum("training_type").notNull(),
  trainingName: text("training_name").notNull(),
  batchNumber: text("batch_number"),
  startDate: date("start_date"),
  endDate: date("end_date"),
  trainerId: text("trainer_id"),
  venue: text("venue"),
  capacity: integer("capacity").default(0),
  participantsEnrolled: integer("participants_enrolled").default(0),
  participantsCompleted: integer("participants_completed").default(0),
  certificationIssued: integer("certification_issued").default(0),
  feedbackScore: decimal("feedback_score", { precision: 3, scale: 2 }).default("0"),
  curriculum: text("curriculum"),
  materials: text("materials"),
  cost: decimal("cost", { precision: 10, scale: 2 }).default("0"),
  status: text("status").default("SCHEDULED"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Programs Table
export const programs = pgTable("programs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  programName: text("program_name").notNull(),
  startDate: date("start_date"),
  endDate: date("end_date"),
  budget: decimal("budget", { precision: 14, scale: 2 }).default("0"),
  expenditure: decimal("expenditure", { precision: 14, scale: 2 }).default("0"),
  utilizationRate: decimal("utilization_rate", { precision: 5, scale: 2 }).default("0"),
  targetsSet: integer("targets_set").default(0),
  targetsAchieved: integer("targets_achieved").default(0),
  performanceRate: decimal("performance_rate", { precision: 5, scale: 2 }).default("0"),
  phase: programPhaseEnum("phase").default("MOBILIZATION"),
  status: text("status").default("ACTIVE"),
  completionPercentage: integer("completion_percentage").default(0),
  description: text("description"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Enterprises Table
export const enterprises = pgTable("enterprises", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  enterpriseName: text("enterprise_name").notNull(),
  enterpriseType: text("enterprise_type").notNull(),
  shgId: varchar("shg_id").references(() => shgs.id),
  membersInvolved: integer("members_involved").default(0),
  investmentAmount: decimal("investment_amount", { precision: 12, scale: 2 }).default("0"),
  businessPlan: text("business_plan"),
  licenses: text("licenses"),
  certifications: text("certifications"),
  productionCapacity: integer("production_capacity").default(0),
  currentProduction: integer("current_production").default(0),
  marketChannels: text("market_channels"),
  revenueGenerated: decimal("revenue_generated", { precision: 12, scale: 2 }).default("0"),
  employmentCreated: integer("employment_created").default(0),
  sustainability: text("sustainability"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Relations
export const clfRelations = relations(clf, ({ many }) => ({
  alfs: many(alf),
  shgs: many(shgs),
}));

export const alfRelations = relations(alf, ({ one, many }) => ({
  clf: one(clf, {
    fields: [alf.clfId],
    references: [clf.id],
  }),
  shgs: many(shgs),
}));

export const shgsRelations = relations(shgs, ({ one, many }) => ({
  alf: one(alf, {
    fields: [shgs.alfId],
    references: [alf.id],
  }),
  clf: one(clf, {
    fields: [shgs.clfId],
    references: [clf.id],
  }),
  members: many(members),
  enterprises: many(enterprises),
}));

export const membersRelations = relations(members, ({ one }) => ({
  shg: one(shgs, {
    fields: [members.shgId],
    references: [shgs.id],
  }),
}));

export const enterprisesRelations = relations(enterprises, ({ one }) => ({
  shg: one(shgs, {
    fields: [enterprises.shgId],
    references: [shgs.id],
  }),
}));

// Insert Schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertClfSchema = createInsertSchema(clf).omit({
  id: true,
  createdAt: true,
});

export const insertAlfSchema = createInsertSchema(alf).omit({
  id: true,
  createdAt: true,
});

export const insertShgSchema = createInsertSchema(shgs).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMemberSchema = createInsertSchema(members).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTrainingSessionSchema = createInsertSchema(trainingSessions).omit({
  id: true,
  createdAt: true,
});

export const insertProgramSchema = createInsertSchema(programs).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertEnterpriseSchema = createInsertSchema(enterprises).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// TypeScript Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type CLF = typeof clf.$inferSelect;
export type InsertCLF = z.infer<typeof insertClfSchema>;

export type ALF = typeof alf.$inferSelect;
export type InsertALF = z.infer<typeof insertAlfSchema>;

export type SHG = typeof shgs.$inferSelect;
export type InsertSHG = z.infer<typeof insertShgSchema>;

export type Member = typeof members.$inferSelect;
export type InsertMember = z.infer<typeof insertMemberSchema>;

export type TrainingSession = typeof trainingSessions.$inferSelect;
export type InsertTrainingSession = z.infer<typeof insertTrainingSessionSchema>;

export type Program = typeof programs.$inferSelect;
export type InsertProgram = z.infer<typeof insertProgramSchema>;

export type Enterprise = typeof enterprises.$inferSelect;
export type InsertEnterprise = z.infer<typeof insertEnterpriseSchema>;
