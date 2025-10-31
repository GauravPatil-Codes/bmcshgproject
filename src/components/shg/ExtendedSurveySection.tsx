import { UseFormReturn } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ExtendedSurveySectionProps {
  form: UseFormReturn<any>;
}

export const ExtendedSurveySection = ({ form }: ExtendedSurveySectionProps) => {
  const updateJSON = (field: string, key: string, value: any) => {
    const currentData = form.watch(field) || {};
    form.setValue(field, { ...currentData, [key]: value });
  };

  const getJSONValue = (field: string, key: string, defaultValue: any = '') => {
    const data = form.watch(field) || {};
    return data[key] ?? defaultValue;
  };

  return (
    <Tabs defaultValue="members" className="w-full">
      <TabsList className="grid grid-cols-5 w-full">
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="loans">Loans</TabsTrigger>
        <TabsTrigger value="business">Business</TabsTrigger>
        <TabsTrigger value="skills">Skills</TabsTrigger>
        <TabsTrigger value="more">More</TabsTrigger>
      </TabsList>

      {/* Member Details Section */}
      <TabsContent value="members">
        <Card>
          <CardHeader>
            <CardTitle>Member Details & Skill Analysis</CardTitle>
            <CardDescription>Detailed information about SHG members</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Total Active Members</Label>
                <Input
                  type="number"
                  value={getJSONValue('member_details', 'active_members')}
                  onChange={(e) => updateJSON('member_details', 'active_members', parseInt(e.target.value) || 0)}
                  placeholder="Number of active members"
                />
              </div>
              <div>
                <Label>SC/ST Members</Label>
                <Input
                  type="number"
                  value={getJSONValue('member_details', 'sc_st_members')}
                  onChange={(e) => updateJSON('member_details', 'sc_st_members', parseInt(e.target.value) || 0)}
                  placeholder="Number of SC/ST members"
                />
              </div>
              <div>
                <Label>Members with Disabilities</Label>
                <Input
                  type="number"
                  value={getJSONValue('member_details', 'disabled_members')}
                  onChange={(e) => updateJSON('member_details', 'disabled_members', parseInt(e.target.value) || 0)}
                  placeholder="Number of members"
                />
              </div>
              <div>
                <Label>Minority Community Members</Label>
                <Input
                  type="number"
                  value={getJSONValue('member_details', 'minority_members')}
                  onChange={(e) => updateJSON('member_details', 'minority_members', parseInt(e.target.value) || 0)}
                  placeholder="Number of members"
                />
              </div>
              <div>
                <Label>Members Below Poverty Line</Label>
                <Input
                  type="number"
                  value={getJSONValue('member_details', 'bpl_members')}
                  onChange={(e) => updateJSON('member_details', 'bpl_members', parseInt(e.target.value) || 0)}
                  placeholder="Number of BPL members"
                />
              </div>
              <div>
                <Label>Members with Ration Cards</Label>
                <Input
                  type="number"
                  value={getJSONValue('member_details', 'ration_card_members')}
                  onChange={(e) => updateJSON('member_details', 'ration_card_members', parseInt(e.target.value) || 0)}
                  placeholder="Number of members"
                />
              </div>
              <div>
                <Label>Average Age of Members</Label>
                <Input
                  type="number"
                  value={getJSONValue('member_details', 'average_age')}
                  onChange={(e) => updateJSON('member_details', 'average_age', parseInt(e.target.value) || 0)}
                  placeholder="Average age"
                />
              </div>
              <div>
                <Label>Literate Members</Label>
                <Input
                  type="number"
                  value={getJSONValue('member_details', 'literate_members')}
                  onChange={(e) => updateJSON('member_details', 'literate_members', parseInt(e.target.value) || 0)}
                  placeholder="Number of literate members"
                />
              </div>
              <div>
                <Label>Members with 10th Pass</Label>
                <Input
                  type="number"
                  value={getJSONValue('member_details', 'tenth_pass')}
                  onChange={(e) => updateJSON('member_details', 'tenth_pass', parseInt(e.target.value) || 0)}
                  placeholder="Number of members"
                />
              </div>
              <div>
                <Label>Members with 12th Pass</Label>
                <Input
                  type="number"
                  value={getJSONValue('member_details', 'twelfth_pass')}
                  onChange={(e) => updateJSON('member_details', 'twelfth_pass', parseInt(e.target.value) || 0)}
                  placeholder="Number of members"
                />
              </div>
              <div>
                <Label>Graduate Members</Label>
                <Input
                  type="number"
                  value={getJSONValue('member_details', 'graduates')}
                  onChange={(e) => updateJSON('member_details', 'graduates', parseInt(e.target.value) || 0)}
                  placeholder="Number of graduates"
                />
              </div>
              <div>
                <Label>Members with Vocational Training</Label>
                <Input
                  type="number"
                  value={getJSONValue('member_details', 'vocational_trained')}
                  onChange={(e) => updateJSON('member_details', 'vocational_trained', parseInt(e.target.value) || 0)}
                  placeholder="Number of members"
                />
              </div>
            </div>
            <div>
              <Label>Primary Skills Available in Group</Label>
              <Textarea
                value={getJSONValue('member_details', 'primary_skills')}
                onChange={(e) => updateJSON('member_details', 'primary_skills', e.target.value)}
                placeholder="List skills like: tailoring, handicrafts, food processing, agriculture, etc."
                rows={3}
              />
            </div>
            <div>
              <Label>Members Interested in Learning New Skills</Label>
              <Input
                type="number"
                value={getJSONValue('member_details', 'skill_interest')}
                onChange={(e) => updateJSON('member_details', 'skill_interest', parseInt(e.target.value) || 0)}
                placeholder="Number of interested members"
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Loan Details Section */}
      <TabsContent value="loans">
        <Card>
          <CardHeader>
            <CardTitle>Loan Details & Financial History</CardTitle>
            <CardDescription>Loan and credit information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Total Internal Loans Given</Label>
                <Input
                  type="number"
                  value={getJSONValue('loan_details', 'total_loans')}
                  onChange={(e) => updateJSON('loan_details', 'total_loans', parseInt(e.target.value) || 0)}
                  placeholder="Number of loans"
                />
              </div>
              <div>
                <Label>Total Internal Loan Amount (₹)</Label>
                <Input
                  type="number"
                  value={getJSONValue('loan_details', 'total_amount')}
                  onChange={(e) => updateJSON('loan_details', 'total_amount', parseInt(e.target.value) || 0)}
                  placeholder="Total amount in rupees"
                />
              </div>
              <div>
                <Label>Average Loan Amount (₹)</Label>
                <Input
                  type="number"
                  value={getJSONValue('loan_details', 'average_amount')}
                  onChange={(e) => updateJSON('loan_details', 'average_amount', parseInt(e.target.value) || 0)}
                  placeholder="Average loan size"
                />
              </div>
              <div>
                <Label>Interest Rate on Internal Loans (%)</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={getJSONValue('loan_details', 'interest_rate')}
                  onChange={(e) => updateJSON('loan_details', 'interest_rate', parseFloat(e.target.value) || 0)}
                  placeholder="Interest rate"
                />
              </div>
              <div>
                <Label>Members with Outstanding Loans</Label>
                <Input
                  type="number"
                  value={getJSONValue('loan_details', 'outstanding_members')}
                  onChange={(e) => updateJSON('loan_details', 'outstanding_members', parseInt(e.target.value) || 0)}
                  placeholder="Number of members"
                />
              </div>
              <div>
                <Label>Total Outstanding Amount (₹)</Label>
                <Input
                  type="number"
                  value={getJSONValue('loan_details', 'outstanding_amount')}
                  onChange={(e) => updateJSON('loan_details', 'outstanding_amount', parseInt(e.target.value) || 0)}
                  placeholder="Total outstanding"
                />
              </div>
              <div>
                <Label>Loan Repayment Rate (%)</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={getJSONValue('loan_details', 'repayment_rate')}
                  onChange={(e) => updateJSON('loan_details', 'repayment_rate', parseFloat(e.target.value) || 0)}
                  placeholder="Repayment percentage"
                />
              </div>
              <div>
                <Label>Members with Bank Loans</Label>
                <Input
                  type="number"
                  value={getJSONValue('loan_details', 'bank_loan_members')}
                  onChange={(e) => updateJSON('loan_details', 'bank_loan_members', parseInt(e.target.value) || 0)}
                  placeholder="Number of members"
                />
              </div>
              <div>
                <Label>Total Bank Loan Amount (₹)</Label>
                <Input
                  type="number"
                  value={getJSONValue('loan_details', 'bank_loan_amount')}
                  onChange={(e) => updateJSON('loan_details', 'bank_loan_amount', parseInt(e.target.value) || 0)}
                  placeholder="Total bank loans"
                />
              </div>
              <div>
                <Label>Members with Microfinance Loans</Label>
                <Input
                  type="number"
                  value={getJSONValue('loan_details', 'microfinance_members')}
                  onChange={(e) => updateJSON('loan_details', 'microfinance_members', parseInt(e.target.value) || 0)}
                  placeholder="Number of members"
                />
              </div>
            </div>
            <div>
              <Label>Loan Purpose Distribution</Label>
              <Textarea
                value={getJSONValue('loan_details', 'purpose_distribution')}
                onChange={(e) => updateJSON('loan_details', 'purpose_distribution', e.target.value)}
                placeholder="E.g., Business: 40%, Education: 20%, Medical: 15%, Agriculture: 25%"
                rows={3}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="loan_defaulters"
                checked={getJSONValue('loan_details', 'has_defaulters', false)}
                onCheckedChange={(checked) => updateJSON('loan_details', 'has_defaulters', checked)}
              />
              <Label htmlFor="loan_defaulters">Any loan defaulters in the group?</Label>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Business Activities Section */}
      <TabsContent value="business">
        <Card>
          <CardHeader>
            <CardTitle>Business Activities & Products</CardTitle>
            <CardDescription>Income generation activities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Members with Individual Business</Label>
                <Input
                  type="number"
                  value={getJSONValue('business_details', 'individual_business')}
                  onChange={(e) => updateJSON('business_details', 'individual_business', parseInt(e.target.value) || 0)}
                  placeholder="Number of members"
                />
              </div>
              <div>
                <Label>Members with Family Business</Label>
                <Input
                  type="number"
                  value={getJSONValue('business_details', 'family_business')}
                  onChange={(e) => updateJSON('business_details', 'family_business', parseInt(e.target.value) || 0)}
                  placeholder="Number of members"
                />
              </div>
              <div>
                <Label>Group Business Initiatives</Label>
                <Input
                  type="number"
                  value={getJSONValue('business_details', 'group_business')}
                  onChange={(e) => updateJSON('business_details', 'group_business', parseInt(e.target.value) || 0)}
                  placeholder="Number of group businesses"
                />
              </div>
              <div>
                <Label>Total Monthly Income from Business (₹)</Label>
                <Input
                  type="number"
                  value={getJSONValue('business_details', 'monthly_income')}
                  onChange={(e) => updateJSON('business_details', 'monthly_income', parseInt(e.target.value) || 0)}
                  placeholder="Monthly income"
                />
              </div>
            </div>
            <div>
              <Label>Primary Business Activities</Label>
              <Textarea
                value={getJSONValue('business_details', 'primary_activities')}
                onChange={(e) => updateJSON('business_details', 'primary_activities', e.target.value)}
                placeholder="List: tailoring, handicrafts, food products, agriculture, livestock, services, etc."
                rows={3}
              />
            </div>
            <div>
              <Label>Products/Services Offered</Label>
              <Textarea
                value={getJSONValue('business_details', 'products_services')}
                onChange={(e) => updateJSON('business_details', 'products_services', e.target.value)}
                placeholder="Describe products or services being sold"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Members Selling Products Online</Label>
                <Input
                  type="number"
                  value={getJSONValue('business_details', 'online_sellers')}
                  onChange={(e) => updateJSON('business_details', 'online_sellers', parseInt(e.target.value) || 0)}
                  placeholder="Number of members"
                />
              </div>
              <div>
                <Label>Average Monthly Revenue per Member (₹)</Label>
                <Input
                  type="number"
                  value={getJSONValue('business_details', 'avg_revenue')}
                  onChange={(e) => updateJSON('business_details', 'avg_revenue', parseInt(e.target.value) || 0)}
                  placeholder="Average revenue"
                />
              </div>
            </div>
            <div>
              <Label>Major Challenges in Business</Label>
              <Textarea
                value={getJSONValue('business_details', 'challenges')}
                onChange={(e) => updateJSON('business_details', 'challenges', e.target.value)}
                placeholder="E.g., lack of market access, capital shortage, competition, quality issues"
                rows={3}
              />
            </div>
            <div>
              <Label>Business Support Needed</Label>
              <Textarea
                value={getJSONValue('business_details', 'support_needed')}
                onChange={(e) => updateJSON('business_details', 'support_needed', e.target.value)}
                placeholder="Training, raw materials, marketing, technology, finance, etc."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Skills & Training Section */}
      <TabsContent value="skills">
        <Card>
          <CardHeader>
            <CardTitle>Skill Requirements & Training Needs</CardTitle>
            <CardDescription>Skills assessment and training requirements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Skills Most Needed by Members</Label>
              <Textarea
                value={getJSONValue('skill_requirements', 'needed_skills')}
                onChange={(e) => updateJSON('skill_requirements', 'needed_skills', e.target.value)}
                placeholder="List top 5 skills needed: e.g., digital literacy, financial management, marketing, etc."
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Members Completed Any Training</Label>
                <Input
                  type="number"
                  value={getJSONValue('skill_requirements', 'trained_members')}
                  onChange={(e) => updateJSON('skill_requirements', 'trained_members', parseInt(e.target.value) || 0)}
                  placeholder="Number of trained members"
                />
              </div>
              <div>
                <Label>Members Requesting Skill Training</Label>
                <Input
                  type="number"
                  value={getJSONValue('skill_requirements', 'training_requests')}
                  onChange={(e) => updateJSON('skill_requirements', 'training_requests', parseInt(e.target.value) || 0)}
                  placeholder="Number interested"
                />
              </div>
            </div>
            <div>
              <Label>Previous Training Programs Attended</Label>
              <Textarea
                value={getJSONValue('skill_requirements', 'previous_training')}
                onChange={(e) => updateJSON('skill_requirements', 'previous_training', e.target.value)}
                placeholder="List: Panchasutra, Business Skills, Digital Literacy, etc."
                rows={3}
              />
            </div>
            <div>
              <Label>Preferred Training Topics</Label>
              <Textarea
                value={getJSONValue('skill_requirements', 'preferred_topics')}
                onChange={(e) => updateJSON('skill_requirements', 'preferred_topics', e.target.value)}
                placeholder="E.g., Financial planning, Marketing, Product quality, Digital payments, etc."
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Preferred Training Format</Label>
                <Select
                  value={getJSONValue('skill_requirements', 'training_format')}
                  onValueChange={(value) => updateJSON('skill_requirements', 'training_format', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="in-person">In-Person Workshops</SelectItem>
                    <SelectItem value="online">Online Classes</SelectItem>
                    <SelectItem value="hybrid">Hybrid (Both)</SelectItem>
                    <SelectItem value="peer">Peer Learning</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Training Duration Preference</Label>
                <Select
                  value={getJSONValue('skill_requirements', 'training_duration')}
                  onValueChange={(value) => updateJSON('skill_requirements', 'training_duration', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1day">1 Day</SelectItem>
                    <SelectItem value="2-3days">2-3 Days</SelectItem>
                    <SelectItem value="1week">1 Week</SelectItem>
                    <SelectItem value="ongoing">Ongoing/Regular</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Barriers to Skill Development</Label>
              <Textarea
                value={getJSONValue('skill_requirements', 'barriers')}
                onChange={(e) => updateJSON('skill_requirements', 'barriers', e.target.value)}
                placeholder="Time constraints, cost, language, accessibility, childcare, etc."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* More Extended Surveys */}
      <TabsContent value="more">
        <div className="space-y-4">
          {/* Support Systems */}
          <Card>
            <CardHeader>
              <CardTitle>Support Systems & Partnerships</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>NGOs/Organizations Supporting the Group</Label>
                <Textarea
                  value={getJSONValue('support_systems', 'ngo_support')}
                  onChange={(e) => updateJSON('support_systems', 'ngo_support', e.target.value)}
                  placeholder="List organizations and type of support"
                  rows={2}
                />
              </div>
              <div>
                <Label>Government Schemes Accessed</Label>
                <Textarea
                  value={getJSONValue('support_systems', 'govt_schemes')}
                  onChange={(e) => updateJSON('support_systems', 'govt_schemes', e.target.value)}
                  placeholder="PM SVANidhi, Mudra Loans, etc."
                  rows={2}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="federation_member"
                  checked={getJSONValue('support_systems', 'federation_member', false)}
                  onCheckedChange={(checked) => updateJSON('support_systems', 'federation_member', checked)}
                />
                <Label htmlFor="federation_member">Member of ALF/CLF?</Label>
              </div>
            </CardContent>
          </Card>

          {/* Technology Adoption */}
          <Card>
            <CardHeader>
              <CardTitle>Technology Adoption & Digital Skills</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Members with Smartphones</Label>
                  <Input
                    type="number"
                    value={getJSONValue('technology_adoption', 'smartphone_users')}
                    onChange={(e) => updateJSON('technology_adoption', 'smartphone_users', parseInt(e.target.value) || 0)}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label>Members Using Digital Payments</Label>
                  <Input
                    type="number"
                    value={getJSONValue('technology_adoption', 'digital_payment_users')}
                    onChange={(e) => updateJSON('technology_adoption', 'digital_payment_users', parseInt(e.target.value) || 0)}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label>Members on Social Media for Business</Label>
                  <Input
                    type="number"
                    value={getJSONValue('technology_adoption', 'social_media_users')}
                    onChange={(e) => updateJSON('technology_adoption', 'social_media_users', parseInt(e.target.value) || 0)}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label>Members Using E-commerce Platforms</Label>
                  <Input
                    type="number"
                    value={getJSONValue('technology_adoption', 'ecommerce_users')}
                    onChange={(e) => updateJSON('technology_adoption', 'ecommerce_users', parseInt(e.target.value) || 0)}
                    placeholder="Number of members"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="digital_records"
                  checked={getJSONValue('technology_adoption', 'digital_records', false)}
                  onCheckedChange={(checked) => updateJSON('technology_adoption', 'digital_records', checked)}
                />
                <Label htmlFor="digital_records">Group maintains digital records?</Label>
              </div>
            </CardContent>
          </Card>

          {/* Social Impact */}
          <Card>
            <CardHeader>
              <CardTitle>Social Impact & Community Engagement</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Community Activities Undertaken</Label>
                <Textarea
                  value={getJSONValue('social_impact', 'activities')}
                  onChange={(e) => updateJSON('social_impact', 'activities', e.target.value)}
                  placeholder="Health camps, awareness programs, clean-up drives, etc."
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Members Involved in Social Work</Label>
                  <Input
                    type="number"
                    value={getJSONValue('social_impact', 'social_workers')}
                    onChange={(e) => updateJSON('social_impact', 'social_workers', parseInt(e.target.value) || 0)}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label>Community Events Organized (yearly)</Label>
                  <Input
                    type="number"
                    value={getJSONValue('social_impact', 'events_yearly')}
                    onChange={(e) => updateJSON('social_impact', 'events_yearly', parseInt(e.target.value) || 0)}
                    placeholder="Number of events"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Agriculture & Livelihood */}
          <Card>
            <CardHeader>
              <CardTitle>Agriculture & Livelihood Activities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Members Involved in Agriculture</Label>
                  <Input
                    type="number"
                    value={getJSONValue('livelihood_impact', 'agriculture_members')}
                    onChange={(e) => updateJSON('livelihood_impact', 'agriculture_members', parseInt(e.target.value) || 0)}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label>Members with Kitchen Gardens</Label>
                  <Input
                    type="number"
                    value={getJSONValue('livelihood_impact', 'kitchen_gardens')}
                    onChange={(e) => updateJSON('livelihood_impact', 'kitchen_gardens', parseInt(e.target.value) || 0)}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label>Members with Livestock</Label>
                  <Input
                    type="number"
                    value={getJSONValue('livelihood_impact', 'livestock_members')}
                    onChange={(e) => updateJSON('livelihood_impact', 'livestock_members', parseInt(e.target.value) || 0)}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label>Average Monthly Income from Agriculture (₹)</Label>
                  <Input
                    type="number"
                    value={getJSONValue('livelihood_impact', 'agri_income')}
                    onChange={(e) => updateJSON('livelihood_impact', 'agri_income', parseInt(e.target.value) || 0)}
                    placeholder="Average income"
                  />
                </div>
              </div>
              <div>
                <Label>Primary Crops Grown</Label>
                <Input
                  value={getJSONValue('crop_baseline', 'primary_crops')}
                  onChange={(e) => updateJSON('crop_baseline', 'primary_crops', e.target.value)}
                  placeholder="List main crops"
                />
              </div>
              <div>
                <Label>Livelihood Challenges</Label>
                <Textarea
                  value={getJSONValue('livelihood_impact', 'challenges')}
                  onChange={(e) => updateJSON('livelihood_impact', 'challenges', e.target.value)}
                  placeholder="Market access, water scarcity, low prices, etc."
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          {/* Market Access */}
          <Card>
            <CardHeader>
              <CardTitle>Market Research & Customer Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Primary Market for Products</Label>
                <Textarea
                  value={getJSONValue('market_research', 'primary_market')}
                  onChange={(e) => updateJSON('market_research', 'primary_market', e.target.value)}
                  placeholder="Local markets, online platforms, exhibitions, direct customers, etc."
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Average Monthly Sales (₹)</Label>
                  <Input
                    type="number"
                    value={getJSONValue('market_research', 'monthly_sales')}
                    onChange={(e) => updateJSON('market_research', 'monthly_sales', parseInt(e.target.value) || 0)}
                    placeholder="Total sales"
                  />
                </div>
                <div>
                  <Label>Regular Customer Base</Label>
                  <Input
                    type="number"
                    value={getJSONValue('market_research', 'customer_base')}
                    onChange={(e) => updateJSON('market_research', 'customer_base', parseInt(e.target.value) || 0)}
                    placeholder="Number of regular customers"
                  />
                </div>
              </div>
              <div>
                <Label>Marketing Channels Used</Label>
                <Textarea
                  value={getJSONValue('market_research', 'marketing_channels')}
                  onChange={(e) => updateJSON('market_research', 'marketing_channels', e.target.value)}
                  placeholder="Word of mouth, social media, exhibitions, shops, etc."
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          {/* Financial Inclusion */}
          <Card>
            <CardHeader>
              <CardTitle>Financial Survey & Inclusion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Members with Life Insurance</Label>
                  <Input
                    type="number"
                    value={getJSONValue('financial_survey', 'life_insurance')}
                    onChange={(e) => updateJSON('financial_survey', 'life_insurance', parseInt(e.target.value) || 0)}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label>Members with Health Insurance</Label>
                  <Input
                    type="number"
                    value={getJSONValue('financial_survey', 'health_insurance')}
                    onChange={(e) => updateJSON('financial_survey', 'health_insurance', parseInt(e.target.value) || 0)}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label>Members with Jan Dhan Accounts</Label>
                  <Input
                    type="number"
                    value={getJSONValue('financial_survey', 'jan_dhan')}
                    onChange={(e) => updateJSON('financial_survey', 'jan_dhan', parseInt(e.target.value) || 0)}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label>Members Using Micro-savings Accounts</Label>
                  <Input
                    type="number"
                    value={getJSONValue('financial_survey', 'micro_savings')}
                    onChange={(e) => updateJSON('financial_survey', 'micro_savings', parseInt(e.target.value) || 0)}
                    placeholder="Number of members"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="pension_scheme"
                  checked={getJSONValue('financial_survey', 'pension_enrolled', false)}
                  onCheckedChange={(checked) => updateJSON('financial_survey', 'pension_enrolled', checked)}
                />
                <Label htmlFor="pension_scheme">Members enrolled in pension schemes?</Label>
              </div>
            </CardContent>
          </Card>

          {/* Government Schemes */}
          <Card>
            <CardHeader>
              <CardTitle>Government Scheme Awareness & Utilization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Schemes Group is Aware Of</Label>
                <Textarea
                  value={getJSONValue('scheme_survey', 'aware_schemes')}
                  onChange={(e) => updateJSON('scheme_survey', 'aware_schemes', e.target.value)}
                  placeholder="PM SVANidhi, DAY-NRLM, Mudra, Stand-Up India, etc."
                  rows={3}
                />
              </div>
              <div>
                <Label>Schemes Already Utilized</Label>
                <Textarea
                  value={getJSONValue('scheme_survey', 'utilized_schemes')}
                  onChange={(e) => updateJSON('scheme_survey', 'utilized_schemes', e.target.value)}
                  placeholder="List schemes and benefits received"
                  rows={2}
                />
              </div>
              <div>
                <Label>Schemes Members Want to Apply For</Label>
                <Textarea
                  value={getJSONValue('scheme_survey', 'desired_schemes')}
                  onChange={(e) => updateJSON('scheme_survey', 'desired_schemes', e.target.value)}
                  placeholder="List schemes of interest"
                  rows={2}
                />
              </div>
              <div>
                <Label>Barriers to Scheme Access</Label>
                <Textarea
                  value={getJSONValue('scheme_survey', 'barriers')}
                  onChange={(e) => updateJSON('scheme_survey', 'barriers', e.target.value)}
                  placeholder="Documentation, awareness, process complexity, etc."
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </TabsContent>
    </Tabs>
  );
};
