export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      alf: {
        Row: {
          alf_code: string
          alf_name: string
          bank_account_number: string | null
          bank_branch: string | null
          bank_name: string | null
          clf_id: string | null
          coverage_area: string | null
          created_at: string | null
          current_balance: number | null
          formation_date: string
          id: string
          ifsc_code: string | null
          last_meeting_date: string | null
          meeting_frequency: string | null
          performance_score: number | null
          president_contact: string | null
          president_name: string | null
          registration_date: string | null
          registration_number: string | null
          secretary_name: string | null
          treasurer_name: string | null
          updated_at: string | null
          zone: string
        }
        Insert: {
          alf_code: string
          alf_name: string
          bank_account_number?: string | null
          bank_branch?: string | null
          bank_name?: string | null
          clf_id?: string | null
          coverage_area?: string | null
          created_at?: string | null
          current_balance?: number | null
          formation_date: string
          id?: string
          ifsc_code?: string | null
          last_meeting_date?: string | null
          meeting_frequency?: string | null
          performance_score?: number | null
          president_contact?: string | null
          president_name?: string | null
          registration_date?: string | null
          registration_number?: string | null
          secretary_name?: string | null
          treasurer_name?: string | null
          updated_at?: string | null
          zone: string
        }
        Update: {
          alf_code?: string
          alf_name?: string
          bank_account_number?: string | null
          bank_branch?: string | null
          bank_name?: string | null
          clf_id?: string | null
          coverage_area?: string | null
          created_at?: string | null
          current_balance?: number | null
          formation_date?: string
          id?: string
          ifsc_code?: string | null
          last_meeting_date?: string | null
          meeting_frequency?: string | null
          performance_score?: number | null
          president_contact?: string | null
          president_name?: string | null
          registration_date?: string | null
          registration_number?: string | null
          secretary_name?: string | null
          treasurer_name?: string | null
          updated_at?: string | null
          zone?: string
        }
        Relationships: [
          {
            foreignKeyName: "alf_clf_id_fkey"
            columns: ["clf_id"]
            isOneToOne: false
            referencedRelation: "clf"
            referencedColumns: ["id"]
          },
        ]
      }
      baseline_surveys: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          agreed_savings_amount: number | null
          bank_account_number: string | null
          bank_account_opening_date: string | null
          bank_account_type: string | null
          bank_loan_amount: number | null
          bank_name: string | null
          banking_support_person: string | null
          banking_training_received: boolean | null
          business_category: string | null
          business_challenges1: string | null
          business_challenges2: string | null
          business_details: Json | null
          capacity_building: Json | null
          challenge1: string | null
          challenge2: string | null
          challenge3: string | null
          challenge4: string | null
          challenge5: string | null
          closing_reasons: string[] | null
          closure_reasons1: string | null
          closure_reasons2: string | null
          community_outreach: Json | null
          community_survey: Json | null
          confidence_without_bearers: string | null
          consent: boolean | null
          consent_document_url: string | null
          created_at: string | null
          crop_baseline: Json | null
          current_savings_amount: number | null
          discussion_topics: string[] | null
          educational_survey: Json | null
          election_frequency: string | null
          election_ward_number: string | null
          ever_taken_bank_loan: boolean | null
          family_business_count: number | null
          family_business_products: string[] | null
          financial_survey: Json | null
          formation_year: number | null
          founder_president_name: string | null
          future_plans1: string | null
          future_plans2: string | null
          govt_schemes_aware1: string | null
          govt_schemes_aware2: string | null
          group_vision1: string | null
          group_vision2: string | null
          guidance_source: string | null
          has_account_officer: boolean | null
          has_bank_account: boolean | null
          has_bank_loan: boolean | null
          has_bank_sakhi: boolean | null
          has_business_activities: boolean | null
          has_govt_bank_account: boolean | null
          has_rating: boolean | null
          has_received_grants: boolean | null
          id: string
          individual_business_count: number | null
          individual_business_products: string[] | null
          interest_rate: number | null
          internal_lending_started: boolean | null
          is_registered: boolean | null
          last_panchasutri_training_date: string | null
          last_savings_deposit_date: string | null
          late_payment_fine: number | null
          license_survey: Json | null
          livelihood_impact: Json | null
          loan_details: Json | null
          loan_priority_method: string | null
          loan_reason: string | null
          market_research: Json | null
          max_loan_amount: number | null
          max_repayment_time: string | null
          meeting_frequency: string | null
          meeting_purpose: string | null
          meeting_together_frequency: string | null
          member_details: Json | null
          members_interested: boolean | null
          members_received_loan: number | null
          mobile_no: string | null
          ngo_help_revival: boolean | null
          no_consent_reason1: string | null
          no_consent_reason2: string | null
          no_iga_other_reason: string | null
          no_iga_reasons1: string | null
          no_iga_reasons2: string | null
          non_bearers_banking: boolean | null
          non_repayment_action: string | null
          not_interested_reason1: string | null
          not_interested_reason2: string | null
          number_of_members: number | null
          panchasutri_knowledge1: string | null
          panchasutri_knowledge2: string | null
          panchasutri_other_details1: string | null
          panchasutri_other_details2: string | null
          panchasutri_trained: boolean | null
          panchasutri_trainer: string | null
          past_business_nature: string | null
          past_business_other: string | null
          president_address: string | null
          president_mobile: string | null
          president_name: string | null
          president_phone: string | null
          president_tenure_years: number | null
          previous_savings_deposit_date: string | null
          rating_benefits1: string | null
          rating_benefits2: string | null
          rating_score: string | null
          records_update_frequency: string | null
          register_name: string | null
          registered_with: string | null
          registration_number: string | null
          registration_year: number | null
          savings_frequency: string | null
          scheme_survey: Json | null
          shg_code: string | null
          shg_id: string
          shg_name: string | null
          shg_status: string | null
          skill_account_types: number | null
          skill_apply_loan: number | null
          skill_atm_pin_security: number | null
          skill_atm_presence: number | null
          skill_atm_withdrawal: number | null
          skill_bank_account: number | null
          skill_bill_payments: number | null
          skill_card_loss_reporting: number | null
          skill_card_pin_security: number | null
          skill_deposit_cash: number | null
          skill_financial_products: number | null
          skill_fixed_deposits: number | null
          skill_independent_banking: number | null
          skill_insurance_knowledge: number | null
          skill_joint_account: number | null
          skill_joint_withdrawal: number | null
          skill_loan_against_fd: number | null
          skill_net_banking: number | null
          skill_payment_apps_aware: number | null
          skill_payment_apps_use: number | null
          skill_personal_account: number | null
          skill_requirements: Json | null
          skill_self_withdrawal: number | null
          skill_understand_interest: number | null
          skill_withdraw_cheque: number | null
          skill_write_cheque: number | null
          social_impact: Json | null
          support_person: string | null
          support_systems: Json | null
          supporting_bank: string | null
          supporting_ngo: string | null
          survey_date: string | null
          surveyor_name: string | null
          technology_adoption: Json | null
          total_loans_given: number | null
          total_trainings: number | null
          training_1: boolean | null
          training_2: boolean | null
          training_3: boolean | null
          training_4: boolean | null
          updated_at: string | null
          ward: string | null
          women_children_schemes1: string | null
          women_children_schemes2: string | null
          working_products: string[] | null
          working_women_count: number | null
          zone: string | null
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          agreed_savings_amount?: number | null
          bank_account_number?: string | null
          bank_account_opening_date?: string | null
          bank_account_type?: string | null
          bank_loan_amount?: number | null
          bank_name?: string | null
          banking_support_person?: string | null
          banking_training_received?: boolean | null
          business_category?: string | null
          business_challenges1?: string | null
          business_challenges2?: string | null
          business_details?: Json | null
          capacity_building?: Json | null
          challenge1?: string | null
          challenge2?: string | null
          challenge3?: string | null
          challenge4?: string | null
          challenge5?: string | null
          closing_reasons?: string[] | null
          closure_reasons1?: string | null
          closure_reasons2?: string | null
          community_outreach?: Json | null
          community_survey?: Json | null
          confidence_without_bearers?: string | null
          consent?: boolean | null
          consent_document_url?: string | null
          created_at?: string | null
          crop_baseline?: Json | null
          current_savings_amount?: number | null
          discussion_topics?: string[] | null
          educational_survey?: Json | null
          election_frequency?: string | null
          election_ward_number?: string | null
          ever_taken_bank_loan?: boolean | null
          family_business_count?: number | null
          family_business_products?: string[] | null
          financial_survey?: Json | null
          formation_year?: number | null
          founder_president_name?: string | null
          future_plans1?: string | null
          future_plans2?: string | null
          govt_schemes_aware1?: string | null
          govt_schemes_aware2?: string | null
          group_vision1?: string | null
          group_vision2?: string | null
          guidance_source?: string | null
          has_account_officer?: boolean | null
          has_bank_account?: boolean | null
          has_bank_loan?: boolean | null
          has_bank_sakhi?: boolean | null
          has_business_activities?: boolean | null
          has_govt_bank_account?: boolean | null
          has_rating?: boolean | null
          has_received_grants?: boolean | null
          id?: string
          individual_business_count?: number | null
          individual_business_products?: string[] | null
          interest_rate?: number | null
          internal_lending_started?: boolean | null
          is_registered?: boolean | null
          last_panchasutri_training_date?: string | null
          last_savings_deposit_date?: string | null
          late_payment_fine?: number | null
          license_survey?: Json | null
          livelihood_impact?: Json | null
          loan_details?: Json | null
          loan_priority_method?: string | null
          loan_reason?: string | null
          market_research?: Json | null
          max_loan_amount?: number | null
          max_repayment_time?: string | null
          meeting_frequency?: string | null
          meeting_purpose?: string | null
          meeting_together_frequency?: string | null
          member_details?: Json | null
          members_interested?: boolean | null
          members_received_loan?: number | null
          mobile_no?: string | null
          ngo_help_revival?: boolean | null
          no_consent_reason1?: string | null
          no_consent_reason2?: string | null
          no_iga_other_reason?: string | null
          no_iga_reasons1?: string | null
          no_iga_reasons2?: string | null
          non_bearers_banking?: boolean | null
          non_repayment_action?: string | null
          not_interested_reason1?: string | null
          not_interested_reason2?: string | null
          number_of_members?: number | null
          panchasutri_knowledge1?: string | null
          panchasutri_knowledge2?: string | null
          panchasutri_other_details1?: string | null
          panchasutri_other_details2?: string | null
          panchasutri_trained?: boolean | null
          panchasutri_trainer?: string | null
          past_business_nature?: string | null
          past_business_other?: string | null
          president_address?: string | null
          president_mobile?: string | null
          president_name?: string | null
          president_phone?: string | null
          president_tenure_years?: number | null
          previous_savings_deposit_date?: string | null
          rating_benefits1?: string | null
          rating_benefits2?: string | null
          rating_score?: string | null
          records_update_frequency?: string | null
          register_name?: string | null
          registered_with?: string | null
          registration_number?: string | null
          registration_year?: number | null
          savings_frequency?: string | null
          scheme_survey?: Json | null
          shg_code?: string | null
          shg_id: string
          shg_name?: string | null
          shg_status?: string | null
          skill_account_types?: number | null
          skill_apply_loan?: number | null
          skill_atm_pin_security?: number | null
          skill_atm_presence?: number | null
          skill_atm_withdrawal?: number | null
          skill_bank_account?: number | null
          skill_bill_payments?: number | null
          skill_card_loss_reporting?: number | null
          skill_card_pin_security?: number | null
          skill_deposit_cash?: number | null
          skill_financial_products?: number | null
          skill_fixed_deposits?: number | null
          skill_independent_banking?: number | null
          skill_insurance_knowledge?: number | null
          skill_joint_account?: number | null
          skill_joint_withdrawal?: number | null
          skill_loan_against_fd?: number | null
          skill_net_banking?: number | null
          skill_payment_apps_aware?: number | null
          skill_payment_apps_use?: number | null
          skill_personal_account?: number | null
          skill_requirements?: Json | null
          skill_self_withdrawal?: number | null
          skill_understand_interest?: number | null
          skill_withdraw_cheque?: number | null
          skill_write_cheque?: number | null
          social_impact?: Json | null
          support_person?: string | null
          support_systems?: Json | null
          supporting_bank?: string | null
          supporting_ngo?: string | null
          survey_date?: string | null
          surveyor_name?: string | null
          technology_adoption?: Json | null
          total_loans_given?: number | null
          total_trainings?: number | null
          training_1?: boolean | null
          training_2?: boolean | null
          training_3?: boolean | null
          training_4?: boolean | null
          updated_at?: string | null
          ward?: string | null
          women_children_schemes1?: string | null
          women_children_schemes2?: string | null
          working_products?: string[] | null
          working_women_count?: number | null
          zone?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          agreed_savings_amount?: number | null
          bank_account_number?: string | null
          bank_account_opening_date?: string | null
          bank_account_type?: string | null
          bank_loan_amount?: number | null
          bank_name?: string | null
          banking_support_person?: string | null
          banking_training_received?: boolean | null
          business_category?: string | null
          business_challenges1?: string | null
          business_challenges2?: string | null
          business_details?: Json | null
          capacity_building?: Json | null
          challenge1?: string | null
          challenge2?: string | null
          challenge3?: string | null
          challenge4?: string | null
          challenge5?: string | null
          closing_reasons?: string[] | null
          closure_reasons1?: string | null
          closure_reasons2?: string | null
          community_outreach?: Json | null
          community_survey?: Json | null
          confidence_without_bearers?: string | null
          consent?: boolean | null
          consent_document_url?: string | null
          created_at?: string | null
          crop_baseline?: Json | null
          current_savings_amount?: number | null
          discussion_topics?: string[] | null
          educational_survey?: Json | null
          election_frequency?: string | null
          election_ward_number?: string | null
          ever_taken_bank_loan?: boolean | null
          family_business_count?: number | null
          family_business_products?: string[] | null
          financial_survey?: Json | null
          formation_year?: number | null
          founder_president_name?: string | null
          future_plans1?: string | null
          future_plans2?: string | null
          govt_schemes_aware1?: string | null
          govt_schemes_aware2?: string | null
          group_vision1?: string | null
          group_vision2?: string | null
          guidance_source?: string | null
          has_account_officer?: boolean | null
          has_bank_account?: boolean | null
          has_bank_loan?: boolean | null
          has_bank_sakhi?: boolean | null
          has_business_activities?: boolean | null
          has_govt_bank_account?: boolean | null
          has_rating?: boolean | null
          has_received_grants?: boolean | null
          id?: string
          individual_business_count?: number | null
          individual_business_products?: string[] | null
          interest_rate?: number | null
          internal_lending_started?: boolean | null
          is_registered?: boolean | null
          last_panchasutri_training_date?: string | null
          last_savings_deposit_date?: string | null
          late_payment_fine?: number | null
          license_survey?: Json | null
          livelihood_impact?: Json | null
          loan_details?: Json | null
          loan_priority_method?: string | null
          loan_reason?: string | null
          market_research?: Json | null
          max_loan_amount?: number | null
          max_repayment_time?: string | null
          meeting_frequency?: string | null
          meeting_purpose?: string | null
          meeting_together_frequency?: string | null
          member_details?: Json | null
          members_interested?: boolean | null
          members_received_loan?: number | null
          mobile_no?: string | null
          ngo_help_revival?: boolean | null
          no_consent_reason1?: string | null
          no_consent_reason2?: string | null
          no_iga_other_reason?: string | null
          no_iga_reasons1?: string | null
          no_iga_reasons2?: string | null
          non_bearers_banking?: boolean | null
          non_repayment_action?: string | null
          not_interested_reason1?: string | null
          not_interested_reason2?: string | null
          number_of_members?: number | null
          panchasutri_knowledge1?: string | null
          panchasutri_knowledge2?: string | null
          panchasutri_other_details1?: string | null
          panchasutri_other_details2?: string | null
          panchasutri_trained?: boolean | null
          panchasutri_trainer?: string | null
          past_business_nature?: string | null
          past_business_other?: string | null
          president_address?: string | null
          president_mobile?: string | null
          president_name?: string | null
          president_phone?: string | null
          president_tenure_years?: number | null
          previous_savings_deposit_date?: string | null
          rating_benefits1?: string | null
          rating_benefits2?: string | null
          rating_score?: string | null
          records_update_frequency?: string | null
          register_name?: string | null
          registered_with?: string | null
          registration_number?: string | null
          registration_year?: number | null
          savings_frequency?: string | null
          scheme_survey?: Json | null
          shg_code?: string | null
          shg_id?: string
          shg_name?: string | null
          shg_status?: string | null
          skill_account_types?: number | null
          skill_apply_loan?: number | null
          skill_atm_pin_security?: number | null
          skill_atm_presence?: number | null
          skill_atm_withdrawal?: number | null
          skill_bank_account?: number | null
          skill_bill_payments?: number | null
          skill_card_loss_reporting?: number | null
          skill_card_pin_security?: number | null
          skill_deposit_cash?: number | null
          skill_financial_products?: number | null
          skill_fixed_deposits?: number | null
          skill_independent_banking?: number | null
          skill_insurance_knowledge?: number | null
          skill_joint_account?: number | null
          skill_joint_withdrawal?: number | null
          skill_loan_against_fd?: number | null
          skill_net_banking?: number | null
          skill_payment_apps_aware?: number | null
          skill_payment_apps_use?: number | null
          skill_personal_account?: number | null
          skill_requirements?: Json | null
          skill_self_withdrawal?: number | null
          skill_understand_interest?: number | null
          skill_withdraw_cheque?: number | null
          skill_write_cheque?: number | null
          social_impact?: Json | null
          support_person?: string | null
          support_systems?: Json | null
          supporting_bank?: string | null
          supporting_ngo?: string | null
          survey_date?: string | null
          surveyor_name?: string | null
          technology_adoption?: Json | null
          total_loans_given?: number | null
          total_trainings?: number | null
          training_1?: boolean | null
          training_2?: boolean | null
          training_3?: boolean | null
          training_4?: boolean | null
          updated_at?: string | null
          ward?: string | null
          women_children_schemes1?: string | null
          women_children_schemes2?: string | null
          working_products?: string[] | null
          working_women_count?: number | null
          zone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "baseline_surveys_shg_id_fkey"
            columns: ["shg_id"]
            isOneToOne: false
            referencedRelation: "shgs"
            referencedColumns: ["id"]
          },
        ]
      }
      clf: {
        Row: {
          bank_account_number: string | null
          bank_branch: string | null
          bank_name: string | null
          clf_code: string
          clf_name: string
          created_at: string | null
          current_balance: number | null
          formation_date: string
          id: string
          ifsc_code: string | null
          last_meeting_date: string | null
          meeting_frequency: string | null
          performance_score: number | null
          president_contact: string | null
          president_name: string | null
          registration_date: string | null
          registration_number: string | null
          secretary_name: string | null
          treasurer_name: string | null
          updated_at: string | null
        }
        Insert: {
          bank_account_number?: string | null
          bank_branch?: string | null
          bank_name?: string | null
          clf_code: string
          clf_name: string
          created_at?: string | null
          current_balance?: number | null
          formation_date: string
          id?: string
          ifsc_code?: string | null
          last_meeting_date?: string | null
          meeting_frequency?: string | null
          performance_score?: number | null
          president_contact?: string | null
          president_name?: string | null
          registration_date?: string | null
          registration_number?: string | null
          secretary_name?: string | null
          treasurer_name?: string | null
          updated_at?: string | null
        }
        Update: {
          bank_account_number?: string | null
          bank_branch?: string | null
          bank_name?: string | null
          clf_code?: string
          clf_name?: string
          created_at?: string | null
          current_balance?: number | null
          formation_date?: string
          id?: string
          ifsc_code?: string | null
          last_meeting_date?: string | null
          meeting_frequency?: string | null
          performance_score?: number | null
          president_contact?: string | null
          president_name?: string | null
          registration_date?: string | null
          registration_number?: string | null
          secretary_name?: string | null
          treasurer_name?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      crp_locations: {
        Row: {
          created_at: string | null
          current_location: unknown
          daily_visits: number | null
          id: string
          last_updated: string | null
          mobile_number: string | null
          name: string
          status: string | null
          updated_at: string | null
          user_id: string | null
          ward: string | null
          zone: string
        }
        Insert: {
          created_at?: string | null
          current_location?: unknown
          daily_visits?: number | null
          id?: string
          last_updated?: string | null
          mobile_number?: string | null
          name: string
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
          ward?: string | null
          zone: string
        }
        Update: {
          created_at?: string | null
          current_location?: unknown
          daily_visits?: number | null
          id?: string
          last_updated?: string | null
          mobile_number?: string | null
          name?: string
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
          ward?: string | null
          zone?: string
        }
        Relationships: [
          {
            foreignKeyName: "crp_locations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      generated_reports: {
        Row: {
          created_at: string | null
          file_url: string | null
          generated_by: string | null
          id: string
          period_end: string
          period_start: string
          report_data: Json
          report_name: string
          report_period: string
          report_type: Database["public"]["Enums"]["report_type"]
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          file_url?: string | null
          generated_by?: string | null
          id?: string
          period_end: string
          period_start: string
          report_data: Json
          report_name: string
          report_period: string
          report_type: Database["public"]["Enums"]["report_type"]
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          file_url?: string | null
          generated_by?: string | null
          id?: string
          period_end?: string
          period_start?: string
          report_data?: Json
          report_name?: string
          report_period?: string
          report_type?: Database["public"]["Enums"]["report_type"]
          updated_at?: string | null
        }
        Relationships: []
      }
      library_resources: {
        Row: {
          category: string
          created_at: string | null
          description: string | null
          downloads_count: number | null
          duration: string | null
          external_link: string | null
          file_size: string | null
          file_url: string | null
          id: string
          is_active: boolean | null
          is_featured: boolean | null
          resource_type: string
          tags: string[] | null
          thumbnail_url: string | null
          title: string
          updated_at: string | null
          uploaded_by: string | null
          video_url: string | null
          views_count: number | null
        }
        Insert: {
          category: string
          created_at?: string | null
          description?: string | null
          downloads_count?: number | null
          duration?: string | null
          external_link?: string | null
          file_size?: string | null
          file_url?: string | null
          id?: string
          is_active?: boolean | null
          is_featured?: boolean | null
          resource_type: string
          tags?: string[] | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string | null
          uploaded_by?: string | null
          video_url?: string | null
          views_count?: number | null
        }
        Update: {
          category?: string
          created_at?: string | null
          description?: string | null
          downloads_count?: number | null
          duration?: string | null
          external_link?: string | null
          file_size?: string | null
          file_url?: string | null
          id?: string
          is_active?: boolean | null
          is_featured?: boolean | null
          resource_type?: string
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string | null
          uploaded_by?: string | null
          video_url?: string | null
          views_count?: number | null
        }
        Relationships: []
      }
      licenses: {
        Row: {
          created_at: string
          created_by: string | null
          document_url: string | null
          entity_id: string
          entity_type: string
          expiry_date: string | null
          id: string
          issue_date: string | null
          issuing_authority: string | null
          license_number: string | null
          license_status: Database["public"]["Enums"]["license_status"]
          license_type: Database["public"]["Enums"]["license_type"]
          product_category: string | null
          remarks: string | null
          test_report_url: string | null
          test_results: Json | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          document_url?: string | null
          entity_id: string
          entity_type: string
          expiry_date?: string | null
          id?: string
          issue_date?: string | null
          issuing_authority?: string | null
          license_number?: string | null
          license_status?: Database["public"]["Enums"]["license_status"]
          license_type: Database["public"]["Enums"]["license_type"]
          product_category?: string | null
          remarks?: string | null
          test_report_url?: string | null
          test_results?: Json | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          document_url?: string | null
          entity_id?: string
          entity_type?: string
          expiry_date?: string | null
          id?: string
          issue_date?: string | null
          issuing_authority?: string | null
          license_number?: string | null
          license_status?: Database["public"]["Enums"]["license_status"]
          license_type?: Database["public"]["Enums"]["license_type"]
          product_category?: string | null
          remarks?: string | null
          test_report_url?: string | null
          test_results?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      member_baseline_surveys: {
        Row: {
          attended_meetings_last_3months: number | null
          availed_govt_schemes: Json | null
          aware_of_govt_schemes: boolean | null
          bank_name: string | null
          business_challenges: Json | null
          business_monthly_income: number | null
          business_type: string | null
          created_at: string | null
          currently_employed: boolean | null
          disability_status: string | null
          education_completed: string | null
          employment_type: string | null
          family_expenses: number | null
          family_income: number | null
          family_size: number | null
          future_goals: string | null
          has_bank_account: boolean | null
          has_business: boolean | null
          has_health_insurance: boolean | null
          has_insurance: boolean | null
          has_internet_access: boolean | null
          has_loans: boolean | null
          has_pension_scheme: boolean | null
          has_smartphone: boolean | null
          health_status: string | null
          housing_type: string | null
          id: string
          insurance_types: Json | null
          interested_in_enterprise: boolean | null
          interested_in_training: boolean | null
          interested_schemes: Json | null
          land_size_acres: number | null
          literacy_level: string | null
          livestock_owned: Json | null
          loan_sources: Json | null
          member_id: string
          monthly_household_income: number | null
          monthly_personal_income: number | null
          monthly_savings_amount: number | null
          owns_house: boolean | null
          owns_land: boolean | null
          owns_vehicle: boolean | null
          preferred_training_areas: Json | null
          primary_income_source: string | null
          remarks: string | null
          saves_regularly: boolean | null
          secondary_income_source: string | null
          shg_loan_amount: number | null
          shg_loan_purpose: string | null
          shg_position: string | null
          skills_possessed: Json | null
          social_security_schemes: Json | null
          support_needed: string | null
          survey_date: string | null
          surveyed_by: string | null
          taken_shg_loan: boolean | null
          total_loan_amount: number | null
          updated_at: string | null
          uses_digital_banking: boolean | null
          vehicle_types: Json | null
          vocational_training: Json | null
          years_in_shg: number | null
        }
        Insert: {
          attended_meetings_last_3months?: number | null
          availed_govt_schemes?: Json | null
          aware_of_govt_schemes?: boolean | null
          bank_name?: string | null
          business_challenges?: Json | null
          business_monthly_income?: number | null
          business_type?: string | null
          created_at?: string | null
          currently_employed?: boolean | null
          disability_status?: string | null
          education_completed?: string | null
          employment_type?: string | null
          family_expenses?: number | null
          family_income?: number | null
          family_size?: number | null
          future_goals?: string | null
          has_bank_account?: boolean | null
          has_business?: boolean | null
          has_health_insurance?: boolean | null
          has_insurance?: boolean | null
          has_internet_access?: boolean | null
          has_loans?: boolean | null
          has_pension_scheme?: boolean | null
          has_smartphone?: boolean | null
          health_status?: string | null
          housing_type?: string | null
          id?: string
          insurance_types?: Json | null
          interested_in_enterprise?: boolean | null
          interested_in_training?: boolean | null
          interested_schemes?: Json | null
          land_size_acres?: number | null
          literacy_level?: string | null
          livestock_owned?: Json | null
          loan_sources?: Json | null
          member_id: string
          monthly_household_income?: number | null
          monthly_personal_income?: number | null
          monthly_savings_amount?: number | null
          owns_house?: boolean | null
          owns_land?: boolean | null
          owns_vehicle?: boolean | null
          preferred_training_areas?: Json | null
          primary_income_source?: string | null
          remarks?: string | null
          saves_regularly?: boolean | null
          secondary_income_source?: string | null
          shg_loan_amount?: number | null
          shg_loan_purpose?: string | null
          shg_position?: string | null
          skills_possessed?: Json | null
          social_security_schemes?: Json | null
          support_needed?: string | null
          survey_date?: string | null
          surveyed_by?: string | null
          taken_shg_loan?: boolean | null
          total_loan_amount?: number | null
          updated_at?: string | null
          uses_digital_banking?: boolean | null
          vehicle_types?: Json | null
          vocational_training?: Json | null
          years_in_shg?: number | null
        }
        Update: {
          attended_meetings_last_3months?: number | null
          availed_govt_schemes?: Json | null
          aware_of_govt_schemes?: boolean | null
          bank_name?: string | null
          business_challenges?: Json | null
          business_monthly_income?: number | null
          business_type?: string | null
          created_at?: string | null
          currently_employed?: boolean | null
          disability_status?: string | null
          education_completed?: string | null
          employment_type?: string | null
          family_expenses?: number | null
          family_income?: number | null
          family_size?: number | null
          future_goals?: string | null
          has_bank_account?: boolean | null
          has_business?: boolean | null
          has_health_insurance?: boolean | null
          has_insurance?: boolean | null
          has_internet_access?: boolean | null
          has_loans?: boolean | null
          has_pension_scheme?: boolean | null
          has_smartphone?: boolean | null
          health_status?: string | null
          housing_type?: string | null
          id?: string
          insurance_types?: Json | null
          interested_in_enterprise?: boolean | null
          interested_in_training?: boolean | null
          interested_schemes?: Json | null
          land_size_acres?: number | null
          literacy_level?: string | null
          livestock_owned?: Json | null
          loan_sources?: Json | null
          member_id?: string
          monthly_household_income?: number | null
          monthly_personal_income?: number | null
          monthly_savings_amount?: number | null
          owns_house?: boolean | null
          owns_land?: boolean | null
          owns_vehicle?: boolean | null
          preferred_training_areas?: Json | null
          primary_income_source?: string | null
          remarks?: string | null
          saves_regularly?: boolean | null
          secondary_income_source?: string | null
          shg_loan_amount?: number | null
          shg_loan_purpose?: string | null
          shg_position?: string | null
          skills_possessed?: Json | null
          social_security_schemes?: Json | null
          support_needed?: string | null
          survey_date?: string | null
          surveyed_by?: string | null
          taken_shg_loan?: boolean | null
          total_loan_amount?: number | null
          updated_at?: string | null
          uses_digital_banking?: boolean | null
          vehicle_types?: Json | null
          vocational_training?: Json | null
          years_in_shg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "member_baseline_surveys_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      members: {
        Row: {
          aadhaar_number: string | null
          active_status: boolean | null
          address: string | null
          android_phone_available: boolean | null
          attendance_rate: number | null
          baseline_survey_completed: boolean | null
          business_revenue: number | null
          business_type: string | null
          caste: string | null
          created_at: string | null
          date_of_birth: string | null
          digital_literacy_level: string | null
          digital_skill_score: number | null
          disability_status: string | null
          education_level: string | null
          email_id: string | null
          employment_status: string | null
          family_income: number | null
          family_size: number | null
          father_husband_name: string | null
          financial_literacy_level: string | null
          financial_literacy_score: number | null
          id: string
          income_source: string | null
          individual_business: string | null
          join_date: string
          last_survey_date: string | null
          loans_received: number | null
          loans_repaid: number | null
          marital_status: string | null
          member_name: string
          mobile_number: string | null
          occupation: string | null
          pincode: string | null
          poverty_line_status: string | null
          religion: string | null
          role: Database["public"]["Enums"]["member_role"] | null
          savings_amount: number | null
          shg_id: string
          skill_set: string[] | null
          skills_certified: string[] | null
          training_participation: string[] | null
          updated_at: string | null
          vocational_courses: string[] | null
        }
        Insert: {
          aadhaar_number?: string | null
          active_status?: boolean | null
          address?: string | null
          android_phone_available?: boolean | null
          attendance_rate?: number | null
          baseline_survey_completed?: boolean | null
          business_revenue?: number | null
          business_type?: string | null
          caste?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          digital_literacy_level?: string | null
          digital_skill_score?: number | null
          disability_status?: string | null
          education_level?: string | null
          email_id?: string | null
          employment_status?: string | null
          family_income?: number | null
          family_size?: number | null
          father_husband_name?: string | null
          financial_literacy_level?: string | null
          financial_literacy_score?: number | null
          id?: string
          income_source?: string | null
          individual_business?: string | null
          join_date: string
          last_survey_date?: string | null
          loans_received?: number | null
          loans_repaid?: number | null
          marital_status?: string | null
          member_name: string
          mobile_number?: string | null
          occupation?: string | null
          pincode?: string | null
          poverty_line_status?: string | null
          religion?: string | null
          role?: Database["public"]["Enums"]["member_role"] | null
          savings_amount?: number | null
          shg_id: string
          skill_set?: string[] | null
          skills_certified?: string[] | null
          training_participation?: string[] | null
          updated_at?: string | null
          vocational_courses?: string[] | null
        }
        Update: {
          aadhaar_number?: string | null
          active_status?: boolean | null
          address?: string | null
          android_phone_available?: boolean | null
          attendance_rate?: number | null
          baseline_survey_completed?: boolean | null
          business_revenue?: number | null
          business_type?: string | null
          caste?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          digital_literacy_level?: string | null
          digital_skill_score?: number | null
          disability_status?: string | null
          education_level?: string | null
          email_id?: string | null
          employment_status?: string | null
          family_income?: number | null
          family_size?: number | null
          father_husband_name?: string | null
          financial_literacy_level?: string | null
          financial_literacy_score?: number | null
          id?: string
          income_source?: string | null
          individual_business?: string | null
          join_date?: string
          last_survey_date?: string | null
          loans_received?: number | null
          loans_repaid?: number | null
          marital_status?: string | null
          member_name?: string
          mobile_number?: string | null
          occupation?: string | null
          pincode?: string | null
          poverty_line_status?: string | null
          religion?: string | null
          role?: Database["public"]["Enums"]["member_role"] | null
          savings_amount?: number | null
          shg_id?: string
          skill_set?: string[] | null
          skills_certified?: string[] | null
          training_participation?: string[] | null
          updated_at?: string | null
          vocational_courses?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "members_shg_id_fkey"
            columns: ["shg_id"]
            isOneToOne: false
            referencedRelation: "shgs"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          message: string
          read: boolean
          title: string
          type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          message: string
          read?: boolean
          title: string
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          read?: boolean
          title?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          available_stock: number | null
          category: string
          certifications: string[] | null
          contact_number: string
          contact_person: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          email: string | null
          features: string[] | null
          gi_tag: boolean | null
          gi_tag_details: string | null
          id: string
          image_url_1: string | null
          image_url_2: string | null
          image_url_3: string | null
          is_active: boolean | null
          minimum_order_quantity: number | null
          price: number
          product_name: string
          rating: number | null
          region_specialty: string | null
          shg_id: string | null
          shg_name: string
          total_orders: number | null
          unit: string | null
          updated_at: string | null
          ward: string
          weight: string | null
          zone: string
        }
        Insert: {
          available_stock?: number | null
          category: string
          certifications?: string[] | null
          contact_number: string
          contact_person?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          email?: string | null
          features?: string[] | null
          gi_tag?: boolean | null
          gi_tag_details?: string | null
          id?: string
          image_url_1?: string | null
          image_url_2?: string | null
          image_url_3?: string | null
          is_active?: boolean | null
          minimum_order_quantity?: number | null
          price: number
          product_name: string
          rating?: number | null
          region_specialty?: string | null
          shg_id?: string | null
          shg_name: string
          total_orders?: number | null
          unit?: string | null
          updated_at?: string | null
          ward: string
          weight?: string | null
          zone: string
        }
        Update: {
          available_stock?: number | null
          category?: string
          certifications?: string[] | null
          contact_number?: string
          contact_person?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          email?: string | null
          features?: string[] | null
          gi_tag?: boolean | null
          gi_tag_details?: string | null
          id?: string
          image_url_1?: string | null
          image_url_2?: string | null
          image_url_3?: string | null
          is_active?: boolean | null
          minimum_order_quantity?: number | null
          price?: number
          product_name?: string
          rating?: number | null
          region_specialty?: string | null
          shg_id?: string | null
          shg_name?: string
          total_orders?: number | null
          unit?: string | null
          updated_at?: string | null
          ward?: string
          weight?: string | null
          zone?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_shg_id_fkey"
            columns: ["shg_id"]
            isOneToOne: false
            referencedRelation: "shgs"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string | null
          designation: string | null
          full_name: string | null
          id: string
          mobile_number: string | null
          updated_at: string | null
          ward_assigned: string | null
          zone_assigned: string | null
        }
        Insert: {
          created_at?: string | null
          designation?: string | null
          full_name?: string | null
          id: string
          mobile_number?: string | null
          updated_at?: string | null
          ward_assigned?: string | null
          zone_assigned?: string | null
        }
        Update: {
          created_at?: string | null
          designation?: string | null
          full_name?: string | null
          id?: string
          mobile_number?: string | null
          updated_at?: string | null
          ward_assigned?: string | null
          zone_assigned?: string | null
        }
        Relationships: []
      }
      sep_entrepreneurs: {
        Row: {
          bank_account: string | null
          bank_name: string | null
          business_registration_status: string | null
          created_at: string
          created_by: string | null
          dpr_status: string
          email: string | null
          enterprise_type: string
          entrepreneur_name: string
          id: string
          license_number: string | null
          member_id: string | null
          mentoring_sessions_completed: number | null
          mobile: string
          seed_grant_amount: number | null
          seed_grant_status: string | null
          skill_training_completed: boolean | null
          status: string
          support_type: string
          updated_at: string
          ward_id: string
          zone_id: string
        }
        Insert: {
          bank_account?: string | null
          bank_name?: string | null
          business_registration_status?: string | null
          created_at?: string
          created_by?: string | null
          dpr_status?: string
          email?: string | null
          enterprise_type: string
          entrepreneur_name: string
          id?: string
          license_number?: string | null
          member_id?: string | null
          mentoring_sessions_completed?: number | null
          mobile: string
          seed_grant_amount?: number | null
          seed_grant_status?: string | null
          skill_training_completed?: boolean | null
          status?: string
          support_type: string
          updated_at?: string
          ward_id: string
          zone_id: string
        }
        Update: {
          bank_account?: string | null
          bank_name?: string | null
          business_registration_status?: string | null
          created_at?: string
          created_by?: string | null
          dpr_status?: string
          email?: string | null
          enterprise_type?: string
          entrepreneur_name?: string
          id?: string
          license_number?: string | null
          member_id?: string | null
          mentoring_sessions_completed?: number | null
          mobile?: string
          seed_grant_amount?: number | null
          seed_grant_status?: string | null
          skill_training_completed?: boolean | null
          status?: string
          support_type?: string
          updated_at?: string
          ward_id?: string
          zone_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sep_entrepreneurs_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      sep_mentoring_sessions: {
        Row: {
          action_items: string | null
          created_at: string
          entrepreneur_id: string
          id: string
          mentor_name: string
          next_session_date: string | null
          session_date: string
          session_type: string
          topics_covered: string
        }
        Insert: {
          action_items?: string | null
          created_at?: string
          entrepreneur_id: string
          id?: string
          mentor_name: string
          next_session_date?: string | null
          session_date: string
          session_type: string
          topics_covered: string
        }
        Update: {
          action_items?: string | null
          created_at?: string
          entrepreneur_id?: string
          id?: string
          mentor_name?: string
          next_session_date?: string | null
          session_date?: string
          session_type?: string
          topics_covered?: string
        }
        Relationships: [
          {
            foreignKeyName: "sep_mentoring_sessions_entrepreneur_id_fkey"
            columns: ["entrepreneur_id"]
            isOneToOne: false
            referencedRelation: "sep_entrepreneurs"
            referencedColumns: ["id"]
          },
        ]
      }
      shgs: {
        Row: {
          address: string | null
          alf_id: string | null
          bank_account_number: string | null
          bank_branch: string | null
          bank_loan_amount: number | null
          bank_name: string | null
          bookkeeping_compliant: boolean | null
          brand_name: string | null
          business_activities: string[] | null
          certifications: string[] | null
          contact_email: string | null
          contact_phone: string | null
          created_at: string | null
          current_savings_amount: number | null
          ecommerce_onboarded: boolean | null
          employment_created: number | null
          formation_date: string
          geo_coordinates: unknown
          grading: string | null
          grading_score: number | null
          id: string
          ifsc_code: string | null
          internal_lending_active: boolean | null
          internal_lending_compliant: boolean | null
          last_election_date: string | null
          last_grading_date: string | null
          last_savings_deposit: string | null
          leadership_tenure_start: string | null
          loan_purpose: string | null
          loan_repayment_compliant: boolean | null
          loan_status: string | null
          market_reach: string | null
          meeting_attendance_rate: number | null
          monthly_meeting_frequency: number | null
          packaging_status: string | null
          pincode: string | null
          president_contact: string | null
          president_name: string | null
          products_listed: number | null
          project_name: string | null
          project_status: string | null
          project_type: string | null
          registration_date: string | null
          registration_number: string | null
          regular_meetings_compliant: boolean | null
          revenue_generated: number | null
          revolving_fund_received: boolean | null
          rf_amount: number | null
          rf_utilization_percentage: number | null
          savings_compliant: boolean | null
          secretary_name: string | null
          shg_code: string
          shg_name: string
          status: Database["public"]["Enums"]["shg_status"] | null
          training_received: string[] | null
          treasurer_name: string | null
          updated_at: string | null
          ward: string
          zone: string
        }
        Insert: {
          address?: string | null
          alf_id?: string | null
          bank_account_number?: string | null
          bank_branch?: string | null
          bank_loan_amount?: number | null
          bank_name?: string | null
          bookkeeping_compliant?: boolean | null
          brand_name?: string | null
          business_activities?: string[] | null
          certifications?: string[] | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          current_savings_amount?: number | null
          ecommerce_onboarded?: boolean | null
          employment_created?: number | null
          formation_date: string
          geo_coordinates?: unknown
          grading?: string | null
          grading_score?: number | null
          id?: string
          ifsc_code?: string | null
          internal_lending_active?: boolean | null
          internal_lending_compliant?: boolean | null
          last_election_date?: string | null
          last_grading_date?: string | null
          last_savings_deposit?: string | null
          leadership_tenure_start?: string | null
          loan_purpose?: string | null
          loan_repayment_compliant?: boolean | null
          loan_status?: string | null
          market_reach?: string | null
          meeting_attendance_rate?: number | null
          monthly_meeting_frequency?: number | null
          packaging_status?: string | null
          pincode?: string | null
          president_contact?: string | null
          president_name?: string | null
          products_listed?: number | null
          project_name?: string | null
          project_status?: string | null
          project_type?: string | null
          registration_date?: string | null
          registration_number?: string | null
          regular_meetings_compliant?: boolean | null
          revenue_generated?: number | null
          revolving_fund_received?: boolean | null
          rf_amount?: number | null
          rf_utilization_percentage?: number | null
          savings_compliant?: boolean | null
          secretary_name?: string | null
          shg_code: string
          shg_name: string
          status?: Database["public"]["Enums"]["shg_status"] | null
          training_received?: string[] | null
          treasurer_name?: string | null
          updated_at?: string | null
          ward: string
          zone: string
        }
        Update: {
          address?: string | null
          alf_id?: string | null
          bank_account_number?: string | null
          bank_branch?: string | null
          bank_loan_amount?: number | null
          bank_name?: string | null
          bookkeeping_compliant?: boolean | null
          brand_name?: string | null
          business_activities?: string[] | null
          certifications?: string[] | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          current_savings_amount?: number | null
          ecommerce_onboarded?: boolean | null
          employment_created?: number | null
          formation_date?: string
          geo_coordinates?: unknown
          grading?: string | null
          grading_score?: number | null
          id?: string
          ifsc_code?: string | null
          internal_lending_active?: boolean | null
          internal_lending_compliant?: boolean | null
          last_election_date?: string | null
          last_grading_date?: string | null
          last_savings_deposit?: string | null
          leadership_tenure_start?: string | null
          loan_purpose?: string | null
          loan_repayment_compliant?: boolean | null
          loan_status?: string | null
          market_reach?: string | null
          meeting_attendance_rate?: number | null
          monthly_meeting_frequency?: number | null
          packaging_status?: string | null
          pincode?: string | null
          president_contact?: string | null
          president_name?: string | null
          products_listed?: number | null
          project_name?: string | null
          project_status?: string | null
          project_type?: string | null
          registration_date?: string | null
          registration_number?: string | null
          regular_meetings_compliant?: boolean | null
          revenue_generated?: number | null
          revolving_fund_received?: boolean | null
          rf_amount?: number | null
          rf_utilization_percentage?: number | null
          savings_compliant?: boolean | null
          secretary_name?: string | null
          shg_code?: string
          shg_name?: string
          status?: Database["public"]["Enums"]["shg_status"] | null
          training_received?: string[] | null
          treasurer_name?: string | null
          updated_at?: string | null
          ward?: string
          zone?: string
        }
        Relationships: [
          {
            foreignKeyName: "shgs_alf_id_fkey"
            columns: ["alf_id"]
            isOneToOne: false
            referencedRelation: "alf"
            referencedColumns: ["id"]
          },
        ]
      }
      street_vendors: {
        Row: {
          aadhaar: string | null
          business_type: string
          created_at: string
          created_by: string | null
          customer_service_training_completed: boolean | null
          daily_income_estimate: number | null
          digital_id_issued: boolean | null
          email: string | null
          hygiene_training_completed: boolean | null
          id: string
          license_number: string | null
          license_status: string | null
          microfinance_institution: string | null
          microfinance_linked: boolean | null
          mobile: string
          monthly_income_estimate: number | null
          product_category: string
          qr_code_enabled: boolean | null
          qr_code_id: string | null
          stall_number: string | null
          status: string
          updated_at: string
          vending_location: string
          vending_zone: string
          vendor_id_card: string
          vendor_name: string
          ward_id: string
          zone_id: string
        }
        Insert: {
          aadhaar?: string | null
          business_type: string
          created_at?: string
          created_by?: string | null
          customer_service_training_completed?: boolean | null
          daily_income_estimate?: number | null
          digital_id_issued?: boolean | null
          email?: string | null
          hygiene_training_completed?: boolean | null
          id?: string
          license_number?: string | null
          license_status?: string | null
          microfinance_institution?: string | null
          microfinance_linked?: boolean | null
          mobile: string
          monthly_income_estimate?: number | null
          product_category: string
          qr_code_enabled?: boolean | null
          qr_code_id?: string | null
          stall_number?: string | null
          status?: string
          updated_at?: string
          vending_location: string
          vending_zone: string
          vendor_id_card: string
          vendor_name: string
          ward_id: string
          zone_id: string
        }
        Update: {
          aadhaar?: string | null
          business_type?: string
          created_at?: string
          created_by?: string | null
          customer_service_training_completed?: boolean | null
          daily_income_estimate?: number | null
          digital_id_issued?: boolean | null
          email?: string | null
          hygiene_training_completed?: boolean | null
          id?: string
          license_number?: string | null
          license_status?: string | null
          microfinance_institution?: string | null
          microfinance_linked?: boolean | null
          mobile?: string
          monthly_income_estimate?: number | null
          product_category?: string
          qr_code_enabled?: boolean | null
          qr_code_id?: string | null
          stall_number?: string | null
          status?: string
          updated_at?: string
          vending_location?: string
          vending_zone?: string
          vendor_id_card?: string
          vendor_name?: string
          ward_id?: string
          zone_id?: string
        }
        Relationships: []
      }
      training_participation: {
        Row: {
          attendance_percentage: number | null
          certificate_issued: boolean | null
          completed: boolean | null
          created_at: string | null
          feedback: string | null
          id: string
          member_id: string | null
          training_id: string | null
        }
        Insert: {
          attendance_percentage?: number | null
          certificate_issued?: boolean | null
          completed?: boolean | null
          created_at?: string | null
          feedback?: string | null
          id?: string
          member_id?: string | null
          training_id?: string | null
        }
        Update: {
          attendance_percentage?: number | null
          certificate_issued?: boolean | null
          completed?: boolean | null
          created_at?: string | null
          feedback?: string | null
          id?: string
          member_id?: string | null
          training_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "training_participation_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_participation_training_id_fkey"
            columns: ["training_id"]
            isOneToOne: false
            referencedRelation: "training_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      training_sessions: {
        Row: {
          batch_number: string | null
          capacity: number | null
          certification_issued: boolean | null
          cost: number | null
          created_at: string | null
          end_date: string
          feedback_score: number | null
          id: string
          participants_completed: number | null
          participants_enrolled: number | null
          start_date: string
          trainer_name: string | null
          training_name: string
          training_type: Database["public"]["Enums"]["training_type"]
          updated_at: string | null
          venue: string | null
        }
        Insert: {
          batch_number?: string | null
          capacity?: number | null
          certification_issued?: boolean | null
          cost?: number | null
          created_at?: string | null
          end_date: string
          feedback_score?: number | null
          id?: string
          participants_completed?: number | null
          participants_enrolled?: number | null
          start_date: string
          trainer_name?: string | null
          training_name: string
          training_type: Database["public"]["Enums"]["training_type"]
          updated_at?: string | null
          venue?: string | null
        }
        Update: {
          batch_number?: string | null
          capacity?: number | null
          certification_issued?: boolean | null
          cost?: number | null
          created_at?: string | null
          end_date?: string
          feedback_score?: number | null
          id?: string
          participants_completed?: number | null
          participants_enrolled?: number | null
          start_date?: string
          trainer_name?: string | null
          training_name?: string
          training_type?: Database["public"]["Enums"]["training_type"]
          updated_at?: string | null
          venue?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          assigned_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          assigned_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          assigned_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vendor_sales_records: {
        Row: {
          created_at: string
          daily_sales: number
          id: string
          inventory_notes: string | null
          payment_mode: string | null
          sale_date: string
          vendor_id: string
        }
        Insert: {
          created_at?: string
          daily_sales: number
          id?: string
          inventory_notes?: string | null
          payment_mode?: string | null
          sale_date: string
          vendor_id: string
        }
        Update: {
          created_at?: string
          daily_sales?: number
          id?: string
          inventory_notes?: string | null
          payment_mode?: string | null
          sale_date?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_sales_records_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "street_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_training_records: {
        Row: {
          certificate_issued: boolean | null
          completion_status: string | null
          created_at: string
          id: string
          trainer_name: string | null
          training_date: string
          training_type: string
          vendor_id: string
        }
        Insert: {
          certificate_issued?: boolean | null
          completion_status?: string | null
          created_at?: string
          id?: string
          trainer_name?: string | null
          training_date: string
          training_type: string
          vendor_id: string
        }
        Update: {
          certificate_issued?: boolean | null
          completion_status?: string | null
          created_at?: string
          id?: string
          trainer_name?: string | null
          training_date?: string
          training_type?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_training_records_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "street_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      ward_head_locations: {
        Row: {
          contact_number: string | null
          created_at: string | null
          email: string | null
          id: string
          name: string
          office_location: unknown
          updated_at: string | null
          user_id: string | null
          ward_number: string
          zone: string
        }
        Insert: {
          contact_number?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          name: string
          office_location: unknown
          updated_at?: string | null
          user_id?: string | null
          ward_number: string
          zone: string
        }
        Update: {
          contact_number?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          name?: string
          office_location?: unknown
          updated_at?: string | null
          user_id?: string | null
          ward_number?: string
          zone?: string
        }
        Relationships: [
          {
            foreignKeyName: "ward_head_locations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role:
        | "ADMIN"
        | "CITY_NODAL_OFFICER"
        | "PROJECT_MANAGER"
        | "WARD_COORDINATOR"
        | "CRP"
        | "ALF_PRESIDENT"
        | "SHG_PRESIDENT"
        | "MEMBER"
      license_status:
        | "ACTIVE"
        | "EXPIRED"
        | "PENDING"
        | "REJECTED"
        | "NOT_APPLIED"
      license_type:
        | "FSSAI"
        | "GST"
        | "SHOP_ACT"
        | "HANDLOOM_MARK"
        | "TEXTILE_WASHING_FASTNESS"
        | "TEXTILE_COLOR_FASTNESS"
        | "COSMETICS_PH_BALANCE"
        | "SOAP_PH_BALANCE"
        | "ISI_CERTIFICATION"
        | "ORGANIC_CERTIFICATION"
        | "TRADEMARK"
        | "MSME_REGISTRATION"
        | "POLLUTION_CONTROL"
        | "FIRE_SAFETY"
        | "OTHER"
      member_role: "PRESIDENT" | "SECRETARY" | "TREASURER" | "MEMBER"
      report_type:
        | "CRP_PERFORMANCE"
        | "WARD_HEAD_PERFORMANCE"
        | "SHG_PERFORMANCE"
        | "FINANCIAL_SUMMARY"
        | "BASELINE_SURVEY"
        | "SHGS_SURVEYED"
        | "SHGS_CREATED"
        | "MEMBERS_ADDED"
        | "TRAINING_COMPLETION"
        | "FEDERATION_PERFORMANCE"
        | "GEOGRAPHIC_ANALYSIS"
        | "PROGRAM_PROGRESS"
      shg_status: "ACTIVE" | "INACTIVE" | "DORMANT" | "REVIVED"
      training_type:
        | "FINANCIAL_LITERACY"
        | "DIGITAL_LITERACY"
        | "ENTREPRENEURSHIP"
        | "SKILL_DEVELOPMENT"
        | "LEADERSHIP"
        | "MARKET_ACCESS"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "ADMIN",
        "CITY_NODAL_OFFICER",
        "PROJECT_MANAGER",
        "WARD_COORDINATOR",
        "CRP",
        "ALF_PRESIDENT",
        "SHG_PRESIDENT",
        "MEMBER",
      ],
      license_status: [
        "ACTIVE",
        "EXPIRED",
        "PENDING",
        "REJECTED",
        "NOT_APPLIED",
      ],
      license_type: [
        "FSSAI",
        "GST",
        "SHOP_ACT",
        "HANDLOOM_MARK",
        "TEXTILE_WASHING_FASTNESS",
        "TEXTILE_COLOR_FASTNESS",
        "COSMETICS_PH_BALANCE",
        "SOAP_PH_BALANCE",
        "ISI_CERTIFICATION",
        "ORGANIC_CERTIFICATION",
        "TRADEMARK",
        "MSME_REGISTRATION",
        "POLLUTION_CONTROL",
        "FIRE_SAFETY",
        "OTHER",
      ],
      member_role: ["PRESIDENT", "SECRETARY", "TREASURER", "MEMBER"],
      report_type: [
        "CRP_PERFORMANCE",
        "WARD_HEAD_PERFORMANCE",
        "SHG_PERFORMANCE",
        "FINANCIAL_SUMMARY",
        "BASELINE_SURVEY",
        "SHGS_SURVEYED",
        "SHGS_CREATED",
        "MEMBERS_ADDED",
        "TRAINING_COMPLETION",
        "FEDERATION_PERFORMANCE",
        "GEOGRAPHIC_ANALYSIS",
        "PROGRAM_PROGRESS",
      ],
      shg_status: ["ACTIVE", "INACTIVE", "DORMANT", "REVIVED"],
      training_type: [
        "FINANCIAL_LITERACY",
        "DIGITAL_LITERACY",
        "ENTREPRENEURSHIP",
        "SKILL_DEVELOPMENT",
        "LEADERSHIP",
        "MARKET_ACCESS",
      ],
    },
  },
} as const
