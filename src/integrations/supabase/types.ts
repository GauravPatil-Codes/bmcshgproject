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
          geo_coordinates: unknown | null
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
          geo_coordinates?: unknown | null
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
          geo_coordinates?: unknown | null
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
      member_role: "PRESIDENT" | "SECRETARY" | "TREASURER" | "MEMBER"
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
      ],
      member_role: ["PRESIDENT", "SECRETARY", "TREASURER", "MEMBER"],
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
